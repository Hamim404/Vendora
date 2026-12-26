"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Button,
  Input,
  Dropdown,
  Avatar,
  Label,
  Separator,
} from "@heroui/react";
import {
  Search,
  ShoppingCart,
  Heart,
  Sun,
  Moon,
  ChevronDown,
  Store,
  User,
  Package,
  ShieldCheck,
  LogOut,
  ShoppingBag,
  Users,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const emptySubscribe = () => () => {};

export function Navbar({ categories = [] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { theme, setTheme } = useTheme();
  const { user, isLoggedIn, hasRole, switchDemoRole, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-divider bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Left: Mobile Toggle + Brand */}
        <div className="flex items-center gap-3">
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            className="lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onPress={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>

          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <span>Vendora</span>
          </Link>
        </div>

        {/* Center: Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/shop" className="hover:text-primary transition-colors">
              Shop
            </Link>
          </li>
          <li>
            <Dropdown>
              <Dropdown.Trigger>
                <button
                  type="button"
                  className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
                >
                  <span>Categories</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </Dropdown.Trigger>
              <Dropdown.Popover>
                <Dropdown.Menu
                  aria-label="Product Categories"
                  onAction={(key) => router.push(`/shop?category=${key}`)}
                >
                  {categories.map((cat) => (
                    <Dropdown.Item
                      key={cat.slug}
                      id={cat.slug}
                      textValue={cat.name}
                    >
                      <Label>{cat.name}</Label>
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </li>
          <li>
            <Link
              href="/vendors"
              className="hover:text-primary transition-colors"
            >
              Vendors
            </Link>
          </li>
          <li>
            <Link
              href="/offers"
              className="hover:text-primary transition-colors"
            >
              Offers
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="hover:text-primary transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right: Search, Theme, Wishlist, Cart, User */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center relative w-48 xl:w-64"
          >
            <Search className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              aria-label="Search products"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-full text-sm"
            />
          </form>

          {mounted && (
            <Button
              isIconOnly
              variant="ghost"
              size="sm"
              aria-label="Toggle theme"
              onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          )}

          {/* Wishlist */}
          <Link
            href="/account/wishlist"
            aria-label="Wishlist"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-default-100 transition-colors"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && (
              <span className="badge badge-error badge-xs absolute -top-0.5 -right-0.5 text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-default-100 transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="badge badge-primary badge-xs absolute -top-0.5 -right-0.5">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Dropdown or Login/Register */}
          {isLoggedIn ? (
            <Dropdown>
              <Dropdown.Trigger>
                <button
                  type="button"
                  className="cursor-pointer rounded-full outline-none"
                >
                  <Avatar size="sm">
                    <Avatar.Fallback>
                      {user.name?.slice(0, 2).toUpperCase()}
                    </Avatar.Fallback>
                  </Avatar>
                </button>
              </Dropdown.Trigger>
              <Dropdown.Popover placement="bottom end">
                <Dropdown.Menu
                  aria-label="Account Actions"
                  onAction={(key) => {
                    if (key === "account") router.push("/account/profile");
                    else if (key === "orders") router.push("/account/orders");
                    else if (key === "vendor-dash")
                      router.push("/vendor/dashboard");
                    else if (key === "admin-panel")
                      router.push("/admin/dashboard");
                    else if (key === "switch-customer")
                      switchDemoRole("customer");
                    else if (key === "switch-vendor") switchDemoRole("vendor");
                    else if (key === "switch-admin") switchDemoRole("admin");
                    else if (key === "logout") logout();
                  }}
                >
                  <Dropdown.Section>
                    <Dropdown.Item
                      id="profile-info"
                      textValue={user.name}
                      isDisabled
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground">
                          {user.name}
                        </span>
                        <span className="text-xs text-default-500">
                          Roles: {user.roles.join(", ")}
                        </span>
                      </div>
                    </Dropdown.Item>
                    <Dropdown.Item id="account" textValue="My Account">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <Label>My Account</Label>
                      </div>
                    </Dropdown.Item>
                    <Dropdown.Item id="orders" textValue="My Orders">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        <Label>My Orders</Label>
                      </div>
                    </Dropdown.Item>
                    {hasRole("vendor") && (
                      <Dropdown.Item
                        id="vendor-dash"
                        textValue="Vendor Dashboard"
                      >
                        <div className="flex items-center gap-2">
                          <Store className="h-4 w-4" />
                          <Label>Vendor Dashboard</Label>
                        </div>
                      </Dropdown.Item>
                    )}
                    {hasRole("admin") && (
                      <Dropdown.Item id="admin-panel" textValue="Admin Panel">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-4 w-4" />
                          <Label>Admin Panel</Label>
                        </div>
                      </Dropdown.Item>
                    )}
                  </Dropdown.Section>
                  <Separator />

                  <Dropdown.Section>
                    <Dropdown.Item
                      id="switch-customer"
                      textValue="Switch to Customer"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <Users className="h-3.5 w-3.5" />
                        <Label>Demo: Customer</Label>
                      </div>
                    </Dropdown.Item>
                    <Dropdown.Item
                      id="switch-vendor"
                      textValue="Switch to Vendor"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <Store className="h-3.5 w-3.5" />
                        <Label>Demo: Vendor</Label>
                      </div>
                    </Dropdown.Item>
                    <Dropdown.Item
                      id="switch-admin"
                      textValue="Switch to Admin"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <Label>Demo: Admin</Label>
                      </div>
                    </Dropdown.Item>
                  </Dropdown.Section>

                  <Separator />

                  <Dropdown.Item id="logout" textValue="Logout">
                    <div className="flex items-center gap-2 text-danger">
                      <LogOut className="h-4 w-4" />
                      <Label>Logout</Label>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm" className="rounded-full">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-divider bg-background px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              aria-label="Search products"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-full"
            />
          </form>
          <ul className="space-y-2 text-base font-medium">
            {[
              { label: "Home", href: "/" },
              { label: "Shop (All Products)", href: "/shop" },
              { label: "Vendors", href: "/vendors" },
              { label: "Offers", href: "/offers" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-1.5 hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
