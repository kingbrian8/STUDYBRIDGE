-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create grades table
CREATE TABLE IF NOT EXISTS grades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  level TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create subjects table
CREATE TABLE IF NOT EXISTS subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  icon_name TEXT, -- Mapping to Lucide icon names (e.g., 'Calculator', 'FlaskConical')
  color_class TEXT, -- Tailwind bg color (e.g., 'bg-primary-cyan')
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create junction table for Grade-Specific subjects
CREATE TABLE IF NOT EXISTS grade_subjects (
  grade_id UUID REFERENCES grades(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  PRIMARY KEY (grade_id, subject_id)
);

-- Create resources table
CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  icon_name TEXT,
  count_label TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies (Basic - Allow public read)
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE grade_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on grades" ON grades FOR SELECT USING (true);
CREATE POLICY "Allow public read access on subjects" ON subjects FOR SELECT USING (true);
CREATE POLICY "Allow public read access on grade_subjects" ON grade_subjects FOR SELECT USING (true);
CREATE POLICY "Allow public read access on resources" ON resources FOR SELECT USING (true);

-- Create past_papers table to store scraped resource links
CREATE TABLE IF NOT EXISTS past_papers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  year INTEGER,
  term TEXT,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  grade_id UUID REFERENCES grades(id) ON DELETE CASCADE,
  pdf_url TEXT,
  memo_url TEXT,
  source TEXT DEFAULT 'Scraped',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policy for past_papers
ALTER TABLE past_papers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access on past_papers" ON past_papers FOR SELECT USING (true);
