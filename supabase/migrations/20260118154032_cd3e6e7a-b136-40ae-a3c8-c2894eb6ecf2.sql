-- =============================================
-- MENTOR HUB MODULE - Database Schema
-- =============================================

-- 1. Extended mentor profiles table
CREATE TABLE public.mentor_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  bio TEXT,
  short_description TEXT,
  avatar_url TEXT,
  specializations TEXT[] DEFAULT '{}',
  languages TEXT[] DEFAULT ARRAY['pl'],
  is_active BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  rating_avg NUMERIC(3,2) DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  sessions_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Mentor services (pricing) table
CREATE TABLE public.mentor_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID NOT NULL REFERENCES public.mentor_profiles(id) ON DELETE CASCADE,
  service_type TEXT NOT NULL CHECK (service_type IN ('chat', 'voice', 'video', 'tarot_reading')),
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  price_pln NUMERIC(10,2) NOT NULL CHECK (price_pln >= 0),
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Mentor availability table
CREATE TABLE public.mentor_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID NOT NULL REFERENCES public.mentor_profiles(id) ON DELETE CASCADE,
  day_of_week INTEGER CHECK (day_of_week BETWEEN 0 AND 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_recurring BOOLEAN DEFAULT true,
  specific_date DATE,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT valid_time_range CHECK (start_time < end_time)
);

-- 4. Mentor bookings table
CREATE TABLE public.mentor_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  mentor_id UUID NOT NULL REFERENCES public.mentor_profiles(id) ON DELETE CASCADE,
  service_id UUID REFERENCES public.mentor_services(id) ON DELETE SET NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
  notes TEXT,
  cancellation_reason TEXT,
  price_pln NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- INDEXES for performance
-- =============================================
CREATE INDEX idx_mentor_profiles_user_id ON public.mentor_profiles(user_id);
CREATE INDEX idx_mentor_profiles_active ON public.mentor_profiles(is_active) WHERE is_active = true;
CREATE INDEX idx_mentor_services_mentor_id ON public.mentor_services(mentor_id);
CREATE INDEX idx_mentor_availability_mentor_id ON public.mentor_availability(mentor_id);
CREATE INDEX idx_mentor_availability_day ON public.mentor_availability(day_of_week) WHERE is_recurring = true;
CREATE INDEX idx_mentor_bookings_user_id ON public.mentor_bookings(user_id);
CREATE INDEX idx_mentor_bookings_mentor_id ON public.mentor_bookings(mentor_id);
CREATE INDEX idx_mentor_bookings_scheduled ON public.mentor_bookings(scheduled_at);
CREATE INDEX idx_mentor_bookings_status ON public.mentor_bookings(status);

-- =============================================
-- Enable RLS
-- =============================================
ALTER TABLE public.mentor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_bookings ENABLE ROW LEVEL SECURITY;

-- =============================================
-- RLS Policies - mentor_profiles
-- =============================================
-- Anyone can view active mentor profiles
CREATE POLICY "Anyone can view active mentor profiles"
ON public.mentor_profiles FOR SELECT
USING (is_active = true);

-- Admins can view all mentor profiles
CREATE POLICY "Admins can view all mentor profiles"
ON public.mentor_profiles FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Mentors can view own profile
CREATE POLICY "Mentors can view own profile"
ON public.mentor_profiles FOR SELECT
USING (auth.uid() = user_id);

-- Mentors can update own profile
CREATE POLICY "Mentors can update own profile"
ON public.mentor_profiles FOR UPDATE
USING (auth.uid() = user_id);

-- Admins can manage all mentor profiles
CREATE POLICY "Admins can manage mentor profiles"
ON public.mentor_profiles FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Users with mentor role can insert their profile
CREATE POLICY "Mentors can create own profile"
ON public.mentor_profiles FOR INSERT
WITH CHECK (auth.uid() = user_id AND public.has_role(auth.uid(), 'mentor'));

-- =============================================
-- RLS Policies - mentor_services
-- =============================================
-- Anyone can view active services
CREATE POLICY "Anyone can view active services"
ON public.mentor_services FOR SELECT
USING (is_active = true);

-- Mentors can manage own services
CREATE POLICY "Mentors can manage own services"
ON public.mentor_services FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.mentor_profiles mp
    WHERE mp.id = mentor_id AND mp.user_id = auth.uid()
  )
);

-- Admins can manage all services
CREATE POLICY "Admins can manage all services"
ON public.mentor_services FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- RLS Policies - mentor_availability
-- =============================================
-- Anyone can view availability
CREATE POLICY "Anyone can view availability"
ON public.mentor_availability FOR SELECT
USING (true);

-- Mentors can manage own availability
CREATE POLICY "Mentors can manage own availability"
ON public.mentor_availability FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.mentor_profiles mp
    WHERE mp.id = mentor_id AND mp.user_id = auth.uid()
  )
);

-- Admins can manage all availability
CREATE POLICY "Admins can manage all availability"
ON public.mentor_availability FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- RLS Policies - mentor_bookings
-- =============================================
-- Users can view own bookings
CREATE POLICY "Users can view own bookings"
ON public.mentor_bookings FOR SELECT
USING (auth.uid() = user_id);

