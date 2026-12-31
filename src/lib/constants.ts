export const SESSION_COOKIE = "admin_session";

export const ROUTES = { home: "/", login: "/login", admin: "/admin", knowledge: "/admin/knowledge" } as const;

export const BRAND = {
  name: "Enquiries",
  description: "Tell us what you need and how to reach you. We'll reply by email or phone.",
  // Hex copies of --panel and --background in globals.css, for places that can't read CSS.
  themeColor: "#131524",
  backgroundColor: "#fafafb",
} as const;
