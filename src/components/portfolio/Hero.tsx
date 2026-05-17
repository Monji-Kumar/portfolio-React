import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Twitter, Download, ArrowRight, MessageSquare } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const ROTATING = [
  "Java Full Stack",
  "Spring Boot",
  "Microservices Architecture",
  "React & TypeScript",
  "PostgreSQL",
  "JWT & Spring Security",
  "Hibernate / JPA",
  "REST API Design",
  "Docker & CI/CD",
  "Redis & Caching",
  "JUnit & Mockito",
  "Performance Optimization",
  "Scalable System Design"
];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROTATING[i % ROTATING.length];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(word.slice(0, Math.max(0, text.length - 1)));
        if (text.length === 0) {
          setDel(false);
          setI((p) => p + 1);
        }
      }
    }, del ? 45 : 80);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="font-mono text-primary">
      {text}
      <span className="inline-block w-[2px] h-[1em] -mb-1 ml-1 bg-primary animate-pulse" />
    </span>
  );
}

const social = [
  { Icon: Github, href: "https://github.com/Monji-Kumar", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/monji-kumar/", label: "LinkedIn" },
  { Icon: Mail, href: "mailto:monjikumar00@gmail.com", label: "Email" },
  { Icon: Twitter, href: "https://x.com/yourhandle", label: "Twitter" },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
       <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border mb-8"
        >
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Open to Opportunities · Remote · Full-time
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95] text-foreground"
        >
          Hi, I'm <span className="text-gradient">Manoj Kumar</span>.
          <br />
          <span className="text-foreground/90">Java Full Stack</span>{" "}
          <span className="text-gradient">Developer.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed"
        >
          I architect secure, high-performance enterprise systems with{" "}
          <span className="text-foreground font-medium">Spring Boot</span> backends and craft fluid{" "}
          <span className="text-foreground font-medium">React</span> interfaces.
          <br />
          Currently shipping <Typewriter />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[image:var(--gradient-brand)] text-primary-foreground font-semibold text-sm shadow-glow-violet hover:scale-[1.02] transition-transform"
          >
            View Projects <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-xl glass border border-border text-foreground font-semibold text-sm hover:border-primary/50 transition-colors"
          >
            <MessageSquare className="size-4" /> Contact Me
          </a>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 h-12 px-6 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-colors"
          >
            <Download className="size-4" /> Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 flex items-center gap-3"
        >
          {social.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="size-11 grid place-items-center rounded-xl glass border border-border text-muted-foreground hover:text-primary hover:border-primary/50 hover:-translate-y-0.5 transition-all"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </motion.div>
       </div>

       <motion.div
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ duration: 0.8, delay: 0.2 }}
         className="relative mx-auto w-full max-w-sm aspect-[4/5]"
       >
         <div className="absolute -inset-4 rounded-[2rem] bg-[image:var(--gradient-brand)] opacity-30 blur-2xl animate-pulse" />
         <div className="absolute inset-0 rounded-[2rem] bg-[image:var(--gradient-brand)] p-[2px]">
           <div className="w-full h-full rounded-[2rem] overflow-hidden glass">
             <img
               src={profileImg}
               alt="Portrait of the developer"
               width={768}
               height={960}
               className="w-full h-full object-cover"
             />
           </div>
         </div>
         <motion.div
           animate={{ y: [0, -8, 0] }}
           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
           className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl glass border border-border text-xs font-mono"
         >
           <span className="text-emerald-400">●</span> available for hire
         </motion.div>
         <motion.div
           animate={{ y: [0, 8, 0] }}
           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
           className="absolute -top-4 -right-4 px-4 py-2 rounded-xl glass border border-border text-xs font-mono text-primary"
         >
           {"</> Java · Spring"}
         </motion.div>
       </motion.div>
      </div>
    </section>
  );
}