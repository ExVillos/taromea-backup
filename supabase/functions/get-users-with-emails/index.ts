import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const timestamp = new Date().toISOString();
  const ipAddress = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
  const userAgent = req.headers.get('user-agent') || 'unknown';

  try {
    console.log('get-users-with-emails: Starting request');
    
    // Get the authorization header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      console.error('get-users-with-emails: No authorization header');
      return new Response(
        JSON.stringify({ 
          error: 'Unauthorized',
          code: 'AUTH_REQUIRED',
          message: 'Valid authorization token is required',
          timestamp 
        }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create Supabase client with user's token to verify they're authenticated
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabaseUser = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    // Get the authenticated user
    const { data: { user }, error: userError } = await supabaseUser.auth.getUser();
    if (userError || !user) {
      console.error('get-users-with-emails: Auth error:', userError);
      return new Response(
        JSON.stringify({ 
          error: 'Unauthorized',
          code: 'INVALID_TOKEN',
          message: 'Invalid or expired authentication token',
          timestamp 
        }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('get-users-with-emails: User authenticated:', user.id);

    // Create admin client to check roles and get users
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // Check if user has admin role
    const { data: roleData, error: roleError } = await supabaseAdmin
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .single();

    if (roleError || !roleData) {
      console.error('get-users-with-emails: User is not admin');
      
      // Log failed access attempt
      await supabaseAdmin.from('admin_access_logs').insert({
        admin_user_id: user.id,
        action_type: 'view_users_with_emails',
        success: false,
        error_message: 'User is not admin',
        ip_address: ipAddress,
        user_agent: userAgent,
        details: { attempted_action: 'list_users' }
      });

      return new Response(
        JSON.stringify({ 
          error: 'Forbidden',
          code: 'ADMIN_REQUIRED',
          message: 'This action requires administrator privileges',
          timestamp 
        }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('get-users-with-emails: Admin verified');

    // Get all auth users with their emails
    const { data: { users: authUsers }, error: authError } = await supabaseAdmin.auth.admin.listUsers();
    
    if (authError) {
      console.error('get-users-with-emails: Error fetching auth users:', authError);
      return new Response(
        JSON.stringify({ 
          error: 'Internal Server Error',
          code: 'FETCH_USERS_FAILED',
          message: 'Failed to fetch users from authentication system',
          timestamp 
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('get-users-with-emails: Fetched', authUsers?.length || 0, 'auth users');

    // Get all profiles
    const { data: profiles, error: profilesError } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (profilesError) {
      console.error('get-users-with-emails: Error fetching profiles:', profilesError);
      return new Response(
        JSON.stringify({ 
          error: 'Internal Server Error',
          code: 'FETCH_PROFILES_FAILED',
          message: 'Failed to fetch user profiles',
          timestamp 
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get all roles
    const { data: roles, error: rolesError } = await supabaseAdmin
      .from('user_roles')
      .select('*');

    if (rolesError) {
      console.error('get-users-with-emails: Error fetching roles:', rolesError);
    }

    // Get all subscriptions
    const { data: subscriptions, error: subscriptionsError } = await supabaseAdmin
      .from('user_subscriptions')
      .select('*');

    if (subscriptionsError) {
      console.error('get-users-with-emails: Error fetching subscriptions:', subscriptionsError);
    }

    // Get journal entry counts per user
    const { data: journalCounts, error: journalError } = await supabaseAdmin
      .from('journal_entries')
      .select('user_id');

    if (journalError) {
      console.error('get-users-with-emails: Error fetching journal counts:', journalError);
    }

    // Count entries per user
    const countsByUser: Record<string, number> = {};
    journalCounts?.forEach(entry => {
      countsByUser[entry.user_id] = (countsByUser[entry.user_id] || 0) + 1;
    });

    // Create a map of user_id to email from auth users
    const emailMap: Record<string, string> = {};
    authUsers?.forEach(authUser => {
      emailMap[authUser.id] = authUser.email || '';
    });

    // Create a map of user_id to subscription
    const subscriptionMap: Record<string, any> = {};
    subscriptions?.forEach(sub => {
      subscriptionMap[sub.user_id] = {
        plan_type: sub.plan_type,
        expires_at: sub.expires_at,
        started_at: sub.started_at,
        cancelled_at: sub.cancelled_at,
        stripe_subscription_id: sub.stripe_subscription_id
      };
    });

    // Combine all data
    const usersWithData = (profiles || []).map(profile => ({
      ...profile,
      email: emailMap[profile.user_id] || null,
      roles: (roles || []).filter(r => r.user_id === profile.user_id),
      journalCount: countsByUser[profile.user_id] || 0,
      subscription: subscriptionMap[profile.user_id] || { plan_type: 'free', expires_at: null }
    }));

    // Log successful access
    const { error: logError } = await supabaseAdmin.from('admin_access_logs').insert({
      admin_user_id: user.id,
      action_type: 'view_users_with_emails',
      success: true,
      ip_address: ipAddress,
      user_agent: userAgent,
      details: { 
        users_count: usersWithData.length,
        emails_fetched: usersWithData.filter(u => u.email).length
      }
    });

    if (logError) {
      console.warn('get-users-with-emails: Failed to log access:', logError);
    }

    console.log('get-users-with-emails: Returning', usersWithData.length, 'users with data');

    return new Response(
      JSON.stringify({ 
        users: usersWithData,
        requested_by: user.id,
        timestamp,
        total_count: usersWithData.length
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('get-users-with-emails: Unexpected error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal Server Error',
        code: 'UNEXPECTED_ERROR',
        message: 'An unexpected error occurred',
        timestamp 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
