import { AdminNav } from "@/components/admin/AdminNav";
import { adminSettings, newEnquiryCount } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const [newCount, settings] = await Promise.all([newEnquiryCount(), adminSettings()]);

  return (
    <>
      <AdminNav newCount={newCount} storeName={settings.storeName} />
      <div className="lg:pl-60">
        <div className="bg-marigold-soft px-4 py-2.5 text-sm text-ink lg:px-8">
          <strong>Demo for review.</strong> All data is sample data. You can try every action; changes are temporary and reset when the site is redeployed.
        </div>
        <main className="mx-auto max-w-5xl px-4 pt-5 pb-[calc(88px+env(safe-area-inset-bottom))] lg:px-8 lg:pt-8 lg:pb-12">{children}</main>
      </div>
    </>
  );
}
