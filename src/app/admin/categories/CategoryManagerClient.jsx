"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";
import {
  addCategoryAction,
  editCategoryAction,
  deleteCategoryAction,
} from "@/actions/admin.actions";

export function CategoryManagerClient({ categories }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [subs, setSubs] = useState("");
  const [busy, setBusy] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editSubs, setEditSubs] = useState("");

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

  const startEdit = (cat) => {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditSubs((cat.subCategories || []).join(", "));
  };

  const saveEdit = async (categoryId) => {
    if (!editName.trim()) return;
    setBusy(true);
    await editCategoryAction(categoryId, editName, editSubs);
    setBusy(false);
    setEditingId(null);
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
            className="rounded-2xl border border-divider bg-content1 p-5 space-y-3"
          >
            {editingId === cat.id ? (
              <div className="space-y-2.5">
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Category name"
                />
                <Input
                  value={editSubs}
                  onChange={(e) => setEditSubs(e.target.value)}
                  placeholder="Subcategories (comma-separated)"
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    isDisabled={busy}
                    onPress={() => saveEdit(cat.id)}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onPress={() => setEditingId(null)}
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>Cancel</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-bold text-base">{cat.name}</h2>
                  <p className="text-xs text-default-500 mt-1">
                    Subcategories: {(cat.subCategories || []).join(", ")}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    aria-label="Edit category"
                    onPress={() => startEdit(cat)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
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
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
