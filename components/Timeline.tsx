"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { timeline } from "@/lib/data";

export default function Timeline() {
  return (
    <section id="timeline" className="section-pad relative border-t border-border bg-surface/40">
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <SectionHeading eyebrow="// timeline" title="Path so far" />

        <div className="relative mt-12 ml-1">
          <div className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-border" />

          <ul className="space-y-10">
            {timeline.map((item, i) => (
              <motion.li
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="relative pl-8"
              >
                <span className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-glow" />
                <span className="eyebrow">{item.period}</span>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-ink">
                  {item.title} <span className="text-muted">— {item.org}</span>
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
