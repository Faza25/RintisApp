CREATE TABLE roadmaps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  revision uuid NOT NULL,
  project text NOT NULL,
  skill text NOT NULL,
  plan jsonb NOT NULL CHECK (jsonb_typeof(plan->'missions') = 'array' AND jsonb_array_length(plan->'missions') > 0),
  completed integer NOT NULL DEFAULT 0 CHECK (completed BETWEEN 0 AND jsonb_array_length(plan->'missions')),
  UNIQUE (user_id, revision, project, skill)
);
