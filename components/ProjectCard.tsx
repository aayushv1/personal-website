import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

const metaRows: {
  key: keyof Pick<Project, "about" | "status" | "tools" | "role" | "focus">;
  label: string;
}[] = [
  { key: "about", label: "About" },
  { key: "status", label: "Status" },
  { key: "tools", label: "Tools" },
  { key: "role", label: "Role" },
  { key: "focus", label: "Focus" },
];

function projectHref(project: Project) {
  return project.link ?? `/${project.slug}`;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const href = projectHref(project);
  const isExternal = Boolean(project.link);
  const linkProps = isExternal
    ? { href, target: "_blank", rel: "noopener noreferrer" as const }
    : null;

  const Title = (
    <ProjectTitle project={project} />
  );

  return (
    <article className="split-grid items-start">
      <div className="flex flex-col items-start gap-3">
        <ProjectLogo project={project} />

        {linkProps ? (
          <a {...linkProps} className="group block no-underline">
            {Title}
          </a>
        ) : (
          <Link href={href} className="group block no-underline">
            {Title}
          </Link>
        )}

        <dl className="mt-4 w-full border-b border-line">
          {metaRows.map(({ key, label }) => (
            <div
              key={key}
              className="grid grid-cols-[88px_1fr] gap-6 border-t border-line py-2.5 sm:grid-cols-[104px_1fr]"
            >
              <dt className="section-label pt-0.5">{label}</dt>
              <dd className="text-meta font-medium text-foreground">
                {project[key]}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ProjectMedia project={project} />
    </article>
  );
}

function ProjectLogo({ project }: { project: Project }) {
  return (
    <span
      className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface text-lg leading-none text-secondary"
      aria-hidden
    >
      {project.emoji ?? project.name.charAt(0)}
    </span>
  );
}

function ProjectTitle({ project }: { project: Project }) {
  return (
    <h2 className="text-lg font-medium leading-[1.28] text-foreground">
      <span className="transition-colors group-hover:text-coral">
        {project.name}
      </span>
      <span className="font-medium text-secondary"> — {project.tagline}</span>
    </h2>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-3">
      {project.images.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface"
        >
          <Image
            src={src}
            alt={`${project.name} — view ${i + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover object-center"
          />
        </div>
      ))}
    </div>
  );
}
