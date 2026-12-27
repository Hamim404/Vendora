import { Star } from "lucide-react";
import { getAdminSnapshot } from "@/services/admin";
import { formatDate } from "@/lib/format";
import { ReviewDeleteButton } from "./ReviewDeleteButton";

export const metadata = { title: "Moderate Reviews" };

export default async function AdminReviewsPage() {
  const { reviews } = await getAdminSnapshot();

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Reviews Moderation ({reviews.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Remove abusive or spam reviews and recalculate product star ratings
          automatically
        </p>
      </div>

      <div className="space-y-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="rounded-2xl border border-divider bg-content1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="font-bold text-sm">{rev.productName}</p>
              <div className="flex items-center gap-2 text-xs text-default-500">
                <span>By {rev.userName}</span>
                <span>•</span>
                <span className="flex items-center gap-0.5 text-warning font-semibold">
                  <Star className="h-3 w-3 fill-warning" /> {rev.rating}
                </span>
                <span>•</span>
                <span>{formatDate(rev.createdAt)}</span>
              </div>
              <p className="text-sm text-default-600 pt-1">{rev.comment}</p>
            </div>
            <ReviewDeleteButton reviewId={rev.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
