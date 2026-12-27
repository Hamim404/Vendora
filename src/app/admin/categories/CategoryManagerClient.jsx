"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Plus, Trash2 } from "lucide-react";
import {
  addCategoryAction,
  deleteCategoryAction,
} from "@/actions/admin.actions";

export function CategoryManagerClient({ categories }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [subs, setSubs] = useState("");
  const [busy, setBusy] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    await addCategoryAction(name, subs);
    setBusy(false);
    setName("");
    setSubs("");
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-divider bg-content1 p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        <Input
          required
          placeholder="New category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="Subcategories (comma-separated)"
          value={subs}
          onChange={(e) => setSubs(e.target.value)}
        />
        <Button type="submit" variant="primary" isDisabled={busy}>
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </Button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-divider bg-content1 p-5 flex items-start justify-between gap-4"
          >
            <div>
              <h2 className="font-bold text-base">{cat.name}</h2>
              <p className="text-xs text-default-500 mt-1">
                Subcategories: {cat.subCategories.join(", ")}
              </p>
            </div>
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              aria-label="Delete category"
              className="text-danger"
              onPress={async () => {
                await deleteCategoryAction(cat.id);
                router.refresh();
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
