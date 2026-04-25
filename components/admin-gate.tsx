"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { loading, user, profile, isConfigured } = useAuth();

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!user || !profile?.isAdmin) {
      router.replace("/");
    }
  }, [loading, profile?.isAdmin, router, user]);

  if (!isConfigured) {
    return (
      <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
        <h1 className="font-serif text-3xl text-plum">Admin access setup pending</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-plum/70">
          Firebase configuration is required before the admin access gate can
          validate `isAdmin` users. Add the Phase 1 environment variables and
          Firestore user documents to enable this route.
        </p>
      </div>
    );
  }

  if (loading || !user || !profile?.isAdmin) {
    return (
      <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
        <p className="text-sm text-plum/70">Checking admin access…</p>
      </div>
    );
  }

  return <>{children}</>;
}

