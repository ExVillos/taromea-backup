-- Create community_spreads table
CREATE TABLE public.community_spreads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  card_count INTEGER NOT NULL CHECK (card_count >= 1 AND card_count <= 10),
  positions JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  rating_avg NUMERIC(3,2) DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create community_spread_ratings table
CREATE TABLE public.community_spread_ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  spread_id UUID NOT NULL REFERENCES public.community_spreads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (spread_id, user_id)
);

-- Create community_spread_favorites table
CREATE TABLE public.community_spread_favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  spread_id UUID NOT NULL REFERENCES public.community_spreads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (spread_id, user_id)
);

-- Enable RLS
ALTER TABLE public.community_spreads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_spread_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_spread_favorites ENABLE ROW LEVEL SECURITY;

-- RLS policies for community_spreads
CREATE POLICY "Users can create own spreads"
ON public.community_spreads
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view approved spreads or own spreads"
ON public.community_spreads
FOR SELECT
USING (status = 'approved' OR auth.uid() = user_id OR has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role));

CREATE POLICY "Users can update own pending spreads"
ON public.community_spreads
FOR UPDATE
USING (auth.uid() = user_id AND status = 'pending');

CREATE POLICY "Users can delete own spreads"
ON public.community_spreads
FOR DELETE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all spreads"
ON public.community_spreads
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role));

-- RLS policies for community_spread_ratings
CREATE POLICY "Users can rate approved spreads"
ON public.community_spread_ratings
FOR INSERT
WITH CHECK (
  auth.uid() = user_id AND
  EXISTS (
    SELECT 1 FROM public.community_spreads cs
    WHERE cs.id = spread_id AND cs.status = 'approved' AND cs.user_id != auth.uid()
  )
);

CREATE POLICY "Users can view ratings"
ON public.community_spread_ratings
FOR SELECT
USING (true);

CREATE POLICY "Users can update own ratings"
ON public.community_spread_ratings
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own ratings"
ON public.community_spread_ratings
FOR DELETE
USING (auth.uid() = user_id);

-- RLS policies for community_spread_favorites
CREATE POLICY "Users can add favorites"
ON public.community_spread_favorites
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own favorites"
ON public.community_spread_favorites
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can remove own favorites"
ON public.community_spread_favorites
FOR DELETE
USING (auth.uid() = user_id);

-- Function to update rating on spread
CREATE OR REPLACE FUNCTION public.update_community_spread_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.community_spreads
  SET 
    rating_avg = (
      SELECT COALESCE(AVG(rating)::numeric(3,2), 0)
      FROM public.community_spread_ratings
      WHERE spread_id = COALESCE(NEW.spread_id, OLD.spread_id)
    ),
    rating_count = (
      SELECT COUNT(*)::integer
      FROM public.community_spread_ratings
      WHERE spread_id = COALESCE(NEW.spread_id, OLD.spread_id)
    ),
    updated_at = now()
  WHERE id = COALESCE(NEW.spread_id, OLD.spread_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger for rating updates
CREATE TRIGGER update_community_spread_rating_trigger
AFTER INSERT OR UPDATE OR DELETE ON public.community_spread_ratings
FOR EACH ROW
EXECUTE FUNCTION public.update_community_spread_rating();

-- Trigger for updated_at
CREATE TRIGGER update_community_spreads_updated_at
BEFORE UPDATE ON public.community_spreads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();