import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X, ArrowUp, Moon, Sun } from "lucide-react";
import { profile } from "@/data/profile";
import deptLogo from "@/assets/eee-dept-logo.png.asset.json";

export const nav = [
  { id: "about", label: "About" },
  { id: "academic", label: "Academic" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "memberships", label: "Memberships" },
  { id: "awards", label: "Awards" },
  { id: "editorial", label: "Editorial" },
  { id: "contact", label: "Contact" },
] as const;

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    setDark(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  function toggleTheme() {
    setDark((current) => {
      const next = !current;
      window.localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  }

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      title={dark ? "Light theme" : "Dark theme"}
      onClick={toggleTheme}
      className="rounded-md p-2 transition hover:text-gold"
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const touchX = useRef<number | null>(null);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#home" aria-label="BITS Pilani Hyderabad Campus — Department of Electrical and Electronics Engineering, home" className="flex min-w-0 items-center">
          <img src={deptLogo.url} alt="BITS Pilani Hyderabad Campus — Department of Electrical and Electronics Engineering" width={1001} height={232} className="h-14 w-auto shrink-0 rounded-sm bg-white p-1.5 object-contain ring-1 ring-white/25 sm:h-16 lg:h-20" />
        </a>
        <nav className="ml-auto hidden gap-1 xl:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`relative rounded px-2.5 py-1.5 text-sm transition hover:text-gold ${active === n.id ? "text-gold" : "opacity-85"}`}>
              {n.label}
              <span className={`absolute inset-x-2.5 -bottom-0.5 h-px bg-gold transition-transform duration-300 ${active === n.id ? "scale-x-100" : "scale-x-0"}`} />
            </a>
          ))}
        </nav>
        <div className="ml-2 flex items-center gap-1">
          <ThemeToggle />
          <button
            aria-label="Toggle services menu"
            aria-expanded={open}
            aria-controls="services-menu"
            className="rounded-md border border-navy-foreground/25 p-2 transition hover:border-gold hover:text-gold xl:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="services-menu"
          aria-label="Services"
          className="fade-up grid border-t border-navy-foreground/15 px-5 py-3 xl:hidden"
          onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => { const x = e.changedTouches[0]?.clientX; if (touchX.current !== null && x !== undefined && Math.abs(x - touchX.current) > 60) setOpen(false); }}
        >
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className={`py-2 text-sm ${active === n.id ? "text-gold" : ""}`}>{n.label}</a>
          ))}
          <p className="pt-2 text-xs opacity-60">Swipe sideways to close</p>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <footer className="mt-24 bg-navy py-6 text-center text-sm text-navy-foreground/80">
        © {new Date().getFullYear()} {profile.name} · {profile.credentials.join(", ")} · BITS Pilani, Hyderabad Campus
      </footer>
      <a href="#home" aria-label="Back to top" className={`fixed bottom-6 right-6 z-40 rounded-full bg-gold p-3 text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}><ArrowUp size={18} /></a>
    </>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("is-visible"); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function Section({ id, eyebrow, title, alt, children }: { id: string; eyebrow: string; title: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={alt ? "bg-secondary" : ""}>
      <div className="mx-auto max-w-5xl px-5 py-20">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold text-primary">{title}</h2>
          <span className="gold-rule mb-10 mt-4" />
        </Reveal>
        <Reveal>{children}</Reveal>
      </div>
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
        <li key={i.org + i.role} className="group relative mb-10 last:mb-0">
          <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-background bg-gold transition-transform group-hover:scale-125" />
          {i.period && <p className="text-xs font-bold uppercase tracking-wider text-gold">{i.period}</p>}
          <h3 className="mt-1 text-lg font-bold text-primary">{i.org}</h3>
          <p className="mt-1 text-muted-foreground">{i.role}</p>
        </li>
      ))}
    </ol>
  );
}
