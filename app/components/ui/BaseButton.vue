<script setup lang="ts">
type Variant = 'primary' | 'wa'

const props = withDefaults(
  defineProps<{
    href: string
    variant?: Variant
    external?: boolean
  }>(),
  { variant: 'primary', external: false },
)

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-dark-ink shadow-md shadow-brand/40 hover:bg-sky hover:shadow-lg hover:shadow-brand/50',
  wa: 'bg-wa text-dark-ink ring-2 ring-mint/60 shadow-md shadow-mint/20 hover:bg-mint/70',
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
