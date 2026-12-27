import { getAdminSnapshot } from "@/services/admin";
import { CategoryManagerClient } from "./CategoryManagerClient";

export const metadata = { title: "Manage Categories" };

export default async function AdminCategoriesPage() {
  const { categories } = await getAdminSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Categories ({categories.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Organize marketplace departments and subcategories
        </p>
      </div>
      <CategoryManagerClient categories={categories} />
    </div>
  );
}
