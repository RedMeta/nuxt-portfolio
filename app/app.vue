<script setup lang="ts">
import { computed, watch } from 'vue'

type PortfolioTheme = 'light' | 'dark'

const themeCookie = useCookie<string>('portfolio-theme', {
  default: () => 'light',
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax'
})
const theme = useState<PortfolioTheme>('portfolio-theme', () => themeCookie.value === 'dark' ? 'dark' : 'light')
const activeThemeUrl = computed(() => theme.value === 'dark' ? '/themes/dark.css' : '/themes/light.css')
const activeFaviconUrl = computed(() => theme.value === 'dark' ? '/favicon-dark.svg' : '/favicon.svg')

watch(theme, (value) => {
  themeCookie.value = value
})

useHead(() => ({
  htmlAttrs: { 'data-theme': theme.value },
  link: [
    { key: 'portfolio-theme-stylesheet', rel: 'stylesheet', href: activeThemeUrl.value },
    { key: 'portfolio-theme-favicon', rel: 'icon', type: 'image/svg+xml', href: activeFaviconUrl.value }
  ]
}))
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </UApp>
</template>
