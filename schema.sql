CREATE TABLE IF NOT EXISTS journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_date DATE NOT NULL DEFAULT CURRENT_DATE,
  mood TEXT DEFAULT 'produktif',
  learned TEXT DEFAULT '',
  experienced TEXT DEFAULT '',
  done TEXT DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_journal_entry_date
  ON journal_entries (entry_date DESC);

-- Aktifkan RLS & policy demo (sesuaikan dengan auth jika aplikasi bersifat privat)
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read/write demo"
  ON journal_entries
  FOR ALL
  USING (true)
  WITH CHECK (true);
