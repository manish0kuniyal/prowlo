
import BarList from "./BarList";

const cardClass =
  "rounded-xl border border-neutral-200 bg-white p-4 sm:p-5";

function AcquisitionTab({ metrics }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className={cardClass}>
        <h3 className="mb-1 font-semibold">
          Traffic sources
        </h3>

        <p className="mb-5 text-sm text-neutral-500">
          Based on page-view referrers and UTM sources.
        </p>

        <BarList items={metrics.sources} />
      </div>

      <div className={cardClass}>
        <h3 className="mb-5 font-semibold">
          UTM campaign sources
        </h3>

        <BarList items={metrics.utmSources} />
      </div>
    </div>
  );
}

export default AcquisitionTab;
