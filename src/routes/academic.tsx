import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Landmark } from "lucide-react";
import { education, leadershipPrograms, affiliations } from "@/data/profile";
import { PageHeader, Section, Card, Timeline, meta } from "@/components/Site";

export const Route = createFileRoute("/academic")({
  head: () => meta("Academic Profile — Prof. Lalit Kumar", "Education, leadership programmes and academic affiliations of Prof. Lalit Kumar."),
  component: () => (
    <>
      <PageHeader eyebrow="Academic Profile" title="Education & Academic Affiliations" />
      <Section title="Education">
        {education.map((e) => (<Card key={e.degree}><GraduationCap className="text-gold" /><h3 className="mt-3 text-lg font-bold text-primary">{e.degree}</h3><p className="text-muted-foreground">{e.place}</p></Card>))}
      </Section>
      <Section title="Leadership Programmes">
        <div className="grid gap-4 md:grid-cols-3">
          {leadershipPrograms.map((l) => (<Card key={l}><Landmark className="text-gold" /><p className="mt-3 text-primary">{l}</p></Card>))}
        </div>
      </Section>
      <Section title="Academic Affiliations"><Timeline items={affiliations} /></Section>
    </>
  ),
});
