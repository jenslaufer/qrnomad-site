import { marked } from 'marked'
import { POSTS } from '../content/blog'
import { SITE_URL } from '../config'

/** Blog articles with their Markdown body rendered to HTML (at prerender time). */
export const ARTICLES = POSTS.map(p => ({ ...p, html: marked.parse(p.body, { async: false }) }))
export type Article = (typeof ARTICLES)[number]

export const articleUrl = (slug: string) => `${SITE_URL}/blog/${slug}/`

/** schema.org BlogPosting for one article. */
export function articleJsonLd(a: Article) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        inLanguage: 'en',
        url: articleUrl(a.slug),
        mainEntityOfPage: articleUrl(a.slug),
        author: { '@type': 'Organization', name: 'QRnomad', url: `${SITE_URL}/` },
        publisher: { '@type': 'Organization', name: 'QRnomad', logo: `${SITE_URL}/favicon.svg` },
    }
}
