import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background px-4 py-8">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <span>Vendora</span>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-default-500 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Store</span>
        </Link>
      </div>

      <main className="mx-auto w-full max-w-md my-auto py-8">{children}</main>

      <p className="text-center text-xs text-default-400">
        © 2027 Vendora Marketplace • Secure Authentication
      </p>
    </div>
  );
}
