import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academic", label: "Academic Profile" },
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/experience", label: "Experience" },
  { to: "/memberships", label: "Memberships" },
  { to: "/awards", label: "Awards" },
  { to: "/editorial", label: "Editorial" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-serif text-lg font-bold tracking-wide">
          Prof. Lalit Kumar <span className="ml-1 hidden text-xs font-normal text-gold sm:inline">BITS Pilani, Hyderabad</span>
        </Link>
        <nav className="hidden gap-1 xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="rounded px-2.5 py-1.5 text-sm opacity-85 transition hover:opacity-100 hover:text-gold [&.active]:text-gold [&.active]:opacity-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <button aria-label="Toggle menu" className="xl:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="grid border-t border-navy-foreground/15 px-5 py-3 xl:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className="py-2 text-sm [&.active]:text-gold">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-gold">{profile.credentials.join(", ")}</p>
          <p className="mt-3 text-sm opacity-80">{profile.title}, {profile.department}</p>
        </div>
        <div className="text-sm opacity-85">
          {profile.address.map((a) => <p key={a}>{a}</p>)}
        </div>
        <div className="grid content-start gap-1 text-sm">
          <a className="hover:text-gold" href={`tel:${profile.officePhone.replace(/\s/g, "")}`}>Office: {profile.officePhone}</a>
          <a className="hover:text-gold" href={`tel:${profile.mobile.replace(/\s/g, "")}`}>Mobile: {profile.mobile}</a>
          <a className="hover:text-gold" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-gold" href={profile.orcid} target="_blank" rel="noreferrer">ORCID</a>
          <a className="hover:text-gold" href={profile.website} target="_blank" rel="noreferrer">drlalitkumar.com</a>
        </div>
      </div>
      <p className="border-t border-navy-foreground/15 py-4 text-center text-xs opacity-60">© {new Date().getFullYear()} Prof. Lalit Kumar · BITS Pilani, Hyderabad Campus</p>
    </footer>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="fade-up mx-auto max-w-5xl px-5 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-bold text-primary md:text-4xl">{title}</h1>
        <span className="gold-rule mt-5" />
        {children && <div className="mt-5 max-w-3xl text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-14">
      {title && (<><h2 className="text-2xl font-bold text-primary">{title}</h2><span className="gold-rule mb-8 mt-3" /></>)}
      {children}
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card-lift rounded-md border border-border bg-card p-6 ${className}`}>{children}</div>;
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <p className="rounded-md border border-dashed border-gold bg-accent px-4 py-3 text-sm text-accent-foreground">✎ Placeholder — {children}</p>;
}

export function Timeline({ items }: { items: { org: string; role: string; period: string }[] }) {
  return (
    <ol className="relative border-l-2 border-border pl-8">
      {items.map((i) => (
        <li key={i.org + i.role} className="relative mb-10 last:mb-0">
          <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-background bg-gold" />
          {i.period && <p className="text-xs font-bold uppercase tracking-wider text-gold">{i.period}</p>}
          <h3 className="mt-1 text-lg font-bold text-primary">{i.org}</h3>
          <p className="mt-1 text-muted-foreground">{i.role}</p>
        </li>
      ))}
    </ol>
  );
}

export const meta = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "profile" },
    { name: "twitter:card", content: "summary" },
  ],
});
