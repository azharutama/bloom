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
        <div class="absolute -bottom-5 left-8 rotate-[-5deg] animate-float rounded-2xl bg-brand px-5 py-3 font-display text-base font-medium text-white shadow-lg">
          A little joy, wrapped up ✿
        </div>
        <span class="absolute -right-3 -top-3 animate-float text-5xl text-butter" aria-hidden="true">✦</span>
      </div>

      <div data-reveal>
        <span class="font-ui text-sm font-bold uppercase tracking-[0.2em] text-brand">About us</span>
        <h2 class="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          A Little Happiness in <span class="text-brand">Every Bouquet.</span>
        </h2>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-dark-ink/70">
          More than just flowers, we create little moments of happiness. Every bouquet is thoughtfully arranged to make your special moments even more memorable.
        </p>

        <div class="mt-9 grid gap-4 sm:grid-cols-3">
          <div class="rounded-2xl bg-soft-white p-5 shadow-sm">
            <span class="text-2xl" aria-hidden="true">🌷</span>
            <h3 class="mt-3 font-ui font-bold">Arranged with Care</h3>
            <p class="mt-1 text-sm text-dark-ink/70">Details that make each bouquet feel personal.</p>
          </div>
          <div class="rounded-2xl bg-soft-white p-5 shadow-sm">
            <span class="text-2xl" aria-hidden="true">🎁</span>
            <h3 class="mt-3 font-ui font-bold">Thoughtful Gift Ideas</h3>
            <p class="mt-1 text-sm text-dark-ink/70">For birthdays, celebrations, and everyday surprises.</p>
          </div>
          <div class="rounded-2xl bg-soft-white p-5 shadow-sm">
            <span class="text-2xl" aria-hidden="true">💬</span>
            <h3 class="mt-3 font-ui font-bold">Easy WhatsApp Ordering</h3>
            <p class="mt-1 text-sm text-dark-ink/70">Pick a bouquet and chat with us in a tap.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
