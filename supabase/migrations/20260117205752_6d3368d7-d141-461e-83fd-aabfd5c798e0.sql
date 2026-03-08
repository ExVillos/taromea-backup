-- Step 1: Drop the old trigger and function first
DROP FUNCTION IF EXISTS public.update_mentor_rating() CASCADE;

-- Step 2: Rename tables: mentor -> guide
ALTER TABLE public.custom_mentors RENAME TO custom_guides;
ALTER TABLE public.mentor_reviews RENAME TO guide_reviews;
ALTER TABLE public.mentor_spread_assignments RENAME TO guide_spread_assignments;

-- Step 3: Rename columns in profiles
ALTER TABLE public.profiles RENAME COLUMN favorite_mentor_id TO favorite_guide_id;

-- Step 4: Rename columns in journal_entries
ALTER TABLE public.journal_entries RENAME COLUMN mentor_id TO guide_id;

-- Step 5: Rename columns in spread_sessions
ALTER TABLE public.spread_sessions RENAME COLUMN mentor_id TO guide_id;
ALTER TABLE public.spread_sessions RENAME COLUMN ai_suggested_mentor_id TO ai_suggested_guide_id;

-- Step 6: Rename columns in ai_feedback
ALTER TABLE public.ai_feedback RENAME COLUMN mentor_id TO guide_id;

-- Step 7: Rename columns in cms_content
ALTER TABLE public.cms_content RENAME COLUMN related_mentor_id TO related_guide_id;

-- Step 8: Rename columns in custom_guides (formerly custom_mentors)
ALTER TABLE public.custom_guides RENAME COLUMN mentor_id TO guide_id;

-- Step 9: Rename columns in guide_reviews (formerly mentor_reviews)
ALTER TABLE public.guide_reviews RENAME COLUMN mentor_id TO guide_id;

-- Step 10: Rename columns in guide_spread_assignments (formerly mentor_spread_assignments)
ALTER TABLE public.guide_spread_assignments RENAME COLUMN mentor_id TO guide_id;

-- Step 11: Create new function for guide rating
CREATE OR REPLACE FUNCTION public.update_guide_rating()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
    UPDATE public.custom_guides
    SET 
        rating_avg = (
            SELECT COALESCE(AVG(rating)::numeric(3,2), 0)
            FROM public.guide_reviews
            WHERE guide_id = COALESCE(NEW.guide_id, OLD.guide_id)
            AND is_approved = true
        ),
        rating_count = (
            SELECT COUNT(*)::integer
            FROM public.guide_reviews
            WHERE guide_id = COALESCE(NEW.guide_id, OLD.guide_id)
            AND is_approved = true
        ),
        updated_at = now()
    WHERE id = COALESCE(NEW.guide_id, OLD.guide_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$function$;

-- Step 12: Create trigger for guide reviews
CREATE TRIGGER update_guide_rating_on_review
    AFTER INSERT OR UPDATE OR DELETE ON public.guide_reviews
    FOR EACH ROW
    EXECUTE FUNCTION public.update_guide_rating();

-- Step 13: Update RLS policies for custom_guides
DROP POLICY IF EXISTS "Anyone can read active custom mentors" ON public.custom_guides;
DROP POLICY IF EXISTS "Only admins can manage custom mentors" ON public.custom_guides;

CREATE POLICY "Anyone can read active custom guides" 
ON public.custom_guides 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Only admins can manage custom guides" 
ON public.custom_guides 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Step 14: Update RLS policies for guide_reviews
DROP POLICY IF EXISTS "Admins can delete reviews" ON public.guide_reviews;
DROP POLICY IF EXISTS "Admins can update all reviews" ON public.guide_reviews;
DROP POLICY IF EXISTS "Admins can view all reviews" ON public.guide_reviews;
DROP POLICY IF EXISTS "Users can create own reviews" ON public.guide_reviews;
DROP POLICY IF EXISTS "Users can update own pending reviews" ON public.guide_reviews;
DROP POLICY IF EXISTS "Users can view approved reviews" ON public.guide_reviews;

CREATE POLICY "Admins can delete guide reviews" 
ON public.guide_reviews 
FOR DELETE 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update guide reviews" 
ON public.guide_reviews 
FOR UPDATE 
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role));

CREATE POLICY "Admins can view all guide reviews" 
ON public.guide_reviews 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role));

CREATE POLICY "Users can create own guide reviews" 
ON public.guide_reviews 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending guide reviews" 
ON public.guide_reviews 
FOR UPDATE 
USING ((auth.uid() = user_id) AND (is_approved = false));

CREATE POLICY "Users can view approved guide reviews" 
ON public.guide_reviews 
FOR SELECT 
USING ((is_approved = true) OR (auth.uid() = user_id));

-- Step 15: Update RLS policies for guide_spread_assignments
DROP POLICY IF EXISTS "Admins can manage assignments" ON public.guide_spread_assignments;
DROP POLICY IF EXISTS "Anyone can read assignments" ON public.guide_spread_assignments;

CREATE POLICY "Admins can manage guide assignments" 
ON public.guide_spread_assignments 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Anyone can read guide assignments" 
ON public.guide_spread_assignments 
FOR SELECT 
USING (true);