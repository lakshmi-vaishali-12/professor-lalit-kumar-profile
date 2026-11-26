import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Linkedin, Globe, IdCard } from "lucide-react";
import { profile } from "@/data/profile";
import { PageHeader, Section, Card, meta } from "@/components/Site";

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact — Prof. Lalit Kumar", "Office address, phone and professional links for Prof. Lalit Kumar, BITS Pilani Hyderabad Campus."),
  component: () => (
    <>
      <PageHeader eyebrow="Get in Touch" title="Contact" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card><MapPin className="text-gold" /><h3 className="mt-3 font-bold text-primary">Office Address</h3>{profile.address.map((a) => <p key={a} className="text-muted-foreground">{a}</p>)}</Card>
          <Card className="grid gap-3">
            <a href={tel(profile.officePhone)} className="flex items-center gap-3 hover:text-gold"><Phone size={18} className="text-gold" /> Office: {profile.officePhone}</a>
            <a href={tel(profile.mobile)} className="flex items-center gap-3 hover:text-gold"><Phone size={18} className="text-gold" /> Mobile: {profile.mobile}</a>
            {profile.email ? <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-gold"><Mail size={18} className="text-gold" /> {profile.email}</a>
              : <p className="flex items-center gap-3 text-muted-foreground"><Mail size={18} className="text-gold" /> Email: [to be added]</p>}
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-gold"><Linkedin size={18} className="text-gold" /> LinkedIn</a>
            <a href={profile.orcid} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-gold"><IdCard size={18} className="text-gold" /> ORCID 0000-0002-7200-8613</a>
            <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-gold"><Globe size={18} className="text-gold" /> drlalitkumar.com</a>
          </Card>
        </div>
        <iframe title="BITS Pilani Hyderabad Campus map" className="mt-8 h-80 w-full rounded-md border border-border" loading="lazy" src="https://www.google.com/maps?q=BITS+Pilani+Hyderabad+Campus&output=embed" />
      </Section>
    </>
  ),
});
