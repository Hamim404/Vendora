"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { Star, MessageSquarePlus, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { formatDate } from "@/lib/format";
import { submitProductReviewAction } from "@/actions/account.actions";

export function ProductReviews({ productId, initialReviews = [], canReview = false }) {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    setFeedback(null);

    const res = await submitProductReviewAction({
      productId,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
    });

    setSubmitting(false);
    if (!res.success) {
      setFeedback({ type: "error", text: res.message });
      return;
    }

    setComment("");
    setFeedback({ type: "success", text: "Thank you! Your review has been published." });
    router.refresh();
  };

  return (
    <div className="space-y-8">
      {/* Write Review Box (Verified Delivered Buyers Only — FR-25) */}
      {isLoggedIn && canReview && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-divider bg-content1 p-5 space-y-4"
        >
          <div className="flex items-center gap-2 font-semibold text-base">
            <MessageSquarePlus className="h-4 w-4 text-primary" />
            <span>Write a Verified Buyer Review</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-default-500">Your Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="cursor-pointer"
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  className={`h-5 w-5 ${
                    star <= rating ? "fill-warning text-warning" : "text-default-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            required
            placeholder="Share what you liked or disliked about this product..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-xl border border-divider bg-background p-3 text-sm outline-none focus:border-primary"
          />

          {feedback && (
            <p
              className={`text-xs font-medium ${
                feedback.type === "error" ? "text-danger" : "text-success"
              }`}
            >
              {feedback.text}
            </p>
          )}

          <Button type="submit" variant="primary" size="sm" isDisabled={submitting}>
            {submitting ? "Submitting..." : "Post Review"}
          </Button>
        </form>
      )}

      {/* Existing Reviews List */}
      {initialReviews.length === 0 ? (
        <p className="text-sm text-default-500 py-6">
          No customer reviews yet. Purchase and receive this item to leave the first review!
        </p>
      ) : (
        <div className="space-y-4">
          {initialReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-divider/70 bg-content1 p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{rev.userName}</span>
                  <span className="badge badge-success badge-xs text-white gap-1">
                    <CheckCircle2 className="h-2.5 w-2.5" /> Verified Buyer
                  </span>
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

              <p className="text-sm text-default-600 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
