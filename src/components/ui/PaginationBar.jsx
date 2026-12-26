"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function PaginationBar({ currentPage, totalPages }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const goToPage = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <Button
        size="sm"
        variant="secondary"
        isDisabled={currentPage <= 1}
        onPress={() => goToPage(currentPage - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Previous</span>
      </Button>

      <div className="flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Button
            key={page}
            size="sm"
            isIconOnly
            variant={page === currentPage ? "primary" : "ghost"}
            onPress={() => goToPage(page)}
          >
            {page}
          </Button>
        ))}
      </div>

      <Button
        size="sm"
        variant="secondary"
        isDisabled={currentPage >= totalPages}
        onPress={() => goToPage(currentPage + 1)}
      >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
