/** The message our route handlers send with an error, or a general one, such as when offline. */
export function errorMessage(error: unknown) {
  const data = (error as { data?: { message?: unknown } } | undefined)?.data;
  return typeof data?.message === "string"
    ? data.message
    : "Service unavailable. Please try again shortly.";
}
