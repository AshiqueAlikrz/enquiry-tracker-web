import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { ROUTES } from "@/lib/constants";

// Calls our own route handlers in app/api. They hold the secrets and call the real API.
const rawBaseQuery = fetchBaseQuery({ baseUrl: "/api" });

const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (...args) => {
  const result = await rawBaseQuery(...args);
  // A full page load, so nothing cached for the old session stays in memory.
  if (result.error?.status === 401) window.location.assign(ROUTES.login);
  return result;
};

/** Has no endpoints of its own: each feature adds them with injectEndpoints. */
export const baseApi = createApi({
  baseQuery,
  tagTypes: ["Enquiry", "Knowledge"],
  endpoints: () => ({}),
});
