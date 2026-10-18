
function EventsTab({ events }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">Collected events</h3>

          <p className="mt-1 text-sm text-neutral-500">
            The latest events returned by your API.
          </p>
        </div>

        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600">
          {events.length} records
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-xs text-neutral-500">
              <th className="py-3 pr-4 font-medium">Event</th>
              <th className="py-3 pr-4 font-medium">Page</th>
              <th className="py-3 pr-4 font-medium">Session</th>
              <th className="py-3 font-medium">Timestamp</th>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr
                key={event.id}
                className="border-b border-neutral-100 last:border-0"
              >
                <td className="py-3 pr-4">
                  <span className="rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700">
                    {event.event}
                  </span>
                </td>

                <td className="max-w-56 truncate py-3 pr-4">
                  {event.pathname || "—"}
                </td>

                <td className="py-3 pr-4 font-mono text-xs text-neutral-500">
                  {event.session_id
                    ? `${event.session_id.slice(0, 8)}…`
                    : "—"}
                </td>

                <td className="whitespace-nowrap py-3 text-neutral-500">
                  {event.timestamp
                    ? new Date(event.timestamp).toLocaleString()
                    : "—"}
                </td>
              </tr>
            ))}

            {events.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="py-10 text-center text-neutral-400"
                >
                  No events collected yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EventsTab;
