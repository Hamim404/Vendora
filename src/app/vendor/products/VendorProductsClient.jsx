"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Search, Pencil, Archive, RotateCcw, Box } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { toggleArchiveVendorProductAction } from "@/actions/product.actions";

export function VendorProductsClient({ initialProducts }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [statusTab, setStatusTab] = useState("all");

  const filtered = initialProducts.filter((p) => {
    const matchesSearch =
      !query.trim() ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusTab === "all" || p.status === statusTab;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm flex items-center">
          <Search className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
          <Input
            placeholder="Search your products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 w-full"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", "published", "draft", "archived"].map((st) => (
            <Button
              key={st}
              size="sm"
              variant={statusTab === st ? "primary" : "secondary"}
              onPress={() => setStatusTab(st)}
              className="capitalize"
            >
              {st}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-3">
          <Box className="h-10 w-10 text-default-400 mx-auto" />
          <p className="font-semibold text-base">No products found yet</p>
          <p className="text-sm text-default-500">
            Create your first product listing to start selling on Vendora.
          </p>
          <Link href="/vendor/products/new">
            <Button variant="primary" size="sm">
              + Add Your First Product
            </Button>
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-divider">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-default-100/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-divider">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-xs text-default-400">
                          {product.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`badge badge-sm text-white ${
                        product.stock === 0
                          ? "badge-error"
                          : product.stock <= 5
                            ? "badge-warning"
                            : "badge-success"
                      }`}
                    >
                      {product.stock} left
                    </span>
                  </td>
                  <td className="px-4 py-3 capitalize text-xs">
                    {product.status}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link href={`/vendor/products/${product.id}/edit`}>
                        <Button size="sm" variant="secondary">
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onPress={async () => {
                          await toggleArchiveVendorProductAction(product.id);
                          router.refresh();
                        }}
                      >
                        {product.status === "archived" ? (
                          <RotateCcw className="h-3.5 w-3.5 text-success" />
                        ) : (
                          <Archive className="h-3.5 w-3.5 text-warning" />
                        )}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
