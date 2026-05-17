import { motion } from "framer-motion";

export function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,oklch(0.97_0_0/0.4)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.97_0_0/0.4)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      {/* Orbs */}
      <div className="absolute -top-32 -left-32 size-[42rem] rounded-full bg-[var(--brand-cyan)] opacity-[0.12] blur-[120px] animate-drift" />
      <div className="absolute top-1/3 -right-40 size-[38rem] rounded-full bg-[var(--brand-violet)] opacity-[0.12] blur-[120px] animate-drift-slow" />
      <div className="absolute bottom-0 left-1/3 size-[30rem] rounded-full bg-[var(--brand-blue)] opacity-[0.08] blur-[120px] animate-drift" />
      {/* Particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute size-1 rounded-full bg-primary/40"
          style={{
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}