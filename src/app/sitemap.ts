import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/contact", "/agriculture", "/construction", "/it-consultancy", "/managed-services", "/products", "/products/amara", "/products/boq-generator", "/products/inzwi", "/products/lexizw", "/products/mudhumeni", "/products/researchmind"];
  return paths.map(path => ({ url: "https://www.amaryllissuccess.co.zw" + path }));
}
