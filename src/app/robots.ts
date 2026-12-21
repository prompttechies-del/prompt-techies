import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// Search engines and AI assistants (ChatGPT, Perplexity, Gemini, Claude, Copilot, Apple) may crawl everything public.
const AI_AND_SEARCH_BOTS = [
  'Googlebot', 'Bingbot', 'Google-Extended',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'PerplexityBot', 'Perplexity-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'Applebot', 'Applebot-Extended', 'DuckDuckBot', 'YandexBot',
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/thank-you'];
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow })),
    ],
    sitemap: 'https://prompttechies.in/sitemap.xml',
    host: 'https://prompttechies.in',
  };
}
