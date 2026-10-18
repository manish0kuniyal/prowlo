
function MetricCard({
  label,
  value,
  icon: Icon,
  description,
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-neutral-500">{label}</p>

        <span className="rounded-lg bg-orange-50 p-2 text-orange-600">
          {Icon && <Icon size={19} />}
        </span>
      </div>

      <p className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900">
        {Number(value || 0).toLocaleString()}
      </p>

      <p className="mt-1 text-xs text-neutral-400">
        {description}
      </p>
    </div>
  );
}

export default MetricCard;
