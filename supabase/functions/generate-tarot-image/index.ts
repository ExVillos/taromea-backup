import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Original deck style prompts - completely reimagined to avoid copyright
// Each style is inspired by artistic movements rather than specific decks
const deckStylePrompts: Record<string, string> = {
  "classic-golden": 
    `Classic Golden Era tarot style. Medieval European art with bright, vibrant colors. 
    Golden yellow sky backgrounds with fluffy white clouds. Figures in flowing medieval robes - deep blues, rich reds, and royal purples.
    Cream parchment-like card backgrounds with clear black outlines. 
    Symbolic elements: roses for passion, lilies for purity, stars for guidance, moons for intuition.
    Stained glass window aesthetic with bold, flat colors and strong outlines.
    Art Nouveau influence with decorative borders featuring organic vine patterns.`,
   
  "soft-renaissance":
    `Soft Renaissance watercolor tarot style. Gentle, pastel color palette with warm undertones.
    Muted tones - soft lavenders, warm honey golds, gentle sky blues, peachy pinks.
    Smooth gradients and harmonious color transitions like sunset skies.
    Figures have serene expressions with soft, diffused lighting.
    Romantic Pre-Raphaelite influence with flowing fabrics and natural poses.
    Dreamy atmosphere with subtle texture like aged watercolor paper.`,
  
  "cosmic-esoteric":
    `Cosmic Esoteric Art Deco tarot style. Egyptian mysticism meets 1920s geometric design.
    Psychedelic, intense colors - deep cosmic purples, electric turquoise, brilliant gold, scarlet red.
    Sacred geometry patterns - circles, triangles, Eye of Providence, radiating lines.
    Abstract, surrealist quality with impossible perspectives and cosmic backgrounds.
    Stars, nebulae, and celestial bodies as backgrounds.
    Sharp geometric shapes contrasting with organic flowing forms.
    Metallic gold accents with jewel-tone color fields.`,
  
  "urban-mystic":
    `Contemporary Urban Mystic tarot style. Modern diverse figures in urban settings.
    Clean graphic novel aesthetic with bold outlines and flat color areas.
    Color palette: coral pink, warm peach, turquoise accents, dusty rose, golden yellow.
    Fashionable contemporary clothing, modern hairstyles, diverse representation.
    City skylines, cozy apartments, coffee shops as backgrounds.
    Digital art clean lines with soft gradients.
    Inclusive, feminist, empowering imagery. Smartphones and modern objects.`,
  
  "ethereal-watercolor":
    `Ethereal Spiritual Watercolor tarot style. Loose, flowing watercolor technique.
    Dreamy, mystical portraits with soft diffused backgrounds.
    Warm oranges, rich golds, deep teals contrasting with cream and white.
    Contemporary bohemian figures often with closed eyes in meditation.
    Light emanating from figures like inner glow or aura.
    Splashes and drips of watercolor creating organic textures.
    Soft focus backgrounds with occasional botanical elements.`,
  
  "modern-minimal":
    `Modern Minimalist Elegant tarot style. Clean, contemporary line art.
    Extremely limited palette - primarily black, white, and muted gold accents.
    Geometric, streamlined figures with essential details only.
    Lots of negative space and clean backgrounds.
    Simple icons and symbols rather than detailed illustrations.
    Thin precise linework with occasional gold foil accent areas.
    Scandinavian design influence - functional, beautiful, understated.`,
  
  "nature-spirit":
    `Nature Spirit Ink Art tarot style. High contrast black and white with rare color accents.
    Animals and nature imagery - wolves, snakes, birds, deer, moths, trees.
    Geometric radiating lines creating mystical sun rays and energy.
    Minimalist but emotionally intense. Deep shadows and stark whites.
    Occasional pops of color - blood red, forest green, metallic gold.
    Ink wash textures and precise hatching patterns.
    Mystical forest and wilderness settings.`
};

