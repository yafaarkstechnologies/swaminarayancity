import type { MetadataRoute } from "next";

const paths = ["", "/swaminarayan-city", "/swaminarayan-city/clubhouse", "/swaminarayan-city/homes", "/dombivli-east", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: "https://www.swaminarayan-group.com" + path,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
