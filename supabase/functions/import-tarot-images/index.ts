import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Mapping from English card names to card IDs
const nameToIdMap: Record<string, string> = {
  // Major Arcana - various naming conventions
  "fool": "the_fool",
  "the fool": "the_fool",
  "thefool": "the_fool",
  "0 fool": "the_fool",
  "0_fool": "the_fool",
  "00_fool": "the_fool",
  "00 fool": "the_fool",
  
  "magician": "the_magician",
  "the magician": "the_magician",
  "themagician": "the_magician",
  "1 magician": "the_magician",
  "1_magician": "the_magician",
  "01_magician": "the_magician",
  "01 magician": "the_magician",
  
  "high priestess": "the_high_priestess",
  "the high priestess": "the_high_priestess",
  "highpriestess": "the_high_priestess",
  "thehighpriestess": "the_high_priestess",
  "2 high priestess": "the_high_priestess",
  "2_high_priestess": "the_high_priestess",
  "02_high_priestess": "the_high_priestess",
  "02 high priestess": "the_high_priestess",
  
  "empress": "the_empress",
  "the empress": "the_empress",
  "theempress": "the_empress",
  "3 empress": "the_empress",
  "3_empress": "the_empress",
  "03_empress": "the_empress",
  "03 empress": "the_empress",
  
  "emperor": "the_emperor",
  "the emperor": "the_emperor",
  "theemperor": "the_emperor",
  "4 emperor": "the_emperor",
  "4_emperor": "the_emperor",
  "04_emperor": "the_emperor",
  "04 emperor": "the_emperor",
  
  "hierophant": "the_hierophant",
  "the hierophant": "the_hierophant",
  "thehierophant": "the_hierophant",
  "5 hierophant": "the_hierophant",
  "5_hierophant": "the_hierophant",
  "05_hierophant": "the_hierophant",
  "05 hierophant": "the_hierophant",
  
  "lovers": "the_lovers",
  "the lovers": "the_lovers",
  "thelovers": "the_lovers",
  "6 lovers": "the_lovers",
  "6_lovers": "the_lovers",
  "06_lovers": "the_lovers",
  "06 lovers": "the_lovers",
  
  "chariot": "the_chariot",
  "the chariot": "the_chariot",
  "thechariot": "the_chariot",
  "7 chariot": "the_chariot",
  "7_chariot": "the_chariot",
  "07_chariot": "the_chariot",
  "07 chariot": "the_chariot",
  
  "strength": "strength",
  "8 strength": "strength",
  "8_strength": "strength",
  "08_strength": "strength",
  "08 strength": "strength",
  
  "hermit": "the_hermit",
  "the hermit": "the_hermit",
  "thehermit": "the_hermit",
  "9 hermit": "the_hermit",
  "9_hermit": "the_hermit",
  "09_hermit": "the_hermit",
  "09 hermit": "the_hermit",
  
  "wheel of fortune": "wheel_of_fortune",
  "wheeloffortune": "wheel_of_fortune",
  "wheel": "wheel_of_fortune",
  "10 wheel of fortune": "wheel_of_fortune",
  "10_wheel_of_fortune": "wheel_of_fortune",
  "10 wheel": "wheel_of_fortune",
  
  "justice": "justice",
  "11 justice": "justice",
  "11_justice": "justice",
  
  "hanged man": "the_hanged_man",
  "the hanged man": "the_hanged_man",
  "hangedman": "the_hanged_man",
  "thehangedman": "the_hanged_man",
  "12 hanged man": "the_hanged_man",
  "12_hanged_man": "the_hanged_man",
  
  "death": "death",
  "13 death": "death",
  "13_death": "death",
  
  "temperance": "temperance",
  "14 temperance": "temperance",
  "14_temperance": "temperance",
  
  "devil": "the_devil",
  "the devil": "the_devil",
  "thedevil": "the_devil",
  "15 devil": "the_devil",
  "15_devil": "the_devil",
  
  "tower": "the_tower",
  "the tower": "the_tower",
  "thetower": "the_tower",
  "16 tower": "the_tower",
  "16_tower": "the_tower",
  
  "star": "the_star",
  "the star": "the_star",
  "thestar": "the_star",
  "17 star": "the_star",
  "17_star": "the_star",
  
  "moon": "the_moon",
  "the moon": "the_moon",
  "themoon": "the_moon",
  "18 moon": "the_moon",
  "18_moon": "the_moon",
  
  "sun": "the_sun",
  "the sun": "the_sun",
  "thesun": "the_sun",
  "19 sun": "the_sun",
  "19_sun": "the_sun",
  
  "judgement": "judgement",
  "judgment": "judgement",
  "20 judgement": "judgement",
  "20_judgement": "judgement",
  "20 judgment": "judgement",
  
  "world": "the_world",
  "the world": "the_world",
  "theworld": "the_world",
  "21 world": "the_world",
  "21_world": "the_world",
};

