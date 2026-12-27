"use client";

import { useState } from "react";
import Link from "next/link";
import { Input, Button } from "@heroui/react";
import { ShoppingBag, Mail, CheckCircle2 } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-divider bg-content1 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span>Vendora</span>
            </Link>
            <p className="text-sm text-default-500 leading-relaxed">
              Your trusted multi-vendor marketplace. Shop directly from verified
              independent sellers with fast delivery and secure checkout.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {[
                "Stripe",
                "Visa",
                "Mastercard",
                "Apple Pay",
                "Cash on Delivery",
              ].map((method) => (
                <span
                  key={method}
                  className="badge badge-outline badge-sm text-xs"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-3">
              Marketplace
            </h3>
            <ul className="space-y-2 text-sm text-default-500">
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary transition-colors"
                >
                  About Us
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
              <li>
                <Link
                  href="/faq"
                  className="hover:text-primary transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/account/become-seller"
                  className="text-primary font-medium hover:underline"
                >
                  Become a Seller
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-3">
              Policies
            </h3>
            <ul className="space-y-2 text-sm text-default-500">
              <li>
                <Link
                  href="/policies/shipping"
                  className="hover:text-primary transition-colors"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/return-refund"
                  className="hover:text-primary transition-colors"
                >
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/privacy"
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/terms"
                  className="hover:text-primary transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-3">
              Stay Updated
            </h3>
            <p className="text-sm text-default-500 mb-3">
              Get weekly promo codes and new arrival alerts.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-success font-medium">
                <CheckCircle2 className="h-4 w-4" />
                <span>Subscribed! Check your inbox for deals.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1 flex items-center">
                  <Mail className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
                  <Input
                    type="email"
                    aria-label="Email address"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9 w-full text-sm"
                    required
                  />
                </div>
                <Button type="submit" variant="primary" size="sm">
                  Join
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-divider pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-default-400">
          <p>© 2027 Vendora Marketplace. All rights reserved.</p>

          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">
              Facebook
            </a>
            <a href="#" className="hover:text-foreground">
              Instagram
            </a>
            <a href="#" className="hover:text-foreground">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
