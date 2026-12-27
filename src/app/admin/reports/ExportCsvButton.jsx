"use client";

import { Button } from "@heroui/react";
import { Download } from "lucide-react";

export function ExportCsvButton({ orders }) {
  const handleDownloadCsv = () => {
    const headers = [
      "Order ID",
      "Customer",
      "Date",
      "Payment Method",
      "Status",
      "Total (USD)",
    ];
    const rows = orders.map((o) => [
      o.id,
      `"${o.customerName}"`,
      o.createdAt.slice(0, 10),
      o.paymentMethod,
      o.status,
      o.total,
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `vendora-sales-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="primary" size="sm" onPress={handleDownloadCsv}>
      <Download className="h-4 w-4" />
      <span>Download CSV Report</span>
    </Button>
  );
}
