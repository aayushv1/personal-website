import { BackHome } from "@/components/BackHome";
import type { Project } from "@/data/projects";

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

type CaseStudyShellProps = {
  project: Project;
  backHref?: string;
};

export function CaseStudyShell({
  project,
  backHref = "/#selected-work",
}: CaseStudyShellProps) {
  return (
    <article>
      <BackHome href={backHref} label="Back to work" />

      <header className="mt-12 flex flex-col items-start gap-3">
        <span
          className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface text-lg leading-none text-secondary"
          aria-hidden
        >
          {project.emoji ?? project.name.charAt(0)}
        </span>
        <h1 className="text-lg font-medium leading-[1.28] text-foreground">
          <span>{project.name}</span>
          <span className="font-medium text-secondary"> — {project.tagline}</span>
        </h1>
      </header>

      <dl className="mt-4 max-w-[440px] border-b border-line">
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

      <div className="py-16">{/* case study content goes here */}</div>
    </article>
  );
}
