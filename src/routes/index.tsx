import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Award, BookMarked, GraduationCap, Landmark, Radio, ExternalLink, MapPin, Phone, Mail, Linkedin, Globe, IdCard } from "lucide-react";
import { profile, education, leadershipPrograms, affiliations, researchAreas, publications, experience, fellowships, memberships, awards, editorial } from "@/data/profile";
import { Section, Card, Timeline, Placeholder, Reveal, nav } from "@/components/Site";
import { StudentForm } from "@/components/StudentForm";
import portrait from "@/assets/lalit-kumar.jpg.asset.json";

const title = "Prof. Lalit Kumar — Sr. Professor of Practice, BITS Pilani Hyderabad";
const desc = "Prof. Lalit Kumar (FNAE, FIETE, FVEDAS, SMIEEE): Sr. Professor of Practice, EEE, BITS Pilani Hyderabad. Students can send him a message here.";
const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
const accentText = ["text-teal", "text-coral", "text-sky", "text-gold"] as const;
const accentBorders = ["border-t-teal", "border-t-coral", "border-t-sky", "border-t-gold"] as const;
const accentLeftBorders = ["border-l-teal", "border-l-coral", "border-l-sky", "border-l-gold"] as const;
const serviceHighlights = [
  "border-teal/50 bg-teal/20 hover:bg-teal/35 focus-visible:ring-teal",
  "border-coral/50 bg-coral/20 hover:bg-coral/35 focus-visible:ring-coral",
  "border-sky/50 bg-sky/20 hover:bg-sky/35 focus-visible:ring-sky",
  "border-gold/50 bg-gold/25 hover:bg-gold/40 focus-visible:ring-gold",
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "profile" }, { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section id="home" className="hero-surface text-navy-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 md:grid-cols-[auto_1fr] md:gap-12 md:py-14">
          <img src={portrait.url} alt="Prof. Lalit Kumar" width={637} height={637} fetchPriority="high" className="fade-up mx-auto h-56 w-56 rounded-full border-4 border-gold object-cover transition-transform duration-500 hover:scale-105 md:h-72 md:w-72" />
          <div className="fade-up">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Faculty Profile</p>
            <h1 className="mt-3 text-4xl font-bold md:text-6xl">Prof. LALIT KUMAR</h1>
            <p className="mt-3 text-lg tracking-widest text-gold">{profile.credentials.join(" · ")}</p>
            <p className="mt-6 text-lg">{profile.title}, {profile.department}</p>
            <p className="opacity-80">{profile.institution}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#research" className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-bold text-navy transition hover:-translate-y-0.5">Explore Research <ArrowRight size={16} /></a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md border-2 border-teal px-5 py-3 font-bold transition hover:-translate-y-0.5 hover:bg-teal hover:text-navy">Message the Professor</a>
            </div>
          </div>
        </div>
        <nav aria-label="Homepage services" className="border-y border-border bg-secondary text-foreground">
          <div className="mx-auto flex max-w-7xl flex-nowrap gap-2 overflow-x-auto px-5 py-4">
            {nav.map((service, i) => (
              <a key={service.id} href={`#${service.id}`} className={`flex min-h-12 flex-1 shrink-0 items-center justify-center whitespace-nowrap rounded-md border px-2 py-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${serviceHighlights[i % serviceHighlights.length] ?? serviceHighlights[0]}`}>
                {service.label}
              </a>
            ))}
          </div>
        </nav>
      </section>

      <Section id="about" eyebrow="About" title="About the Professor">
        <div className="space-y-5 text-lg leading-relaxed">
          <p>His career spans scientific research at the Microwave Tube Division of CSIR-CEERI, Pilani, and leadership of MTRDC-DRDO, Bangalore, as Outstanding Scientist &amp; Director (2009–15). He later served as Chairman of CEPTAM-DRDO, Delhi (2016–18), before joining BITS Pilani, Hyderabad.</p>
          <Placeholder>Add a personal biography / research philosophy here.</Placeholder>
        </div>
      </Section>

      <Section id="academic" eyebrow="Academic Profile" title="Education & Affiliations" alt>
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e) => <Card key={e.degree} className="border-t-4 border-t-teal"><GraduationCap className="text-teal" /><h3 className="mt-3 text-lg font-bold text-primary">{e.degree}</h3><p className="text-muted-foreground">{e.place}</p></Card>)}
          <Card className="border-t-4 border-t-coral"><Landmark className="text-coral" /><h3 className="mt-3 font-bold text-primary">Leadership Programmes</h3><ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">{leadershipPrograms.map((l) => <li key={l}>{l}</li>)}</ul></Card>
        </div>
        <h3 className="mb-6 mt-12 text-xl font-bold text-primary">Academic Affiliations</h3>
        <Timeline items={affiliations} />
      </Section>

      <Section id="research" eyebrow="Research" title="Research Interests">
        <div className="grid gap-5 md:grid-cols-3">
          {researchAreas.map((r, i) => <Card key={r.title} className={`border-t-4 ${accentBorders[i % accentBorders.length]!}`}><Radio className={accentText[i % accentText.length]!} /><h3 className="mt-3 font-bold text-primary">{r.title}</h3><p className="mt-2 text-sm text-muted-foreground">{r.text}</p></Card>)}
        </div>
        <div className="mt-6"><Placeholder>Add research contributions and technical expertise.</Placeholder></div>
      </Section>

      <Section id="publications" eyebrow="Scholarship" title="Publications" alt>
        <ol className="space-y-4">
          {publications.map((p, i) => (
            <li key={i}><Card className={p.placeholder ? "border-dashed" : ""}>
              {p.placeholder && <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gold">Placeholder entry</p>}
              <h3 className="font-bold text-primary">{p.title}</h3>
              <p className="mt-1 text-sm">{p.authors}</p>
              <p className="text-sm italic text-muted-foreground">{p.venue}, {p.year}</p>
              <a href={p.link} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-gold">DOI / Link <ExternalLink size={14} /></a>
            </Card></li>
          ))}
        </ol>
      </Section>

      <Section id="experience" eyebrow="Professional Journey" title="Professional Experience"><Timeline items={experience} /></Section>

      <Section id="memberships" eyebrow="Affiliations" title="Professional Memberships" alt>
        <div className="grid gap-5 md:grid-cols-2">
          {fellowships.map((f, i) => <Card key={f.abbr} className={`border-l-4 ${accentLeftBorders[i % accentLeftBorders.length]!}`}><p className={`font-serif text-2xl font-bold ${accentText[i % accentText.length]!}`}>{f.abbr}</p><p className="mt-2 text-primary">{f.name}</p></Card>)}
        </div>
        <p className="mt-6 text-muted-foreground"><span className="font-bold text-primary">Member: </span>{memberships.join(" · ")}</p>
      </Section>

      <Section id="awards" eyebrow="Recognition" title="Awards & Achievements">
        <div className="grid gap-5 md:grid-cols-2">
          {awards.map((a, i) => (
            <Card key={i} className="flex gap-4"><Award className={`shrink-0 ${accentText[i % accentText.length]!}`} /><div>
              {a.year && <p className="text-xs font-bold tracking-wider text-gold">{a.year}</p>}
              <h3 className="font-bold text-primary">{a.title}</h3>
              {a.note && <p className="mt-1 text-sm text-muted-foreground">{a.note}</p>}
            </div></Card>
          ))}
        </div>
      </Section>

      <Section id="editorial" eyebrow="Journal Service" title="Editorial Responsibilities" alt>
        <div className="grid gap-5 md:grid-cols-2">
          {editorial.map((e, i) => <Card key={e.journal} className={`border-t-4 ${accentBorders[i % accentBorders.length]!}`}><BookMarked className={accentText[i % accentText.length]!} /><p className="mt-3 text-xs font-bold tracking-wider text-gold">{e.period}</p><h3 className="font-bold text-primary">{e.journal}</h3><p className="text-muted-foreground">{e.role}</p></Card>)}
        </div>
      </Section>

      <Section id="contact" eyebrow="Students" title="Contact & Student Messages">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal><Card className="grid gap-3 text-sm">
            <p className="flex gap-3"><MapPin size={18} className="shrink-0 text-gold" /><span>{profile.address.join(", ")}</span></p>
            <a href={tel(profile.officePhone)} className="flex gap-3 hover:text-gold"><Phone size={18} className="text-gold" /> {profile.officePhone}</a>
            <a href={tel(profile.mobile)} className="flex gap-3 hover:text-gold"><Phone size={18} className="text-gold" /> {profile.mobile}</a>
            <p className="flex gap-3 text-muted-foreground"><Mail size={18} className="text-gold" /> Email: [to be added]</p>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-gold"><Linkedin size={18} className="text-gold" /> LinkedIn</a>
            <a href={profile.orcid} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-gold"><IdCard size={18} className="text-gold" /> ORCID</a>
            <a href={profile.website} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-gold"><Globe size={18} className="text-gold" /> drlalitkumar.com</a>
          </Card></Reveal>
          <StudentForm />
        </div>
      </Section>
    </>
  );
}
