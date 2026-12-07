import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Project } from "@/data/portfolio";

const PROJECTS_COLLECTION = "projects";

/**
 * Fetches all projects from the Firestore "projects" collection.
 * Each document's id is used as the Project.id; the rest of the Project
 * fields are read from the document data.
 */
export async function getProjects(): Promise<Project[]> {
  const projectsQuery = query(
    collection(db, PROJECTS_COLLECTION),
    orderBy("order"),
  );
  const snapshot = await getDocs(projectsQuery);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title ?? "",
      description: data.description ?? "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      href: data.href,
      repoHref: data.repoHref,
      icon: data.icon ?? "X",
      order: data.order ?? 0,
    } satisfies Project;
  });
}
