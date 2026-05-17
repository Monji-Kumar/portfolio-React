import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";

const steps = [
  {
    year: "Beginning",
    title: "Core Engineering Foundations",
    desc: "Built strong fundamentals in Java, object-oriented programming, SQL, data structures, and backend problem solving."
  },

  {
    year: "Specialization",
    title: "Backend & API Development",
    desc: "Focused on Spring Boot, Hibernate/JPA, REST APIs, authentication systems, and secure backend architecture."
  },

  {
    year: "Enterprise Scale",
    title: "Production System Engineering",
    desc: "Worked on large-scale fintech and CBT platforms handling secure workflows, concurrent operations, and enterprise-grade backend systems."
  },

  {
    year: "Optimization",
    title: "Performance & Scalability",
    desc: "Optimized JVM performance, database workflows, multithreaded processing, and high-throughput backend services."
  },

  {
    year: "Now",
    title: "Modern Full-Stack Systems",
    desc: "Building AI-powered applications, scalable React platforms, and production-oriented full-stack systems inspired by modern SaaS products."
  },
];

export function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Developer Journey"
      title={<>From first <span className="text-gradient">commit</span> to enterprise scale.</>}
    >
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="space-y-10">
          {steps.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <motion.div
                key={s.title}
                variants={fadeUp}
                className={`relative md:grid md:grid-cols-2 md:gap-12 items-center`}
              >
                <div className={`pl-12 md:pl-0 ${right ? "md:col-start-2 md:text-left" : "md:text-right"}`}>
                  <div className="inline-block">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-primary mb-2">{s.year}</div>
                    <h4 className="text-xl font-semibold text-foreground">{s.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground max-w-md">{s.desc}</p>
                  </div>
                </div>
                <span className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 size-3.5 rounded-full bg-[image:var(--gradient-brand)] ring-4 ring-background shadow-glow" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}