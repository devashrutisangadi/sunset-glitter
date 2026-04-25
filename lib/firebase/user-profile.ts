import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc
} from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import type { UserProfile } from "@/lib/types";

const usersCollection = "users";

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!firestore) {
    return null;
  }

  const snapshot = await getDoc(doc(firestore, usersCollection, uid));
  if (!snapshot.exists()) {
    return null;
  }

  const data = snapshot.data();
  return {
    id: snapshot.id,
    displayName: String(data.displayName ?? ""),
    email: String(data.email ?? ""),
    phone: data.phone ? String(data.phone) : undefined,
    isAdmin: Boolean(data.isAdmin),
    wishlist: Array.isArray(data.wishlist)
      ? data.wishlist.map((item) => String(item))
      : []
  };
}

export async function ensureUserProfile(input: {
  uid: string;
  displayName: string;
  email: string;
}) {
  if (!firestore) {
    return;
  }

  await setDoc(
    doc(firestore, usersCollection, input.uid),
    {
      displayName: input.displayName,
      email: input.email,
      isAdmin: false,
      wishlist: [],
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}

