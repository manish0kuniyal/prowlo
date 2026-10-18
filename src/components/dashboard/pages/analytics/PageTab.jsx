
import BarList from "./BarList";

function PagesTab({ metrics }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
      <h3 className="font-semibold">Most-viewed pages</h3>

      <p className="mb-6 mt-1 text-sm text-neutral-500">
        Ranked by recorded page views.
      </p>

      <BarList items={metrics.pages} />
    </div>
  );
}

export default PagesTab;
