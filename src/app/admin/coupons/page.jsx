import { getAdminSnapshot } from "@/services/admin";
import { CouponManagerClient } from "./CouponManagerClient";

export const metadata = { title: "Manage Coupons" };

export default async function AdminCouponsPage() {
  const { coupons } = await getAdminSnapshot();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Promo Codes & Coupons
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Create percentage or fixed USD discount coupons with minimum spend
          rules
        </p>
      </div>
      <CouponManagerClient coupons={coupons} />
    </div>
  );
}
