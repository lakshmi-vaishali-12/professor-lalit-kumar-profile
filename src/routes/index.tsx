import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Award, Building2, GraduationCap } from "lucide-react";
import { profile, awards, fellowships } from "@/data/profile";
import { Card, Section, meta } from "@/components/Site";

export const Route = createFileRoute("/")({
  head: () => meta("Prof. Lalit Kumar — Sr. Professor of Practice, BITS Pilani Hyderabad", "Prof. Lalit Kumar (FNAE, FIETE, FVEDAS, SMIEEE): Sr. Professor of Practice, EEE, BITS Pilani Hyderabad; Editor IEEE; former Director MTRDC-DRDO."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-[auto_1fr] md:py-28">
          <div className="fade-up mx-auto flex h-56 w-56 flex-col items-center justify-center rounded-full border-4 border-gold bg-primary text-center md:h-72 md:w-72">
            <span className="font-serif text-6xl font-bold text-gold">LK</span>
            <span className="mt-2 text-xs opacity-70">Photograph placeholder</span>
          </div>
          <div className="fade-up">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Faculty Profile</p>
            <h1 className="mt-3 text-4xl font-bold md:text-6xl">Prof. LALIT KUMAR</h1>
            <p className="mt-3 text-lg tracking-widest text-gold">{profile.credentials.join(" · ")}</p>
            <p className="mt-6 text-lg">{profile.title}, {profile.department}</p>
            <p className="opacity-80">{profile.institution}</p>
            <p className="mt-6 max-w-2xl opacity-85">
              A senior scientist and academic leader in microwave and vacuum electron devices, with decades of
              R&amp;D leadership at CSIR-CEERI and DRDO, and editorial service to IEEE electron devices journals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/research" className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-bold text-navy transition hover:opacity-90">Explore Research <ArrowRight size={16} /></Link>
              <Link to="/publications" className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/40 px-5 py-3 font-bold transition hover:border-gold hover:text-gold">View Publications</Link>
            </div>
          </div>
        </div>
      </section>

      <Section title="Leadership & Service">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.roles.map((r) => (
            <Card key={r}><Building2 className="text-gold" /><p className="mt-3 font-serif font-bold text-primary">{r}</p></Card>
          ))}
        </div>
      </Section>

      <Section title="At a Glance">
        <div className="grid gap-5 md:grid-cols-3">
          <Link to="/academic"><Card className="h-full"><GraduationCap className="text-gold" /><h3 className="mt-3 font-bold text-primary">Ph.D. (Physics)</h3><p className="mt-1 text-sm text-muted-foreground">BITS Pilani · Leadership programmes at NIAS, IIM & Harvard Kennedy School</p></Card></Link>
          <Link to="/memberships"><Card className="h-full"><BookOpen className="text-gold" /><h3 className="mt-3 font-bold text-primary">{fellowships.length} Fellowships & Senior Membership</h3><p className="mt-1 text-sm text-muted-foreground">INAE, IETE, VEDA-S, IEEE</p></Card></Link>
          <Link to="/awards"><Card className="h-full"><Award className="text-gold" /><h3 className="mt-3 font-bold text-primary">{awards.length} Awards & Honours</h3><p className="mt-1 text-sm text-muted-foreground">Including VEDA-S Lifetime Achievement Award 2024 and two DRDO Agni Awards</p></Card></Link>
        </div>
      </Section>
    </>
  );
}
