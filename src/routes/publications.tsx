import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { publications, profile } from "@/data/profile";
import { PageHeader, Section, Card, meta } from "@/components/Site";

export const Route = createFileRoute("/publications")({
  head: () => meta("Publications — Prof. Lalit Kumar", "Journal and conference publications of Prof. Lalit Kumar."),
  component: () => (
    <>
      <PageHeader eyebrow="Scholarship" title="Publications">
        The complete, up-to-date record is available on <a className="text-primary underline hover:text-gold" href={profile.orcid} target="_blank" rel="noreferrer">ORCID</a>.
      </PageHeader>
      <Section>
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
    </>
  ),
});
