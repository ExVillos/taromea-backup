-- Usunięcie utworzonych obiektów z poprzedniej próby, jeśli istnieją
DROP TABLE IF EXISTS public.mentor_reviews CASCADE;
DROP TABLE IF EXISTS public.mentor_spread_assignments CASCADE;
DROP FUNCTION IF EXISTS public.update_mentor_rating() CASCADE;
DROP FUNCTION IF EXISTS public.update_mentor_reviews_updated_at() CASCADE;

-- Tabela ocen i recenzji mentorów
CREATE TABLE public.mentor_reviews (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    mentor_id uuid NOT NULL REFERENCES public.custom_mentors(id) ON DELETE CASCADE,
    user_id uuid NOT NULL,
    journal_entry_id uuid REFERENCES public.journal_entries(id) ON DELETE SET NULL,
    rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text text,
    helpfulness integer CHECK (helpfulness >= 1 AND helpfulness <= 5),
    accuracy integer CHECK (accuracy >= 1 AND accuracy <= 5),
    communication integer CHECK (communication >= 1 AND communication <= 5),
    is_approved boolean DEFAULT false,
    is_flagged boolean DEFAULT false,
    flag_reason text,
    moderated_by uuid,
    moderated_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    UNIQUE(mentor_id, user_id, journal_entry_id)
);

-- Indeksy dla mentor_reviews
CREATE INDEX idx_mentor_reviews_mentor ON public.mentor_reviews(mentor_id);
CREATE INDEX idx_mentor_reviews_user ON public.mentor_reviews(user_id);
CREATE INDEX idx_mentor_reviews_approved ON public.mentor_reviews(is_approved) WHERE is_approved = true;
CREATE INDEX idx_mentor_reviews_pending ON public.mentor_reviews(is_approved) WHERE is_approved = false AND is_flagged = false;

-- RLS dla mentor_reviews
ALTER TABLE public.mentor_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view approved reviews"
ON public.mentor_reviews FOR SELECT
USING (is_approved = true OR auth.uid() = user_id);

CREATE POLICY "Users can create own reviews"
ON public.mentor_reviews FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending reviews"
ON public.mentor_reviews FOR UPDATE
USING (auth.uid() = user_id AND is_approved = false);

CREATE POLICY "Admins can view all reviews"
ON public.mentor_reviews FOR SELECT
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Admins can update all reviews"
ON public.mentor_reviews FOR UPDATE
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));

CREATE POLICY "Admins can delete reviews"
ON public.mentor_reviews FOR DELETE
USING (public.has_role(auth.uid(), 'admin'));

-- Tabela przypisania mentorów do rozkładów
CREATE TABLE public.mentor_spread_assignments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    mentor_id uuid NOT NULL REFERENCES public.custom_mentors(id) ON DELETE CASCADE,
    spread_id text NOT NULL,
    priority integer DEFAULT 0,
    reason text,
    created_at timestamp with time zone DEFAULT now(),
    UNIQUE(mentor_id, spread_id)
);

-- Indeksy dla mentor_spread_assignments
CREATE INDEX idx_mentor_spread_assignments_mentor ON public.mentor_spread_assignments(mentor_id);
CREATE INDEX idx_mentor_spread_assignments_spread ON public.mentor_spread_assignments(spread_id);

-- RLS dla mentor_spread_assignments
ALTER TABLE public.mentor_spread_assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read assignments"
ON public.mentor_spread_assignments FOR SELECT
USING (true);

CREATE POLICY "Admins can manage assignments"
ON public.mentor_spread_assignments FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Funkcja aktualizacji średniej oceny mentora
CREATE OR REPLACE FUNCTION public.update_mentor_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.custom_mentors
    SET 
        rating_avg = (
            SELECT COALESCE(AVG(rating)::numeric(3,2), 0)
            FROM public.mentor_reviews
            WHERE mentor_id = COALESCE(NEW.mentor_id, OLD.mentor_id)
            AND is_approved = true
        ),
        rating_count = (
            SELECT COUNT(*)::integer
            FROM public.mentor_reviews
            WHERE mentor_id = COALESCE(NEW.mentor_id, OLD.mentor_id)
            AND is_approved = true
        ),
        updated_at = now()
    WHERE id = COALESCE(NEW.mentor_id, OLD.mentor_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger dla automatycznej aktualizacji ocen
CREATE TRIGGER update_mentor_rating_trigger
AFTER INSERT OR UPDATE OR DELETE ON public.mentor_reviews
FOR EACH ROW EXECUTE FUNCTION public.update_mentor_rating();

-- Trigger dla updated_at w mentor_reviews
CREATE OR REPLACE FUNCTION public.update_mentor_reviews_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_mentor_reviews_timestamp
BEFORE UPDATE ON public.mentor_reviews
FOR EACH ROW EXECUTE FUNCTION public.update_mentor_reviews_updated_at();