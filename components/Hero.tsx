"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Button from "@/components/ui/Button";
import AgentFlow from "@/components/AgentFlow";
import { siteConfig } from "@/lib/data";

const stack = [
  "LangGraph",
  "MCP",
  "RAG",
  "Spring Boot",
  "Kafka",
  "Kubernetes",
  "Gemini API",
  "QLoRA",
  "PostgreSQL",
  "FastAPI",
];

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="absolute inset-0 -z-10 bg-grad-radial-accent" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(123,97,255,0.12),transparent_45%)]" />

      <div className="mx-auto flex max-w-content flex-col items-center px-6 pt-40 pb-20 text-center sm:px-8 sm:pt-48">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          <span className="eyebrow">{siteConfig.role} · {siteConfig.location}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl md:text-7xl"
        >
          Building AI Employees
          <br />
          <span className="text-gradient">That Scale Businesses</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          From AI agents to autonomous workflows, I build production-grade AI
          systems that eliminate repetitive work, automate operations, and
          help businesses grow faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button href="#work">
            View Projects <ArrowRight size={16} />
          </Button>
          <Button href="#contact" variant="secondary">
            <Calendar size={16} /> Let&rsquo;s Build Together
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-20 w-full"
        >
          <AgentFlow />
        </motion.div>
      </div>

      <div className="relative overflow-hidden border-y border-border bg-surface py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...stack, ...stack].map((item, i) => (
            <span key={i} className="font-mono text-xs tracking-wide text-muted">
              {item} <span className="text-border">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
