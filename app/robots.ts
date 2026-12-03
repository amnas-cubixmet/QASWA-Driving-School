import { base, live } from "./business";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: live ? base + "/sitemap.xml" : undefined,
  };
}
