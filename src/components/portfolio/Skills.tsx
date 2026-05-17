import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";
import { Server, Monitor, Database, TestTube2, Wrench } from "lucide-react";

const groups = [
  {
    Icon: Server,
    title: "Backend Engineering",
    accent: "from-cyan-400 to-blue-500",
    items: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Hibernate / JPA",
      "REST API Design",
      "Spring Security",
      "JWT Authentication",
      "Servlets",
      "Multithreading"
    ],
  },
  {
    Icon: Monitor,
    title: "Frontend",
    accent: "from-violet-400 to-fuchsia-500",
    items: [
      "React",
      "JavaScript",
      "Responsive UI",
      "Component Architecture",
      "Frontend Integration"
    ],
  },
  {
    Icon: Database,
    title: "Data & Persistence",
    accent: "from-emerald-400 to-cyan-500",
    items: [
      "PostgreSQL",
      "SQL",
      "Query Optimization",
      "Schema Design",
      "High-Concurrency Workflows"
    ],
  },
  {
    Icon: TestTube2,
    title: "Testing & Quality",
    accent: "from-amber-400 to-orange-500",
    items: [
      "JUnit",
      "Mockito",
      "API Testing",
      "Integration Testing",
      "Debugging & Profiling"
    ],
  },
  {
    Icon: Wrench,
    title: "DevOps & Tools",
    accent: "from-sky-400 to-indigo-500",
    items: [
      "Git",
      "GitHub",
      "Maven",
      "Tomcat",
      "Docker",
      "CI/CD",
      "IntelliJ IDEA"
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title={<>Tools that ship to <span className="text-gradient">production</span>.</>}
      description="A pragmatic stack chosen for reliability, scale, and developer velocity."
    >
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map(({ Icon, title, items, accent }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative p-7 rounded-2xl glass border border-border hover:border-primary/40 transition-colors overflow-hidden"
          >
            <div className={`absolute -top-20 -right-20 size-40 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />
            <div className="relative">
              <div className={`inline-flex size-12 rounded-xl bg-gradient-to-br ${accent} bg-opacity-20 items-center justify-center text-foreground shadow-glow mb-5`}>
                <Icon className="size-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg bg-secondary/70 border border-border text-xs font-mono text-foreground/85 hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}