-- Mentors can view bookings for their profile
CREATE POLICY "Mentors can view their bookings"
ON public.mentor_bookings FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.mentor_profiles mp
    WHERE mp.id = mentor_id AND mp.user_id = auth.uid()
  )
);

-- Users can create bookings
CREATE POLICY "Users can create bookings"
ON public.mentor_bookings FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update own bookings (cancel)
CREATE POLICY "Users can update own bookings"
ON public.mentor_bookings FOR UPDATE
USING (auth.uid() = user_id);

-- Mentors can update bookings for their profile
CREATE POLICY "Mentors can update their bookings"
ON public.mentor_bookings FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM public.mentor_profiles mp
    WHERE mp.id = mentor_id AND mp.user_id = auth.uid()
  )
);

-- Admins can manage all bookings
CREATE POLICY "Admins can manage all bookings"
ON public.mentor_bookings FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- =============================================
-- TRIGGERS
-- =============================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_mentor_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_mentor_profiles_updated_at
BEFORE UPDATE ON public.mentor_profiles
FOR EACH ROW EXECUTE FUNCTION public.update_mentor_updated_at();

CREATE TRIGGER update_mentor_services_updated_at
BEFORE UPDATE ON public.mentor_services
FOR EACH ROW EXECUTE FUNCTION public.update_mentor_updated_at();

CREATE TRIGGER update_mentor_bookings_updated_at
BEFORE UPDATE ON public.mentor_bookings
FOR EACH ROW EXECUTE FUNCTION public.update_mentor_updated_at();

-- Notify mentor on new booking
CREATE OR REPLACE FUNCTION public.notify_mentor_new_booking()
RETURNS TRIGGER AS $$
DECLARE
  mentor_user_id UUID;
  user_name TEXT;
  service_name TEXT;
BEGIN
  -- Get mentor's user_id
  SELECT mp.user_id INTO mentor_user_id
  FROM public.mentor_profiles mp
  WHERE mp.id = NEW.mentor_id;

  -- Get user display name
  SELECT COALESCE(p.display_name, 'Użytkownik') INTO user_name
  FROM public.profiles p
  WHERE p.user_id = NEW.user_id;

  -- Get service name
  SELECT COALESCE(ms.name, 'Sesja') INTO service_name
  FROM public.mentor_services ms
  WHERE ms.id = NEW.service_id;

  -- Create notification for mentor
  INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
  VALUES (
    mentor_user_id,
    'booking_new',
    'Nowa rezerwacja',
    user_name || ' zarezerwował(a) sesję: ' || service_name,
    jsonb_build_object(
      'booking_id', NEW.id,
      'user_id', NEW.user_id,
      'scheduled_at', NEW.scheduled_at
    )
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_new_booking_notify_mentor
AFTER INSERT ON public.mentor_bookings
FOR EACH ROW EXECUTE FUNCTION public.notify_mentor_new_booking();

-- Notify user on booking confirmation
CREATE OR REPLACE FUNCTION public.notify_user_booking_status()
RETURNS TRIGGER AS $$
DECLARE
  mentor_name TEXT;
  notification_title TEXT;
  notification_desc TEXT;
BEGIN
  -- Only trigger on status change
  IF OLD.status = NEW.status THEN
    RETURN NEW;
  END IF;

  -- Get mentor display name
  SELECT mp.display_name INTO mentor_name
  FROM public.mentor_profiles mp
  WHERE mp.id = NEW.mentor_id;

  -- Set notification based on new status
  CASE NEW.status
    WHEN 'confirmed' THEN
      notification_title := 'Rezerwacja potwierdzona';
      notification_desc := mentor_name || ' potwierdził(a) Twoją rezerwację';
    WHEN 'cancelled' THEN
      notification_title := 'Rezerwacja anulowana';
      notification_desc := 'Rezerwacja u ' || mentor_name || ' została anulowana';
    WHEN 'completed' THEN
      notification_title := 'Sesja zakończona';
      notification_desc := 'Twoja sesja z ' || mentor_name || ' została zakończona. Oceń mentora!';
    ELSE
      RETURN NEW;
  END CASE;

  -- Create notification for user
  INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
  VALUES (
    NEW.user_id,
    'booking_' || NEW.status,
    notification_title,
    notification_desc,
    jsonb_build_object(
      'booking_id', NEW.id,
      'mentor_id', NEW.mentor_id,
      'scheduled_at', NEW.scheduled_at
    )
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_booking_status_change_notify_user
AFTER UPDATE ON public.mentor_bookings
FOR EACH ROW EXECUTE FUNCTION public.notify_user_booking_status();

-- Update mentor sessions count on completed booking
CREATE OR REPLACE FUNCTION public.update_mentor_sessions_count()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' AND (OLD.status IS NULL OR OLD.status != 'completed') THEN
    UPDATE public.mentor_profiles
    SET sessions_count = sessions_count + 1
    WHERE id = NEW.mentor_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_booking_completed_update_count
AFTER UPDATE ON public.mentor_bookings
FOR EACH ROW EXECUTE FUNCTION public.update_mentor_sessions_count();