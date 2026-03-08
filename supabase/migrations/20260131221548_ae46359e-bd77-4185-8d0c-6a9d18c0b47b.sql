-- Tabela stanu energii użytkownika
CREATE TABLE public.user_energy (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  daily_points integer NOT NULL DEFAULT 5,
  bonus_points integer NOT NULL DEFAULT 0,
  last_reset_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela kosztów funkcji
CREATE TABLE public.energy_costs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  feature_key text NOT NULL UNIQUE,
  name_pl text NOT NULL,
  name_en text NOT NULL,
  cost integer NOT NULL DEFAULT 1,
  is_active boolean NOT NULL DEFAULT true,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela pakietów do zakupu
CREATE TABLE public.energy_packs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name_pl text NOT NULL,
  name_en text NOT NULL,
  points integer NOT NULL,
  price_pln integer NOT NULL,
  stripe_price_id text,
  is_active boolean NOT NULL DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Tabela historii transakcji
CREATE TABLE public.energy_transactions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('daily_reset', 'purchase', 'admin_grant', 'consumption')),
  points_change integer NOT NULL,
  balance_after integer NOT NULL,
  feature_key text,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Domyślne koszty funkcji
INSERT INTO public.energy_costs (feature_key, name_pl, name_en, cost, description) VALUES
  ('spread', 'Rozkład tarota', 'Tarot spread', 1, 'Wykonanie rozkładu kart'),
  ('ai_chat', 'Rozmowa z przewodnikiem', 'Guide conversation', 1, 'Wiadomość do przewodnika AI'),
  ('follow_up', 'Pytanie dodatkowe', 'Follow-up question', 1, 'Dodatkowe pytanie w rozkładzie'),
  ('card_of_day_ai', 'Karta dnia AI', 'Card of day AI', 0, 'Wiadomość AI dla karty dnia');

-- Domyślne pakiety
INSERT INTO public.energy_packs (name_pl, name_en, points, price_pln, display_order) VALUES
  ('Mały pakiet', 'Small pack', 10, 900, 1),
  ('Średni pakiet', 'Medium pack', 25, 1900, 2),
  ('Duży pakiet', 'Large pack', 50, 3500, 3);

-- RLS policies
ALTER TABLE public.user_energy ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.energy_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.energy_packs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.energy_transactions ENABLE ROW LEVEL SECURITY;

-- user_energy policies
CREATE POLICY "Users can view own energy" ON public.user_energy
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own energy" ON public.user_energy
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "System can insert energy records" ON public.user_energy
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can manage all energy" ON public.user_energy
  FOR ALL USING (has_role(auth.uid(), 'admin'));

-- energy_costs policies
CREATE POLICY "Anyone can read energy costs" ON public.energy_costs
  FOR SELECT USING (true);
CREATE POLICY "Admins can manage energy costs" ON public.energy_costs
  FOR ALL USING (has_role(auth.uid(), 'admin'));

-- energy_packs policies
CREATE POLICY "Anyone can read active packs" ON public.energy_packs
  FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage packs" ON public.energy_packs
  FOR ALL USING (has_role(auth.uid(), 'admin'));

-- energy_transactions policies
CREATE POLICY "Users can view own transactions" ON public.energy_transactions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "System can insert transactions" ON public.energy_transactions
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view all transactions" ON public.energy_transactions
  FOR SELECT USING (has_role(auth.uid(), 'admin'));

-- Trigger dla updated_at
CREATE TRIGGER update_user_energy_updated_at
  BEFORE UPDATE ON public.user_energy
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_energy_costs_updated_at
  BEFORE UPDATE ON public.energy_costs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();