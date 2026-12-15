import type { Metadata } from "next";
import ProjectsScreen from "@/components/screens/ProjectsScreen";

export const metadata: Metadata = { title: "My Projects" };

export default function ProjectsPage() {
  return <ProjectsScreen />;
}