// Generate Minor Arcana mappings
const suits = ["wands", "cups", "swords", "pentacles"];
const numbers = [
  { num: 1, names: ["ace"] },
  { num: 2, names: ["two", "2"] },
  { num: 3, names: ["three", "3"] },
  { num: 4, names: ["four", "4"] },
  { num: 5, names: ["five", "5"] },
  { num: 6, names: ["six", "6"] },
  { num: 7, names: ["seven", "7"] },
  { num: 8, names: ["eight", "8"] },
  { num: 9, names: ["nine", "9"] },
  { num: 10, names: ["ten", "10"] },
  { num: 11, names: ["page"] },
  { num: 12, names: ["knight"] },
  { num: 13, names: ["queen"] },
  { num: 14, names: ["king"] },
];

// Add Minor Arcana to the map
for (const suit of suits) {
  for (const { num, names } of numbers) {
    const cardId = `${names[0]}_of_${suit}`;
    
    for (const name of names) {
      // "ace of wands", "aceofwands", "ace_of_wands"
      nameToIdMap[`${name} of ${suit}`] = cardId;
      nameToIdMap[`${name}of${suit}`] = cardId;
      nameToIdMap[`${name}_of_${suit}`] = cardId;
      
      // With number prefix: "1 ace of wands"
      if (num <= 10) {
        nameToIdMap[`${num} ${name} of ${suit}`] = cardId;
        nameToIdMap[`${num}_${name}_of_${suit}`] = cardId;
      }
    }
  }
}

function normalizeFileName(fileName: string): string {
  // Remove file extension
  let name = fileName.replace(/\.(png|jpg|jpeg|webp)$/i, "");
  
  // Convert to lowercase and normalize spaces/underscores
  name = name.toLowerCase().trim();
  
  // Remove common prefixes like numbers at start
  name = name.replace(/^\d+[\s_-]*/, "");
  
  return name;
}

function matchCardId(fileName: string): string | null {
  const normalized = normalizeFileName(fileName);
  
  // Direct match
  if (nameToIdMap[normalized]) {
    return nameToIdMap[normalized];
  }
  
  // Try replacing underscores with spaces
  const withSpaces = normalized.replace(/_/g, " ");
  if (nameToIdMap[withSpaces]) {
    return nameToIdMap[withSpaces];
  }
  
  // Try removing "the " prefix
  const withoutThe = normalized.replace(/^the\s+/, "");
  if (nameToIdMap[withoutThe]) {
    return nameToIdMap[withoutThe];
  }
  
  // Try as-is (might already be a valid card_id)
  const validCardIds = [
    "the_fool", "the_magician", "the_high_priestess", "the_empress", "the_emperor",
    "the_hierophant", "the_lovers", "the_chariot", "strength", "the_hermit",
    "wheel_of_fortune", "justice", "the_hanged_man", "death", "temperance",
    "the_devil", "the_tower", "the_star", "the_moon", "the_sun", "judgement", "the_world"
  ];
  
  // Add Minor Arcana
  for (const suit of suits) {
    for (const { names } of numbers) {
      validCardIds.push(`${names[0]}_of_${suit}`);
    }
  }
  
  const normalizedAsId = normalized.replace(/\s/g, "_");
  if (validCardIds.includes(normalizedAsId)) {
    return normalizedAsId;
  }
  
  return null;
}

