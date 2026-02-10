import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://test.pcfyemen.org';
  
  // Static pages
  const routes = [
    '', // home
    '/about',
    '/contact',
    '/programs',
    '/projects',
    '/news',
    '/where-we-work',
    '/gallery',
    '/videos',
    '/success-stories',
    '/partners',
    '/jobs',
    '/faqs',
    '/documents',
  ];

  const locales = ['ar', 'en'];
  
  const sitemap: MetadataRoute.Sitemap = [];
  
  // Generate sitemap entries for each route and locale
  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: route === '' ? 1.0 : 0.8,
        alternates: {
          languages: {
            ar: `${baseUrl}/ar${route}`,
            en: `${baseUrl}/en${route}`,
          },
        },
      });
    }
  }

  return sitemap;
}
