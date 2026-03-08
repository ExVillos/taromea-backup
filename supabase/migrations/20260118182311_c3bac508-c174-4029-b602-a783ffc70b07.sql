-- 1. Add DELETE policy for mentor_messages - allows participants to delete messages
CREATE POLICY "Participants can delete messages" 
ON public.mentor_messages 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM mentor_conversations mc
    WHERE mc.id = mentor_messages.conversation_id
    AND (mc.user_id = auth.uid() OR mc.mentor_id = auth.uid())
  )
);

-- 2. Drop existing limited DELETE policy for mentor_conversations
DROP POLICY IF EXISTS "Participants can delete own conversations" ON public.mentor_conversations;

-- 3. Create new DELETE policy allowing both user and mentor to delete
CREATE POLICY "Participants can delete conversations" 
ON public.mentor_conversations 
FOR DELETE 
USING (user_id = auth.uid() OR mentor_id = auth.uid());