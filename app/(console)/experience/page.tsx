import type { Metadata } from "next";
import ExperienceScreen from "@/components/screens/ExperienceScreen";

export const metadata: Metadata = { title: "Work Experience" };

export default function ExperiencePage() {
  return <ExperienceScreen />;
}