import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

const VENDOR_NAV = [
  { label: "Overview", href: "/vendor/dashboard", icon: "LayoutDashboard" },
  { label: "Products", href: "/vendor/products", icon: "Box" },
  { label: "Orders", href: "/vendor/orders", icon: "ClipboardList" },
  { label: "Reviews", href: "/vendor/reviews", icon: "Star" },
  { label: "Earnings", href: "/vendor/earnings", icon: "DollarSign" },
  { label: "Shop Settings", href: "/vendor/settings", icon: "Settings" },
];

export default function VendorLayout({ children }) {
  return (
    <DashboardSidebar
      title="Seller Center"
      subtitle="Vendor Workspace"
      navItems={VENDOR_NAV}
    >
      {children}
    </DashboardSidebar>
  );
}
