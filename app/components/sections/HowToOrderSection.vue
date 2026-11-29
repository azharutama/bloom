<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

const { generalUrl } = useWhatsApp()

const steps = [
  { title: 'Pilih Bunga Anda', text: 'Pilih bouquet favorit Anda dari katalog bunga kami.', color: 'bg-sky/60' },
  { title: 'Klik Pesan', text: 'Ketuk tombol pesan pada produk yang Anda suka.', color: 'bg-bubble/50' },
  { title: 'Chat di WhatsApp', text: 'WhatsApp terbuka dengan pesan yang sudah terisi otomatis.', color: 'bg-butter/50' },
  { title: 'Konfirmasi Pesanan', text: 'Diskusikan ketersediaan, detail, dan pembayaran dengan kami.', color: 'bg-lavender/50' },
]
</script>

<template>
  <section id="how-to-order" class="bg-soft-white py-20 lg:py-24">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="text-center" data-reveal>
        <span class="font-ui text-sm font-bold uppercase tracking-[0.2em] text-brand-deep">Langkah sederhana</span>
        <h2 class="mt-4 font-display text-4xl font-semibold sm:text-5xl">Cara Memesan</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-dark-ink/70">Empat langkah cepat, pesanan Anda langsung berjalan.</p>
      </div>

      <ol class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(step, index) in steps" :key="step.title" class="rounded-3xl border-2 border-dark-ink/5 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md" data-reveal>
          <span class="grid size-12 place-items-center rounded-2xl font-display text-xl font-bold text-dark-ink" :class="step.color" aria-hidden="true">
            {{ index + 1 }}
          </span>
          <h3 class="mt-5 font-display text-lg font-semibold">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-dark-ink/70">{{ step.text }}</p>
        </li>
      </ol>

      <div class="mt-12 text-center" data-reveal>
        <BaseButton :href="generalUrl" external variant="wa">
          <WhatsAppIcon />
          Mulai Pesan Anda
        </BaseButton>
      </div>
    </div>
  </section>
</template>
