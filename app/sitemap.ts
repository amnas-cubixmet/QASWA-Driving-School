import { base, path, routes, enabled } from "./business";
export default function sitemap() {
  return routes.flatMap((_, i) =>
    enabled(i) ? [0, 1].map((m) => ({ url: base + path(i, m) })) : [],
  );
}
