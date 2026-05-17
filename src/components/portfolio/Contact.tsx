import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Section, fadeUp } from "./Section";
import { Mail, MapPin, Github, Linkedin, Send, Loader2 } from "lucide-react";

const SERVICE_ID = "service_0abnjn8";
const TEMPLATE_ID = "template_1dmojbg";
const PUBLIC_KEY = "h-4tx31_63MOAauf4";

const cards = [
  { Icon: Mail, label: "Email", value: "monjikumar00@gmail.com", href: "mailto:monjikumar00@gmail.com" },
  { Icon: Github, label: "GitHub", value: "github.com/Monji-Kumar", href: "https://github.com/Monji-Kumar" },
  { Icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/monji-kumar/", href: "https://www.linkedin.com/in/monji-kumar/" },
  { Icon: MapPin, label: "Location", value: "Delhi, India · Global · Remote", href: "#" },
];

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (form.message.trim().length < 5) e.message = "Message is too short";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
  ev.preventDefault();
  if (!validate()) return;
  setLoading(true);
  try {
    const params = {
      from_name: form.name,
      from_email: form.email,
      subject: form.subject,
      message: form.message,
    };

    // 1. Auto-reply to visitor
    await emailjs.send(SERVICE_ID, "template_1dmojbg", params, PUBLIC_KEY);

    // 2. Notification to you
    await emailjs.send(SERVICE_ID, "template_a3btc4v", params, PUBLIC_KEY);

    toast.success("Message sent!", { description: "Thanks — I'll get back to you shortly." });
    setForm({ name: "", email: "", subject: "", message: "" });
  } catch (err: any) {
    toast.error("Couldn't send message", { description: err?.message ?? "Try again later." });
  } finally {
    setLoading(false);
  }
};

  const input =
    "w-full h-12 px-4 rounded-xl bg-secondary/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors";

  return (
    <Section
      id="contact"
      eyebrow="Let's talk"
      title={<>Have a role or project? <span className="text-gradient">Reach out.</span></>}
      description="The form below sends a real email straight to my inbox. Replies come within a day."
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <motion.div variants={fadeUp} className="space-y-3">
          {cards.map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl glass border border-border hover:border-primary/40 transition-colors"
            >
              <div className="size-11 rounded-xl bg-[image:var(--gradient-brand-soft)] grid place-items-center text-primary group-hover:scale-110 transition-transform">
                <Icon className="size-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{label}</div>
                <div className="text-sm font-medium text-foreground">{value}</div>
              </div>
            </a>
          ))}
        </motion.div>

        <motion.form
          variants={fadeUp}
          onSubmit={onSubmit}
          className="relative p-7 md:p-10 rounded-3xl glass border border-border gradient-border space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={`${input} mt-2`}
                placeholder="Jane Doe"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`${input} mt-2`}
                placeholder="jane@company.com"
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Subject</label>
            <input
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className={`${input} mt-2`}
              placeholder="Full-stack role at Acme"
            />
            {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
          </div>
          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Message</label>
            <textarea
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${input} mt-2 h-auto py-3 resize-none`}
              placeholder="Tell me about the role, team, and what you're building..."
            />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileTap={{ scale: 0.98 }}
            className="w-full h-12 rounded-xl bg-[image:var(--gradient-brand)] text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 shadow-glow-violet disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01] transition-transform"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                <Send className="size-4" /> Send Message
              </>
            )}
          </motion.button>

          <p className="text-[11px] text-muted-foreground text-center">
            Powered by EmailJS · Messages go straight to inbox.
          </p>
        </motion.form>
      </div>
    </Section>
  );
}