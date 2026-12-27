import { formatCurrency } from "@/lib/format";

export function SalesChart({ title = "Monthly Revenue (USD)", data = [] }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-base">{title}</h2>
        <span className="text-xs text-default-400">Last 6 Months</span>
      </div>

      <div className="grid grid-cols-6 gap-3 items-end h-44 pt-4">
        {data.map((item) => {
          const heightPct = Math.max(
            10,
            Math.round((item.value / maxVal) * 100),
          );
          return (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 h-full justify-end"
            >
              <span className="text-[11px] font-semibold text-default-600">
                {formatCurrency(item.value)}
              </span>
              <div className="w-full max-w-[40px] bg-default-100 rounded-t-lg h-28 flex items-end overflow-hidden">
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full bg-primary rounded-t-lg transition-all duration-300"
                />
              </div>
              <span className="text-xs text-default-500">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
