import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Open to everything, including the AI crawlers — being cited by an
      // assistant when someone asks "who is Felix Du" is the same win as
      // ranking, and there's nothing here worth withholding.
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
