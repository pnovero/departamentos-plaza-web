import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

// Se permite explícitamente a los crawlers de buscadores con IA (ChatGPT, Claude, Perplexity, Gemini).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'],
        allow: '/',
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  }
}
