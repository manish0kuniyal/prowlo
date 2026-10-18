
import {
  Activity,
  Eye,
  Globe,
  LayoutDashboard,
  MousePointerClick,
} from "lucide-react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    id: "pages",
    label: "Pages",
    icon: Eye,
  },
  {
    id: "engagement",
    label: "Engagement",
    icon: Activity,
  },
  {
    id: "acquisition",
    label: "Acquisition",
    icon: Globe,
  },
  {
    id: "events",
    label: "Events",
    icon: MousePointerClick,
  },
];

function AnalyticsTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-neutral-200">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          aria-current={activeTab === id ? "page" : undefined}
          className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm transition ${
            activeTab === id
              ? "border-orange-500 font-medium text-orange-600"
              : "border-transparent text-neutral-500 hover:text-neutral-900"
          }`}
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </div>
  );
}

export default AnalyticsTabs;
