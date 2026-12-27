import Link from "next/link";
import { Button } from "@heroui/react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <p className="text-5xl font-extrabold text-primary">404</p>
      <h1 className="text-2xl font-bold">Page Not Found</h1>
      <p className="text-sm text-default-500 max-w-md">
        The page or product you’re looking for may have been moved or unlisted.
      </p>
      <Link href="/">
        <Button variant="primary">Back to Homepage</Button>
      </Link>
    </div>
  );
}
