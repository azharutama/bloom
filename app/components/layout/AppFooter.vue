<script setup lang="ts">
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()
const year = new Date().getFullYear()

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Our Flowers', href: '#flowers' },
  { label: 'About', href: '#about' },
  { label: 'How to Order', href: '#how-to-order' },
]
</script>

<template>
  <footer class="border-t border-brand/10 bg-soft-white">
    <div class="mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
      <div>
        <a href="#home" class="flex items-center gap-2 font-display text-xl font-semibold">
          <span class="grid size-9 place-items-center rounded-xl bg-brand text-lg text-white" aria-hidden="true">✿</span>
          <span>my<span class="text-brand">Bloom</span></span>
        </a>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-dark-ink/70">
          Colorful bouquets for birthdays, celebrations, and the little moments in between.
        </p>
      </div>

      <div>
        <h3 class="font-ui text-sm font-bold uppercase tracking-wider text-dark-ink">Explore</h3>
        <ul class="mt-4 flex flex-col gap-2.5">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="rounded-lg text-sm font-medium text-dark-ink/70 transition hover:text-brand">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-ui text-sm font-bold uppercase tracking-wider text-dark-ink">Contact</h3>
        <ul class="mt-4 flex flex-col gap-3">
          <li>
            <a
              :href="generalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl bg-wa text-wa-ink px-4 py-2.5 font-ui text-sm font-bold transition hover:brightness-95"
            >
              <WhatsAppIcon />
              0813-9843-1964
            </a>
          </li>
          <li>
            <a :href="generalUrl" target="_blank" rel="noopener noreferrer" class="rounded-lg text-sm font-medium text-brand transition hover:text-brand">
              Chat on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-dark-ink/5 py-6 text-center">
      <p class="font-ui text-xs text-dark-ink/70">© {{ year }} myBloom. All rights reserved.</p>
    </div>
  </footer>
</template>
