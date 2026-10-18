
function BarList({ items, valueKey = "count" }) {
  const max = Math.max(
    ...items.map((item) => Number(item[valueKey]) || 0),
    1
  );

  if (!items.length) {
    return (
      <p className="py-8 text-center text-sm text-neutral-400">
        No data available yet.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      {items.map((item) => {
        const value = Number(item[valueKey]) || 0;

        return (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate text-neutral-700">
                {item.label}
              </span>

              <span className="shrink-0 font-medium text-neutral-900">
                {value.toLocaleString()}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-500"
                style={{
                  width: `${(value / max) * 100}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BarList;
