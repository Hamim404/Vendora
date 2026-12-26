export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="h-6 w-40 rounded-lg bg-default-200 animate-pulse mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="h-96 rounded-2xl bg-default-200 animate-pulse" />
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-80 rounded-2xl bg-default-200 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
