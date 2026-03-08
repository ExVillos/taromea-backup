import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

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
    // Get authorization header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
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

    // Create Supabase client with user's auth token
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    // First verify the caller is an admin using their token
    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    const { data: { user: callerUser }, error: userError } = await userClient.auth.getUser();
    
    if (userError || !callerUser) {
      console.error('Auth error:', userError);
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

    // Create service client for admin operations
    const adminClient = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    // Check if caller has admin role
    const { data: roleData, error: roleError } = await userClient
      .from('user_roles')
      .select('role')
      .eq('user_id', callerUser.id)
      .eq('role', 'admin')
      .maybeSingle();

    if (roleError || !roleData) {
      console.error('Role check error:', roleError);
      
      // Log failed access attempt
      await adminClient.from('admin_access_logs').insert({
        admin_user_id: callerUser.id,
        action_type: 'delete_user',
        success: false,
        error_message: 'User is not admin',
        ip_address: ipAddress,
        user_agent: userAgent,
        details: { attempted_action: 'delete_user' }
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

    // Parse request body
    const { userId } = await req.json();

    if (!userId) {
      return new Response(
        JSON.stringify({ 
          error: 'Bad Request',
          code: 'MISSING_USER_ID',
          message: 'userId is required in request body',
          timestamp 
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Prevent self-deletion
    if (userId === callerUser.id) {
      return new Response(
        JSON.stringify({ 
          error: 'Bad Request',
          code: 'SELF_DELETE_FORBIDDEN',
          message: 'Cannot delete your own account',
          timestamp 
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Admin ${callerUser.id} attempting to delete user ${userId}`);

    // Log deletion attempt
    await adminClient.from('admin_access_logs').insert({
      admin_user_id: callerUser.id,
      action_type: 'delete_user',
      target_user_id: userId,
      success: true, // Will be updated if deletion fails
      ip_address: ipAddress,
      user_agent: userAgent,
      details: { status: 'attempted' }
    });

    // Delete user's data in order (respecting foreign key constraints)
    // 1. Delete AI feedback
    const { error: feedbackError } = await adminClient
      .from('ai_feedback')
      .delete()
      .eq('user_id', userId);

    if (feedbackError) {
      console.error('Error deleting ai_feedback:', feedbackError);
    }

    // 2. Delete journal entries
    const { error: journalError } = await adminClient
      .from('journal_entries')
      .delete()
      .eq('user_id', userId);

    if (journalError) {
      console.error('Error deleting journal entries:', journalError);
    }

    // 3. Delete user roles
    const { error: rolesError } = await adminClient
      .from('user_roles')
      .delete()
      .eq('user_id', userId);

    if (rolesError) {
      console.error('Error deleting user roles:', rolesError);
    }

    // 4. Delete profile
    const { error: profileError } = await adminClient
      .from('profiles')
      .delete()
      .eq('user_id', userId);

    if (profileError) {
      console.error('Error deleting profile:', profileError);
    }

    // 5. Delete auth user
    const { error: authDeleteError } = await adminClient.auth.admin.deleteUser(userId);

    if (authDeleteError) {
      console.error('Error deleting auth user:', authDeleteError);
      
      // Check if user was already deleted (user_not_found error)
      // This can happen with double-clicks or if user was already removed
      const isAlreadyDeleted = authDeleteError.message?.toLowerCase().includes('not found') ||
                               (authDeleteError as any).code === 'user_not_found';
      
      if (isAlreadyDeleted) {
        console.log(`User ${userId} was already deleted or doesn't exist`);
        
        // Log as successful since the end result is what we wanted
        await adminClient.from('admin_access_logs').insert({
          admin_user_id: callerUser.id,
          action_type: 'delete_user',
          target_user_id: userId,
          success: true,
          ip_address: ipAddress,
          user_agent: userAgent,
          details: { status: 'already_deleted' }
        });

        return new Response(
          JSON.stringify({ 
            success: true, 
            message: 'User was already deleted',
            deleted_user_id: userId,
            deleted_by: callerUser.id,
            already_deleted: true,
            timestamp 
          }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      // Log failed deletion for other errors
      await adminClient.from('admin_access_logs').insert({
        admin_user_id: callerUser.id,
        action_type: 'delete_user',
        target_user_id: userId,
        success: false,
        error_message: authDeleteError.message,
        ip_address: ipAddress,
        user_agent: userAgent,
        details: { status: 'failed', error: authDeleteError.message }
      });

      return new Response(
        JSON.stringify({ 
          error: 'Internal Server Error',
          code: 'AUTH_DELETE_FAILED',
          message: 'Failed to delete user from authentication system',
          details: authDeleteError.message,
          timestamp 
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Successfully deleted user ${userId}`);

    // Log successful deletion
    await adminClient.from('admin_access_logs').insert({
      admin_user_id: callerUser.id,
      action_type: 'delete_user',
      target_user_id: userId,
      success: true,
      ip_address: ipAddress,
      user_agent: userAgent,
      details: { status: 'completed' }
    });

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'User deleted successfully',
        deleted_user_id: userId,
        deleted_by: callerUser.id,
        timestamp 
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: unknown) {
    console.error('Delete user error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ 
        error: 'Internal Server Error',
        code: 'UNEXPECTED_ERROR',
        message: 'An unexpected error occurred',
        details: errorMessage,
        timestamp 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
