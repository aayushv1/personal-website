import Link from "next/link";
import {
  LINKEDIN_URL,
  RESUME_PDF,
  SITE_EMAIL,
  SITE_NAME,
  SITE_ROLE,
  X_URL,
} from "@/data/site";

const linkClass =
  "text-meta font-medium text-foreground no-underline transition-colors hover:text-secondary";

export function Footer() {
  return (
    <footer className="w-full border-t border-line">
      <div className="page-gutter split-grid items-start pb-16 pt-10">
        <div>
          <p className="text-xl font-medium leading-tight text-foreground">
            {SITE_NAME}
          </p>
          <p className="text-xl font-medium leading-tight text-secondary">
            {SITE_ROLE}
          </p>
          <p className="pt-3 text-meta font-medium text-secondary">© 2026</p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <nav aria-label="Footer navigation">
            <p className="section-label mb-4">Navigation</p>
            <ul className="space-y-3">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <a
                  href={RESUME_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Resume
                </a>
              </li>
              <li>
                <a href="#top" className={linkClass}>
                  Back to top
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Connect">
            <p className="section-label mb-4">Connect</p>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${SITE_EMAIL}`} className={linkClass}>
                  Email
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  X (Twitter)
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
