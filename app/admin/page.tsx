import { AdminGate } from "@/components/admin-gate";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function AdminPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-shell py-10">
        <AdminGate>
          <div className="rounded-[32px] border border-border bg-white p-8 shadow-card sm:p-10">
            <p className="text-xs uppercase tracking-[0.22em] text-gold">
              Admin gate
            </p>
            <h1 className="mt-4 font-serif text-4xl text-plum">
              Phase 1 admin entry is ready
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-plum/70">
              This route is reserved for Firebase-authenticated users whose
              Firestore profile includes `isAdmin: true`. The full dashboard,
              product management, orders, analytics, and settings surfaces land
              in Phase 3 according to the PRD.
            </p>
          </div>
        </AdminGate>
      </section>
      <SiteFooter />
    </main>
  );
}
