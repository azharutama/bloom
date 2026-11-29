<script setup lang="ts">
useSeoMeta({
  title: 'Toko Bunga | Bouquet Cantik untuk Setiap Momennya',
  description:
    'Dapatkan bouquet bunga cantik untuk ulang tahun, perayaan, dan momen khusus. Jelajahi koleksi bunga kami dan pesan dengan mudah melalui WhatsApp.',
})
</script>

<template>
  <section id="about" class="bg-white py-20 lg:py-28">
    <div class="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
      <div class="relative mx-auto w-full max-w-lg" data-reveal>
        <div class="absolute -left-4 -top-4 size-40 rounded-full bg-lavender/50 blur-2xl" aria-hidden="true" />
        <img
          src="/images/about-flowers.jpg"
          alt="Tangan memegang bouquet berisi mawar merah muda, daisy, bunga oranye, dan lavender"
          class="relative aspect-[4/3] w-full rounded-[2.5rem] border-4 border-white bg-soft-white object-cover shadow-xl shadow-brand/10"
        />
        <div class="absolute -bottom-5 left-8 rotate-[-5deg] animate-float rounded-2xl bg-brand px-5 py-3 font-display text-base font-medium text-dark-ink shadow-lg">
          Keverukaan Kecil
        </div>
        <DecorativeIcon name="sparkle" class="absolute -right-3 -top-3 size-6 animate-float text-butter" />
      </div>

      <div data-reveal>
        <span class="font-ui text-sm font-bold uppercase tracking-[0.2em] text-brand-deep">Tentang Kami</span>
        <h2 class="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Kebahagiaan Kecil di <span class="text-brand-deep">Setiap Bouquet.</span>
        </h2>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-dark-ink/70">
          Lebih dari sekadar bunga, kami menciptakan kebahagiaan kecil. Setiap bouquet dirancang dengan teliti untuk membuat momen istimewa Anda lebih berharga.
        </p>

        <div class="mt-9 grid gap-4 sm:grid-cols-3">
          <div class="rounded-2xl bg-soft-white p-5 shadow-sm">
            <DecorativeIcon name="bouquet" class="text-2xl" />
            <h3 class="mt-3 font-ui font-bold">Disusun dengan Teliti</h3>
            <p class="mt-1 text-sm text-dark-ink/70">Detail yang membuat setiap bouquet merasa pribadi.</p>
          </div>
          <div class="rounded-2xl bg-soft-white p-5 shadow-sm">
            <DecorativeIcon name="gift" class="text-2xl" />
            <h3 class="mt-3 font-ui font-bold">Ide Hadiah yang Mendalam</h3>
            <p class="mt-1 text-sm text-dark-ink/70">Untuk ulang tahun, perayaan, dan kejutan sehari-hari.</p>
          </div>
          <div class="rounded-2xl bg-soft-white p-5 shadow-sm">
            <DecorativeIcon name="chat" class="text-2xl" />
            <h3 class="mt-3 font-ui font-bold">Pesan WhatsApp yang Mudah</h3>
            <p class="mt-1 text-sm text-dark-ink/70">Pilih bouquet dan obrol dengan kita dalam seketika.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
