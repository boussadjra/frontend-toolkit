<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Feature {
  icon: string
  title: string
  description: string
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    features?: Feature[]
    columns?: 2 | 3 | 4
  }>(),
  {
    title: 'Everything you need',
    subtitle: 'A comprehensive set of blocks and layouts to accelerate your Vue 3 projects.',
    features: () => [],
    columns: 3
  }
)

const gridCols: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4'
}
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

      <div :class="cn('mt-16 grid gap-8', gridCols[columns])">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="group relative rounded-2xl border border-surface-200 bg-white p-8 transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-primary-800"
        >
          <div
            class="mb-4 inline-flex rounded-xl bg-primary-50 p-3 text-primary-600 transition-colors group-hover:bg-primary-100 dark:bg-primary-950 dark:text-primary-400 dark:group-hover:bg-primary-900"
          >
            <span :class="[feature.icon, 'size-6']" />
          </div>
          <h3 class="text-lg font-semibold text-surface-900 dark:text-white">
            {{ feature.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