// Complete Major Arcana visual descriptions (public domain tarot symbolism)
const cardVisuals: Record<string, string> = {
  "the_fool": "A young traveler at the edge of a cliff, about to step into the unknown with joy and wonder. Looking up at the bright sky with complete trust. A small white dog companion at their feet, warning or encouraging. Carrying a small bindle (stick with bag). White rose or flower in hand symbolizing purity. Majestic mountains in distant background. Sun shining brightly. Number 0 or XXII.",
  
  "the_magician": "A powerful figure standing at a wooden table displaying four elements - a wooden wand, golden cup, silver sword, and pentacle coin. One arm raised pointing to sky, other hand pointing to earth - 'As above, so below'. Infinity symbol (lemniscate) floating above head. Red outer robe over white inner garment. Garden of red roses and white lilies surrounding. Number I.",
  
  "the_high_priestess": "A serene woman seated on a throne between two pillars - one black (B), one white (J). Crescent moon at her feet. Flowing blue robes like water. A scroll or book partially hidden labeled TORA. A veil decorated with pomegranates hangs behind her. Crown or headdress with lunar symbols. Equal-armed cross on chest. Number II.",
  
  "the_empress": "A beautiful woman on an ornate cushioned throne in a lush abundant garden. Crown of twelve stars. Elegant scepter in one hand. Heart-shaped shield with Venus symbol. Golden wheat at her feet. Waterfall and forest behind. Flowing luxurious robes with pomegranate patterns. Pregnant or nurturing energy. Number III.",
  
  "the_emperor": "A stern authoritative figure on a stone throne carved with ram heads. Red robes of power. Crown of authority. Ankh scepter in one hand, golden orb in other. Barren mountains behind showing conquered nature. Visible armor beneath robes. Long grey or white beard. Seated facing forward with commanding presence. Number IV.",
  
  "the_hierophant": "A religious or spiritual teacher seated between two grey pillars. Triple-tiered crown or papal tiara. Rich red vestments over white. Right hand raised in blessing gesture (two fingers up). Two acolytes or students kneeling before. Two crossed keys at feet. Stone cathedral interior. Number V.",
  
  "the_lovers": "A divine angel with radiant wings blessing from clouds above. Below, two figures in elegant robes stand in a paradise garden. Lush tree with fruit on one side, tree with flames on other. Radiant sun shining down. Mountains in distance. A snake may coil in one tree. Divine love and choice represented. Number VI.",
  
  "the_chariot": "A triumphant warrior-king standing in an ornate chariot. Two sphinxes or horses pulling the chariot - one black, one white, facing different directions but moving forward. City or castle in background. Starry canopy over the chariot. Crown with star. Armor decorated with moons and stars. Wand or scepter held upright. Number VII.",
  
  "strength": "A gentle figure (often female) calmly and lovingly closing or opening the jaws of a powerful lion. Both show complete trust. Infinity symbol (lemniscate) above the figure's head. White flowing robe. Chain of flowers or garland. Serene mountain landscape background. Complete gentleness overcoming raw power. Number VIII or XI.",
  
  "the_hermit": "An ancient wise figure in grey hooded robes standing alone on a snow-covered mountain peak. Holding a lantern high with a six-pointed star shining within. A tall wooden staff in the other hand. Looking downward in contemplation. Isolated, elevated position. Night sky or dawn. Seeker of truth and inner wisdom. Number IX.",
  
  "wheel_of_fortune": "A great wheel floating in blue sky with clouds. Symbols of alchemy or Hebrew letters around the wheel. Sphinx sitting atop the wheel holding a sword. Serpent descending one side. Anubis or jackal-headed figure ascending other side. Four winged creatures in corners: angel (Aquarius), eagle (Scorpio), lion (Leo), bull (Taurus). Constant change and cycles. Number X.",
  
  "justice": "A crowned figure seated between two pillars on a stone throne. Rich red robes. Balanced golden scales held in left hand. Double-edged upright sword in right hand. Purple curtain or veil behind. Direct, piercing gaze forward. Perfect symmetry in composition. Truth and consequence. Number XI or VIII.",
  
  "the_hanged_man": "A figure hanging upside down from a living T-shaped tree or wooden beam, suspended by one foot. Other leg crossed behind the bound one, forming a figure-4. Arms behind back or forming triangle. Bright halo or glow around the head. Peaceful, meditative expression despite position. Tree has green leaves. Voluntary sacrifice and new perspective. Number XII.",
  
  "death": "A skeleton knight in black armor riding a pale white horse. Carrying a black banner with a white five-petaled rose. The horse walks calmly forward. Before them, figures of all ranks - king, child, maiden. Sun rising between two towers in background. Transformation, not ending - rebirth imagery. White rose symbolizes purity and immortality. Number XIII.",
  
  "temperance": "A majestic angel with large colorful wings standing with one foot in water, one on land. Pouring luminous liquid between two cups in an impossible flow. Sun on the horizon casting golden light. Irises or flowers growing nearby. A path leading to distant mountains with a glowing crown. Triangle symbol on the angel's robe. Balance and alchemy. Number XIV.",
  
  "the_devil": "A mystical satyr or Pan-like figure seated on a dark throne or pedestal. Torch or flame in one hand, raised. Bat wings spread wide. Two smaller figures below - a male and female - with loose chains around necks that they could remove. Chains of materialism and addiction. Dark cave or underground setting with warm firelight. Inverted pentagram may appear. Number XV.",
  
  "the_tower": "A tall stone tower on a rocky cliff struck by a powerful lightning bolt from dark storm clouds. The crown or top of the tower is exploding off. Flames burst from windows. Two figures falling from the tower. Rain pouring down. Dramatic night sky. 22 flames or yod shapes falling. Sudden revelation and necessary destruction of false structures. Number XVI.",
  
  "the_star": "A serene figure kneeling at the edge of a tranquil pool under a brilliant night sky. Pouring water from two jugs - one into the pool, one onto the land where it splits into five streams. One large eight-pointed star dominates the sky, seven smaller stars surround it. Nude or lightly draped. Ibis bird in a tree. Green fertile landscape. Hope renewed. Number XVII.",
  
  "the_moon": "A full luminous moon with a mysterious face between two stone towers. The moon drips dew drops. A winding path leads from a pool into distant mountains. A wolf or wild dog and a domestic dog howl at the moon. A crayfish or lobster emerges from the water. Night scene with uncertain shadows. Illusion, intuition, and the subconscious. Number XVIII.",
  
  "the_sun": "A brilliant radiating sun with a human face filling the sky. A joyful child (or two children) riding a white horse or playing freely. Red banner or flag waving. Tall sunflowers growing against a stone wall. Bright blue sky. Pure happiness, vitality, and success. The most positive card. Vibrant yellow and orange colors dominating. Number XIX.",
  
  "judgement": "A great angel (Gabriel) emerging from clouds, blowing a long trumpet with a cross-marked banner. Below, people of all ages rise from coffin-shaped graves, arms raised in joy. Mountains or ocean in background. Resurrection and spiritual awakening. Divine calling heard. Family groups rising together. Golden trumpet sound waves. Number XX.",
  
  "the_world": "A dancing figure (often female) wrapped only in a flowing purple scarf, floating within a large oval laurel wreath. Two batons or wands in hands. The four corners show the same winged creatures as Wheel of Fortune: angel, eagle, lion, bull. Red ribbons tie the wreath at top and bottom. Completion of the journey, wholeness achieved. Number XXI."
};

