-- Create confessions table
CREATE TABLE IF NOT EXISTS confessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  date DATE DEFAULT CURRENT_DATE,
  reactions JSONB DEFAULT '{}'::jsonb,
  replies JSONB[] DEFAULT ARRAY[]::JSONB[],
  ip_hash VARCHAR(255),
  user_agent VARCHAR(255)
);

-- Create an index on date for faster queries
CREATE INDEX IF NOT EXISTS idx_confessions_date ON confessions(date);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_confessions_created_at ON confessions(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE confessions ENABLE ROW LEVEL SECURITY;

-- Create a policy allowing anyone to read confessions from today
CREATE POLICY "Allow anyone to read today's confessions" ON confessions
  FOR SELECT
  USING (date = CURRENT_DATE);

-- Create a policy allowing anyone to insert confessions
CREATE POLICY "Allow anyone to insert confessions" ON confessions
  FOR INSERT
  WITH CHECK (date = CURRENT_DATE);

-- Create a policy allowing updates to reactions and replies
CREATE POLICY "Allow updates to confessions" ON confessions
  FOR UPDATE
  USING (date = CURRENT_DATE);
