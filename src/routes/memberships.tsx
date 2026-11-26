import { createFileRoute } from "@tanstack/react-router";
import { fellowships, memberships } from "@/data/profile";
import { PageHeader, Section, Card, meta } from "@/components/Site";

export const Route = createFileRoute("/memberships")({
  head: () => meta("Professional Memberships — Prof. Lalit Kumar", "Fellowships and memberships of Prof. Lalit Kumar: INAE, IETE, VEDA-S, IEEE and more."),
  component: () => (
    <>
      <PageHeader eyebrow="Affiliations" title="Professional Memberships" />
      <Section title="Fellowships">
        <div className="grid gap-5 md:grid-cols-2">
          {fellowships.map((f) => (<Card key={f.abbr}><p className="font-serif text-2xl font-bold text-gold">{f.abbr}</p><p className="mt-2 text-primary">{f.name}</p></Card>))}
        </div>
      </Section>
      <Section title="Memberships">
        <div className="grid gap-4 md:grid-cols-3">{memberships.map((m) => <Card key={m}><p className="text-primary">{m}</p></Card>)}</div>
      </Section>
    </>
  ),
});
