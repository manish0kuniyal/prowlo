
import {
  Activity,
  Eye,
  LayoutDashboard,
  MousePointerClick,
  Users,
} from "lucide-react";

import MetricCard from "./MetricCard";
import BarList from "./BarList";
import TrafficChart from "./TrafficChart";

const cardClass =
  "rounded-xl border border-neutral-200 bg-white p-4 sm:p-5";

function OverviewTab({ events, metrics, formatDuration }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Page views"
          value={metrics.pageViews}
          icon={Eye}
          description="Recorded page_view events"
        />

        <MetricCard
          label="Sessions"
          value={metrics.sessions}
          icon={Users}
          description="Distinct session IDs"
        />

        <MetricCard
          label="Unique pages"
          value={metrics.pages.length}
          icon={LayoutDashboard}
          description="Distinct page paths viewed"
        />

        <MetricCard
          label="Interactions"
          value={metrics.interactions}
          icon={MousePointerClick}
          description="Clicks and scroll events"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <div className={`${cardClass} xl:col-span-3`}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <h3 className="font-semibold">Traffic over time</h3>

            <span className="text-xs text-neutral-400">
              Last 7 calendar days
            </span>
          </div>

          <TrafficChart events={events} />
        </div>

        <div className={`${cardClass} xl:col-span-2`}>
          <h3 className="mb-5 font-semibold">Top pages</h3>
          <BarList items={metrics.pages.slice(0, 5)} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className={cardClass}>
          <h3 className="mb-5 font-semibold">Traffic sources</h3>
          <BarList items={metrics.sources.slice(0, 5)} />
        </div>

        <div className={cardClass}>
          <h3 className="mb-4 font-semibold">
            Engagement snapshot
          </h3>

          <div className="divide-y divide-neutral-100">
            <div className="flex items-center justify-between py-4">
              <span className="text-sm text-neutral-500">
                Click events
              </span>

              <span className="font-medium">
                {metrics.clicks}
              </span>
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="text-sm text-neutral-500">
                Scroll events
              </span>

              <span className="font-medium">
                {metrics.scrolls}
              </span>
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="text-sm text-neutral-500">
                Average recorded time
              </span>

              <span className="font-medium">
                {formatDuration(metrics.avgTime)}
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-neutral-400">
            <Activity size={14} />
            Based on the events returned by your API.
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverviewTab;
