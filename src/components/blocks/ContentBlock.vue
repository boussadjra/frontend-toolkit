<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Stat {
  value: string
  label: string
}

interface Testimonial {
  quote: string
  author: string
  role: string
  avatar?: string
}

withDefaults(
  defineProps<{
    title?: string
    highlight?: string
    description?: string
    stats?: Stat[]
    testimonial?: Testimonial
    image?: string
    reversed?: boolean
  }>(),
  {
    title: 'Ship faster with ',
    highlight: 'premium blocks',
    description:
      'Stop rebuilding the same UI patterns from scratch. Our copy-paste blocks save hours of development time while maintaining a consistent, professional look.',
    stats: () => [
      { value: '50+', label: 'Ready-to-use blocks' },
      { value: '10+', label: 'Page layouts' },
      { value: '100%', label: 'Responsive' }
    ],
    reversed: false
  }
)
</script>

<template>
  <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        :class="
          cn('grid items-center gap-12 lg:grid-cols-2 lg:gap-20', reversed && 'lg:[direction:rtl]')
        "
      >
        <div :class="cn(reversed && 'lg:[direction:ltr]')">
          <h2
            class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
          >
            {{ title }}
            <span
              class="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent dark:from-primary-400 dark:to-primary-300"
            >
              {{ highlight }}
            </span>
          </h2>

          <p class="mt-4 text-lg leading-relaxed text-surface-600 dark:text-surface-400">
            {{ description }}
          </p>

          <div v-if="stats.length" class="mt-8 grid grid-cols-3 gap-6">
            <div v-for="(stat, index) in stats" :key="index">
              <div class="text-2xl font-bold text-primary-600 sm:text-3xl dark:text-primary-400">
                {{ stat.value }}
              </div>
              <div class="mt-1 text-sm text-surface-500 dark:text-surface-400">
                {{ stat.label }}
              </div>
            </div>
          </div>

          <div
            v-if="testimonial"
            class="mt-8 rounded-xl border border-surface-200 p-6 dark:border-surface-700"
          >
            <p class="text-sm italic text-surface-600 dark:text-surface-400">
              "{{ testimonial.quote }}"
            </p>
            <div class="mt-4 flex items-center gap-3">
              <div
                v-if="testimonial.avatar"
                class="h-8 w-8 overflow-hidden rounded-full bg-surface-200"
              >
                <img
                  :src="testimonial.avatar"
                  :alt="testimonial.author"
                  class="h-full w-full object-cover"
                />
              </div>
              <div>
                <div class="text-sm font-medium text-surface-900 dark:text-white">
                  {{ testimonial.author }}
                </div>
                <div class="text-xs text-surface-500">{{ testimonial.role }}</div>
              </div>
            </div>
          </div>
        </div>

        <div :class="cn('lg:[direction:ltr]')">
          <div
            class="aspect-[4/3] overflow-hidden rounded-2xl border border-surface-200 bg-gradient-to-br from-primary-50 to-primary-100 shadow-xl dark:border-surface-700 dark:from-primary-950 dark:to-surface-900"
          >
            <img
              v-if="image"
              :src="image"
              alt="Feature preview"
              class="h-full w-full object-cover"
            />
            <div
              v-else
              class="flex h-full items-center justify-center text-primary-300 dark:text-primary-700"
            >
              <svg class="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                  d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zm10 0a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
