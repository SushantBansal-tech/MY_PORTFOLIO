"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, Calendar, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `From: ${form.name} (${form.email})\n\n${form.message}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=Project inquiry from ${form.name}&body=${body}`;
  };

  const links = [
    { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
    { label: "GitHub", href: siteConfig.github, icon: Github },
    { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin },
    { label: "Book a call", href: siteConfig.calendlyUrl, icon: Calendar },
  ];

  return (
    <section id="contact" className="section-pad relative border-t border-border">
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <SectionHeading
          eyebrow="// contact"
          title="Let's build AI that works"
          description="Tell me what's manual, slow, or expensive in your business right now — I'll tell you honestly whether an agent can fix it."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glow-border card-grain flex items-center justify-between rounded-xl px-5 py-4 transition-colors hover:border-accent/40"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-ink">
                  <link.icon size={17} className="text-accent" />
                  {link.label}
                </span>
                <ArrowUpRight size={15} className="text-muted" />
              </a>
            ))}

            <Button href={siteConfig.resumeUrl} variant="secondary" className="mt-2 justify-center">
              <Download size={16} /> Download Resume
            </Button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="card-grain rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="eyebrow" htmlFor="name">Name</label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none focus:border-accent/60"
                  placeholder="Jane Founder"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="eyebrow" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none focus:border-accent/60"
                  placeholder="jane@company.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="eyebrow" htmlFor="message">What do you want to automate?</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full resize-none rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-ink outline-none focus:border-accent/60"
                  placeholder="We're spending 10 hours a week manually qualifying leads from..."
                />
              </div>
            </div>

            <motion.div whileTap={{ scale: 0.98 }} className="mt-5">
              <Button type="submit" className="w-full justify-center">
                Send message
              </Button>
            </motion.div>
            <p className="mt-3 text-center text-xs text-muted/70">
              Opens your email client — wire this up to Formspree/Resend for a direct inbox submit.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
