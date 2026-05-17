import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";
import { Building2, GraduationCap, ShieldCheck, FileText, Image as ImageIcon } from "lucide-react";

const projects = [
  {
    Icon: Building2,
    name: "NPS Financial Management Platform",
    summary:
      "Enterprise fintech platform supporting 1M+ users with secure financial workflows, large-scale backend processing, and performance-focused architecture.",
    bullets: [
      "Optimized high-volume financial and pension workflows",
      "Improved backend processing efficiency for enterprise-scale operations",
      "Built secure data handling and transaction management systems",
      "Designed scalable modules for 1M+ user workloads"
    ],
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Hibernate",
      "Spring Security",
      "REST APIs"
    ],
  },

  {
    Icon: GraduationCap,
    name: "Ethiopia Education Platform",
    summary:
      "International education and examination management platform built with scalable backend architecture, secure multi-role workflows, and modular Spring Boot services.",
    bullets: [
      "Developed scalable backend modules",
      "Implemented secure role-based access workflows",
      "Supported international deployment requirements",
      "Built maintainable REST-driven services"
    ],
    tech: [
      "Spring Boot",
      "PostgreSQL",
      "React",
      "JWT",
      "Hibernate"
    ],
  },

  {
    Icon: ShieldCheck,
    name: "CBT Examination System",
    summary:
      "High-performance Computer-Based Testing platform handling large-scale student registrations, response processing, live monitoring, proctoring, and concurrent examination workflows.",
    bullets: [
      "Optimized response and result-processing workflows for large concurrent exam sessions",
      "Improved system throughput and backend execution efficiency during peak loads",
      "Implemented live monitoring and online proctoring modules",
      "Deployed scalable examination workflows supporting high-volume student operations"
    ],
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "JWT Authentication",
      "Tomcat"
    ],
  },
];

export function Enterprise() {
  return (
    <Section
      id="enterprise"
      eyebrow="Enterprise Experience"
      title={<>Shipping for <span className="text-gradient">real-world scale</span>.</>}
      description="Production contributions to enterprise and education-sector platforms. Repos are private — links below are placeholders for case studies or documentation."
    >
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projects.map(({ Icon, name, summary, bullets }) => (
          <motion.div
            key={name}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative p-7 rounded-2xl glass border border-border hover:border-accent/40 transition-colors flex flex-col"
          >
            <div className="size-12 rounded-xl bg-[image:var(--gradient-brand-soft)] grid place-items-center text-accent mb-5 group-hover:scale-110 transition-transform">
              <Icon className="size-5" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">{name}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{summary}</p>

            <ul className="mt-5 space-y-2 text-sm">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-foreground/85">
                  <span className="mt-2 size-1.5 rounded-full bg-primary shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2 text-xs">
              <a className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors" href="#">
                <FileText className="size-3.5" /> Docs (placeholder)
              </a>
              <a className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors" href="#">
                <ImageIcon className="size-3.5" /> Screenshots
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}