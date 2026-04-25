import { AccountShell } from "@/components/account-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function AccountPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-shell py-10">
        <AccountShell />
      </section>
      <SiteFooter />
    </main>
  );
}
