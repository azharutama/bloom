<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'
import DecorativeIcon from '~/components/ui/DecorativeIcon.vue'

const { generalUrl } = useWhatsApp()
</script>

<template>
  <section id="home" class="relative overflow-hidden bg-soft-white">
    <div class="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-butter/50 blur-2xl" aria-hidden="true" />
    <div class="pointer-events-none absolute right-10 top-40 size-80 rounded-full bg-bubble/35 blur-3xl" aria-hidden="true" />

    <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
      <div data-reveal>
        <span class="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-ui text-xs font-bold uppercase tracking-widest text-dark-ink shadow-sm ring-1 ring-brand/20">
          <DecorativeIcon name="bloom" class="size-4" /> Selamat datang di myBloom
        </span>

        <h1 class="mt-6 max-w-xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-dark-ink sm:text-6xl lg:text-7xl">
          Bunga yang Membuat Hari Anda
          <span class="relative inline-block text-brand-deep">
            Bersemi!
            <svg viewBox="0 0 220 16" class="absolute -bottom-2 left-0 w-full text-butter" fill="none" aria-hidden="true">
              <path d="M4 12C60 2 150 2 216 10" stroke="currentColor" stroke-width="7" stroke-linecap="round" />
            </svg>
          </span>
        </h1>

        <p class="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
          Setiap kelopak punya cerita. Temukan bouquet yang tepat untuk membuat hari seseorang lebih istimewa.
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <BaseButton href="#flowers">Jelajahi Bunga Kami <DecorativeIcon name="arrow" class="size-4" /></BaseButton>
          <BaseButton :href="generalUrl" external variant="wa">
            <WhatsAppIcon />
            Pesan via WhatsApp
          </BaseButton>
        </div>

        <div class="mt-10 flex items-center gap-3 font-ui text-sm text-ink-soft">
          <span class="grid size-10 place-items-center rounded-full bg-mint/70 text-dark-ink"><DecorativeIcon name="tulip" class="size-5" /></span>
          <span>Bouquet kecil, senyum besar.</span>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-lg" data-reveal>
        <div class="absolute -inset-5 rotate-3 rounded-[3.5rem] bg-sky/60" aria-hidden="true" />
        <div class="absolute -bottom-6 -right-3 -rotate-6 rounded-[3rem] bg-bubble/60" aria-hidden="true" />
        <img
          src="/images/blue-sky.jpg"
          alt="Buket bunga bernuansa biru yang lembut dan elegan"
          class="relative w-full aspect-square rounded-[3rem] border-4 border-surface bg-surface object-cover shadow-2xl shadow-brand/15"
        />

        <div class="absolute -left-6 top-8 rotate-[-9deg] animate-float rounded-2xl bg-butter px-4 py-2 font-display text-sm font-semibold text-dark-ink shadow-md sm:-left-10">
          Dibuat dengan Cinta <DecorativeIcon name="bloom" class="inline size-4" />
        </div>
        <DecorativeIcon name="sparkle" class="absolute -right-4 top-12 size-9 animate-float text-brand-deep sm:-right-8" />
        <DecorativeIcon name="bloom" class="absolute bottom-12 -left-5 size-9 rotate-12 text-orange" />
        <span class="absolute -bottom-6 right-16 rotate-6 rounded-xl bg-surface px-3 py-2 font-ui text-xs font-bold text-dark-ink shadow-md ring-1 ring-brand/15">bersemi · senyum · ulangi</span>
      </div>
    </div>
  </section>
</template>
