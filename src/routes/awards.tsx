import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { awards } from "@/data/profile";
import { PageHeader, Section, Card, meta } from "@/components/Site";

export const Route = createFileRoute("/awards")({
  head: () => meta("Awards & Achievements — Prof. Lalit Kumar", "Honours of Prof. Lalit Kumar including the VEDA-S Lifetime Achievement Award and DRDO Agni Awards."),
  component: () => (
    <>
      <PageHeader eyebrow="Recognition" title="Awards & Achievements" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {awards.map((a, i) => (
            <Card key={i} className="flex gap-4">
              <Award className="shrink-0 text-gold" />
              <div>
                {a.year && <p className="text-xs font-bold tracking-wider text-gold">{a.year}</p>}
                <h3 className="font-bold text-primary">{a.title}</h3>
                {a.note && <p className="mt-1 text-sm text-muted-foreground">{a.note}</p>}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  ),
});
