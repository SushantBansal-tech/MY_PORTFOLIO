import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  const [lead, ...rest] = projects;

  return (
    <section id="work" className="section-pad relative border-t border-border">
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <SectionHeading
          eyebrow="// work"
          title="Featured systems, not side projects"
          description="Each one shipped as a real backend — not a notebook, not a demo that only works on the happy path."
        />

        <div className="mt-12 space-y-6">
          <ProjectCard project={lead} size="large" />

          <div className="grid gap-6 sm:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} size="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
