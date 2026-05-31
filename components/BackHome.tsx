import Link from "next/link";
import { SITE_NAME } from "@/data/site";

type BackHomeProps = {
  href?: string;
  label?: string;
};

export function BackHome({ href = "/", label = SITE_NAME }: BackHomeProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-meta font-medium text-secondary no-underline transition-colors hover:text-foreground"
    >
      <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">
        ←
      </span>
      {label}
    </Link>
  );
}
