CREATE TABLE public.student_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 100),
  student_id text NOT NULL CHECK (char_length(student_id) BETWEEN 1 AND 40),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 20),
  program text NOT NULL CHECK (char_length(program) BETWEEN 1 AND 100),
  year_of_study text CHECK (year_of_study IS NULL OR char_length(year_of_study) <= 30),
  purpose text NOT NULL CHECK (char_length(purpose) BETWEEN 1 AND 60),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 150),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000)
);
GRANT INSERT ON public.student_messages TO anon, authenticated;
GRANT ALL ON public.student_messages TO service_role;
ALTER TABLE public.student_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a message" ON public.student_messages FOR INSERT TO anon, authenticated WITH CHECK (true);