import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Input validation limits
const MAX_SUBJECT_LENGTH = 200;
const MAX_CONTENT_LENGTH = 10000;
const MAX_BROADCASTS_PER_HOUR = 5;

// Sanitize input string
function sanitizeInput(input: unknown, maxLength: number): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/[\x00-\x09\x0B\x0C\x0E-\x1F\x7F]/g, '') // Remove control characters but keep \n (0x0A) and \r (0x0D)
    .substring(0, maxLength)
    .trim();
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Authorization header required' }), {
        status: 401, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Create user-scoped client to verify the caller
    const supabaseUser = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    // Verify the user
    const { data: { user }, error: authError } = await supabaseUser.auth.getUser();
    if (authError || !user) {
      console.error('Auth error:', authError);
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log(`Broadcast message request from user: ${user.id}`);

    // Create admin client for privileged operations
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Check if caller has admin role
    const { data: adminRole, error: roleError } = await supabaseAdmin
      .from('user_roles')
      .select('id')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .single();

    if (roleError || !adminRole) {
      console.error('Not an admin:', roleError);
      return new Response(JSON.stringify({ error: 'Admin role required' }), {
        status: 403, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Rate limiting: Check recent broadcasts from this admin
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count: recentBroadcasts } = await supabaseAdmin
      .from('user_messages')
      .select('id', { count: 'exact', head: true })
      .eq('sender_id', user.id)
      .eq('recipient_type', 'system')
      .gte('created_at', oneHourAgo);

    if (recentBroadcasts && recentBroadcasts >= MAX_BROADCASTS_PER_HOUR) {
      console.warn(`Rate limit exceeded for admin ${user.id}: ${recentBroadcasts} broadcasts in last hour`);
      return new Response(JSON.stringify({ 
        error: `Rate limit exceeded. Maximum ${MAX_BROADCASTS_PER_HOUR} broadcasts per hour.` 
      }), {
        status: 429, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Parse and validate request body
    const rawBody = await req.json();
    const subject = sanitizeInput(rawBody.subject, MAX_SUBJECT_LENGTH);
    const content = sanitizeInput(rawBody.content, MAX_CONTENT_LENGTH);
    
    if (!subject || subject.length < 3) {
      return new Response(JSON.stringify({ error: 'Subject must be at least 3 characters' }), {
        status: 400, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (!content || content.length < 10) {
      return new Response(JSON.stringify({ error: 'Content must be at least 10 characters' }), {
        status: 400, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    console.log(`Broadcasting message with subject: "${subject}" (${content.length} chars)`);

    // Get all active users except the sender (including their language preference)
    const { data: allUsers, error: usersError } = await supabaseAdmin
      .from('profiles')
      .select('user_id, preferred_language')
      .neq('user_id', user.id);

    if (usersError) {
      console.error('Error fetching users:', usersError);
      throw usersError;
    }

    // Get permanently blocked users (those with expires_at = null)
    const { data: blockedUsers } = await supabaseAdmin
      .from('blocked_users')
      .select('blocked_user_id')
      .is('expires_at', null);

    const blockedIds = new Set((blockedUsers || []).map(b => b.blocked_user_id));
    
    // Filter out blocked users
    const recipients = (allUsers || []).filter(u => !blockedIds.has(u.user_id));

    console.log(`Sending to ${recipients.length} recipients (${allUsers?.length || 0} total, ${blockedIds.size} blocked)`);

    if (recipients.length === 0) {
      return new Response(JSON.stringify({ 
        success: true, 
        sent: 0, 
        total: allUsers?.length || 0 
      }), { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      });
    }

    // Prepare messages for batch insert - use 'system' type for broadcast messages
    const messages = recipients.map(r => ({
      sender_id: user.id,
      recipient_id: r.user_id,
      recipient_type: 'system',
      subject,
      content,
      is_read: false
    }));

    // Batch insert messages
    const { error: msgError } = await supabaseAdmin
      .from('user_messages')
      .insert(messages);

    if (msgError) {
      console.error('Error inserting messages:', msgError);
      throw msgError;
    }

    console.log(`Inserted ${messages.length} messages`);

    // Broadcast notification translations
    const broadcastTranslations: Record<string, { title: string; sender: string }> = {
      pl: { title: 'Wiadomość od Administracji', sender: 'Administracja' },
      en: { title: 'Message from Administration', sender: 'Administration' },
      de: { title: 'Nachricht von der Administration', sender: 'Administration' },
      nl: { title: 'Bericht van Administratie', sender: 'Administratie' },
      ru: { title: 'Сообщение от Администрации', sender: 'Администрация' },
      uk: { title: 'Повідомлення від Адміністрації', sender: 'Адміністрація' },
      pt: { title: 'Mensagem da Administração', sender: 'Administração' },
      it: { title: 'Messaggio dall\'Amministrazione', sender: 'Amministrazione' },
      es: { title: 'Mensaje de la Administración', sender: 'Administración' },
      fr: { title: 'Message de l\'Administration', sender: 'Administration' },
      sv: { title: 'Meddelande från Administrationen', sender: 'Administration' },
      no: { title: 'Melding fra Administrasjonen', sender: 'Administrasjon' },
    };

    // Prepare notifications for batch insert with localized titles
    const notifications = recipients.map(r => {
      const lang = r.preferred_language || 'pl';
      const t = broadcastTranslations[lang] || broadcastTranslations.pl;
      return {
        user_id: r.user_id,
        type: 'new_message',
        title: t.title,
        description: subject,
        metadata: { 
          sender_id: user.id, 
          sender_name: t.sender,
          is_broadcast: true 
        }
      };
    });

    // Batch insert notifications
    const { error: notifError } = await supabaseAdmin
      .from('user_notifications')
      .insert(notifications);

    if (notifError) {
      console.error('Error inserting notifications:', notifError);
      // Don't throw - messages were sent successfully
    }

    console.log(`Broadcast complete: sent ${recipients.length} messages`);

    return new Response(JSON.stringify({
      success: true,
      sent: recipients.length,
      total: allUsers?.length || 0
    }), { 
      status: 200, 
      headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
    });

  } catch (error) {
    console.error('Broadcast error:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Internal server error' 
    }), {
      status: 500, 
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
