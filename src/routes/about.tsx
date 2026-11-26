import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { PageHeader, Section, Placeholder, meta } from "@/components/Site";

export const Route = createFileRoute("/about")({
  head: () => meta("About Prof. Lalit Kumar", "Background of Prof. Lalit Kumar, scientist, R&D leader and Sr. Professor of Practice at BITS Pilani Hyderabad."),
  component: () => (
    <>
      <PageHeader eyebrow="About" title="About the Professor" />
      <Section>
        <div className="space-y-5 text-lg leading-relaxed">
          <p>Prof. Lalit Kumar is {profile.title} in the {profile.department} at {profile.institution}.</p>
          <p>His career spans scientific research at the Microwave Tube Division of CSIR-CEERI, Pilani, and leadership of the Microwave Tube Research &amp; Development Centre (MTRDC-DRDO), Bangalore, where he served as Outstanding Scientist &amp; Director (2009–15). He later served as Chairman of the Centre for Personnel Talent Management (CEPTAM-DRDO), Delhi (2016–18).</p>
          <p>He is a Fellow of INAE and IETE, Founder President &amp; Fellow of the Vacuum Electron Devices &amp; Applications Society, and a Senior Member of IEEE. He serves as Editor of IEEE Electron Device Letters and previously of IEEE Transactions on Electron Devices.</p>
          <Placeholder>Add a personal biography / statement of research philosophy here.</Placeholder>
        </div>
      </Section>
    </>
  ),
});
