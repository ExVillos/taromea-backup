import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const logStep = (step: string, details?: unknown) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CHECK-SUBSCRIPTION] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    logStep("Stripe key verified");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      throw new Error("No authorization header provided");
    }
    logStep("Authorization header found");

    const token = authHeader.replace("Bearer ", "");
    
    // Try getClaims first, fall back to getUser if JWKS fetch fails
    let userId: string | undefined;
    let email: string | undefined;
    
    const maxRetries = 3;
    let lastError: unknown = null;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const result = await supabaseClient.auth.getClaims(token);
        if (!result.error && result.data?.claims) {
          userId = result.data.claims.sub as string;
          email = result.data.claims.email as string;
          break;
        }
        lastError = result.error || new Error("Empty claims");
        logStep(`getClaims attempt ${attempt} failed`, { error: String(lastError) });
      } catch (err) {
        lastError = err;
        logStep(`getClaims attempt ${attempt} network error`, { error: String(err) });
      }
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 300 * attempt));
      }
    }
    
    // Fallback: use getUser() which hits a different endpoint
    if (!userId || !email) {
      logStep("getClaims failed, falling back to getUser");
      try {
        const { data: userData, error: userError } = await supabaseClient.auth.getUser(token);
        if (userError || !userData?.user) {
          const errorMsg = userError?.message || (lastError instanceof Error ? lastError.message : String(lastError));
          throw new Error(`Authentication error: ${errorMsg || 'Invalid token'}`);
        }
        userId = userData.user.id;
        email = userData.user.email;
      } catch (fallbackErr) {
        if ((fallbackErr as Error).message?.startsWith('Authentication error:')) throw fallbackErr;
        const errorMsg = lastError instanceof Error ? lastError.message : String(lastError);
        throw new Error(`Authentication error: ${errorMsg || 'Invalid token'}`);
      }
    }
    
    if (!userId || !email) {
      throw new Error("User not authenticated or email not available");
    }
    logStep("User authenticated", { userId, email });

    // Check if user has admin-granted premium (no stripe_subscription_id but plan_type = 'premium')
    const { data: existingSub } = await supabaseClient
      .from('user_subscriptions')
      .select('plan_type, stripe_subscription_id, expires_at')
      .eq('user_id', userId)
      .single();

    const isAdminGrantedPremium = existingSub && 
      existingSub.plan_type === 'premium' && 
      !existingSub.stripe_subscription_id &&
      (!existingSub.expires_at || new Date(existingSub.expires_at) > new Date());

    logStep("Existing subscription check", { 
      existingSub: existingSub ? { plan_type: existingSub.plan_type, has_stripe_id: !!existingSub.stripe_subscription_id } : null,
      isAdminGrantedPremium 
    });

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
    const customers = await stripe.customers.list({ email: email, limit: 1 });
    
    if (customers.data.length === 0) {
      logStep("No Stripe customer found");
      
      // Return current subscription status from database - DON'T write anything
      // This prevents race conditions where concurrent calls overwrite admin-granted premium
      const isPremium = existingSub?.plan_type === 'premium';
      const isValidPremium = isPremium && (!existingSub?.expires_at || new Date(existingSub.expires_at) > new Date());
      
      logStep("Returning current status", { isPremium, isValidPremium, plan_type: existingSub?.plan_type });
      
      return new Response(JSON.stringify({ 
        subscribed: isValidPremium, 
        plan_type: isValidPremium ? 'premium' : (existingSub?.plan_type || 'free'),
        subscription_end: existingSub?.expires_at || null,
        admin_granted: isValidPremium && !existingSub?.stripe_subscription_id
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    const customerId = customers.data[0].id;
    logStep("Found Stripe customer", { customerId });

    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "active",
      limit: 1,
    });
    
    const hasActiveSub = subscriptions.data.length > 0;
    let subscriptionEnd = null;
    let stripeSubscriptionId = null;

    if (hasActiveSub) {
      const subscription = subscriptions.data[0];
      subscriptionEnd = new Date(subscription.current_period_end * 1000).toISOString();
      stripeSubscriptionId = subscription.id;
      logStep("Active subscription found", { subscriptionId: subscription.id, endDate: subscriptionEnd });

      // Update user_subscriptions table
      await supabaseClient
        .from('user_subscriptions')
        .upsert({
          user_id: userId,
          plan_type: 'premium',
          stripe_customer_id: customerId,
          stripe_subscription_id: stripeSubscriptionId,
          expires_at: subscriptionEnd,
          cancelled_at: null,
        }, { onConflict: 'user_id' });

    } else {
      logStep("No active Stripe subscription found");
      
      // DON'T write 'free' - just return current status from database
      // This prevents race conditions where concurrent calls overwrite admin-granted premium
      const isPremium = existingSub?.plan_type === 'premium';
      const isValidPremium = isPremium && (!existingSub?.expires_at || new Date(existingSub.expires_at) > new Date());
      
      logStep("Returning current status (has Stripe customer)", { isPremium, isValidPremium, plan_type: existingSub?.plan_type });
      
      return new Response(JSON.stringify({
        subscribed: isValidPremium,
        plan_type: isValidPremium ? 'premium' : (existingSub?.plan_type || 'free'),
        subscription_end: existingSub?.expires_at || null,
        admin_granted: isValidPremium && !existingSub?.stripe_subscription_id
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    return new Response(JSON.stringify({
      subscribed: hasActiveSub,
      plan_type: hasActiveSub ? 'premium' : 'free',
      subscription_end: subscriptionEnd,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in check-subscription", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
