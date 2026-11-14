
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ChevronDown } from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-lg">
      <p className="mb-1 text-xs text-neutral-500">{label}</p>

      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-orange-500" />
        <span className="text-sm text-neutral-600">Page views</span>
        <span className="ml-2 text-sm font-semibold text-neutral-900">
          {Number(payload[0].value).toLocaleString()}
        </span>
      </div>
    </div>
  );
}

function TrafficChart({ events = [] }) {
  const [selectedRange, setSelectedRange] = useState("7d");

  const dailyData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const validEvents = events.filter((event) => {
      return (
        event.event === "page_view" &&
        event.timestamp &&
        !Number.isNaN(new Date(event.timestamp).getTime())
      );
    });

    const oldestEvent = validEvents.reduce((oldest, event) => {
      const timestamp = new Date(event.timestamp).getTime();
      return Math.min(oldest, timestamp);
    }, today.getTime());

    const daysCount =
      selectedRange === "7d"
        ? 7
        : selectedRange === "30d"
        ? 30
        : Math.max(
            1,
            Math.floor(
              (today.getTime() -
                new Date(oldestEvent).setHours(0, 0, 0, 0)) /
                86400000
            ) + 1
          );

    const days = Array.from({ length: daysCount }, (_, index) => {
      const date = new Date(today);
      date.setDate(date.getDate() - (daysCount - 1 - index));

      return {
        date: getLocalDateKey(date),
        label: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        count: 0,
      };
    });

    const counts = Object.fromEntries(
      days.map((day) => [day.date, 0])
    );

    validEvents.forEach((event) => {
      const date = new Date(event.timestamp);
      const key = getLocalDateKey(date);

      if (key in counts) {
        counts[key] += 1;
      }
    });

    return days.map((day) => ({
      ...day,
      count: counts[day.date],
    }));
  }, [events, selectedRange]);

  const total = dailyData.reduce(
    (sum, day) => sum + day.count,
    0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500">Page views</p>

          <p className="mt-1 text-2xl font-semibold tracking-tight text-neutral-900">
            {total.toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Range Dropdown */}
          <div className="relative">
            <select
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
              className="appearance-none cursor-pointer rounded-lg border border-neutral-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-neutral-700 outline-none transition hover:border-neutral-300 focus:ring-2 focus:ring-orange-100"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="all">All time</option>
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
            />
          </div>

          <span className="rounded-lg bg-orange-50 p-2 text-orange-600">
            <Activity size={19} />
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-5 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={dailyData}
            margin={{
              top: 8,
              right: 8,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="prowloTrafficGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#F97316"
                  stopOpacity={0.24}
                />
                <stop
                  offset="95%"
                  stopColor="#F97316"
                  stopOpacity={0.01}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#E5E5E5"
              strokeDasharray="4 5"
            />

            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#A3A3A3",
                fontSize: 11,
              }}
              dy={10}
              interval="preserveStartEnd"
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#A3A3A3",
                fontSize: 11,
              }}
              width={38}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "#FDBA74",
                strokeDasharray: "4 4",
              }}
            />

            <Area
              type="monotone"
              dataKey="count"
              stroke="#F97316"
              strokeWidth={2.5}
              fill="url(#prowloTrafficGradient)"
              activeDot={{
                r: 5,
                fill: "#F97316",
                stroke: "#FFFFFF",
                strokeWidth: 2,
              }}
              dot={false}
              isAnimationActive
              animationDuration={900}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default TrafficChart;
