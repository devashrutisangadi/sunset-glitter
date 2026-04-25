"use client";

import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User
} from "firebase/auth";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { firebaseAuth, isFirebaseConfigured } from "@/lib/firebase/client";
import { ensureUserProfile, getUserProfile } from "@/lib/firebase/user-profile";
import type { UserProfile } from "@/lib/types";

type AuthContextValue = {
  loading: boolean;
  user: User | null;
  profile: UserProfile | null;
  error: string | null;
  isConfigured: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!firebaseAuth) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(firebaseAuth, async (nextUser) => {
      setUser(nextUser);

      if (!nextUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const nextProfile = await getUserProfile(nextUser.uid);
      setProfile(nextProfile);
      setLoading(false);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      loading,
      user,
      profile,
      error,
      isConfigured: isFirebaseConfigured,
      async loginWithEmail(email, password) {
        setError(null);
        if (!firebaseAuth) {
          setError("Firebase Auth is not configured yet.");
          return;
        }

        await signInWithEmailAndPassword(firebaseAuth, email, password);
      },
      async registerWithEmail(name, email, password) {
        setError(null);
        if (!firebaseAuth) {
          setError("Firebase Auth is not configured yet.");
          return;
        }

        const credentials = await createUserWithEmailAndPassword(
          firebaseAuth,
          email,
          password
        );

        await updateProfile(credentials.user, { displayName: name });
        await ensureUserProfile({
          uid: credentials.user.uid,
          displayName: name,
          email
        });
        setProfile(await getUserProfile(credentials.user.uid));
      },
      async loginWithGoogle() {
        setError(null);
        if (!firebaseAuth) {
          setError("Firebase Auth is not configured yet.");
          return;
        }

        const provider = new GoogleAuthProvider();
        const credentials = await signInWithPopup(firebaseAuth, provider);
        await ensureUserProfile({
          uid: credentials.user.uid,
          displayName: credentials.user.displayName ?? "Sunset Glitter Customer",
          email: credentials.user.email ?? ""
        });
        setProfile(await getUserProfile(credentials.user.uid));
      },
      async logout() {
        if (!firebaseAuth) {
          return;
        }

        await signOut(firebaseAuth);
      }
    }),
    [error, loading, profile, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}

