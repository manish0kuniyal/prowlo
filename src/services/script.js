const API_URL = "http://localhost:8000";

export async function createScript(sitename) {
  const response = await fetch(`${API_URL}/api/script/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ sitename }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Script creation failed");
  }

  return data;
}

export async function getScripts() {
  const response = await fetch(`${API_URL}/api/script/`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch scripts");
  }

  return data;
}

export async function deleteScript(id) {
  const response = await fetch(`${API_URL}/api/script/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to delete script");
  }

  return data;
}