import { ImageResponse } from "next/og";
import { getProductById } from "@/services/products";
import { formatCurrency } from "@/lib/format";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProductOGImage({ params }) {
  const { productId } = await params;
  const data = await getProductById(productId);
  const title = data?.product?.name || "Vendora Product";
  const price = data?.product ? formatCurrency(data.product.price) : "";
  const vendor = data?.product?.vendor?.name || "Vendora Marketplace";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 700, color: "#818cf8" }}>
        VENDORA MARKETPLACE • {vendor}
      </div>
      <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15 }}>
        {title}
      </div>
      <div style={{ fontSize: 44, fontWeight: 700, color: "#34d399" }}>
        {price}
      </div>
    </div>,
    { ...size },
  );
}
