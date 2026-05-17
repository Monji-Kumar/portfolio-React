import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";
import { Shield, Database, Cpu, Layers } from "lucide-react";

const highlights = [
  {
    Icon: Cpu,
    title: "Performance Engineering",
    desc: "Optimized JVM memory usage, multithreaded workflows, and large-scale Excel processing pipelines."
  },
  {
    Icon: Shield,
    title: "Secure Backend Systems",
    desc: "Built secure Spring Boot applications with JWT authentication, RBAC, encrypted workflows, and API protection."
  },
  {
    Icon: Database,
    title: "Scalable Data Layer",
    desc: "Designed high-concurrency PostgreSQL schemas with optimized JPA/Hibernate query performance."
  },
  {
    Icon: Layers,
    title: "Distributed Architecture",
    desc: "Developed modular microservices with clean boundaries, REST contracts, observability, and maintainable APIs."
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Building <span className="text-gradient">enterprise-grade</span> systems that just don't break.</>}
      description="Full-stack software engineer focused on scalable backend architecture, secure APIs, and high-performance enterprise systems. Experienced with Spring Boot, Microservices, PostgreSQL, Hibernate/JPA, React, and distributed application design. Built and optimized large-scale CBT and education platforms handling complex workflows, data-intensive processing, and production-grade security requirements."
    >
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {highlights.map(({ Icon, title, desc }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="relative p-6 rounded-2xl glass border border-border hover:border-primary/40 transition-colors group overflow-hidden"
          >
            <div className="flex items-start gap-4">
              <div className="size-11 rounded-xl bg-[image:var(--gradient-brand-soft)] grid place-items-center text-primary shrink-0 group-hover:scale-110 transition-transform">
                <Icon className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}