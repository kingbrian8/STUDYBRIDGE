-- Seed Grades
INSERT INTO grades (level, slug, description) VALUES
('Grade 8', 'grade-8', 'Senior Phase foundation'),
('Grade 9', 'grade-9', 'Key phase before subject choice'),
('Grade 10', 'grade-10', 'FET Phase: Subject specialization'),
('Grade 11', 'grade-11', 'Intensive exam preparation'),
('Grade 12', 'grade-12', 'Matric: Final year & NSC exams')
ON CONFLICT (slug) DO NOTHING;

-- Seed Subjects
INSERT INTO subjects (name, slug, icon_name, color_class, description) VALUES
('Mathematics', 'mathematics', 'Calculator', 'bg-primary-cyan', 'Study materials & quizzes'),
('Maths Literacy', 'maths-literacy', 'BookOpenCheck', 'bg-indigo-500', 'Study materials & quizzes'),
('Physical Sciences', 'physical-sciences', 'FlaskConical', 'bg-primary-orange', 'Study materials & quizzes'),
('Life Sciences', 'life-sciences', 'Dna', 'bg-accent-lime', 'Study materials & quizzes'),
('Accounting', 'accounting', 'BadgeDollarSign', 'bg-amber-500', 'Study materials & quizzes'),
('Geography', 'geography', 'Globe2', 'bg-cyan-500', 'Study materials & quizzes'),
('Business Studies', 'business-studies', 'Briefcase', 'bg-accent-pink', 'Study materials & quizzes'),
('English', 'english', 'Languages', 'bg-accent-purple', 'Study materials & quizzes'),
('Social Sciences', 'social-sciences', 'History', 'bg-accent-red', 'Study materials & quizzes')
ON CONFLICT (slug) DO NOTHING;

-- Link Grades to Subjects (Example: Math is in all FET grades)
-- This is a simplified linking; in a real scenario, you'd match IDs.
-- For this seed script, we'll assume all subjects are available for all grades for now.
INSERT INTO grade_subjects (grade_id, subject_id)
SELECT g.id, s.id 
FROM grades g, subjects s
ON CONFLICT DO NOTHING;

-- Seed Resources
INSERT INTO resources (title, slug, description, icon_name, count_label) VALUES
('Formula Sheets', 'formula-sheets', 'Quick access to all essential formulas for Maths and Physics.', 'Zap', '25+ Sheets'),
('Study Guides', 'study-guides', 'Comprehensive guides covering core concepts and exam tips.', 'FileText', '40+ Guides'),
('Key Exam Tips', 'key-exam-tips', 'Most repeated questions and strategies for tackling finals.', 'Lightbulb', '100+ Tips')
ON CONFLICT (slug) DO NOTHING;
