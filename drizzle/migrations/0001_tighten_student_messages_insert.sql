DROP POLICY IF EXISTS "Anyone can send a message" ON public.student_messages;
CREATE POLICY "Anyone can send a valid message" ON public.student_messages
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(full_name)) BETWEEN 1 AND 100
  AND char_length(btrim(student_id)) BETWEEN 1 AND 40
  AND char_length(email) BETWEEN 3 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (phone IS NULL OR (char_length(phone) <= 20 AND phone ~ '^[+0-9\s-]*$'))
  AND char_length(btrim(program)) BETWEEN 1 AND 100
  AND (year_of_study IS NULL OR char_length(year_of_study) <= 30)
  AND char_length(btrim(purpose)) BETWEEN 1 AND 60
  AND char_length(btrim(subject)) BETWEEN 1 AND 150
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
);