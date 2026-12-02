import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import {
  ArrowUpRight, Box, Briefcase, Check, Cloud, Code, Copy, Database, GitBranch, GraduationCap,
  Layers, Mail, MapPin, MessageCircle, Moon, PenTool, Palette, Send, Server, Sun, X, type LucideIcon,
} from "lucide-react";
import { PORTFOLIO_DATA as D, type Project } from "./data";

/* Mapa de ícones usados em PORTFOLIO_DATA.skills */
const ICONS: Record<string, LucideIcon> = {
  layers: Layers, code: Code, server: Server, database: Database, palette: Palette,
  pen: PenTool, box: Box, branch: GitBranch, cloud: Cloud, check: Check,
};

/* Ícones de marca (lucide não os inclui nas versões recentes) */
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
);

/* ---------- Utilitários ---------- */

/** Fade-up ao entrar na viewport */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>{children}</div>;
}

/** Atualiza --mx/--my para o brilho que segue o cursor */
function trackGlow(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const whatsappUrl = `https://wa.me/${D.contact.whatsapp}?text=${encodeURIComponent(D.contact.whatsappMessage)}`;

// Gera link para Gmail com mensagem pré-preenchida
const gmailComposeUrl = (subject: string, body: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(D.contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Copia o e-mail e exibe "Copiado!" por 2s */
function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(D.contact.email); } catch { /* fallback silencioso */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return { copied, copy };
}

/** ScrollSpy: devolve o id da seção visível */
function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

/* ---------- Navbar ---------- */
function Navbar({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const active = useScrollSpy(D.nav.map((n) => n.id));
  const { copied, copy } = useCopyEmail();
  return (
    <header className="fixed inset-x-0 top-3 z-40 flex justify-center px-3">
      <nav className="flex w-full max-w-2xl items-center justify-between gap-1 rounded-full border border-line bg-glass p-1.5 backdrop-blur-xl">
        <div className="flex items-center overflow-x-auto">
          {D.nav.map((n) => (
            <a key={n.id} href={`#${n.id}`}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${active === n.id ? "bg-fg/10 text-fg" : "text-muted hover:text-fg"}`}>
              {n.label}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button onClick={copy} aria-label="Copiar e-mail"
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${copied ? "bg-accent text-accent-fg" : "bg-fg/5 text-fg hover:bg-fg/10"}`}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span className="hidden sm:inline">{copied ? "Copiado!" : "Copiar e-mail"}</span>
            <span className="sr-only sm:hidden">{copied ? "Copiado!" : ""}</span>
          </button>
          <button onClick={toggle} aria-label="Alternar tema"
            className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:text-accent">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const p = D.person;
  const [before, after] = p.headline.split(p.headlineHighlight);
  const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all";
  return (
    <section id="inicio" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-32 md:grid-cols-12">
      <div className="md:col-span-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              {p.available && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${p.available ? "bg-accent" : "bg-muted"}`} />
            </span>
            {p.available ? p.availabilityText : p.unavailableText}
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
            {before}<em className="text-muted">{p.headlineHighlight}</em>{after}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{p.subtitle}</p>
        </Reveal>
        <Reveal delay={300} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#projetos" className={`${btn} bg-accent text-accent-fg hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30`}>
            {p.cta.primary} <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#contato" className={`${btn} border border-line text-fg hover:border-accent hover:text-accent`}>
            {p.cta.secondary}
          </a>
        </Reveal>
      </div>
      <Reveal delay={200} className="md:col-span-4">
        <div className="glow-card overflow-hidden rounded-3xl p-2 md:rotate-2" onMouseMove={trackGlow}>
          <img src={p.avatar} alt={`Foto de ${p.name}`} className="aspect-[4/5] w-full rounded-2xl object-cover" />
          <div className="px-3 pb-2 pt-4">
            <p className="font-medium">{p.name}</p>
            <p className="text-sm text-muted">{p.role}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Projetos (Bento + filtro) ---------- */
function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  const [cat, setCat] = useState(D.categories[0]);
  const list = D.projects.filter((p) => cat === D.categories[0] || p.category === cat);
  return (
    <section id="projetos" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 className="font-serif text-4xl sm:text-5xl">Projetos <em className="text-muted">selecionados</em></h2>
        <div className="flex flex-wrap gap-2" role="tablist">
          {D.categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} role="tab" aria-selected={cat === c}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === c ? "border-accent bg-accent text-accent-fg" : "border-line text-muted hover:text-fg"}`}>
              {c}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="mt-10 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 md:grid-cols-6">
        {list.map((p, i) => (
          <button key={p.title + cat} onClick={() => onOpen(p)} onMouseMove={trackGlow}
            style={{ animationDelay: `${i * 60}ms` }}
            className={`glow-card pop group flex flex-col overflow-hidden rounded-3xl p-2 text-left ${p.featured ? "md:col-span-4" : "md:col-span-2"} ${p.featured && i % 2 === 0 ? "" : ""}`}>
            <div className={`overflow-hidden rounded-2xl ${p.featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
              <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-medium">{p.title}</h3>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</span>)}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- Modal de projeto ---------- */
function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [project, onClose]);
  if (!project) return null;
  const link = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all";
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div onClick={(e) => e.stopPropagation()} className="pop relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-card sm:rounded-3xl">
        <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-accent hover:text-accent-fg">
          <X className="h-4 w-4" />
        </button>
        <img src={project.cover} alt={project.title} className="aspect-[16/9] w-full object-cover" />
        <div className="p-6 sm:p-8">
          <span className="text-xs uppercase tracking-widest text-accent">{project.category}</span>
          <h3 className="mt-2 font-serif text-4xl">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.details}</p>
          <h4 className="mt-6 text-sm font-medium">Desafio &amp; solução</h4>
          <p className="mt-2 leading-relaxed text-muted">{project.challenge}</p>
          {project.gallery.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.gallery.map((g) => <img key={g} src={g} alt="" loading="lazy" className="aspect-[3/2] w-full rounded-xl border border-line object-cover" />)}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</span>)}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${link} bg-accent text-accent-fg hover:-translate-y-0.5`}>
                Ver demo ao vivo <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className={`${link} border border-line hover:border-accent hover:text-accent`}>
                <GithubIcon /> Código-fonte
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sobre & Stack ---------- */
function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal><h2 className="font-serif text-4xl sm:text-5xl">Sobre <em className="text-muted">mim</em></h2></Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div className="glow-card h-full rounded-3xl p-7" onMouseMove={trackGlow}>
            {D.person.bio.map((t, i) => <p key={i} className={`leading-relaxed ${i ? "mt-4 text-muted" : "text-lg"}`}>{t}</p>)}
            <p className="mt-6 flex items-center gap-2 text-sm text-muted"><MapPin className="h-4 w-4 text-accent" />{D.person.location}</p>
          </div>
        </Reveal>
        <Reveal delay={100} className="md:col-span-5">
          <div className="glow-card h-full rounded-3xl p-7" onMouseMove={trackGlow}>
            <h3 className="text-sm text-muted">Stack &amp; ferramentas</h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
              {D.skills.map((s) => {
                const Icon = ICONS[s.icon] ?? Code;
                return (
                  <div key={s.name} className="flex items-center gap-2.5 rounded-xl border border-line px-3 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent">
                    <Icon className="h-4 w-4" />{s.name}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
        <Reveal delay={150} className="md:col-span-12">
          <div className="glow-card rounded-3xl p-7" onMouseMove={trackGlow}>
            <h3 className="text-sm text-muted">Experiência &amp; formação</h3>
            <ul className="mt-5 grid gap-6 md:grid-cols-3">
              {D.timeline.map((t) => {
                const Icon = t.type === "edu" ? GraduationCap : Briefcase;
                return (
                  <li key={t.title} className="flex gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"><Icon className="h-4 w-4" /></span>
                    <div>
                      <p className="font-medium">{t.title}</p>
                      <p className="text-sm text-muted">{t.place} · {t.period}</p>
                      <p className="mt-1 text-sm text-muted">{t.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Contato & rodapé ---------- */
function Contact() {
  const { copied, copy } = useCopyEmail();
  const [form, setForm] = useState({ name: "", message: "" });
  const field = "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent";
  // Abre o Gmail com a mensagem preenchida
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Contato pelo portfólio — ${form.name}`;
    const body = `Olá, ${form.name},\n\n${form.message}\n\n---\nEnviado pelo portfólio de Albiere Lima`;
    window.location.href = gmailComposeUrl(subject, body);
  };
  const chip = "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent";
  return (
    <footer id="contato" className="mx-auto max-w-6xl px-5 pb-10 pt-24">
      <Reveal>
        <div className="glow-card rounded-[2rem] p-7 sm:p-12" onMouseMove={trackGlow}>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl leading-tight sm:text-6xl">{D.contact.footerTitle}</h2>
              <p className="mt-4 max-w-sm text-muted">{D.contact.footerText}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href={gmailComposeUrl("Contato pelo portfólio", "Olá, estou entrando em contato pelo seu portfólio.")} className={chip}><Mail className="h-4 w-4" />{D.contact.email}</a>
                <button onClick={copy} className={chip}>{copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}{copied ? "Copiado!" : "Copiar"}</button>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={chip}><MessageCircle className="h-4 w-4" />WhatsApp</a>
                <a href={D.contact.github} target="_blank" rel="noopener noreferrer" className={chip}><GithubIcon />GitHub</a>
                <a href={D.contact.linkedin} target="_blank" rel="noopener noreferrer" className={chip}><LinkedinIcon />LinkedIn</a>
              </div>
            </div>
            <form onSubmit={submit} className="space-y-3">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Seu nome" className={field} />
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Sua mensagem" className={`${field} resize-none`} />
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30">
                Enviar por e-mail <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </Reveal>
      <p className="mt-8 text-center text-xs text-muted">© {new Date().getFullYear()} {D.person.name}. Feito com carinho.</p>
    </footer>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") !== "light");
  const [open, setOpen] = useState<Project | null>(null);

  // Aplica o tema na tag <html> e persiste a escolha
  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar dark={dark} toggle={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <Projects onOpen={setOpen} />
        <About />
      </main>
      <Contact />
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </div>
  );
}
