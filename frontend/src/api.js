// frontend/src/api.js

const API_URL = "http://127.0.0.1:8000";

// Get token from localStorage
function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ---------------- AUTH ----------------

// Register
export async function register({ email, password, name }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, name }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Registration failed");
  }

  return res.json();
}

// Login
export async function login({ email, password }) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Login failed");
  }

  return res.json(); // contains access token
}

// ---------------- READINGS ----------------

// Save Reading
export async function saveReading(data) {
  const res = await fetch(`${API_URL}/readings/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to save reading");
  }

  return res.json();
}

// Get Readings
export async function getReadings() {
  const res = await fetch(`${API_URL}/readings/`, {
    headers: { ...getAuthHeaders() },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to fetch readings");
  }

  return res.json();
}

// ---------------- RECOMMENDATIONS ----------------

export async function getRecommendation() {
  const res = await fetch(`${API_URL}/recommendations/`, {
    headers: { ...getAuthHeaders() },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to fetch recommendation");
  }

  return res.json();
}


// ----------------------
// Get JWT Token
// ----------------------
export function getToken() {
  return localStorage.getItem("token");
}

// ----------------------
// GET request returning JSON
// ----------------------
export async function getJSON(url) {
  const token = getToken();

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  return res.json();
}






