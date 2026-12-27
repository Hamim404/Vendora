"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Contact Support</h1>
      <p className="text-sm text-default-500">
        Have a question about an order, refund, or seller onboarding? Send us a
        message.
      </p>

      {sent ? (
        <div className="rounded-2xl border border-success/40 bg-success/10 p-6 flex items-center gap-3 text-success font-medium">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>
            Message received! Our support team will reply within 24 hours.
          </span>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
        >
          <Input required placeholder="Your Name" />
          <Input type="email" required placeholder="Your Email" />
          <textarea
            rows={4}
            required
            placeholder="How can we help?"
            className="w-full rounded-xl border border-divider bg-background p-3 text-sm outline-none focus:border-primary"
          />
          <Button type="submit" variant="primary">
            Send Message
          </Button>
        </form>
      )}
    </div>
  );
}
