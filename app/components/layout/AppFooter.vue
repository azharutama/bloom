<script setup lang="ts">
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()
const year = new Date().getFullYear()

const links = [
  { label: 'Beranda', href: '#home' },
  { label: 'Bunga Kami', href: '#flowers' },
  { label: 'Cara Memesan', href: '#how-to-order' },
]
</script>

<template>
  <footer class="border-t border-brand/15 bg-soft-white">
    <div class="mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
      <div>
        <a href="#home" class="flex items-center gap-2 font-display text-xl font-semibold text-dark-ink">
          <DecorativeIcon name="bouquet" class="grid size-9 place-items-center rounded-xl bg-brand/40 text-lg text-dark-ink" />
          <span>my<span class="text-brand-deep">Bloom</span></span>
        </a>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
          Bouquet warna-warni untuk ulang tahun, perayaan, dan momen-momen kecil di antaranya.
        </p>
      </div>

      <div>
        <h3 class="font-ui text-sm font-bold uppercase tracking-wider text-dark-ink">Jelajahi</h3>
        <ul class="mt-4 flex flex-col gap-2.5">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="rounded-lg text-sm font-medium text-ink-soft transition hover:text-dark-ink">{{ link.label }}</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-ui text-sm font-bold uppercase tracking-wider text-dark-ink">Kontak</h3>
        <ul class="mt-4 flex flex-col gap-3">
          <li>
            <a
              :href="generalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl bg-wa px-4 py-2.5 font-ui text-sm font-bold text-dark-ink ring-1 ring-mint/60 transition hover:bg-mint/70"
            >
              <WhatsAppIcon />
              0813-9843-1964
            </a>
          </li>
          <li>
            <a :href="generalUrl" target="_blank" rel="noopener noreferrer" class="rounded-lg text-sm font-medium text-brand-deep transition hover:text-dark-ink">
              Chat di WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-brand/15 py-6 text-center">
      <p class="font-ui text-xs text-ink-soft">© {{ year }} myBloom. Seluruh hak cipta dilindungi.</p>
    </div>
  </footer>
</template>
