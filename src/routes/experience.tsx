import { createFileRoute } from "@tanstack/react-router";
import { experience } from "@/data/profile";
import { PageHeader, Section, Timeline, meta } from "@/components/Site";

export const Route = createFileRoute("/experience")({
  head: () => meta("Professional Experience — Prof. Lalit Kumar", "Career timeline of Prof. Lalit Kumar across BITS Pilani, DRDO and CSIR-CEERI."),
  component: () => (
    <>
      <PageHeader eyebrow="Professional Journey" title="Professional Experience" />
      <Section><Timeline items={experience} /></Section>
    </>
  ),
});
