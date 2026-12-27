import { getAdminSnapshot } from "@/services/admin";
import { PlatformSettingsForm } from "./PlatformSettingsForm";

export const metadata = { title: "Platform Settings" };

export default async function AdminSettingsPage() {
  const { settings } = await getAdminSnapshot();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-sm text-default-500 mt-1">
          Configure global delivery fees, free shipping threshold ($), and
          marketplace contact details
        </p>
      </div>
      <PlatformSettingsForm initialSettings={settings} />
    </div>
  );
}
