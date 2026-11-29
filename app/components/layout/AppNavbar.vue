<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()
const menuOpen = ref(false)

const links = [
  { label: 'Beranda', href: '#home' },
  { label: 'Bunga Kami', href: '#flowers' },
  { label: 'Cara Memesan', href: '#how-to-order' },
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-soft-white/90 backdrop-blur-md">
    <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8" aria-label="Navigasi utama">
      <a href="#home" class="flex items-center gap-2 rounded-xl font-display text-xl font-semibold text-dark-ink" aria-label="myBloom, kembali ke beranda">
        <DecorativeIcon name="bouquet" class="grid size-9 place-items-center rounded-xl bg-brand/40 text-lg text-dark-ink" />
        <span>my<span class="text-brand-deep">Bloom</span></span>
      </a>

      <div class="hidden items-center gap-7 md:flex">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="rounded-lg font-ui text-sm font-semibold text-ink-soft transition hover:text-dark-ink"
        >
          {{ link.label }}
        </a>
      </div>

      <BaseButton :href="generalUrl" external variant="wa" class="hidden !px-5 !py-2.5 md:inline-flex">
        <WhatsAppIcon />
        Pesan via WhatsApp
      </BaseButton>

      <button
        type="button"
        class="grid size-10 place-items-center rounded-xl bg-brand/15 text-dark-ink md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Tutup menu' : 'Buka menu'"
        @click="menuOpen = !menuOpen"
      >
        <svg v-if="!menuOpen" viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </nav>

    <div v-if="menuOpen" id="mobile-menu" class="border-t border-brand/15 bg-surface/95 px-5 py-4 shadow-lg md:hidden">
      <div class="flex flex-col gap-1">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="rounded-xl px-3 py-2.5 font-ui font-semibold text-dark-ink/80 hover:bg-brand/10 hover:text-dark-ink"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </a>
      </div>
      <BaseButton :href="generalUrl" external variant="wa" class="mt-4 w-full">
        <WhatsAppIcon />
        Pesan via WhatsApp
      </BaseButton>
    </div>
  </header>
</template>
