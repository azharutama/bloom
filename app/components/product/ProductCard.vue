<script setup lang="ts">
import type { FlowerProduct } from '~/data/products'
import { formatPrice } from '~/data/products'
import BaseButton from '~/components/ui/BaseButton.vue'
import WhatsAppIcon from '~/components/ui/WhatsAppIcon.vue'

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
const dialog = ref<HTMLDialogElement | null>(null)
</script>

<template>
  <article class="group relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-brand/15 bg-surface shadow-md shadow-brand/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand/10">
    <div class="relative aspect-square overflow-hidden" :class="accents[props.product.accent ?? 'bubble']">
      <img
        :src="props.product.image"
        :alt="`Bouquet ${props.product.name}`"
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

    <div class="flex flex-1 flex-col p-4 sm:p-6">
      <span class="w-fit rounded-full bg-brand/15 px-3 py-1 font-ui text-xs font-bold uppercase tracking-wider text-dark-ink">
        {{ props.product.category }}
      </span>
      <h3 class="mt-3 font-display text-base font-semibold text-dark-ink sm:mt-4 sm:text-xl">{{ props.product.name }}</h3>

      <div class="mt-4 flex flex-col items-stretch gap-3 border-t border-dashed border-brand/20 pt-4 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
        <span class="font-ui text-base font-bold text-dark-ink sm:text-lg">{{ formatPrice(props.product.price) }}</span>
        <BaseButton :href="orderUrl" external variant="primary" class="relative z-20 w-full !px-4 !py-2.5 !text-xs sm:w-auto" @click.stop>
          Beli Ini
        </BaseButton>
      </div>
    </div>

    <button
      type="button"
      class="absolute inset-0 z-10 rounded-[2rem] focus-visible:ring-4 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
      :aria-label="`Lihat detail ${props.product.name}`"
      @click="dialog?.showModal()"
    />
  </article>

  <dialog
    ref="dialog"
    :aria-labelledby="`detail-title-${props.product.id}`"
    class="m-auto max-h-[90vh] w-[min(92vw,32rem)] overflow-y-auto rounded-[2rem] border-2 border-brand/15 bg-surface p-0 shadow-2xl shadow-brand/20 backdrop:bg-dark-ink/50"
    @click.self="dialog?.close()"
  >
    <div class="relative">
      <button
        type="button"
        class="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-surface/90 font-ui text-lg font-bold text-dark-ink shadow-md transition hover:bg-butter"
        aria-label="Tutup detail produk"
        @click="dialog?.close()"
      >
        ×
      </button>
      <img
        :src="props.product.image"
        :alt="`Bouquet ${props.product.name}`"
        class="aspect-[4/3] w-full object-cover"
      />
    </div>

    <div class="p-6 sm:p-8">
      <span class="w-fit rounded-full bg-brand/15 px-3 py-1 font-ui text-xs font-bold uppercase tracking-wider text-dark-ink">
        {{ props.product.category }}
      </span>
      <h2 :id="`detail-title-${props.product.id}`" class="mt-4 font-display text-2xl font-semibold text-dark-ink sm:text-3xl">
        {{ props.product.name }}
      </h2>
      <p class="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{{ props.product.description }}</p>

      <div class="mt-6 flex flex-col gap-4 border-t border-dashed border-brand/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <span class="font-ui text-xl font-bold text-dark-ink">{{ formatPrice(props.product.price) }}</span>
        <BaseButton :href="orderUrl" external variant="wa" class="w-full sm:w-auto">
          <WhatsAppIcon />
          Pesan via WhatsApp
        </BaseButton>
      </div>
    </div>
  </dialog>
</template>
