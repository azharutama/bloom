<script setup lang="ts">
type IconName = 'bloom' | 'sparkle' | 'bouquet' | 'tulip' | 'gift' | 'chat' | 'arrow'

const props = defineProps<{ name: IconName }>()
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    class="shrink-0"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <g v-if="props.name === 'bloom'">
      <ellipse cx="12" cy="6.6" rx="3" ry="4" />
      <ellipse cx="12" cy="6.6" rx="3" ry="4" transform="rotate(72 12 12)" />
      <ellipse cx="12" cy="6.6" rx="3" ry="4" transform="rotate(144 12 12)" />
      <ellipse cx="12" cy="6.6" rx="3" ry="4" transform="rotate(216 12 12)" />
      <ellipse cx="12" cy="6.6" rx="3" ry="4" transform="rotate(288 12 12)" />
      <circle cx="12" cy="12" r="2" />
    </g>
    <path v-else-if="props.name === 'sparkle'" d="M12 2.5 14.2 9.8 21.5 12 14.2 14.2 12 21.5 9.8 14.2 2.5 12 9.8 9.8Z" fill="currentColor" stroke="none" />
    <g v-else-if="props.name === 'bouquet'">
      <path d="M12 21V9.5M9.5 21c.3-4 1.2-7 2.5-9.2M14.5 21c-.3-4-1.2-7-2.5-9.2" />
      <circle cx="8.4" cy="7.2" r="2.5" />
      <circle cx="12" cy="5.5" r="2.8" />
      <circle cx="15.6" cy="7.2" r="2.5" />
      <path d="M9 14c-2.8-.8-4.4-2.3-4.8-4.8 2.7.2 4.5 1.6 4.8 4.8ZM15 14c2.8-.8 4.4-2.3 4.8-4.8-2.7.2-4.5 1.6-4.8 4.8Z" />
    </g>
    <g v-else-if="props.name === 'tulip'">
      <path d="M12 21V9M12 9C9.8 4.8 7 4.4 7 4.4c.2 3.6 2.2 5.5 5 5.5ZM12 9c2.2-4.2 5-4.6 5-4.6-.2 3.6-2.2 5.5-5 5.5ZM8 21c-.5-3.2 1-5.5 4-6.5M16 21c.5-3.2-1-5.5-4-6.5" />
    </g>
    <g v-else-if="props.name === 'gift'">
      <path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13" />
      <path d="M12 7C9.5 7 7.5 6.3 7.5 4.8S9.7 3 10.5 3.7 12 7 12 7ZM12 7c2.5 0 4.5-.7 4.5-2.2S14.3 3 13.5 3.7 12 7 12 7Z" />
    </g>
    <g v-else-if="props.name === 'chat'">
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z" />
      <circle cx="8.5" cy="10" r=".7" fill="currentColor" stroke="none" />
      <circle cx="12" cy="10" r=".7" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="10" r=".7" fill="currentColor" stroke="none" />
    </g>
    <path v-else d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
</template>
