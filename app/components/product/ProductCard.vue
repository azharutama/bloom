<script setup lang="ts">
import type { FlowerProduct } from '~/data/products'
import { formatPrice } from '~/data/products'
import BaseButton from '~/components/ui/BaseButton.vue'

const props = defineProps<{ product: FlowerProduct }>()

const accents: Record<NonNullable<FlowerProduct['accent']>, string> = {
  sky: 'bg-sky',
  butter: 'bg-butter',
  bubble: 'bg-bubble',
  orange: 'bg-orange',
  lavender: 'bg-lavender',
  mint: 'bg-mint',
}

const { orderProduct } = useWhatsApp()
const orderUrl = computed(() => orderProduct(props.product.name, props.product.price))
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-[2rem] border-2 border-brand/15 bg-surface shadow-md shadow-brand/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand/10">
    <div class="relative aspect-square overflow-hidden" :class="accents[props.product.accent ?? 'bubble']">
      <img
        :src="props.product.image"
        :alt="`${props.product.name} bouquet`"
        loading="lazy"
        class="size-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span
        v-if="props.product.badge"
        class="absolute left-4 top-4 rotate-[-4deg] rounded-xl bg-surface/90 px-3 py-1.5 font-ui text-xs font-bold text-dark-ink shadow-md"
      >
        {{ props.product.badge }}
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <span class="w-fit rounded-full bg-brand/15 px-3 py-1 font-ui text-xs font-bold uppercase tracking-wider text-dark-ink">
        {{ props.product.category }}
      </span>
      <h3 class="mt-4 font-display text-xl font-semibold text-dark-ink">{{ props.product.name }}</h3>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{{ props.product.description }}</p>

      <div class="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-brand/20 pt-5">
        <span class="font-ui text-lg font-bold text-dark-ink">{{ formatPrice(props.product.price) }}</span>
        <BaseButton :href="orderUrl" external variant="primary" class="!px-4 !py-2.5 !text-xs">
          Beli Ini
        </BaseButton>
      </div>
    </div>
  </article>
</template>
