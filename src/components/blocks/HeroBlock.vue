<script setup lang="ts">
withDefaults(
  defineProps<{
    badge?: string
    title?: string
    highlight?: string
    description?: string
    primaryCta?: string
    secondaryCta?: string
  }>(),
  {
    badge: 'Introducing Frontend Toolkit Blocks',
    title: 'Build beautiful interfaces',
    highlight: 'in minutes',
    description:
      'Copy-paste-ready Vue 3 components, layouts, and page sections. Designed with Tailwind CSS, fully responsive, and production-ready.',
    primaryCta: 'Browse Blocks',
    secondaryCta: 'View Layouts'
  }
)

defineEmits<{
  primaryClick: []
  secondaryClick: []
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-white dark:bg-surface-950">
    <div
      class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary-100)_0%,_transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,_var(--color-primary-950)_0%,_transparent_50%)]"
    />

    <div class="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
      <div class="mx-auto max-w-3xl text-center">
        <div
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
        >
          <span class="i-lucide-sparkles size-3.5" />
          {{ badge }}
        </div>

        <h1
          class="text-4xl font-bold tracking-tight text-surface-900 sm:text-5xl lg:text-6xl dark:text-white"
        >
          {{ title }}
          <span
            class="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent dark:from-primary-400 dark:to-primary-300"
          >
            {{ highlight }}
          </span>
        </h1>

        <p
          class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-surface-600 dark:text-surface-400"
        >
          {{ description }}
        </p>

        <div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            class="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-500/30 active:scale-[0.98]"
            @click="$emit('primaryClick')"
          >
            {{ primaryCta }}
            <span class="i-lucide-arrow-right size-4" />
          </button>
          <button
            class="inline-flex items-center gap-2 rounded-xl border border-surface-300 bg-white px-6 py-3 text-sm font-semibold text-surface-700 transition-all hover:bg-surface-50 active:scale-[0.98] dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300 dark:hover:bg-surface-800"
            @click="$emit('secondaryClick')"
          >
            {{ secondaryCta }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
