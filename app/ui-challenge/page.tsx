import { CaseStudyShell } from "@/components/CaseStudyShell";
import { uiChallengeCase } from "@/data/ui-challenge";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "30 Day UI Challenge | Aayush Verma",
  description: uiChallengeCase.tagline,
};

export default function UiChallengePage() {
  return <CaseStudyShell project={uiChallengeCase} backHref="/" />;
}
