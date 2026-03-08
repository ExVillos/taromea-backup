-- Performance indexes for frequently queried columns
CREATE INDEX IF NOT EXISTS idx_journal_entries_user_created 
ON journal_entries(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_messages_recipient_created 
ON user_messages(recipient_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_messages_sender_created 
ON user_messages(sender_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_notifications_user_read 
ON user_notifications(user_id, is_read, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_mentor_conversations_updated 
ON mentor_conversations(updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_mentor_messages_conversation 
ON mentor_messages(conversation_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_spread_sessions_user_created 
ON spread_sessions(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_card_of_day_history_user_drawn 
ON card_of_day_history(user_id, drawn_at DESC);