<script setup lang="ts">
import { en as t } from '../content/en'
import { ARTICLES } from '../lib/blog'
import { usePageHead } from '../composables/usePageHead'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'

usePageHead({
    title: 'QR Code Guides: Static, Dynamic, Editing, Expiry | QRnomad',
    description: 'Plain answers on QR codes: static vs dynamic, codes that never expire, editing a code after printing, expired codes and QR menus.',
    path: '/blog/',
    lang: 'en',
    ogLocale: 'en_US',
})
</script>

<template>
    <SiteHeader :nav="t.nav" locale="en" anchor-base="/" :languages="false" />
    <main id="main" tabindex="-1" class="wrap py-16 focus:outline-none lg:py-24">
        <p class="label kicker">Guides</p>
        <h1 class="headline mt-6 text-h2">QR code guides</h1>
        <p class="mt-4 max-w-lead text-lead">Plain answers before you print.</p>
        <ul class="mt-12 max-w-measure">
            <li v-for="a in ARTICLES" :key="a.slug" class="border-t-2 border-ink py-6">
                <RouterLink :to="`/blog/${a.slug}/`" class="headline text-h4 underline-offset-4 hover:underline">{{ a.title }}</RouterLink>
                <p class="mt-2">{{ a.description }}</p>
            </li>
        </ul>
    </main>
    <SiteFooter :t="t.footer" :nav="t.nav" home="/" anchor-base="/" />
</template>
