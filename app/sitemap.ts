export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { books } from "@/data/books";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://wachstumsfeuer.de";

  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/buecher",
    "/kategorien",
    "/shop",
    "/ueber",
    "/impressum",
    "/datenschutz",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const bookPages: MetadataRoute.Sitemap = books.map((book) => ({
    url: `${base}/buecher/${book.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${base}/shop/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...staticPages, ...bookPages, ...productPages];
}

