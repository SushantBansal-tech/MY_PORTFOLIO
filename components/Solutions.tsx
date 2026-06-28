"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { solutions } from "@/lib/data";

export default function Solutions() {
  return (
    <section id="solutions" className="section-pad relative border-t border-border bg-surface/40">
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <SectionHeading
          eyebrow="// solutions"
          title="AI products I build for businesses"
          description="Each of these maps to a pattern proven in the systems above — adapted to your workflow, not a generic chatbot wrapper."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="card-grain glow-border flex flex-col rounded-2xl p-6"
            >
              <h3 className="font-display text-base font-semibold text-ink">{s.name}</h3>

              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <p className="text-muted">
                  <span className="font-medium text-ink/80">Problem — </span>
                  {s.problem}
                </p>
                <p className="text-muted">
                  <span className="font-medium text-ink/80">Solution — </span>
                  {s.solution}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="font-mono text-xs text-success">{s.roi}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.industries.map((ind) => (
                  <span
                    key={ind}
                    className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
