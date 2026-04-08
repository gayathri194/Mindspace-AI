-- MindSpace AI – Supabase Schema
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor)

-- Create thoughts table
CREATE TABLE IF NOT EXISTS thoughts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  thought_text TEXT NOT NULL,
  emotion TEXT,
  analysis TEXT,
  overthinking JSONB,
  reframe TEXT,
  actions JSONB,
  mood INTEGER CHECK (mood >= 1 AND mood <= 5),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create index for faster user queries
CREATE INDEX idx_thoughts_user_id ON thoughts(user_id);
CREATE INDEX idx_thoughts_created_at ON thoughts(created_at DESC);

-- Enable Row Level Security
ALTER TABLE thoughts ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own thoughts
CREATE POLICY "Users can read own thoughts"
  ON thoughts FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own thoughts
CREATE POLICY "Users can insert own thoughts"
  ON thoughts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Allow anonymous inserts (for users not logged in)
CREATE POLICY "Allow anonymous inserts"
  ON thoughts FOR INSERT
  WITH CHECK (user_id IS NULL);

-- Policy: Allow anonymous reads (for demo/non-auth usage)
CREATE POLICY "Allow anonymous reads"
  ON thoughts FOR SELECT
  USING (user_id IS NULL);
