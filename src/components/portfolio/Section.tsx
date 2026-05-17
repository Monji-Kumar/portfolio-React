import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 md:py-32 px-6 ${className}`}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeUp} className="mb-12 md:mb-16 max-w-3xl">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</span>
            </div>
          )}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">{title}</h2>
          {description && <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{description}</p>}
        </motion.div>
        {children}
      </motion.div>
    </section>
  );
}