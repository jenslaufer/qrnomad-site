<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useRouter } from 'vue-router'
import { en as t } from '../content/en'
import { signupUrl } from '../config'
import { ARTICLES, articleJsonLd } from '../lib/blog'
import { usePageHead } from '../composables/usePageHead'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

const props = defineProps<{ slug: string }>()
const a = ARTICLES.find(x => x.slug === props.slug)
if (!a) useRouter().replace('/blog/')
else {
    usePageHead({ title: `${a.title} | QRnomad`, description: a.description, path: `/blog/${a.slug}/`, lang: 'en', ogLocale: 'en_US' })
    useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(articleJsonLd(a)) }] })
}
const more = ARTICLES.filter(x => x.slug !== props.slug)
</script>

<template>
    <SiteHeader :nav="t.nav" locale="en" anchor-base="/" :languages="false" />
    <main v-if="a" id="main" tabindex="-1" class="wrap py-16 focus:outline-none lg:py-24">
        <RouterLink to="/blog/" class="label kicker">Guides</RouterLink>
        <h1 class="headline mt-6 max-w-measure text-h2">{{ a.title }}</h1>
        <p class="mt-4 text-label tracking-normal text-graphite"><time :datetime="a.date">{{ a.date }}</time></p>
        <!-- Our own Markdown, rendered by marked at build time. -->
        <article class="prose mt-12 max-w-measure" v-html="a.html" />
        <aside class="mt-16 max-w-measure border-2 border-ink bg-stock p-6 sm:p-8">
            <p class="headline text-h4">Make a QR code now.</p>
            <p class="mt-3">Static codes are free, need no signup and never expire. If the link might change after printing, make the code editable: {{ t.pricing.paid.price }} a year, no auto-renewal.</p>
            <div class="mt-6 flex flex-wrap gap-4">
                <a href="/#generator" class="btn btn-signal">Create a free QR code</a>
                <a :href="signupUrl('en')" class="btn btn-line">Make my codes editable</a>
            </div>
        </aside>
        <nav aria-label="More guides" class="mt-16 max-w-measure">
            <p class="label">More guides</p>
            <ul class="checks mt-4">
                <li v-for="m in more" :key="m.slug"><RouterLink :to="`/blog/${m.slug}/`" class="link">{{ m.title }}</RouterLink></li>
            </ul>
        </nav>
    </main>
    <SiteFooter :t="t.footer" :nav="t.nav" home="/" anchor-base="/" />
</template>
