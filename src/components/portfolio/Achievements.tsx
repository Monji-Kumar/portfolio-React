import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Section, fadeUp } from "./Section";
import { Trophy, Rocket, Gauge, Lock, Cpu, Database, GitBranch, Server } from "lucide-react";

const stats: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}[] = [
  {
    value: 1,
    suffix: "M+",
    label: "NPS Platform Users"
  },
  {
    value: 500,
    suffix: "K+",
    label: "Records Processed"
  },
  {
    value: 50,
    suffix: "+",
    label: "Enterprise Workflows"
  },
  {
    value: 100,
    suffix: "+",
    label: "Concurrent Exam Operations"
  },
];

const badges = [
  {
    Icon: Trophy,
    title: "Rockstar Developer Award",
    desc: "Recognized by current organization for high-impact engineering contributions and delivery excellence."
  },
  {
    Icon: Rocket,
    title: "Enterprise Platform Engineering",
    desc: "Built and optimized production-grade education and fintech systems."
  },
  {
    Icon: Gauge,
    title: "Performance Optimization",
    desc: "Improved JVM throughput, query execution, and high-volume backend workflows."
  },
  {
    Icon: Lock,
    title: "Secure Application Architecture",
    desc: "Implemented JWT authentication, RBAC, and encrypted backend systems."
  },
  {
    Icon: Cpu,
    title: "Concurrent Processing Systems",
    desc: "Designed thread-safe services for high-concurrency enterprise operations."
  },
  {
    Icon: Database,
    title: "Scalable Data Engineering",
    desc: "Built high-throughput PostgreSQL and distributed data processing workflows."
  },
  {
    Icon: GitBranch,
    title: "Scalable Spring Architecture",
    desc: "Developed modular Spring Boot microservices with maintainable REST APIs."
  },
  {
  Icon: Server,
  title: "High-Scale Backend Systems",
  desc: "Built scalable backend services handling enterprise-grade workflows and concurrent operations."
  },
];

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals);
      },
    });
    return controls.stop;
  }, [inView, value, decimals, mv]);

  return (
    <span>
      <span ref={ref}>0</span>
      <span>{suffix}</span>
    </span>
  );
}

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title={<>Numbers that show the <span className="text-gradient">engineering rigor</span>.</>}
    >
      <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className="relative p-6 rounded-2xl glass border border-border text-center overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[image:var(--gradient-brand-soft)] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative text-4xl md:text-5xl font-extrabold text-gradient font-mono">
              <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </div>
            <div className="relative mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {s.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map(({ Icon, title, desc }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="group relative p-5 rounded-2xl glass border border-border hover:border-primary/40 transition-colors flex items-start gap-4"
          >
            <div className="size-10 rounded-xl bg-[image:var(--gradient-brand-soft)] grid place-items-center text-primary shrink-0 group-hover:shadow-glow transition-all">
              <Icon className="size-5" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{title}</h4>
              <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}