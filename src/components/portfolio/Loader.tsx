import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-background"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="relative size-16">
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-primary/30 border-t-primary"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
              />
              <div className="absolute inset-3 rounded-full bg-[image:var(--gradient-brand)] grid place-items-center font-mono font-bold text-primary-foreground text-xs">
                {"<>"}
              </div>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Initializing</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}