// Authenticate request and verify admin role
async function authenticateAdmin(req: Request): Promise<{ success: boolean; error?: string; userId?: string }> {
  const authHeader = req.headers.get('Authorization');
  
  if (!authHeader?.startsWith('Bearer ')) {
    console.log("No authorization header provided");
    return { success: false, error: 'Unauthorized - No token provided' };
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;

  // Create client with user's auth token
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } }
  });

  const token = authHeader.replace('Bearer ', '');
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);

  if (claimsError || !claimsData?.claims) {
    console.log("Invalid token:", claimsError?.message);
    return { success: false, error: 'Unauthorized - Invalid token' };
  }

  const userId = claimsData.claims.sub;
  console.log(`Authenticated user: ${userId}`);

  // Check if user has admin role using the user's auth context
  const { data: roleData, error: roleError } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', userId)
    .eq('role', 'admin')
    .maybeSingle();

  if (roleError) {
    console.log("Error checking admin role:", roleError.message);
    return { success: false, error: 'Error verifying admin access' };
  }

  if (!roleData) {
    console.log(`User ${userId} is not an admin`);
    return { success: false, error: 'Forbidden - Admin access required' };
  }

  console.log(`Admin access verified for user: ${userId}`);
  return { success: true, userId };
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authenticate and verify admin role
    const authResult = await authenticateAdmin(req);
    if (!authResult.success) {
      const status = authResult.error?.includes('Forbidden') ? 403 : 401;
      return new Response(
        JSON.stringify({ error: authResult.error }),
        { status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { action, fileName, imageBase64, deckStyleId } = await req.json();

    // Action: match - return card ID for a file name
    if (action === "match") {
      const cardId = matchCardId(fileName);
      console.log(`Admin ${authResult.userId} matching file: ${fileName} -> ${cardId}`);
      return new Response(
        JSON.stringify({ fileName, cardId, matched: !!cardId }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Action: match-batch - match multiple file names
    if (action === "match-batch") {
      const { fileNames } = await req.json();
      const results = (fileNames as string[]).map(fn => ({
        fileName: fn,
        cardId: matchCardId(fn),
        matched: !!matchCardId(fn)
      }));
      console.log(`Admin ${authResult.userId} batch matching ${(fileNames as string[]).length} files`);
      return new Response(
        JSON.stringify({ results }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Action: import - upload image to storage and save record
    if (action === "import") {
      if (!fileName || !imageBase64 || !deckStyleId) {
        return new Response(
          JSON.stringify({ error: "Missing required fields: fileName, imageBase64, deckStyleId" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const cardId = matchCardId(fileName);
      if (!cardId) {
        return new Response(
          JSON.stringify({ error: `Could not match file name "${fileName}" to any card` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Decode base64 image
      const imageData = Uint8Array.from(atob(imageBase64), c => c.charCodeAt(0));
      
      // Upload to storage
      const storagePath = `${deckStyleId}/${cardId}.png`;
      const { error: uploadError } = await supabase.storage
        .from("tarot-card-images")
        .upload(storagePath, imageData, {
          contentType: "image/png",
          upsert: true
        });

      if (uploadError) {
        console.error("Upload error:", uploadError);
        return new Response(
          JSON.stringify({ error: `Failed to upload image: ${uploadError.message}` }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from("tarot-card-images")
        .getPublicUrl(storagePath);

      const imageUrl = urlData.publicUrl;

      // Upsert record in database
      const { error: dbError } = await supabase
        .from("generated_card_images")
        .upsert({
          deck_style_id: deckStyleId,
          card_id: cardId,
          image_url: imageUrl,
          generation_prompt: `Imported from file: ${fileName}`
        }, {
          onConflict: "deck_style_id,card_id"
        });

      if (dbError) {
        console.error("Database error:", dbError);
        return new Response(
          JSON.stringify({ error: `Failed to save record: ${dbError.message}` }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      console.log(`Admin ${authResult.userId} successfully imported ${fileName} as ${cardId} for deck ${deckStyleId}`);

      return new Response(
        JSON.stringify({ 
          success: true, 
          cardId, 
          imageUrl,
          message: `Imported ${fileName} as ${cardId}`
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Invalid action. Use 'match', 'match-batch', or 'import'" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error in import-tarot-images:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
