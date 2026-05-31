import Image from "next/image";
import type { Metadata } from "next";
import { BackHome } from "@/components/BackHome";
import { SITE_NAME } from "@/data/site";

export const metadata: Metadata = {
  title: "About | Aayush Verma",
  description:
    "Product Designer based in London — simplicity, intuition, and craft in digital products.",
};

export default function AboutPage() {
  return (
    <article>
      <BackHome />

      <div className="mt-12 split-grid items-start">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-medium leading-tight text-foreground">
            About
          </h1>
          <p className="text-lg font-medium leading-tight text-secondary">
            {SITE_NAME}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_320px] md:items-start">
          <div className="max-w-[560px] space-y-6 text-base leading-7 text-foreground">
            <p>
              My approach is rooted in simplicity and intuition, aiming to create
              designs that quietly enhance the user experience. I care deeply
              about the craft — the small details that make interactions feel
              inevitable rather than designed.
            </p>
            <p>
              I work end to end: research, structure, and the visual layer —
              shipping products that make users smile, stakeholders chill, and
              devs not hate me (too much).
            </p>
          </div>

          <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-lg border border-line bg-surface">
            <Image
              src="/images/aayush-about.jpg"
              alt={SITE_NAME}
              fill
              sizes="320px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </article>
  );
}
