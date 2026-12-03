import type { MetadataRoute } from "next";
import { base } from "./business";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/signs-practice", "/signs-practice/road-signs", "/signs-practice/practice-test"].flatMap(route => {
    const languages = { "en-IN": base + (route || "/"), "ml-IN": base + "/ml" + route };
    return Object.values(languages).map(url => ({ url, alternates: { languages } }));
  });
}
