import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

const CUSTOMER_NAV = [
  { label: "My Profile", href: "/account/profile", icon: "User" },
  { label: "My Orders", href: "/account/orders", icon: "Package" },
  { label: "Wishlist", href: "/account/wishlist", icon: "Heart" },
  { label: "Address Book", href: "/account/addresses", icon: "MapPin" },
  { label: "Notifications", href: "/account/notifications", icon: "Bell" },
  { label: "Security", href: "/account/security", icon: "Lock" },
  { label: "Become a Seller", href: "/account/become-seller", icon: "Store" },
];

export default function CustomerLayout({ children }) {
  return (
    <DashboardSidebar
      title="My Account"
      subtitle="Customer Portal"
      navItems={CUSTOMER_NAV}
    >
      {children}
    </DashboardSidebar>
  );
}
