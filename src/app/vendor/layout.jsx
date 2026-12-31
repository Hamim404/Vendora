import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { getVendorDashboardSnapshot } from "@/services/vendor";

const VENDOR_NAV = [
  { label: "Dashboard", href: "/vendor/dashboard", icon: "LayoutDashboard" },
  { label: "Products", href: "/vendor/products", icon: "Box" },
  { label: "Orders", href: "/vendor/orders", icon: "ClipboardList" },
  { label: "Reviews", href: "/vendor/reviews", icon: "Star" },
  { label: "Earnings", href: "/vendor/earnings", icon: "DollarSign" },
  { label: "Shop Settings", href: "/vendor/settings", icon: "Settings" },
];

export default async function VendorLayout({ children }) {
  const snapshot = await getVendorDashboardSnapshot();

  if (!snapshot?.vendor) {
    redirect("/account/become-seller");
  }

  return (
    <DashboardSidebar
      title="Seller Center"
      subtitle={snapshot.vendor.name}
      navItems={VENDOR_NAV}
    >
      {children}
    </DashboardSidebar>
  );
}
