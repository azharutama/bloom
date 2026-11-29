<script setup lang="ts">
type Variant = 'white' | 'wa'

const props = withDefaults(
  defineProps<{
    href: string
    variant?: Variant
    external?: boolean
  }>(),
  { variant: 'white', external: false },
)

const variants: Record<Variant, string> = {
  white: 'bg-white text-brand ring-2 ring-bubble shadow-md shadow-brand/10 hover:bg-butter',
  wa: 'bg-wa text-wa-ink shadow-lg shadow-wa-ink/25 hover:brightness-95',
}

const classes = computed(
  () =>
    `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-ui text-sm font-bold transition duration-200 hover:-translate-y-0.5 focus-visible:ring-brand/40 ${variants[props.variant]}`,
)
</script>

<template>
  <a
    :href="props.href"
    :target="props.external ? '_blank' : undefined"
    :rel="props.external ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </a>
</template>
