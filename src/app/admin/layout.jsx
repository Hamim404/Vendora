import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { label: "Users", href: "/admin/users", icon: "Users" },
  { label: "Vendors", href: "/admin/vendors", icon: "Store" },
  { label: "Categories", href: "/admin/categories", icon: "Layers" },
  { label: "Products", href: "/admin/products", icon: "Box" },
  { label: "Orders", href: "/admin/orders", icon: "ClipboardList" },
  { label: "Coupons", href: "/admin/coupons", icon: "Tag" },
  { label: "Refunds", href: "/admin/refunds", icon: "RotateCcw" },
  { label: "Reviews", href: "/admin/reviews", icon: "Star" },
  { label: "Reports (CSV)", href: "/admin/reports", icon: "BarChart3" },
  { label: "Activity Log", href: "/admin/activity-log", icon: "FileText" },
  { label: "Settings", href: "/admin/settings", icon: "Settings" },
];

export default function AdminLayout({ children }) {
  return (
    <DashboardSidebar
      title="Admin Control"
      subtitle="Platform Governance"
      navItems={ADMIN_NAV}
    >
      {children}
    </DashboardSidebar>
  );
}
