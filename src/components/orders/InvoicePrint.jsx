"use client";

import { Button } from "@heroui/react";
import { Printer } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/format";

export function InvoicePrint({ order }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-end print:hidden">
        <Button size="sm" variant="secondary" onPress={() => window.print()}>
          <Printer className="h-4 w-4" />
          <span>Print Invoice</span>
        </Button>
      </div>

      <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-6 print:border-0 print:p-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-divider pb-4">
          <div>
            <h2 className="text-xl font-bold">Vendora Invoice</h2>
            <p className="text-xs text-default-500">Order ID: {order.id}</p>
          </div>
          <div className="text-xs sm:text-right text-default-500 space-y-0.5">
            <p>Date: {formatDate(order.createdAt)}</p>
            <p>
              Payment: {order.paymentMethod} ({order.paymentStatus})
            </p>
          </div>
        </div>

        <div className="text-xs space-y-1">
          <p className="font-semibold text-foreground uppercase tracking-wider">
            Billed & Shipped To
          </p>
          <p className="font-medium text-sm">
            {order.shippingAddress?.fullName}
          </p>
          <p className="text-default-500">{order.shippingAddress?.phone}</p>
          <p className="text-default-500">
            {order.shippingAddress?.street}, {order.shippingAddress?.city}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-divider text-xs uppercase text-default-500">
              <tr>
                <th className="py-2">Item</th>
                <th className="py-2">Seller</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-divider">
              {order.items.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-2.5 font-medium">{item.name}</td>
                  <td className="py-2.5 text-xs text-default-500">
                    {item.vendorName}
                  </td>
                  <td className="py-2.5 text-right">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="py-2.5 text-right">{item.quantity}</td>
                  <td className="py-2.5 text-right font-semibold">
                    {formatCurrency(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end border-t border-divider pt-4">
          <div className="w-full max-w-xs space-y-1.5 text-sm">
            <div className="flex justify-between text-default-500">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-default-500">
              <span>Delivery Fee</span>
              <span>
                {order.deliveryFee === 0
                  ? "FREE"
                  : formatCurrency(order.deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-divider pt-2 font-bold text-base">
              <span>Grand Total</span>
              <span className="text-primary">
                {formatCurrency(order.total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
