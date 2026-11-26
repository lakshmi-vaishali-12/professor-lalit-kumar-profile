import { createFileRoute } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { researchAreas } from "@/data/profile";
import { PageHeader, Section, Card, Placeholder, meta } from "@/components/Site";

export const Route = createFileRoute("/research")({
  head: () => meta("Research Interests — Prof. Lalit Kumar", "Research areas of Prof. Lalit Kumar in microwave tubes, vacuum electron devices and electron devices."),
  component: () => (
    <>
      <PageHeader eyebrow="Research" title="Research Interests & Expertise" />
      <Section title="Research Areas">
        <div className="grid gap-5 md:grid-cols-3">
          {researchAreas.map((r) => (<Card key={r.title}><Radio className="text-gold" /><h3 className="mt-3 font-bold text-primary">{r.title}</h3><p className="mt-2 text-sm text-muted-foreground">{r.text}</p></Card>))}
        </div>
      </Section>
      <Section title="Research Contributions"><Placeholder>Add key research contributions and projects led.</Placeholder></Section>
      <Section title="Technical Expertise"><Placeholder>Add specific technical skills, methods and tools.</Placeholder></Section>
    </>
  ),
});
