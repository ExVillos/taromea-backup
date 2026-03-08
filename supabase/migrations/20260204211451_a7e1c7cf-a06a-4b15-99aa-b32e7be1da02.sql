-- Drop existing policy without WITH CHECK clause
DROP POLICY IF EXISTS "Admins can manage all subscriptions" ON user_subscriptions;

-- Create new policy with both USING and WITH CHECK clauses
CREATE POLICY "Admins can manage all subscriptions" ON user_subscriptions
FOR ALL
TO public
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));