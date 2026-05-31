import { EarlierBuilds } from "@/components/EarlierBuilds";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="selected-work" aria-labelledby="selected-work-label">
        <h2 id="selected-work-label" className="section-label mb-10">
          Selected work
        </h2>
        <div className="space-y-16 sm:space-y-24">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <EarlierBuilds />
    </>
  );
}
