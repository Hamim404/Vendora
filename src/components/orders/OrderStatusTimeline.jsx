import { formatDate } from "@/lib/format";

const STANDARD_FLOW = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
];

export function OrderStatusTimeline({ currentStatus, timeline = [] }) {
  const isTerminalNegative = [
    "Cancelled",
    "Refund Requested",
    "Refunded",
  ].includes(currentStatus);
  const currentIdx = STANDARD_FLOW.indexOf(currentStatus);

  return (
    <div className="space-y-6">
      {!isTerminalNegative ? (
        <div className="overflow-x-auto pb-2">
          <ul className="steps steps-horizontal w-full min-w-[480px] text-xs">
            {STANDARD_FLOW.map((step, idx) => (
              <li
                key={step}
                className={`step ${idx <= currentIdx ? "step-primary font-semibold" : ""}`}
              >
                {step}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm font-semibold">
          Current Status: <span className="uppercase">{currentStatus}</span>
        </div>
      )}

      {timeline.length > 0 && (
        <div className="space-y-2.5 border-t border-divider pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-default-500">
            Activity History
          </h3>
          <ul className="space-y-2 text-xs">
            {timeline.map((event, i) => (
              <li
                key={i}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg bg-background px-3 py-2 border border-divider/60"
              >
                <div>
                  <span className="font-semibold text-foreground">
                    {event.status}:{" "}
                  </span>
                  <span className="text-default-600">{event.note}</span>
                </div>
                <span className="text-default-400 shrink-0">
                  {formatDate(event.at)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
