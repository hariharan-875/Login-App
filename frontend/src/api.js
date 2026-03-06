const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3001";

/**
 * POST /login
 * @param {string} username
 * @param {string} password
 * @returns {Promise<{ success: boolean, message: string, user?: { username: string } }>}
 */
export async function loginUser(username, password) {
  const response = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  // Attach the HTTP status for callers that need it
  return { ...data, status: response.status };
}