// Complete Minor Arcana visual descriptions for all 56 cards
const minorArcanaVisuals: Record<string, string> = {
  // === WANDS (Fire - Creativity, Passion, Action) ===
  "ace_of_wands": "A powerful hand emerging from a grey cloud grasps a single living wooden wand or staff sprouting green leaves. The wand points upward with energy. Background shows a green fertile landscape with a castle on distant hill. Yod-shaped leaves fall from the wand. New creative energy and inspiration beginning.",
  
  "two_of_wands": "A wealthy figure in red robes stands on a castle battlement holding a globe in one hand and a tall wand in other. A second wand is fixed to the wall beside them. They gaze out over vast ocean and mountains, contemplating future ventures. Planning and personal power.",
  
  "three_of_wands": "A figure from behind stands on a cliff watching three merchant ships sail across golden ocean. Three tall wands planted beside them. The figure wears a cloak with patterns. Expansion of endeavors, waiting for ships to come in. Established strength.",
  
  "four_of_wands": "A joyful celebration scene with four wands creating a canopy decorated with flower garlands and fruits. Two figures (often women) raise bouquets in celebration. A castle or great house in background. Harvest celebration, homecoming, community joy.",
  
  "five_of_wands": "Five young people each wielding wooden wands in chaotic mock battle or competition. They seem more playful than violent, testing each other. Green ground, blue sky. Conflict, competition, but also creative collaboration through challenge.",
  
  "six_of_wands": "A victorious figure on a decorated white horse leads a procession. They hold a wand with laurel wreath attached. Five other wands with green leaves surround them. Crowd celebrating below. Public recognition, triumph, leadership acknowledged.",
  
  "seven_of_wands": "A young person on higher ground defends their position with one wand against six wands attacking from below. They wear mismatched shoes (one boot, one sandal). Defensive posture but determined. Standing your ground, courage under fire.",
  
  "eight_of_wands": "Eight wooden wands fly diagonally through clear blue sky over a river and green landscape. No human figures. Pure motion and swift action. Communication, travel, rapid development, things set in motion.",
  
  "nine_of_wands": "A weary but determined figure with bandaged head stands on guard, gripping one wand while eight more stand behind like a fence. Vigilance after battle. Resilience, persistence, guarding what was gained.",
  
  "ten_of_wands": "A figure struggles to carry a heavy bundle of ten long wands toward a distant town. Their face is hidden by the burden. Back bent with effort. Overwhelming responsibility, carrying too much, near the goal.",
  
  "page_of_wands": "A youthful figure in yellow-orange clothing holds a tall wand with both hands, gazing at it with fascination. Desert landscape with pyramids in background. Decorated tunic with salamanders. Explorer of ideas, enthusiastic beginner, messenger.",
  
  "knight_of_wands": "An armored knight on a rearing golden-brown horse charges forward, wand held high and ready. Plumes on helmet, salamanders on yellow surcoat. Desert and pyramids in background. Adventure, passion, impulsive action.",
  
  "queen_of_wands": "A confident queen sits on a throne decorated with lions and sunflowers. She holds a wand in one hand, sunflower in other. Black cat sits at her feet. Yellow robe, warm colors. Charisma, courage, determined and warm leadership.",
  
  "king_of_wands": "A king sits on a throne with lion and salamander carvings. Green robe with salamander patterns over orange. A wand in one hand, the other rests on throne arm. A salamander at his feet. Visionary leadership, entrepreneurial spirit.",

  // === CUPS (Water - Emotions, Relationships, Intuition) ===
  "ace_of_cups": "A radiant hand emerges from clouds offering a golden chalice overflowing with five streams of water. A dove descends placing a communion wafer marked with a cross into the cup. Water lilies float on the lake below. Divine love, emotional new beginning, spiritual gift.",
  
  "two_of_cups": "Two figures (male and female) face each other, each holding a golden cup, pledging to each other. Above them floats a caduceus with a winged lion head. Red roof of house behind. Partnership, union, balanced relationship.",
  
  "three_of_cups": "Three joyful women in flowing colored dresses dance in a circle, raising golden cups high. Pumpkins, grapes, and harvest fruits at their feet. Celebration, friendship, community, creative collaboration.",
  
  "four_of_cups": "A young person sits cross-legged under a tree, arms folded, looking bored or contemplative. Three cups stand on grass before them. A fourth cup is offered by a mysterious hand emerging from a cloud, but they don't notice. Apathy, missed opportunity, meditation.",
  
  "five_of_cups": "A cloaked figure in black stands with bowed head. Three cups are spilled on the ground before them, red liquid pooling. Behind them, two cups still stand upright. A bridge leads to a castle across a river. Grief, regret, but hope remains.",
  
  "six_of_cups": "In an old village or castle courtyard, a child offers a cup filled with white flowers to another smaller child. Six cups filled with white star-flowers arranged around them. Nostalgia, innocence, childhood memories, simple pleasures.",
  
  "seven_of_cups": "A silhouetted figure faces seven cups floating in clouds, each containing different visions: a face, a veiled figure, a snake, a castle, jewels, a laurel wreath, a dragon. Fantasy, illusion, too many choices, imagination.",
  
  "eight_of_cups": "A cloaked figure with walking staff turns away from eight stacked cups (5 over 3) and walks toward barren mountains under an eclipsed moon. Leaving behind what no longer serves, spiritual journey, moving on.",
  
  "nine_of_cups": "A well-fed, content figure sits on a wooden bench, arms crossed in satisfaction. Behind them on a curved blue-draped shelf stand nine golden cups arranged in an arc. The wish card - emotional satisfaction, contentment, fulfilled desires.",
  
  "ten_of_cups": "A happy couple with arms raised stand beneath a rainbow arc of ten cups. Two children dance and play beside them. A charming cottage and fertile landscape. Perfect family harmony, lasting happiness, emotional fulfillment.",
  
  "page_of_cups": "A youthful figure in elaborate tunic decorated with lotus flowers stands by the sea. They look with surprise at a fish emerging from the golden cup they hold. Creative messenger, dreamy youth, unexpected news.",
  
  "knight_of_cups": "A knight in full armor rides a calm white horse at walking pace. He holds a golden cup carefully as if bearing a gift. Winged helmet, river flowing nearby. Romantic proposal, following the heart, artistic pursuit.",
  
  "queen_of_cups": "A beautiful queen sits on an ornate throne decorated with sea nymphs, at the edge of water. She gazes deeply into an elaborate covered cup she holds. Intuitive, compassionate, emotionally intelligent ruler.",
  
  "king_of_cups": "A king sits on a stone throne floating on turbulent ocean waves. He holds a cup in one hand, scepter in other. He remains calm despite the chaos around him. A ship and leaping fish in background. Emotional balance, diplomatic mastery.",

  // === SWORDS (Air - Intellect, Conflict, Truth) ===
  "ace_of_swords": "A powerful hand emerges from clouds grasping an upright silver sword crowned with a golden crown. Olive branch hangs on one side of crown, palm branch on other. Six yods fall from sky. Barren mountains below. Mental breakthrough, clarity, truth.",
  
  "two_of_swords": "A blindfolded woman in white gown sits on a stone bench by the sea. She holds two crossed swords balanced on her shoulders. Crescent moon in sky. Rocks emerge from water behind. Difficult decision, stalemate, blocked emotions.",
  
  "three_of_swords": "A red heart pierced by three swords. Heavy rain falls from dark grey clouds. Simple but powerful image. Heartbreak, sorrow, grief, painful truth. The swords may later be removed.",
  
  "four_of_swords": "A knight lies in repose on a stone tomb in a church. Hands pressed together in prayer. Three swords hang on the wall above, one lies beneath the tomb. Stained glass window glows. Rest, recovery, meditation, temporary retreat.",
  
  "five_of_swords": "A smirking figure holds three swords while two more lie on the ground. Two defeated figures walk away in the distance toward stormy sea. Hollow victory, defeat, conflict with lasting wounds.",
  
  "six_of_swords": "A cloaked figure and small child sit in a boat being ferried across water by a standing boatman. Six swords stand upright in the bow. Water is choppy on one side, calm ahead. Transition, leaving troubles, necessary journey.",
  
  "seven_of_swords": "A figure sneaks away from a military camp carrying five swords, leaving two behind stuck in ground. They look back over shoulder with sly expression. Yellow and red striped tents. Stealth, strategy, possibly deception.",
  
  "eight_of_swords": "A woman stands bound and blindfolded in shallow water, surrounded by eight swords stuck in marshy ground forming a cage. A castle on cliff in distance. Feeling trapped by thoughts, self-imposed limitations, but feet are free.",
  
  "nine_of_swords": "A figure sits up in bed in the middle of night, head in hands in despair. Nine swords hang horizontally on the dark wall behind. Quilt shows roses and astrological symbols. Anxiety, nightmares, worry, dark night of the soul.",
  
  "ten_of_swords": "A figure lies face down on the ground with ten swords in their back. Black sky above, but golden dawn breaks on the horizon over calm water. Rock bottom, betrayal, ending - but dawn comes. Cannot get worse, only better.",
  
  "page_of_swords": "An alert youth stands on rocky ground, sword held high, looking over shoulder as if at approaching danger. Wind blows clouds and their hair. Vigilant, curious, mentally sharp, messages coming.",
  
  "knight_of_swords": "An armored knight charges at full gallop on a white horse, sword raised high. Clouds race, trees bend in fierce wind. Butterflies on his armor. Swift action, direct communication, charging into conflict.",
  
  "queen_of_swords": "A stern queen sits on an elaborate throne carved with butterflies and clouds. She holds an upright sword in right hand, left hand slightly raised. Single bird in cloudy sky. Clear perception, independent thought, honest judgment.",
  
  "king_of_swords": "A king sits rigidly on a high-backed throne carved with butterflies and a sylph. He holds an upright sword and looks directly forward. Blue sky with some clouds. Intellectual authority, clear thinking, fair but firm judgment.",

  // === PENTACLES (Earth - Material World, Work, Body) ===
  "ace_of_pentacles": "A hand emerges from clouds holding a large golden pentacle coin. Below is an arched garden gate leading to a flowering garden path and distant mountains. Lilies grow in foreground. New financial opportunity, material gift, seed of prosperity.",
  
  "two_of_pentacles": "A young figure in tall hat dances while juggling two pentacles connected by an infinity ribbon. Behind them, two ships ride enormous waves on a stormy sea. Balance, adaptation, flexibility with resources.",
  
  "three_of_pentacles": "In a cathedral, a young craftsman with tools stands on a bench. A monk holds a plan while a noble gestures. Three pentacles are carved in the Gothic arch above. Collaboration, skilled work, building something lasting.",
  
  "four_of_pentacles": "A crowned figure sits on a stone cube, one pentacle balanced on head, one clutched to chest, two under their feet. A city in the distance behind them. Control, security, but possibly hoarding or fear of loss.",
  
  "five_of_pentacles": "Two destitute figures (one on crutches) struggle through snow past a stained glass church window showing five pentacles. They don't look up at the light and warmth. Material hardship, feeling left out, help is available.",
  
  "six_of_pentacles": "A wealthy merchant in red robe holds balanced scales in one hand while distributing coins to two kneeling beggars with the other. Six pentacles arranged around the scene. Generosity, charity, fair distribution of wealth.",
  
  "seven_of_pentacles": "A young farmer leans on their hoe, contemplating a bush with seven pentacles growing like fruit. They look thoughtful, considering whether to harvest. Patience, long-term investment, evaluating progress.",
  
  "eight_of_pentacles": "A craftsman in a leather apron sits at a workbench, carefully carving a pentacle. Six completed pentacles hang on a post beside them. One hangs on the wall. A town in the distance. Skill development, dedication, craftsmanship.",
  
  "nine_of_pentacles": "An elegant woman in flowing robe stands in a lush vineyard. A hooded falcon rests on her gloved hand. Nine pentacles hang among the grape vines. A snail at her feet. A manor house in background. Luxury, self-sufficiency, refined abundance.",
  
  "ten_of_pentacles": "A multigenerational family scene under an archway decorated with ten pentacles. An elderly patriarch in embroidered robe, a couple, and a child with two dogs. A castle estate behind. Family wealth, inheritance, lasting legacy.",
  
  "page_of_pentacles": "A youth stands in a green flowering field, studying a single pentacle held carefully in both hands. They gaze at it with intense concentration. Plowed field and trees behind. Student of practical matters, new financial opportunity.",
  
  "knight_of_pentacles": "A knight on a heavy black workhorse stands completely still in a plowed field. He studies the pentacle he holds. Oak leaves on helmet and horse. Methodical, patient, reliable approach to work and money.",
  
  "queen_of_pentacles": "A nurturing queen sits on a throne carved with fruit and goats, outdoors in a lush garden. She cradles a pentacle on her lap like a child. A rabbit at her feet. Practical prosperity, earth mother, abundance.",
  
  "king_of_pentacles": "A wealthy king sits on a throne carved with bulls, surrounded by grapevines. He holds a scepter and a pentacle. His robe is covered with grapes and vines. A castle represents his achievements. Material success, reliable provider, business mastery."
};

