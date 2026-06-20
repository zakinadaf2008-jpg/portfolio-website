
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_insert_messages" ON messages
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "allow_select_messages" ON messages
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "allow_delete_messages" ON messages
  FOR DELETE TO authenticated
  USING (true);

CREATE POLICY "allow_update_messages" ON messages
  FOR UPDATE TO authenticated
  USING (true)
  WITH CHECK (true);
