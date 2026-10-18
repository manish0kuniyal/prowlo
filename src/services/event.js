
const API_BASE_URL =
  import.meta.env.VITE_BASE_URL || "http://localhost:8000";

// Send an event to the backend
export async function sendEvent(eventData) {
  const response = await fetch(
    `${API_BASE_URL}/api/events`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventData),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to send event: ${response.status}`);
  }

  return response.json();
}

// Fetch events for a specific project
export async function getEvents(projectId, limit = 100, offset = 0) {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });

  const response = await fetch(
    `${API_BASE_URL}/api/events/${projectId}?${params}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.status}`);
  }

  return response.json();
}