// Generate prompts for minor arcana - enhanced version
function getMinorArcanaPrompt(cardId: string): string {
  // First check if we have a detailed visual description
  if (minorArcanaVisuals[cardId]) {
    return minorArcanaVisuals[cardId];
  }
  
  // Fallback to basic generation (should not be needed with complete data above)
  const suitEmojis: Record<string, string> = {
    wands: "living wooden staff with sprouting leaves",
    cups: "golden ornate chalice",
    swords: "silver double-edged sword",
    pentacles: "golden coin with pentagram star"
  };

  const parts = cardId.split("_of_");
  if (parts.length !== 2) return "";

  const number = parts[0];
  const suit = parts[1];
  const suitItem = suitEmojis[suit] || suit;

  const numberDescriptions: Record<string, string> = {
    "ace": `A divine hand emerges from clouds offering a single ${suitItem}. Rays of golden light emanate. Lush landscape below. New beginning of ${suit} energy.`,
    "two": `Two ${suitItem}s in perfect balance. A figure contemplates duality and partnership. Harmony between opposing forces.`,
    "three": `Three ${suitItem}s arranged in growth pattern. Collaboration and expansion. Early success and teamwork.`,
    "four": `Four ${suitItem}s creating stable foundation. Rest, security, or stagnation. Solid structure established.`,
    "five": `Five ${suitItem}s in conflict arrangement. Challenge, struggle, competition. Difficulty to overcome.`,
    "six": `Six ${suitItem}s showing generosity or victory. Harmony restored, success shared, balance achieved.`,
    "seven": `Seven ${suitItem}s requiring perseverance. Assessment, defense, inner strength needed.`,
    "eight": `Eight ${suitItem}s in motion or pattern. Swift movement, progress, mastery developing.`,
    "nine": `Nine ${suitItem}s near completion. Abundance or anxiety, culmination of suit energy.`,
    "ten": `Ten ${suitItem}s reaching completion. Full cycle, burden or blessing of total manifestation.`,
    "page": `A young messenger holds a single ${suitItem} with curiosity. Student energy, new messages, beginning studies.`,
    "knight": `An armored rider on horseback holds ${suitItem} in action. Quest, movement, pursuing goals with energy.`,
    "queen": `A crowned queen on ornate throne holds ${suitItem} with mastery. Mature feminine power, intuitive command.`,
    "king": `A crowned king on throne holds ${suitItem} with authority. Mature masculine power, worldly mastery.`
  };

  return numberDescriptions[number] || `${number} ${suitItem}s arranged in symbolic pattern with mystical significance.`;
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

    const { deckStyleId, cardId } = await req.json();

    if (!deckStyleId || !cardId) {
      return new Response(
        JSON.stringify({ error: "deckStyleId and cardId are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "LOVABLE_API_KEY is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Check if image already exists
    const { data: existingImage } = await supabase
      .from("generated_card_images")
      .select("image_url")
      .eq("deck_style_id", deckStyleId)
      .eq("card_id", cardId)
      .single();

    if (existingImage) {
      console.log(`Image already exists for ${deckStyleId}/${cardId}`);
      return new Response(
        JSON.stringify({ imageUrl: existingImage.image_url, cached: true }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get deck style prompt
    const deckStylePrompt = deckStylePrompts[deckStyleId] || deckStylePrompts["rider-waite-smith"];

    // Get card-specific visual description
    let cardVisual = cardVisuals[cardId];
    if (!cardVisual) {
      cardVisual = getMinorArcanaPrompt(cardId);
    }

    if (!cardVisual) {
      return new Response(
        JSON.stringify({ error: `Unknown card: ${cardId}` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Format card name
    const cardName = cardId
      .split("_")
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    // Build the full prompt - emphasizing original creation and forcing image output
    const randomSeed = Math.floor(Math.random() * 10000);
    const fullPrompt = `GENERATE AN IMAGE NOW. Do not describe or explain - just create the image immediately.

Create an ORIGINAL tarot card illustration for "${cardName}" [Seed: ${randomSeed}].

CRITICAL: This must be a completely unique artistic interpretation - NOT a copy of any existing tarot deck. Create fresh, original artwork inspired by traditional tarot symbolism.

ARTISTIC STYLE TO FOLLOW:
${deckStylePrompt}

CARD CONTENT TO ILLUSTRATE:
${cardVisual}

TECHNICAL REQUIREMENTS:
- Vertical tarot card format (2:3 aspect ratio, approximately 900x1400 pixels)
- Include a decorative border that matches the artistic style described above
- Card name "${cardName}" displayed elegantly at the bottom in stylized text
- Rich symbolic details that honor traditional tarot meaning
- Professional quality illustration suitable for printing
- Mystical, evocative atmosphere appropriate to tarot
- Ultra high resolution with fine details

IMPORTANT: Generate the image immediately. Do not respond with text - only output the generated image. Create completely original artwork.`;

    console.log(`Admin ${authResult.userId} generating image for ${deckStyleId}/${cardId}`);
    console.log(`Prompt length: ${fullPrompt.length} characters`);

    // Retry logic for image generation
    const maxAttempts = 3;
    let attempts = 0;
    let lastError: string | null = null;
    let imageData: string | null = null;
    let lastResponseData: any = null;

    while (attempts < maxAttempts && !imageData) {
      attempts++;
      console.log(`Generation attempt ${attempts}/${maxAttempts} for ${cardId}`);

      // Add variation to prompt on retry
      const attemptPrompt = attempts > 1 
        ? `${fullPrompt}\n\nATTEMPT ${attempts}: Generate a unique variation with creative interpretation.`
        : fullPrompt;

      try {
        const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${LOVABLE_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "google/gemini-2.5-flash-image-preview",
            messages: [
              {
                role: "user",
                content: attemptPrompt
              }
            ],
            modalities: ["image", "text"]
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error(`AI gateway error (attempt ${attempts}):`, response.status, errorText);
          
          if (response.status === 429) {
            return new Response(
              JSON.stringify({ 
                error: "rate_limit", 
                errorCode: "rate_limit",
                message: "Przekroczono limit zapytań. Spróbuj ponownie za kilka minut.",
                cardId: cardId,
                attempts: attempts
              }),
              { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
          }
          if (response.status === 402) {
            return new Response(
              JSON.stringify({ 
                error: "no_credits", 
                errorCode: "no_credits",
                message: "Brak kredytów AI. Doładuj konto w ustawieniach Lovable.",
                cardId: cardId,
                attempts: attempts
              }),
              { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
          }

          lastError = `API error: ${response.status}`;
          continue;
        }

        const data = await response.json();
        lastResponseData = data;
        imageData = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;

        if (!imageData) {
          // Check for content moderation issues
          const finishReason = data.choices?.[0]?.native_finish_reason;
          const errorMessage = data.choices?.[0]?.error?.message;
          
          if (finishReason === "IMAGE_SAFETY" || errorMessage === "PROHIBITED_CONTENT") {
            console.error(`Content moderation blocked ${cardId}:`, finishReason || errorMessage);
            return new Response(
              JSON.stringify({ 
                error: "content_moderation", 
                errorCode: "content_moderation",
                message: `Karta ${cardName} została zablokowana przez moderację treści. Pomijanie.`,
                cardId: cardId,
                attempts: attempts
              }),
              { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
          }
          
          // Log text response if model returned text instead of image
          const textResponse = data.choices?.[0]?.message?.content;
          if (textResponse) {
            console.warn(`Attempt ${attempts}: Model returned text instead of image for ${cardId}: ${textResponse.substring(0, 200)}`);
            lastError = "Model returned text instead of image";
          } else {
            console.error(`Attempt ${attempts}: No image in response:`, JSON.stringify(data).substring(0, 500));
            lastError = "No image in response";
          }
          
          // Wait before retry
          if (attempts < maxAttempts) {
            const waitTime = 2000 * attempts; // Exponential backoff
            console.log(`Waiting ${waitTime}ms before retry...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
          }
        }
      } catch (err) {
        console.error(`Attempt ${attempts} error:`, err);
        lastError = err instanceof Error ? err.message : "Unknown error";
        
        if (attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 2000 * attempts));
        }
      }
    }

    // All attempts failed
    if (!imageData) {
      console.error(`Failed to generate image for ${cardId} after ${maxAttempts} attempts. Last error: ${lastError}`);
      return new Response(
        JSON.stringify({ 
          error: "no_image_after_retries", 
          errorCode: "no_image_after_retries",
          message: `Nie udało się wygenerować obrazu dla "${cardName}" po ${maxAttempts} próbach. Spróbuj ponownie.`,
          cardId: cardId,
          attempts: maxAttempts,
          lastError: lastError
        }),
        { status: 422, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Extract base64 data
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, "");
    const imageBuffer = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0));

    // Upload to Supabase Storage
    const filePath = `${deckStyleId}/${cardId}.png`;
    const { error: uploadError } = await supabase.storage
      .from("tarot-card-images")
      .upload(filePath, imageBuffer, {
        contentType: "image/png",
        upsert: true
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      return new Response(
        JSON.stringify({ error: "Failed to upload image" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get public URL
    const { data: publicUrl } = supabase.storage
      .from("tarot-card-images")
      .getPublicUrl(filePath);

    const imageUrl = publicUrl.publicUrl;

    // Save to database
    const { error: dbError } = await supabase
      .from("generated_card_images")
      .upsert({
        deck_style_id: deckStyleId,
        card_id: cardId,
        image_url: imageUrl,
        generation_prompt: fullPrompt.substring(0, 2000)
      }, {
        onConflict: "deck_style_id,card_id"
      });

    if (dbError) {
      console.error("Database error:", dbError);
      // Image is saved, just log the error
    }

    console.log(`Admin ${authResult.userId} successfully generated and saved: ${imageUrl}`);

    return new Response(
      JSON.stringify({ imageUrl, cached: false }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
