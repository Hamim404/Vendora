import { getVendorDashboardSnapshot } from "@/services/vendor";
import { VendorSettingsForm } from "./VendorSettingsForm";

export const metadata = { title: "Shop Settings" };

export default async function VendorSettingsPage() {
  const data = await getVendorDashboardSnapshot();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shop Settings</h1>
        <p className="text-sm text-default-500 mt-1">
          Update your public storefront profile and support contact info
        </p>
      </div>

      <VendorSettingsForm key={data?.vendor?.id} vendor={data?.vendor} />
    </div>
  );
}
