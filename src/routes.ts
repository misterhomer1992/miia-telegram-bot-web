import { type RouteConfig, index, route } from "@react-router/dev/routes";

const PAGES = ["contact", "changelog", "privacy", "terms", "refund"] as const;

function pageRoutes() {
  return PAGES.flatMap((slug) => {
    return [
      route(slug, `routes/${slug}.tsx`, { id: `${slug}-en` }),
      route(`uk/${slug}`, `routes/${slug}.tsx`, { id: `${slug}-uk` }),
      route(`pl/${slug}`, `routes/${slug}.tsx`, { id: `${slug}-pl` }),
    ];
  });
}

export default [
  index("routes/landing.tsx"),
  route("uk", "routes/landing.tsx", { id: "landing-uk" }),
  route("pl", "routes/landing.tsx", { id: "landing-pl" }),
  ...pageRoutes(),
  // Payment success page — noindex, intentionally excluded from the sitemap.
  route("success-url", "routes/success-url.tsx", { id: "success_url-en" }),
  route("uk/success-url", "routes/success-url.tsx", { id: "success_url-uk" }),
  route("pl/success-url", "routes/success-url.tsx", { id: "success_url-pl" }),
] satisfies RouteConfig;
