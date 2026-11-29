<script setup lang="ts">
onMounted(() => {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
  if (!elements.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 },
  )

  elements.forEach((el) => observer.observe(el))
})
</script>

<template>
  <div class="min-h-screen bg-surface">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2 focus:font-ui focus:text-sm focus:font-bold focus:text-dark-ink">
      Lewati ke konten utama
    </a>
    <AppNavbar />
    <main id="main">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>
