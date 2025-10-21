-- Create contestants table
CREATE TABLE IF NOT EXISTS contestants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  number INTEGER NOT NULL UNIQUE,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()```sql file="scripts/001_create_tables.sql"
-- Create contestants table
CREATE TABLE IF NOT EXISTS contestants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  number INTEGER NOT NULL UNIQUE,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create scores table
CREATE TABLE IF NOT EXISTS scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contestant_id UUID NOT NULL REFERENCES contestants(id) ON DELETE CASCADE,
  judge_name TEXT NOT NULL,
  score DECIMAL(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
  criteria TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_scores_contestant_id ON scores(contestant_id);
CREATE INDEX IF NOT EXISTS idx_contestants_number ON contestants(number);

-- Enable Row Level Security
ALTER TABLE contestants ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since judges don't need authentication for this use case)
-- Allow anyone to view contestants
CREATE POLICY "Allow public to view contestants" ON contestants FOR SELECT USING (true);
CREATE POLICY "Allow public to insert contestants" ON contestants FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public to update contestants" ON contestants FOR UPDATE USING (true);
CREATE POLICY "Allow public to delete contestants" ON contestants FOR DELETE USING (true);

-- Allow anyone to view and insert scores
CREATE POLICY "Allow public to view scores" ON scores FOR SELECT USING (true);
CREATE POLICY "Allow public to insert scores" ON scores FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public to update scores" ON scores FOR UPDATE USING (true);
CREATE POLICY "Allow public to delete scores" ON scores FOR DELETE USING (true);
