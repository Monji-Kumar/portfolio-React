import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";
import { Github, ExternalLink, FileText, Star, Sparkles } from "lucide-react";
import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";

type Project = {
  title: string;
  description: string;
  tags: string[];
  status: "Active Build" | "In Production" | "Featured" | "Upcoming";
  featured?: boolean;
  github?: string;
  demo?: string;
  docs?: string;
  image?: string;  
};

const FEATURED: Project[] = [
  {
    title: "AI Lovable Clone",
    description:
      "Currently building an advanced AI-powered Lovable clone — modern UI, intelligent interactions, dynamic generation, and scalable backend architecture for real-time code/UI generation.",
    tags: ["Spring Boot", "React", "OpenAI", "PostgreSQL", "WebSockets"],
    status: "Upcoming",
    featured: true,
    image: project1,
    github: "https://github.com/Monji-Kumar/Loveable",
    demo: "https://your-demo-url.com",
    docs: "https://your-docs-url.com",
  },
  {
    title: "Airbnb Clone",
    description:
      "Full-stack Airbnb-inspired platform — property listings, JWT authentication, booking workflows, responsive UI, and scalable backend APIs.",
    tags: ["Spring Boot", "React", "JWT", "PostgreSQL", "REST"],
    status: "Active Build",
    featured: true,
    image: project2,
    github: "https://github.com/Monji-Kumar/AirBnb",
    demo: "https://your-demo-url.com",
    docs: "https://your-docs-url.com",
  },
];

function StatusPill({ status }: { status: Project["status"] }) {
  const map = {
    "Active Build": "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    "In Production": "bg-primary/10 text-primary border-primary/30",
    "Featured": "bg-amber-500/10 text-amber-400 border-amber-500/30",
    "Upcoming": "bg-violet-500/10 text-violet-400 border-violet-500/30",
  } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[10px] font-bold uppercase tracking-widest ${map[status]}`}>
      <span className="size-1.5 rounded-full bg-current" /> {status}
    </span>
  );
}

function ProjectCard({ p, idx }: { p: Project; idx: number }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="group relative rounded-3xl glass border border-border overflow-hidden gradient-border"
      style={{ transformStyle: "preserve-3d" }}
    >
      {p.featured && (
        <div className="absolute top-5 -right-12 rotate-45 bg-[image:var(--gradient-brand)] text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-12 py-1 z-10 shadow-glow">
          Featured
        </div>
      )}

      <div className="relative aspect-[16/10] overflow-hidden bg-secondary/40 border-b border-border">
        <div className="absolute inset-0 bg-[image:var(--gradient-brand-soft)] opacity-60" />
        <img
          src={p.image}
          alt={p.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <StatusPill status={p.status} />
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
          {p.title}
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
          {p.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md bg-secondary/70 border border-border text-[11px] font-mono text-foreground/80 hover:border-primary/50 hover:text-foreground cursor-default transition-colors"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-secondary border border-border text-sm font-medium hover:border-primary/50 transition-colors"
          >
            <Github className="size-4" /> Code
          </a>
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-[image:var(--gradient-brand)] text-primary-foreground text-sm font-semibold hover:scale-[1.03] transition-transform"
          >
            <ExternalLink className="size-4" /> Live Demo
          </a>
          <a
            href={p.docs}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors"
          >
            <FileText className="size-4" /> Docs
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Work"
      title={<>Projects I'm <span className="text-gradient">most proud of</span>.</>}
      description="A mix of active builds and polished demos. Links below are placeholders — drop in your real URLs."
    >
      <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {FEATURED.map((p, i) => (
          <ProjectCard key={p.title} p={p} idx={i} />
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="mt-8 inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
        {/* <Star className="size-3.5 text-primary" /> Replace links, screenshots, and copy with your own. */}
      </motion.div>
    </Section>
  );
}