import { createFileRoute } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";
import { editorial } from "@/data/profile";
import { PageHeader, Section, Card, meta } from "@/components/Site";

export const Route = createFileRoute("/editorial")({
  head: () => meta("Editorial Responsibilities — Prof. Lalit Kumar", "Editorial roles of Prof. Lalit Kumar with IEEE Electron Device Letters and IEEE Transactions on Electron Devices."),
  component: () => (
    <>
      <PageHeader eyebrow="Journal Service" title="Editorial Responsibilities" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {editorial.map((e) => (<Card key={e.journal}><BookMarked className="text-gold" /><p className="mt-3 text-xs font-bold tracking-wider text-gold">{e.period}</p><h3 className="font-bold text-primary">{e.journal}</h3><p className="text-muted-foreground">{e.role}</p></Card>))}
        </div>
      </Section>
    </>
  ),
});
