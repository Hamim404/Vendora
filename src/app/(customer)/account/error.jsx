"use client";

import { Button } from "@heroui/react";

export default function AccountError({ reset }) {
  return (
    <div className="rounded-2xl border border-danger/30 bg-content1 p-8 text-center space-y-4">
      <h2 className="text-lg font-bold">
        Something went wrong loading your account
      </h2>
      <p className="text-sm text-default-500">
        Please try again or refresh the page.
      </p>
      <Button variant="primary" size="sm" onPress={() => reset()}>
        Try Again
      </Button>
    </div>
  );
}
