<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title?: string
    description?: string
    logos?: string[]
  }>(),
  {
    eyebrow: 'Trusted by ambitious teams',
    title: 'The stack behind fast-moving products',
    description:
      'Use a quiet but credible brand wall to add trust without overpowering the rest of the page.',
    logos: () => ['Northstar', 'Fathom', 'Orbit', 'Summit', 'Meridian', 'Pulse']
  }
)
</script>

<template>
  <section class="bg-white py-20 sm:py-24 dark:bg-surface-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-400">
          {{ eyebrow }}
        </p>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white">
          {{ title }}
        </h2>
        <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
          {{ description }}
        </p>
      </div>

      <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="logo in logos"
          :key="logo"
          class="group flex items-center justify-between rounded-2xl border border-surface-200 bg-surface-50 px-5 py-4 transition-colors hover:border-primary-200 hover:bg-white dark:border-surface-700 dark:bg-surface-800/50 dark:hover:border-primary-800 dark:hover:bg-surface-800"
        >
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
              {{ logo.slice(0, 2).toUpperCase() }}
            </div>
            <span class="text-sm font-semibold text-surface-800 dark:text-surface-100">{{ logo }}</span>
          </div>
          <span class="i-lucide-badge-check size-4 text-surface-300 group-hover:text-primary-500 dark:text-surface-600 dark:group-hover:text-primary-400" />
        </div>
      </div>
    </div>
  </section>
</template>