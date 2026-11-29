<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()
</script>

<template>
  <section class="bg-white pb-16 pt-6 lg:pb-24">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="relative overflow-hidden rounded-[3rem] bg-brand px-8 py-16 text-center shadow-2xl shadow-brand/20 lg:px-14 lg:py-20" data-reveal>
        <DecorativeIcon name="bouquet" class="absolute left-8 top-10 rotate-[-8deg] animate-float text-6xl text-dark-ink/20" />
        <DecorativeIcon name="sparkle" class="absolute bottom-12 right-10 rotate-12 size-6 animate-float text-butter" />
        <span class="absolute -bottom-6 left-1/4 size-28 rounded-full bg-white/30 blur-2xl" aria-hidden="true" />
        <span class="absolute -right-8 top-1/3 size-40 rounded-full bg-sky/40 blur-2xl" aria-hidden="true" />

        <div class="relative mx-auto max-w-2xl text-dark-ink">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/50 px-4 py-2 font-ui text-xs font-bold uppercase tracking-widest">
            Sapa kami
          </span>
          <h2 class="mt-6 font-display text-4xl font-semibold sm:text-5xl">Siap Membuat Seseorang Tersenyum?</h2>
          <p class="mt-4 text-lg text-dark-ink/80">Pilih bunga favorit Anda dan biarkan kami membantu membuat momennya istimewa.</p>
          <div class="mt-8 flex justify-center">
            <BaseButton :href="generalUrl" external variant="wa" class="px-8 py-4 text-base">
              <WhatsAppIcon />
              Chat &amp; Pesan via WhatsApp
            </BaseButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
