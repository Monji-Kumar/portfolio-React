import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";
import { Award, ExternalLink } from "lucide-react";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={<>Trained where it <span className="text-gradient">matters</span>.</>}
    >
      <motion.div variants={fadeUp} className="max-w-3xl">
        <motion.div
          whileHover={{ y: -6 }}
          className="group relative p-8 md:p-10 rounded-3xl glass border border-border gradient-border hover:border-primary/40 transition-colors"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="size-24 rounded-2xl bg-[image:var(--gradient-brand)] grid place-items-center text-primary-foreground shadow-glow-violet shrink-0">
              <Award className="size-10" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Coding Shuttle</div>
              <h3 className="text-2xl font-bold text-foreground">Cohort 4.0 — Java Full Stack Development</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Advanced full-stack engineering program focused on production-grade backend development,
                scalable system architecture, secure REST APIs, database optimization, and modern React integration.
                Hands-on training with enterprise development practices, testing workflows, authentication systems,
                and deployment-oriented application design.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
    {[
      "Java",
      "Spring Boot",
      "Microservices",
      "React",
      "PostgreSQL",
      "Spring Security",
      "JWT Authentication",
      "Hibernate / JPA",
      "REST APIs",
      "JUnit & Mockito",
      "System Design",
      "Scalable Architecture"
    ].map((t) => (
      <span
        key={t}
        className="px-2.5 py-1 rounded-md bg-secondary border border-border text-[11px] font-mono"
      >
        {t}
      </span>
    ))}
  </div>
  <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
    {[
      {
        label: "Focus",
        value: "Enterprise Backend Systems"
      },
      {
        label: "Architecture",
        value: "Scalable Microservices"
      },
      {
        label: "Security",
        value: "JWT + Spring Security"
      },
      {
        label: "Development",
        value: "Full Stack Engineering"
      }
    ].map((item) => (
      <div
        key={item.label}
        className="rounded-xl border border-border bg-secondary/40 p-3"
      >
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">
          {item.label}
        </div>

        <div className="mt-1 text-sm font-semibold text-foreground leading-snug">
          {item.value}
        </div>
      </div>
    ))}
  </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="size-32 rounded-xl border border-dashed border-border grid place-items-center text-muted-foreground text-[10px] font-mono uppercase tracking-widest">
                  Certificate
                </div>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[image:var(--gradient-brand)] text-primary-foreground text-sm font-semibold hover:scale-[1.03] transition-transform self-center"
                >
                  <ExternalLink className="size-4" /> View Certificate
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}