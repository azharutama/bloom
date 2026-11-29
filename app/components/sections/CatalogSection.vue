<script setup lang="ts">
import { products } from '~/data/products'
import ProductCard from '~/components/product/ProductCard.vue'
</script>

<template>
  <section id="flowers" class="bg-soft-white py-20 lg:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="text-center" data-reveal>
        <span class="font-ui text-sm font-bold uppercase tracking-[0.2em] text-brand-deep">Our collection</span>
        <h2 class="mt-4 font-display text-4xl font-semibold sm:text-5xl">Our Flowers</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-dark-ink/70">
          A colorful lineup for every celebration. Tap a bouquet to see it in full and start your order.
        </p>
        <p class="mx-auto mt-2 font-ui text-sm text-brand">Katalog contoh — harga & foto akan dikonfirmasi ke penjual.</p>
      </div>

      <div class="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>
  </section>
</template>
