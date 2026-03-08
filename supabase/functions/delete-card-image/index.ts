import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;

    // Get the authorization header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'No authorization header' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Verify user is admin
    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    const { data: { user }, error: userError } = await userClient.auth.getUser();
    if (userError || !user) {
      console.error('Auth error:', userError);
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check if user has admin role
    const { data: roleData, error: roleError } = await userClient
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .single();

    if (roleError || !roleData) {
      console.error('Role check error:', roleError);
      return new Response(
        JSON.stringify({ error: 'Admin access required' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse request body
    const { action, cardDbId, cardId, deckStyleId } = await req.json();
    console.log(`Delete action: ${action}, cardId: ${cardId}, deckStyleId: ${deckStyleId}`);

    // Use service role client for database operations
    const adminClient = createClient(supabaseUrl, supabaseServiceKey);

    if (action === 'delete-single') {
      // Delete single card
      if (!cardDbId || !cardId || !deckStyleId) {
        return new Response(
          JSON.stringify({ error: 'Missing required parameters: cardDbId, cardId, deckStyleId' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Get the image URL first to delete from storage
      const { data: cardData, error: fetchError } = await adminClient
        .from('generated_card_images')
        .select('image_url')
        .eq('id', cardDbId)
        .single();

      if (fetchError) {
        console.error('Error fetching card:', fetchError);
        return new Response(
          JSON.stringify({ error: 'Card not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Delete from database
      const { error: deleteError } = await adminClient
        .from('generated_card_images')
        .delete()
        .eq('id', cardDbId);

      if (deleteError) {
        console.error('Error deleting card from database:', deleteError);
        return new Response(
          JSON.stringify({ error: 'Failed to delete card from database' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Try to delete from storage (extract path from URL)
      if (cardData?.image_url) {
        try {
          const url = new URL(cardData.image_url);
          const pathMatch = url.pathname.match(/\/storage\/v1\/object\/public\/tarot-card-images\/(.+)/);
          if (pathMatch) {
            const storagePath = pathMatch[1];
            console.log(`Deleting from storage: ${storagePath}`);
            
            const { error: storageError } = await adminClient
              .storage
              .from('tarot-card-images')
              .remove([storagePath]);

            if (storageError) {
              console.warn('Storage deletion warning:', storageError);
              // Don't fail the request if storage deletion fails
            }
          }
        } catch (e) {
          console.warn('Could not parse image URL for storage deletion:', e);
        }
      }

      console.log(`Successfully deleted card: ${cardId}`);
      return new Response(
        JSON.stringify({ success: true, deletedCardId: cardId }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );

    } else if (action === 'delete-deck') {
      // Delete all cards for a deck
      if (!deckStyleId) {
        return new Response(
          JSON.stringify({ error: 'Missing required parameter: deckStyleId' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Get all cards for this deck
      const { data: cards, error: fetchError } = await adminClient
        .from('generated_card_images')
        .select('id, card_id, image_url')
        .eq('deck_style_id', deckStyleId);

      if (fetchError) {
        console.error('Error fetching cards:', fetchError);
        return new Response(
          JSON.stringify({ error: 'Failed to fetch cards' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      if (!cards || cards.length === 0) {
        return new Response(
          JSON.stringify({ success: true, deletedCount: 0 }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Collect storage paths
      const storagePaths: string[] = [];
      for (const card of cards) {
        if (card.image_url) {
          try {
            const url = new URL(card.image_url);
            const pathMatch = url.pathname.match(/\/storage\/v1\/object\/public\/tarot-card-images\/(.+)/);
            if (pathMatch) {
              storagePaths.push(pathMatch[1]);
            }
          } catch (e) {
            console.warn('Could not parse image URL:', e);
          }
        }
      }

      // Delete from database
      const { error: deleteError } = await adminClient
        .from('generated_card_images')
        .delete()
        .eq('deck_style_id', deckStyleId);

      if (deleteError) {
        console.error('Error deleting cards from database:', deleteError);
        return new Response(
          JSON.stringify({ error: 'Failed to delete cards from database' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Delete from storage in batches
      if (storagePaths.length > 0) {
        const batchSize = 100;
        for (let i = 0; i < storagePaths.length; i += batchSize) {
          const batch = storagePaths.slice(i, i + batchSize);
          const { error: storageError } = await adminClient
            .storage
            .from('tarot-card-images')
            .remove(batch);

          if (storageError) {
            console.warn('Storage batch deletion warning:', storageError);
          }
        }
      }

      console.log(`Successfully deleted ${cards.length} cards for deck: ${deckStyleId}`);
      return new Response(
        JSON.stringify({ success: true, deletedCount: cards.length }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );

    } else {
      return new Response(
        JSON.stringify({ error: 'Invalid action. Use "delete-single" or "delete-deck"' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
