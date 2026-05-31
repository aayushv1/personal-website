import Link from "next/link";

type EarlierBuild = {
  name: string;
  description: string;
  href: string;
  external?: boolean;
};

const items: EarlierBuild[] = [
  {
    name: "X (Twitter) UI Posts",
    description: "Posting UI screens every week on X.",
    href: "https://x.com/_Aayushv",
    external: true,
  },
  {
    name: "30 Day UI Challenge",
    description: "Made a new UI screen on Twitter every day for 30 days.",
    href: "/ui-challenge",
  },
  {
    name: "Resumeongrid",
    description: "Built my resume on Instagram as a visual grid.",
    href: "https://www.instagram.com/resumeongrid/",
    external: true,
  },
];

function ItemTitle({ item }: { item: EarlierBuild }) {
  return (
    <h3 className="text-meta font-medium leading-[1.3]">
      <span className="text-foreground transition-colors group-hover:text-coral">
        {item.name}
      </span>
      <span className="text-secondary"> — {item.description}</span>
    </h3>
  );
}

export function EarlierBuilds() {
  return (
    <section className="split-grid items-start pb-10 pt-16 sm:pt-20">
      <p className="section-label">Earlier builds</p>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.name}>
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block no-underline"
              >
                <ItemTitle item={item} />
              </a>
            ) : (
              <Link href={item.href} className="group block no-underline">
                <ItemTitle item={item} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
