
import {
  Activity,
  ArrowUpRight,
  MousePointerClick,
} from "lucide-react";

import MetricCard from "./MetricCard";
import BarList from "./BarList";

const cardClass =
  "rounded-xl border border-neutral-200 bg-white p-4 sm:p-5";

function EngagementTab({ metrics, formatDuration }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Click events"
          value={metrics.clicks}
          icon={MousePointerClick}
          description="Tracked link and button clicks"
        />

        <MetricCard
          label="Scroll events"
          value={metrics.scrolls}
          icon={Activity}
          description="Recorded scroll milestones"
        />

        <MetricCard
          label="Page exits"
          value={metrics.exits}
          icon={ArrowUpRight}
          description="Recorded page exit events"
        />
      </div>

      <div className={cardClass}>
        <h3 className="mb-5 font-semibold">
          Event breakdown
        </h3>

        <BarList items={metrics.eventTypes} />
      </div>

      <div className={cardClass}>
        <h3 className="font-semibold">
          Average recorded time
        </h3>

        <p className="mt-3 text-3xl font-semibold">
          {formatDuration(metrics.avgTime)}
        </p>

        <p className="mt-2 text-sm text-neutral-500">
          Calculated from page_exit events that include
          time_spent_seconds.
        </p>
      </div>
    </div>
  );
}

export default EngagementTab;
