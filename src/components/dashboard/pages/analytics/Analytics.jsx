
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { getEvents } from "../../../../services/event";

import PagesTab from "./PageTab";
import EventsTab from "./EventTab";
import AcquisitionTab from "./AcquisitionTab";
import AnalyticsTabs from "./AnalyticsTabs";
import OverviewTab from "./OverviewTab";
import EngagementTab from "./EngagementTab";

const PROJECT_ID = "dc22c2f8-e1f1-4e37-afb3-4820ce9ce882";

function getSource(event) {
  const extra = event.extra_data || {};

  if (extra.utm_source) {
    return extra.utm_source;
  }

  if (!event.referrer) {
    return "Direct";
  }

  try {
    return new URL(event.referrer).hostname;
  } catch {
    return event.referrer;
  }
}

function Analytics() {
  const [activeTab, setActiveTab] = useState("overview");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getEvents(PROJECT_ID);

      setEvents(
        Array.isArray(result.events) ? result.events : []
      );
    } catch (err) {
      setError(err.message || "Failed to load analytics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const metrics = useMemo(() => {
    const pageViews = events.filter(
      (event) => event.event === "page_view"
    );

    const sessions = new Set(
      events.map((event) => event.session_id).filter(Boolean)
    );

    const pages = {};
    const sources = {};
    const eventTypes = {};
    const utmSources = {};

    let totalTime = 0;
    let exitCount = 0;

    events.forEach((event) => {
      eventTypes[event.event] =
        (eventTypes[event.event] || 0) + 1;

      if (event.event === "page_view") {
        const path = event.pathname || "/";
        pages[path] = (pages[path] || 0) + 1;

        const source = getSource(event);
        sources[source] = (sources[source] || 0) + 1;

        const utmSource = event.extra_data?.utm_source;

        if (utmSource) {
          utmSources[utmSource] =
            (utmSources[utmSource] || 0) + 1;
        }
      }

      if (event.event === "page_exit") {
        const seconds = Number(
          event.extra_data?.time_spent_seconds
        );

        if (Number.isFinite(seconds) && seconds >= 0) {
          totalTime += seconds;
          exitCount += 1;
        }
      }
    });

    const toRankedList = (object) =>
      Object.entries(object)
        .map(([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count);

    return {
      pageViews: pageViews.length,
      sessions: sessions.size,
      pages: toRankedList(pages),
      sources: toRankedList(sources),
      eventTypes: toRankedList(eventTypes),
      utmSources: toRankedList(utmSources),
      interactions: events.filter(
        (event) =>
          event.event === "click" || event.event === "scroll"
      ).length,
      clicks: events.filter(
        (event) => event.event === "click"
      ).length,
      scrolls: events.filter(
        (event) => event.event === "scroll"
      ).length,
      exits: events.filter(
        (event) => event.event === "page_exit"
      ).length,
      avgTime: exitCount
        ? Math.round(totalTime / exitCount)
        : null,
    };
  }, [events]);

  const formatDuration = (seconds) => {
    if (seconds === null) return "—";

    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;

    return minutes
      ? `${minutes}m ${remainder}s`
      : `${remainder}s`;
  };

  const renderTab = () => {
    switch (activeTab) {
      case "pages":
        return <PagesTab metrics={metrics} />;

      case "engagement":
        return (
          <EngagementTab
            metrics={metrics}
            formatDuration={formatDuration}
          />
        );

      case "acquisition":
        return <AcquisitionTab metrics={metrics} />;

      case "events":
        return <EventsTab events={events} />;

      default:
        return (
          <OverviewTab
            events={events}
            metrics={metrics}
            formatDuration={formatDuration}
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-neutral-500">
        <RefreshCw size={16} className="animate-spin" />
        Loading analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <p className="font-medium text-red-700">
          Couldn't load analytics
        </p>

        <p className="mt-1 text-sm text-red-600">{error}</p>

        <button
          onClick={fetchAnalytics}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-neutral-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Analytics
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            Understand your website traffic and engagement.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-sm transition hover:bg-neutral-50"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <AnalyticsTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {renderTab()}
    </div>
  );
}

export default Analytics;
