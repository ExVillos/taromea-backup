-- Delete duplicate journal entries, keeping only one from each group
-- Using a CTE with DISTINCT ON to find entries to keep
WITH entries_to_keep AS (
  SELECT DISTINCT ON (user_id, spread_name, COALESCE(question, ''), created_at) id
  FROM journal_entries
  ORDER BY user_id, spread_name, COALESCE(question, ''), created_at, id
)
DELETE FROM journal_entries 
WHERE id NOT IN (SELECT id FROM entries_to_keep);

-- Create a unique index to prevent future duplicates
CREATE UNIQUE INDEX IF NOT EXISTS journal_entries_unique_user_spread_time_idx 
ON journal_entries (user_id, spread_name, COALESCE(question, ''), created_at);