<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()
</script>

<template>
  <section id="home" class="relative overflow-hidden bg-soft-white">
    <div class="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-butter/40 blur-2xl" aria-hidden="true" />
    <div class="pointer-events-none absolute right-10 top-40 size-80 rounded-full bg-bubble/25 blur-3xl" aria-hidden="true" />

    <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
      <div data-reveal>
        <span class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-ui text-xs font-bold uppercase tracking-widest text-brand shadow-sm">
          <span aria-hidden="true">âœ¿</span> Welcome to myBloom
        </span>

        <h1 class="mt-6 max-w-xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Flowers That Make Your Day
          <span class="relative inline-block text-brand">
            Bloom!
            <svg viewBox="0 0 220 16" class="absolute -bottom-2 left-0 w-full text-butter" fill="none" aria-hidden="true">
              <path d="M4 12C60 2 150 2 216 10" stroke="currentColor" stroke-width="7" stroke-linecap="round" />
            </svg>
          </span>
        </h1>

        <p class="mt-8 max-w-lg text-lg leading-relaxed text-dark-ink/70">
          Every petal tells a story. Find the perfect bouquet to make someone's day extra special.
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <BaseButton href="#flowers">Explore Our Flowers <span aria-hidden="true">â†’</span></BaseButton>
          <BaseButton :href="generalUrl" external variant="wa">
            <WhatsAppIcon />
            Order via WhatsApp
          </BaseButton>
        </div>

        <div class="mt-10 flex items-center gap-3 font-ui text-sm text-dark-ink/70">
          <span class="grid size-10 place-items-center rounded-full bg-mint text-lg" aria-hidden="true">ðŸ’</span>
          <span>Little bouquets, big smiles.</span>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-lg" data-reveal>
        <div class="absolute -inset-5 rotate-3 rounded-[3.5rem] bg-sky/60" aria-hidden="true" />
        <div class="absolute -bottom-6 -right-3 -rotate-6 rounded-[3rem] bg-bubble/60" aria-hidden="true" />
        <img
          src="/images/blue-sky.jpg"
          alt="Buket bunga bernuansa biru yang lembut dan elegan"
          class="relative w-full aspect-square rounded-[3rem] border-4 border-white bg-white object-cover shadow-2xl shadow-brand/15"
        />

        <div class="absolute -left-6 top-8 rotate-[-9deg] animate-float rounded-2xl bg-butter px-4 py-2 font-display text-sm font-semibold text-dark-ink shadow-md sm:-left-10">
          Made with Love âœ¿
        </div>
        <span class="absolute -right-4 top-12 animate-float text-4xl text-brand/80 sm:-right-8" aria-hidden="true">âœ¦</span>
        <span class="absolute bottom-12 -left-5 rotate-12 text-4xl text-orange" aria-hidden="true">âœ³</span>
        <span class="absolute -bottom-6 right-16 rotate-6 rounded-xl bg-white px-3 py-2 font-ui text-xs font-bold text-brand shadow-md" aria-hidden="true">bloom Â· smile Â· repeat</span>
      </div>
    </div>
  </section>
</template>

