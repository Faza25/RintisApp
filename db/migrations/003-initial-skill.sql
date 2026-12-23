ALTER TABLE project_preferences ADD COLUMN skill text
  CHECK (skill IS NULL OR (selected IS NOT NULL AND skill IN ('beginner', 'basics', 'interactive')));
