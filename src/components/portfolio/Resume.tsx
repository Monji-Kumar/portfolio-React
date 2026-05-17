import { motion } from "framer-motion";
import { Section, fadeUp } from "./Section";
import { Download, FileText } from "lucide-react";
import resume from "@/assets/resume.pdf";

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title={<>The <span className="text-gradient">one-pager</span> for recruiters.</>}
    >
      <motion.div
        variants={fadeUp}
        className="relative rounded-3xl glass border border-border gradient-border p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center overflow-hidden"
      >
        <div className="absolute -top-32 -right-20 size-80 rounded-full bg-[var(--brand-violet)] opacity-20 blur-3xl pointer-events-none" />
        <div className="relative">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">Java Full Stack Developer — Resume</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-xl">
            One concise PDF covering experience, stack, enterprise projects, and certifications.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={resume}
              download
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[image:var(--gradient-brand)] text-primary-foreground font-semibold text-sm shadow-glow-violet hover:scale-[1.03] transition-transform"
            >
              <Download className="size-4" /> Download Resume
            </a>
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-colors"
            >
              <FileText className="size-4" /> Open in Tab
            </a>
          </div>
        </div>

        {/* Live PDF preview */}
        <div className="relative w-full md:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-border">
          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className="relative w-full md:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-border block"
          >
            <iframe
              src={`${resume}#toolbar=0&navpanes=0&scrollbar=0`}
              className="pointer-events-none"
              style={{ width: "130%", height: "130%", marginLeft: "-15%", marginTop: "-2%" }}
              title="Resume Preview"
            />
          </a>
        </div>
      </motion.div>
    </Section>
  );
}