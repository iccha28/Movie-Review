/**
 * API utility to make authenticated requests with JWT token
 */
const API_BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5001";

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = {
    ...options.headers,
  };

  // Only set Content-Type if not FormData (FormData sets it automatically)
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  // Add authorization header if token exists
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      // Handle 401 Unauthorized - token might be expired
      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

// Convenience methods
export const get = (endpoint) =>
  apiCall(endpoint, { method: "GET" });

export const post = (endpoint, data) => {
  if (data instanceof FormData) {
    return apiCall(endpoint, { method: "POST", body: data });
  }
  return apiCall(endpoint, { method: "POST", body: JSON.stringify(data) });
};

export const put = (endpoint, data) => {
  if (data instanceof FormData) {
    return apiCall(endpoint, { method: "PUT", body: data });
  }
  return apiCall(endpoint, { method: "PUT", body: JSON.stringify(data) });
};

export const del = (endpoint) =>
  apiCall(endpoint, { method: "DELETE" });

