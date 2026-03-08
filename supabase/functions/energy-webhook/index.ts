import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, stripe-signature",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
    apiVersion: "2025-08-27.basil",
  });

  const supabaseAdmin = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  );

  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      console.error("No stripe signature found");
      return new Response(
        JSON.stringify({ error: "No signature" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get webhook secret - you'll need to add this to secrets
    const webhookSecret = Deno.env.get("STRIPE_ENERGY_WEBHOOK_SECRET");
    
    let event: Stripe.Event;
    
    if (webhookSecret) {
      try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      } catch (err) {
        console.error("Webhook signature verification failed:", err);
        return new Response(
          JSON.stringify({ error: "Invalid signature" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    } else {
      // For development without webhook secret
      event = JSON.parse(body);
      console.warn("Warning: Processing webhook without signature verification");
    }

    console.log(`Processing event: ${event.type}`);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      
      if (session.payment_status === "paid" && session.metadata) {
        const userId = session.metadata.user_id;
        const packId = session.metadata.pack_id;
        const points = parseInt(session.metadata.points || "0", 10);

        if (!userId || !points) {
          console.error("Missing user_id or points in metadata");
          return new Response(
            JSON.stringify({ error: "Invalid metadata" }),
            { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }

        console.log(`Adding ${points} bonus points to user ${userId}`);

        // Get current user energy
        const { data: energyData, error: fetchError } = await supabaseAdmin
          .from("user_energy")
          .select("*")
          .eq("user_id", userId)
          .single();

        if (fetchError && fetchError.code === "PGRST116") {
          // No record exists, create one with bonus points
          const { error: insertError } = await supabaseAdmin
            .from("user_energy")
            .insert({
              user_id: userId,
              daily_points: 5,
              bonus_points: points,
              last_reset_date: new Date().toISOString().split("T")[0],
            });

          if (insertError) {
            console.error("Error creating energy record:", insertError);
            throw insertError;
          }
        } else if (energyData) {
          // Update existing record
          const newBonusPoints = (energyData.bonus_points || 0) + points;
          
          const { error: updateError } = await supabaseAdmin
            .from("user_energy")
            .update({ bonus_points: newBonusPoints })
            .eq("id", energyData.id);

          if (updateError) {
            console.error("Error updating energy:", updateError);
            throw updateError;
          }
        }

        // Log the transaction
        const { error: transactionError } = await supabaseAdmin
          .from("energy_transactions")
          .insert({
            user_id: userId,
            type: "purchase",
            points_change: points,
            balance_after: (energyData?.daily_points || 5) + (energyData?.bonus_points || 0) + points,
            metadata: {
              stripe_session_id: session.id,
              pack_id: packId,
              amount_paid: session.amount_total,
            },
          });

        if (transactionError) {
          console.error("Error logging transaction:", transactionError);
        }

        console.log(`Successfully added ${points} points to user ${userId}`);
      }
    }

    return new Response(
      JSON.stringify({ received: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Webhook error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
