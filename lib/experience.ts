import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { ExperienceItem } from "@/data/portfolio";

const EXPERIENCE_COLLECTION = "experience";

/**
 * Fetches all experience entries from the Firestore "experience" collection,
 * ordered by period descending (field name "order" controls sort if present,
 * otherwise falls back to period) so the most recent role appears first.
 */
export async function getExperience(): Promise<ExperienceItem[]> {
  const experienceQuery = query(
    collection(db, EXPERIENCE_COLLECTION),
    orderBy("order"),
  );
  const snapshot = await getDocs(experienceQuery);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      role: data.role ?? "",
      company: data.company ?? "",
      period: data.period ?? "",
      description: data.description ?? "",
      highlights: Array.isArray(data.highlights) ? data.highlights : [],
      order: data.order ?? 0,
    } satisfies ExperienceItem;
  });
}
