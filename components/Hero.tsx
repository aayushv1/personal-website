import Image from "next/image";
import { RESUME_PDF, SITE_EMAIL, SITE_NAME, SITE_ROLE } from "@/data/site";

export function Hero() {
  return (
    <section className="split-grid items-start pb-14 sm:pb-20">
      <div className="flex flex-col">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-medium leading-tight text-foreground">
            {SITE_NAME}
          </h1>
          <p className="text-lg font-medium leading-tight text-secondary">
            {SITE_ROLE}
          </p>
        </div>

        <div className="mt-6 max-w-[420px] space-y-6 text-base leading-6 text-foreground">
          <p>
            Building products that make users smile, stakeholders chill, and
            devs not hate me (too much).
          </p>
          <p>
            Rooted in simplicity and intuition — designing experiences that
            quietly do their job.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <a
            href={RESUME_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-chip-primary"
          >
            Resume
          </a>
          <a href={`mailto:${SITE_EMAIL}`} className="cta-chip-secondary">
            Email
          </a>
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-surface">
        <Image
          src="/images/aayush.jpg"
          alt={SITE_NAME}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
