
-- Function to get user IDs by role, bypassing RLS safely
CREATE OR REPLACE FUNCTION public.get_user_ids_by_role(_role app_role)
RETURNS TABLE(user_id uuid)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT ur.user_id
  FROM public.user_roles ur
  WHERE ur.role = _role;
$$;

-- Function to get roles for given user IDs, bypassing RLS safely
CREATE OR REPLACE FUNCTION public.get_roles_for_users(_user_ids uuid[])
RETURNS TABLE(user_id uuid, role app_role)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT ur.user_id, ur.role
  FROM public.user_roles ur
  WHERE ur.user_id = ANY(_user_ids);
$$;
