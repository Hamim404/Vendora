"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import {
  ShoppingBag,
  Menu,
  X,
  ArrowLeft,
  User,
  Package,
  Heart,
  MapPin,
  Bell,
  Lock,
  Store,
  LayoutDashboard,
  Box,
  ClipboardList,
  Star,
  DollarSign,
  Settings,
  Users,
  Layers,
  Tag,
  RotateCcw,
  BarChart3,
  FileText,
} from "lucide-react";

const ICON_MAP = {
  User,
  Package,
  Heart,
  MapPin,
  Bell,
  Lock,
  Store,
  LayoutDashboard,
  Box,
  ClipboardList,
  Star,
  DollarSign,
  Settings,
  Users,
  Layers,
  Tag,
  RotateCcw,
  BarChart3,
  FileText,
};

function SidebarNavLinks({ navItems, onNavigate }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = ICON_MAP[item.icon] || LayoutDashboard;
        const active =
          pathname === item.href ||
          (item.href !== "/account/profile" &&
            item.href !== "/vendor/dashboard" &&
            item.href !== "/admin/dashboard" &&
            pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-default-600 hover:bg-default-100 hover:text-foreground"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </span>
            {item.badge > 0 && (
              <span
                className={`badge badge-xs ${
                  active ? "badge-neutral" : "badge-primary"
                }`}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function DashboardSidebar({ title, subtitle, navItems = [], children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between border-b border-divider bg-background/90 backdrop-blur-md px-4">
        <div className="flex items-center gap-2.5">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label="Toggle sidebar"
            onPress={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
          <span className="font-bold text-base">{title}</span>
        </div>

        <Link
          href="/"
          className="text-xs font-medium text-primary hover:underline"
        >
          Storefront →
        </Link>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-divider bg-content1 p-4 space-y-4">
          <Suspense
            fallback={
              <div className="h-48 animate-pulse rounded-xl bg-default-200" />
            }
          >
            <SidebarNavLinks
              navItems={navItems}
              onNavigate={() => setMobileOpen(false)}
            />
          </Suspense>
          <div className="border-t border-divider pt-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-xs text-default-500 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Marketplace</span>
            </Link>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-divider bg-content1 p-5 justify-between">
        <div className="space-y-6">
          <div className="space-y-1">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-lg"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
              <span>Vendora</span>
            </Link>
            <div className="pt-2">
              <p className="font-bold text-sm">{title}</p>
              {subtitle && (
                <p className="text-xs text-default-500">{subtitle}</p>
              )}
            </div>
          </div>

          <Suspense
            fallback={
              <div className="h-64 animate-pulse rounded-xl bg-default-200" />
            }
          >
            <SidebarNavLinks navItems={navItems} />
          </Suspense>
        </div>

        <div className="border-t border-divider pt-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-default-500 hover:bg-default-100 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Storefront</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
