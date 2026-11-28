import { describe, it, expect, afterEach } from 'vitest'
import { enableAutoUnmount } from '@vue/test-utils'
import { renderSSRHead } from '@unhead/vue/server'
import { mountRoute } from './helpers'
import { ARTICLES } from '../src/lib/blog'
import { PAGES } from '../src/pages.js'
import { llmsTxt } from '../src/lib/llms'

enableAutoUnmount(afterEach)

describe('articles', () => {
    it('has articles with unique slugs', () => {
        expect(ARTICLES.length).toBeGreaterThan(0)
        expect(new Set(ARTICLES.map(a => a.slug)).size).toBe(ARTICLES.length)
    })

    it.each(ARTICLES)('$slug has SEO fields in range and no own h1', a => {
        expect(a.title.length).toBeGreaterThan(20)
        expect(a.title.length).toBeLessThanOrEqual(65)
        expect(a.description.length).toBeGreaterThanOrEqual(70)
        expect(a.description.length).toBeLessThanOrEqual(160)
        expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(a.html).not.toContain('<h1')
        expect(a.html).toContain('<h2')
    })

    it.each(ARTICLES)('$slug is prerendered', a => {
        expect(PAGES).toContain(`/blog/${a.slug}/`)
    })

    it('blog index is prerendered', () => {
        expect(PAGES).toContain('/blog/')
    })

    it('llms.txt links every article', () => {
        for (const a of ARTICLES) expect(llmsTxt()).toContain(`https://qrnomad.com/blog/${a.slug}/`)
    })
})

describe.each(ARTICLES)('article page $slug', a => {
    it('renders title as the one h1, body, both CTAs and Article JSON-LD', async () => {
        const { wrapper, head } = await mountRoute(`/blog/${a.slug}/`)
        const h1s = wrapper.findAll('h1')
        expect(h1s).toHaveLength(1)
        expect(h1s[0].text()).toBe(a.title)
        expect(wrapper.html()).toContain('<h2')
        expect(wrapper.find('a[href="/#generator"]').exists()).toBe(true)
        expect(wrapper.find('a[href^="https://app.qrnomad.com/signup"]').exists()).toBe(true)
        const ssr = JSON.stringify(await renderSSRHead(head))
        expect(ssr).toContain(`https://qrnomad.com/blog/${a.slug}/`)
        expect(ssr).toContain('BlogPosting')
    })
})

describe('blog index', () => {
    it('links every article', async () => {
        const { wrapper } = await mountRoute('/blog/')
        for (const a of ARTICLES) expect(wrapper.find(`a[href="/blog/${a.slug}/"]`).exists()).toBe(true)
    })
})

describe('landing page', () => {
    it('footer links the blog', async () => {
        const { wrapper } = await mountRoute('/')
        expect(wrapper.find('footer').find('a[href="/blog/"]').exists()).toBe(true)
    })
})

describe('landing page FAQ', () => {
    it('links articles from the answers, and only existing ones', async () => {
        const { wrapper } = await mountRoute('/')
        const hrefs = wrapper.find('#faq').findAll('a').map(a => a.attributes('href'))
        expect(hrefs.length).toBeGreaterThanOrEqual(4)
        for (const h of hrefs) expect(ARTICLES.map(a => `/blog/${a.slug}/`)).toContain(h)
    })
})
