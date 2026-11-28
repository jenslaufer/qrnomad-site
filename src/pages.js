import { POSTS } from './content/blog/index.ts'

// Every page vite-ssg prerenders and sitemap.xml lists. Plain JS so
// vite.config.js can import it without bundling .vue files.
export const PAGES = [
    '/', '/de/', '/impressum/', '/datenschutz/', '/agb/',
    '/blog/', ...POSTS.map(p => `/blog/${p.slug}/`),
]
