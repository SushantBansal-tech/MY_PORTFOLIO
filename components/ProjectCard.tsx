"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ProjectCard({
  project,
  size = "compact",
}: {
  project: Project;
  size?: "large" | "compact";
}) {
  const isLarge = size === "large";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className={cn(
        "card-grain glow-border spotlight rounded-2xl",
        isLarge ? "p-7 sm:p-10" : "p-6 sm:p-7"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-accent/30 bg-accent/[0.07] px-2.5 py-1 text-[11px] font-medium text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3
            className={cn(
              "font-display font-semibold text-ink",
              isLarge ? "text-2xl sm:text-3xl" : "text-xl"
            )}
          >
            {project.name}
          </h3>
          <p className={cn("mt-2 text-muted", isLarge ? "max-w-xl text-base" : "text-sm")}>
            {project.oneLiner}
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              className="rounded-full border border-border p-2.5 text-muted transition-colors hover:border-accent/50 hover:text-ink"
            >
              <Github size={16} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="rounded-full border border-border p-2.5 text-muted transition-colors hover:border-accent/50 hover:text-ink"
            >
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>

      <div
        className={cn(
          "mt-7 grid gap-5 border-t border-border pt-6",
          isLarge ? "sm:grid-cols-3" : "grid-cols-1"
        )}
      >
        <div>
          <span className="eyebrow">Problem</span>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
        </div>
        <div>
          <span className="eyebrow text-accent">Solution</span>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.solution}</p>
        </div>
        <div>
          <span className="eyebrow text-success">Business Impact</span>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.impact}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
        {project.stack.map((tech) => (
          <span key={tech} className="font-mono text-[11px] text-muted">
            {tech}
            <span className="ml-2 text-border last:hidden">·</span>
          </span>
        ))}
      </div>
    </motion.article>
  );
}
