export type Project = {
  slug: string;
  name: string;
  emoji?: string;
  tagline: string;
  about: string;
  status: string;
  tools: string;
  role: string;
  focus: string;
  images: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "sprig",
    name: "Sprig",
    emoji: "🌱",
    tagline: "Smart plant care reminders and tracking for mindful plant owners.",
    about: "Mobile design / Conceptual",
    status: "Case study live",
    tools: "UX research, mobile UI, Figma",
    role: "Product Designer",
    focus: "Smart plant care reminders and tracking for mindful plant owners.",
    images: [
      "/images/projects/sprig/1.png",
      "/images/projects/sprig/2.png",
      "/images/projects/sprig/3.png",
      "/images/projects/sprig/4.png",
    ],
  },
  {
    slug: "promopal",
    name: "PromoPal",
    tagline: "Streamlining voucher and cashback discovery so users stop missing deals.",
    about: "Consumer app / UK market",
    status: "Case study live",
    tools: "UX research, visual design",
    role: "Product Designer",
    focus: "Streamlining voucher and cashback discovery so users stop missing deals.",
    images: [
      "/images/projects/promopal/1.png",
      "/images/projects/promopal/2.png",
      "/images/projects/promopal/3.png",
      "/images/projects/promopal/4.png",
    ],
  },
  {
    slug: "mentor-bridge",
    name: "Mentor Bridge",
    tagline: "Helping students build structured mentor-mentee relationships.",
    about: "EdTech / University platform",
    status: "Case study live",
    tools: "UX research, information architecture",
    role: "Product Designer",
    focus: "Helping students build structured mentor-mentee relationships.",
    images: [
      "/images/projects/mentor-bridge/1.png",
      "/images/projects/mentor-bridge/2.png",
      "/images/projects/mentor-bridge/3.png",
      "/images/projects/mentor-bridge/4.png",
    ],
  },
  {
    slug: "therepyeaze",
    name: "TherapyEaze",
    tagline: "Simplifying access to mental health support for underserved users.",
    about: "Mental health / Mobile-first",
    status: "Case study live",
    tools: "UX research, visual design",
    role: "Product Designer",
    focus: "Simplifying access to mental health support for underserved users.",
    images: [
      "/images/projects/therepyeaze/1.png",
      "/images/projects/therepyeaze/2.png",
      "/images/projects/therepyeaze/3.png",
      "/images/projects/therepyeaze/4.png",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
