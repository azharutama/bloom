<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()
</script>

<template>
  <section id="why" class="bg-white py-20 lg:py-24">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="text-center" data-reveal>
        <span class="font-ui text-sm font-bold uppercase tracking-[0.2em] text-brand-deep">Tentang Kami</span>
        <h2 class="mt-4 font-display text-4xl font-semibold sm:text-5xl">Bouquet Kecil, Senyum Besar.</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-dark-ink/70">Hal-hal sederhana yang membuat pemesanan bunga terasa mudah.</p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-3">
        <div class="rounded-3xl bg-bubble/25 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md" data-reveal>
          <DecorativeIcon name="bouquet" class="grid size-14 place-items-center rounded-2xl bg-white text-2xl shadow-sm" />
          <h3 class="mt-5 font-display text-xl font-semibold">Disusun dengan Teliti</h3>
          <p class="mt-2 text-sm leading-relaxed text-dark-ink/70">Setiap bouquet disusun dengan rupa yang indah dari segi pertama pandang.</p>
        </div>

        <div class="rounded-3xl bg-butter/40 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md" data-reveal>
          <DecorativeIcon name="sparkle" class="grid size-14 place-items-center rounded-2xl bg-white text-2xl shadow-sm" />
          <h3 class="mt-5 font-display text-xl font-semibold">Ide Hadiah yang Mendalam</h3>
          <p class="mt-2 text-sm leading-relaxed text-dark-ink/70">Ulang tahun, perayaan, praktikan -- bouquet cocok untuk momen apa pun.</p>
        </div>

        <div class="rounded-3xl bg-mint/40 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md" data-reveal>
          <DecorativeIcon name="chat" class="grid size-14 place-items-center rounded-2xl bg-white text-2xl shadow-sm" />
          <h3 class="mt-5 font-display text-xl font-semibold">Pesan WhatsApp yang Mudah</h3>
          <p class="mt-2 text-sm leading-relaxed text-dark-ink/70">Tidak ada form, tidak ada langkah checkout. Seketika chat dengan kita saja.</p>
        </div>
      </div>
    </div>
  </section>
</template>
