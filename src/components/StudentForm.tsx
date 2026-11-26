import { useState } from "react";
import { z } from "zod";
import { Send, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  full_name: z.string().trim().min(1, "Name is required").max(100),
  student_id: z.string().trim().min(1, "Student ID is required").max(40),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(20).regex(/^[+\d\s-]*$/, "Digits only").optional(),
  program: z.string().trim().min(1, "Programme is required").max(100),
  year_of_study: z.string().trim().max(30).optional(),
  purpose: z.string().trim().min(1, "Choose a purpose").max(60),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const purposes = ["Course query", "Project / thesis guidance", "Research opportunity", "Internship / recommendation", "Appointment request", "Other"];
const field = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-ring/30";

export function StudentForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const cleaned = Object.fromEntries(Object.entries(raw).filter(([, v]) => v.trim() !== ""));
    const parsed = schema.safeParse(cleaned);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { const k = String(i.path[0]); if (!errs[k]) errs[k] = i.message; });
      setErrors(errs); return;
    }
    setErrors({}); setStatus("sending");
    const { error } = await supabase.from("student_messages").insert({ ...parsed.data, phone: parsed.data.phone ?? null, year_of_study: parsed.data.year_of_study ?? null });
    if (error) { setStatus("error"); return; }
    form.reset(); setStatus("sent");
  }

  if (status === "sent") return (
    <div className="fade-up rounded-md border border-gold bg-accent p-8 text-center">
      <CheckCircle2 className="mx-auto text-gold" size={40} />
      <p className="mt-3 font-serif text-xl font-bold text-primary">Message sent</p>
      <p className="mt-1 text-muted-foreground">Thank you. Your message has been delivered to Prof. Lalit Kumar.</p>
      <button onClick={() => setStatus("idle")} className="mt-5 text-sm font-bold text-primary underline hover:text-gold">Send another message</button>
    </div>
  );

  const F = ({ name, label, children }: { name: string; label: string; children: React.ReactNode }) => (
    <label className="grid gap-1.5 text-sm font-bold text-primary">{label}{children}{errors[name] && <span className="text-xs font-normal text-destructive">{errors[name]}</span>}</label>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-md border border-border bg-card p-6 sm:grid-cols-2">
      <F name="full_name" label="Full name *"><input name="full_name" maxLength={100} className={field} /></F>
      <F name="student_id" label="Student ID *"><input name="student_id" maxLength={40} placeholder="e.g. 2023A3PS0000H" className={field} /></F>
      <F name="email" label="Email *"><input name="email" type="email" maxLength={255} className={field} /></F>
      <F name="phone" label="Phone"><input name="phone" maxLength={20} className={field} /></F>
      <F name="program" label="Programme / Branch *"><input name="program" maxLength={100} placeholder="e.g. B.E. EEE" className={field} /></F>
      <F name="year_of_study" label="Year of study"><select name="year_of_study" className={field} defaultValue=""><option value="">Select</option>{["1st year","2nd year","3rd year","4th year","Masters","PhD"].map((y) => <option key={y}>{y}</option>)}</select></F>
      <div className="sm:col-span-2"><F name="purpose" label="Purpose *"><select name="purpose" className={field} defaultValue=""><option value="">Select a purpose</option>{purposes.map((p) => <option key={p}>{p}</option>)}</select></F></div>
      <div className="sm:col-span-2"><F name="subject" label="Subject *"><input name="subject" maxLength={150} className={field} /></F></div>
      <div className="sm:col-span-2"><F name="message" label="Message *"><textarea name="message" rows={5} maxLength={2000} className={field} /></F></div>
      {status === "error" && <p className="text-sm text-destructive sm:col-span-2">Something went wrong. Please try again.</p>}
      <button disabled={status === "sending"} className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-navy disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
        <Send size={16} /> {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
