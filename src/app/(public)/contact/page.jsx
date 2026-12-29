"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { submitContactInquiryAction } from "@/actions/account.actions";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);

    const res = await submitContactInquiryAction({ name, email, message });
    setSending(false);

    if (!res.success) {
      setError(res.message || "Could not send message.");
      return;
    }

    setSent(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Contact Support</h1>
      <p className="text-sm text-default-500">
        Have a question about an order, refund, or seller onboarding? Send us a message.
      </p>

      {sent ? (
        <div className="rounded-2xl border border-success/40 bg-success/10 p-6 flex items-center gap-3 text-success font-medium">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>Message saved! Our support team will reply within 24 hours.</span>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
        >
          {error && (
            <p className="flex items-center gap-1.5 text-xs text-danger font-medium">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </p>
          )}
          <Input
            required
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="email"
            required
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            rows={4}
            required
            placeholder="How can we help?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-divider bg-background p-3 text-sm outline-none focus:border-primary"
          />
          <Button type="submit" variant="primary" isDisabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </Button>
        </form>
      )}
    </div>
  );
}
