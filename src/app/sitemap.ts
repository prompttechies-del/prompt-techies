import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const baseUrl = 'https://prompttechies.in';

// Only indexable pages. /blog, /careers and /thank-you are noindex and stay out.
const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
  ['', 'weekly', 1.0],
  ['/services', 'monthly', 0.9],
  ['/workshops', 'monthly', 0.9],
  ['/hackathons', 'monthly', 0.9],
  ['/institutions', 'monthly', 0.9],
  ['/business', 'monthly', 0.8],
  ['/programs', 'monthly', 0.8],
  ['/events', 'weekly', 0.8],
  ['/about', 'monthly', 0.7],
  ['/case-studies', 'monthly', 0.7],
  ['/contact', 'yearly', 0.7],
  ['/faq', 'monthly', 0.6],
  ['/pitch', 'monthly', 0.5],
  ['/hackathon-ideas', 'monthly', 0.8],
  ['/final-year-ai-project-ideas', 'monthly', 0.8],
  ['/ai-tools-for-students', 'monthly', 0.8],
  ['/how-to-organize-a-hackathon', 'monthly', 0.8],
  ['/hackathons-in-hyderabad', 'monthly', 0.8],
  ['/smart-india-hackathon-preparation', 'monthly', 0.8],
  ['/prompt-engineering-for-beginners', 'monthly', 0.8],
  ['/privacy-policy', 'yearly', 0.3],
  ['/terms', 'yearly', 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
