<script setup lang="ts">
interface Testimonial {
  quote: string
  author: string
  role: string
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    testimonials?: Testimonial[]
  }>(),
  {
    title: 'Loved by developers',
    subtitle: 'See what others are saying about our components.',
    testimonials: () => [
      {
        quote:
          'These components saved us weeks of development time. The dark mode support is flawless.',
        author: 'Sarah Chen',
        role: 'Lead Developer, TechCo'
      },
      {
        quote: "Best Vue 3 component library I've used. Copy-paste and it just works.",
        author: 'Marcus Rivera',
        role: 'Senior Engineer, StartupXYZ'
      },
      {
        quote:
          'The attention to detail is incredible. Every component feels polished and production-ready.',
        author: 'Emily Walsh',
        role: 'CTO, DesignStudio'
      }
    ]
  }
)
</script>

<template>
  <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white">
          {{ title }}
        </h2>
        <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
          {{ subtitle }}
        </p>
      </div>

      <div class="mt-16 grid gap-8 md:grid-cols-3">
        <div
          v-for="(item, i) in testimonials"
          :key="i"
          class="relative rounded-2xl border border-surface-200 bg-surface-50 p-8 dark:border-surface-700 dark:bg-surface-800/50"
        >
          <div class="mb-4 text-3xl text-primary-400 dark:text-primary-500">"</div>
          <p class="text-sm leading-relaxed text-surface-600 dark:text-surface-300">
            {{ item.quote }}
          </p>
          <div class="mt-6 flex items-center gap-3">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700 dark:bg-primary-900 dark:text-primary-300"
            >
              {{ item.author.charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-semibold text-surface-900 dark:text-white">
                {{ item.author }}
              </p>
              <p class="text-xs text-surface-500 dark:text-surface-400">{{ item.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
