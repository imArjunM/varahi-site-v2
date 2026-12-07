import { adminSettings } from "@/lib/admin-data";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const settings = await adminSettings();
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl text-leaf sm:text-3xl">Settings</h1>
      <p className="text-sm text-muted">Contact details and messages shown across the shop.</p>
      <SettingsForm settings={settings} readOnly={false} />
    </div>
  );
}
