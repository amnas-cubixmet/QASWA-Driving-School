import { base, path } from "./business";
export default function sitemap() {
  return [0, 1].map((m) => ({ url: base + path(0, m) }));
}
