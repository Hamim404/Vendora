import { Button, Card } from "@heroui/react";
import { Tag, Calendar, ArrowRight } from "lucide-react";
import { getActiveCoupons } from "@/services/products";
import { formatCurrency, formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import Link from "next/link";

export const metadata = { title: "Offers & Promo Codes" };

export default async function OffersPage() {
  const coupons = await getActiveCoupons();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: "Offers" }]} />

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Active Deals & Promo Codes</h1>
        <p className="text-sm text-default-500 mt-1">
          Apply any active coupon code in your cart or at checkout for instant savings
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {coupons.map((cpn) => (
          <Card key={cpn.id} className="border border-primary/30 bg-content1">
            <Card.Content className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-primary" />
                  <span className="badge badge-primary font-mono font-bold">
                    {cpn.code}
                  </span>
                </div>
                <h2 className="font-bold text-base">{cpn.description}</h2>
                <div className="flex flex-wrap gap-3 text-xs text-default-500">
                  <span>Min Order: {formatCurrency(cpn.minOrderAmount)}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Valid until {formatDate(cpn.expiresAt)}
                  </span>
                </div>
              </div>

              <Link href="/shop">
                <Button variant="primary" size="sm">
                  <span>Shop Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </Card.Content>
          </Card>
        ))}
      </div>
    </div>
  );
}
