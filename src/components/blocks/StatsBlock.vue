<script setup lang="ts">
interface StatItem {
  value: string
  label: string
  description?: string
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    stats?: StatItem[]
  }>(),
  {
    title: 'Trusted by thousands',
    subtitle: 'Numbers that speak for themselves.',
    stats: () => [
      { value: '10K+', label: 'Developers', description: 'Using our components daily' },
      { value: '50+', label: 'Components', description: 'Ready-to-use blocks and layouts' },
      { value: '99.9%', label: 'Uptime', description: 'Reliable and production-tested' },
      { value: '4.9/5', label: 'Rating', description: 'Based on community feedback' }
    ]
  }
)
</script>

<template>
  <section class="bg-surface-50 py-20 sm:py-28 dark:bg-surface-900">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white">
          {{ title }}
        </h2>
        <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
          {{ subtitle }}
        </p>
      </div>

      <div class="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="(stat, i) in stats" :key="i" class="text-center">
          <div class="text-4xl font-extrabold text-primary-600 dark:text-primary-400">
            {{ stat.value }}
          </div>
          <div class="mt-2 text-sm font-semibold text-surface-900 dark:text-white">
            {{ stat.label }}
          </div>
          <p v-if="stat.description" class="mt-1 text-xs text-surface-500 dark:text-surface-400">
            {{ stat.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
