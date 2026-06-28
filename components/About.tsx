"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const pillars = [
  {
    title: "Agents that execute",
    body: "Multi-agent architectures and MCP integrations that take an action — not just generate a paragraph about one.",
  },
  {
    title: "Infrastructure that holds",
    body: "Kafka, Kubernetes, and typed backend services underneath the model, so the system survives real traffic.",
  },
  {
    title: "Guardrails by default",
    body: "Retrieval, logging, and validation built in from the start — proven in a regulated healthcare environment.",
  },
];

export default function About() {
  return (
    <section className="section-pad relative">
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <SectionHeading
            eyebrow="// about"
            title="More than an AI Engineer"
            description="I specialize in AI systems that don't just answer questions — they execute work."
          />

          <div>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              My background spans AI agents, multi-agent architectures, RAG
              pipelines, MCP servers, workflow automation, LLM integrations,
              and the distributed backend systems that have to sit underneath
              all of it for any of this to survive production. I graduated
              from NIT Jalandhar in IT, but most of what I know came from
              shipping real systems — a clinical triage backend used in a
              regulated environment, a multi-agent travel planner, and an
              embedded AI agent tuned for sub-300ms latency on Samsung Smart TVs.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              I enjoy turning a messy business problem into an intelligent
              system that saves time, cuts cost, and removes a human from a
              loop they shouldn&rsquo;t have to be in.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-1">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card-grain rounded-xl p-5"
                >
                  <h3 className="font-display text-base font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
