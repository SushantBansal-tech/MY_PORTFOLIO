"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { blogPosts } from "@/lib/data";

export default function Blog() {
  return (
    <section id="writing" className="section-pad relative border-t border-border">
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <SectionHeading
          eyebrow="// writing"
          title="Notes on building AI systems"
          description="Long-form pieces, in progress — drawn from the systems above, not theory."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="card-grain flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <span className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted">
                  {post.status}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-ink">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs text-muted/70">
                <ArrowUpRight size={14} />
                <span>Notify me when this is live</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
