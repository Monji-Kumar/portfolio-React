import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react";

const social = [
  { Icon: Github, href: "https://github.com/Monji-Kumar", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/monji-kumar/", label: "LinkedIn" },
  { Icon: Mail, href: "mailto:monjikumar00@gmail.com", label: "Email" },
  { Icon: Twitter, href: "https://x.com/yourhandle", label: "Twitter" },
];

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#enterprise", label: "Enterprise" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border mt-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="size-8 rounded-lg bg-[image:var(--gradient-brand)] grid place-items-center font-mono font-bold text-primary-foreground text-sm">{"<>"}</div>
            <span className="font-bold text-foreground">monjikumar.portfolio</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Java Full Stack Developer — Spring Boot, microservices, secure backends, React frontends.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-4">Navigate</h4>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-foreground/80 hover:text-primary transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-4">Find me</h4>
          <div className="flex gap-2">
            {social.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="size-10 grid place-items-center rounded-xl border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Manoj Kumar. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="size-3.5 text-primary" /> using React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}