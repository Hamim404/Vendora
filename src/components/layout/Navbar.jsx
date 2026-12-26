"use client";

import { useState, useSyncExternalStore, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Button, Input } from "@heroui/react";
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
  const [catOpen, setCatOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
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

  const catRef = useRef(null);
  const userRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (catRef.current && !catRef.current.contains(e.target))
        setCatOpen(false);
      if (userRef.current && !userRef.current.contains(e.target))
        setUserOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

        {/* Center: Desktop Navigation */}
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

          {/* Categories Dropdown */}
          <li ref={catRef} className="relative">
            <button
              type="button"
              onClick={() => setCatOpen((prev) => !prev)}
              className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${catOpen ? "rotate-180" : ""}`}
              />
            </button>

            {catOpen && (
              <div className="absolute left-0 mt-3 w-56 rounded-xl border border-divider bg-content1 p-1.5 shadow-lg z-50">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setCatOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-default-100 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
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

        {/* Right: Search, Theme, Wishlist, Cart, Account */}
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
            {mounted && wishlistCount > 0 && (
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
            {mounted && cartCount > 0 && (
              <span className="badge badge-primary badge-xs absolute -top-0.5 -right-0.5">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Menu or Login/register */}
          {mounted && isLoggedIn ? (
            <div ref={userRef} className="relative">
              <button
                type="button"
                onClick={() => setUserOpen((prev) => !prev)}
                aria-label="User menu"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground cursor-pointer hover:opacity-90 transition-opacity"
              >
                {user.name?.slice(0, 2).toUpperCase()}
              </button>

              {userOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-xl border border-divider bg-content1 p-2 shadow-lg z-50 space-y-1 text-sm">
                  <div className="px-3 py-2 border-b border-divider">
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <p className="text-xs text-default-500">
                      Roles: {user.roles.join(", ")}
                    </p>
                  </div>

                  <Link
                    href="/account/profile"
                    onClick={() => setUserOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-default-100 transition-colors"
                  >
                    <User className="h-4 w-4 text-default-500" />
                    <span>My Account</span>
                  </Link>

                  <Link
                    href="/account/orders"
                    onClick={() => setUserOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-default-100 transition-colors"
                  >
                    <Package className="h-4 w-4 text-default-500" />
                    <span>My Orders</span>
                  </Link>

                  {hasRole("vendor") && (
                    <Link
                      href="/vendor/dashboard"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-default-100 transition-colors"
                    >
                      <Store className="h-4 w-4 text-primary" />
                      <span>Vendor Dashboard</span>
                    </Link>
                  )}
                  {hasRole("admin") && (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-default-100 transition-colors"
                    >
                      <ShieldCheck className="h-4 w-4 text-warning" />
                      <span>Admin Panel</span>
                    </Link>
                  )}

                  <div className="border-t border-divider pt-1 mt-1">
                    <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-default-400">
                      Demo Role Switcher
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        switchDemoRole("customer");
                        setUserOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs hover:bg-default-100 cursor-pointer"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>Switch to Customer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        switchDemoRole("vendor");
                        setUserOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs hover:bg-default-100 cursor-pointer"
                    >
                      <Store className="h-3.5 w-3.5" />
                      <span>Switch to Vendor</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        switchDemoRole("admin");
                        setUserOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs hover:bg-default-100 cursor-pointer"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Switch to Admin</span>
                    </button>
                  </div>

                  <div className="border-t border-divider pt-1 mt-1">
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUserOpen(false);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-danger hover:bg-danger/10 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/auth/register">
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
