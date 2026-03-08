-- Rozszerzenie enuma app_role o wartość 'mentor'
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'mentor';

-- Tabela rozmów z mentorem
CREATE TABLE public.mentor_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  mentor_id UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Wiadomości w rozmowach
CREATE TABLE public.mentor_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.mentor_conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Włączenie RLS
ALTER TABLE public.mentor_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_messages ENABLE ROW LEVEL SECURITY;

-- Polityki RLS dla mentor_conversations
CREATE POLICY "Users can view their conversations"
  ON public.mentor_conversations FOR SELECT
  USING (user_id = auth.uid() OR mentor_id = auth.uid());

CREATE POLICY "Users can create conversations"
  ON public.mentor_conversations FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Participants can update conversations"
  ON public.mentor_conversations FOR UPDATE
  USING (user_id = auth.uid() OR mentor_id = auth.uid());

CREATE POLICY "Participants can delete own conversations"
  ON public.mentor_conversations FOR DELETE
  USING (user_id = auth.uid());

-- Polityki RLS dla mentor_messages
CREATE POLICY "Participants can view messages"
  ON public.mentor_messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.mentor_conversations mc
      WHERE mc.id = conversation_id
      AND (mc.user_id = auth.uid() OR mc.mentor_id = auth.uid())
    )
  );

CREATE POLICY "Participants can send messages"
  ON public.mentor_messages FOR INSERT
  WITH CHECK (
    sender_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM public.mentor_conversations mc
      WHERE mc.id = conversation_id
      AND (mc.user_id = auth.uid() OR mc.mentor_id = auth.uid())
    )
  );

CREATE POLICY "Participants can mark messages as read"
  ON public.mentor_messages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.mentor_conversations mc
      WHERE mc.id = conversation_id
      AND (mc.user_id = auth.uid() OR mc.mentor_id = auth.uid())
    )
  );

-- Indeksy
CREATE INDEX idx_mentor_conversations_user ON public.mentor_conversations(user_id);
CREATE INDEX idx_mentor_conversations_mentor ON public.mentor_conversations(mentor_id);
CREATE INDEX idx_mentor_conversations_status ON public.mentor_conversations(status);
CREATE INDEX idx_mentor_messages_conversation ON public.mentor_messages(conversation_id);
CREATE INDEX idx_mentor_messages_sender ON public.mentor_messages(sender_id);
CREATE INDEX idx_mentor_messages_created ON public.mentor_messages(created_at DESC);

-- Trigger dla updated_at
CREATE TRIGGER update_mentor_conversations_updated_at
  BEFORE UPDATE ON public.mentor_conversations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Realtime dla wiadomości
ALTER PUBLICATION supabase_realtime ADD TABLE public.mentor_messages;