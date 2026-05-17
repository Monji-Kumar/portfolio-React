import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(5, "Message too short").max(4000),
});

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => ContactSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL_TO;

    if (!apiKey || !to) {
      throw new Error(
        "Email is not configured yet. Add RESEND_API_KEY and CONTACT_EMAIL_TO as secrets in Lovable to enable the contact form."
      );
    }

    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;background:#0b0b10;color:#e6e6ec;padding:24px;border-radius:12px;max-width:600px;">
        <h2 style="margin:0 0 16px;color:#22d3ee;">New portfolio message</h2>
        <p style="margin:0 0 4px;"><strong>Name:</strong> ${escape(data.name)}</p>
        <p style="margin:0 0 4px;"><strong>Email:</strong> ${escape(data.email)}</p>
        <p style="margin:0 0 16px;"><strong>Subject:</strong> ${escape(data.subject)}</p>
        <pre style="white-space:pre-wrap;background:#16161d;padding:16px;border-radius:8px;border:1px solid #2a2a35;">${escape(data.message)}</pre>
      </div>
    `;

    const result = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      replyTo: data.email,
      subject: `[Portfolio] ${data.subject}`,
      html,
    });

    if (result.error) {
      throw new Error(result.error.message || "Failed to send email");
    }

    return { ok: true };
  });

function escape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}