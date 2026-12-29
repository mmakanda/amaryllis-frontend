import axios from "axios";

// All browser requests use the same-origin, explicitly allowlisted API route.
const apiClient = axios.create({
  baseURL: "/api/service",
  timeout: 35_000,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});
apiClient.interceptors.response.use((response) => response, (error) => {
  const detail = error.response?.data?.detail;
  const id = error.response?.headers?.["x-request-id"];
  return Promise.reject(new Error(
    (typeof detail === "string" ? detail : "The service could not complete your request. Please try again or contact support.") +
    (id ? ` (Reference: ${id})` : "")
  ));
});
export { apiClient };
export default apiClient;
