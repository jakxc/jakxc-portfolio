import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";

const ABILITIES_COLLECTION = "abilities";

export type Ability = {
  id: string;
  name: string;
  /** Rating out of 10 */
  score: number;
  /** Items shown as this ability's "moves" */
  items: string[];
};

/**
 * Fetches all abilities from the Firestore "abilities" collection, ordered
 * by an "order" field (number) that controls the radar/list position.
 */
export async function getAbilities(): Promise<Ability[]> {
  const abilitiesQuery = query(
    collection(db, ABILITIES_COLLECTION),
    orderBy("order"),
  );
  const snapshot = await getDocs(abilitiesQuery);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name ?? "",
      score: typeof data.score === "number" ? data.score : 0,
      items: Array.isArray(data.items) ? data.items : [],
    } satisfies Ability;
  });
}
