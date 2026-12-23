CREATE TABLE project_preferences (
  user_id text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  story text NOT NULL CHECK (char_length(story) BETWEEN 1 AND 1500),
  revision uuid NOT NULL DEFAULT gen_random_uuid(),
  variant integer NOT NULL DEFAULT 0,
  selected text
);
