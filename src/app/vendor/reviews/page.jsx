import { Star } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Product Reviews" };

export default async function VendorReviewsPage() {
  const { reviews } = await getVendorDashboardSnapshot("v-1");

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Customer Reviews ({reviews.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Feedback left by verified buyers on your published products
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center text-sm text-default-500">
          No customer reviews on your products yet.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-divider bg-content1 p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-sm">{rev.productName}</p>
                  <p className="text-xs text-default-500">By {rev.userName}</p>
                </div>
                <span className="text-xs text-default-400">{formatDate(rev.createdAt)}</span>
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < rev.rating ? "fill-warning text-warning" : "text-default-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-default-600">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
