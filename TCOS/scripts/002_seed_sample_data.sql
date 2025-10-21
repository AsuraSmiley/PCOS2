-- Insert sample contestants
INSERT INTO contestants (name, number, category) VALUES
  ('Sarah Johnson', 1, 'Singing'),
  ('Michael Chen', 2, 'Dancing'),
  ('Emma Rodriguez', 3, 'Singing'),
  ('David Kim', 4, 'Magic'),
  ('Olivia Brown', 5, 'Dancing')
ON CONFLICT (number) DO NOTHING;
