<script setup lang="ts">
import { ref } from 'vue'

interface FAQItem {
  question: string
  answer: string
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    items?: FAQItem[]
  }>(),
  {
    title: 'Frequently asked questions',
    subtitle: 'Everything you need to know about using our components.',
    items: () => [
      {
        question: 'Are the components free to use?',
        answer:
          'Yes! All components are open source and free for personal and commercial projects. No attribution required.'
      },
      {
        question: 'Do I need Tailwind CSS?',
        answer:
          'Yes, our components are built with Tailwind CSS v4. Make sure you have it installed and configured in your project.'
      },
      {
        question: 'Is dark mode supported?',
        answer:
          'Absolutely. Every component supports both light and dark modes out of the box with smooth transitions.'
      },
      {
        question: 'Can I customize the colors?',
        answer:
          'Yes. All components use CSS custom properties and Tailwind theme tokens, making it easy to match your brand colors.'
      },
      {
        question: 'What Vue version is required?',
        answer:
          'Components are built for Vue 3.4+ using the Composition API with script setup and TypeScript.'
      }
    ]
  }
)

const openIndex = ref<number | null>(null)

function toggle(i: number) {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<template>
  <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
    <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white">
          {{ title }}
        </h2>
        <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
          {{ subtitle }}
        </p>
      </div>

      <div class="mt-12 divide-y divide-surface-200 dark:divide-surface-700">
        <div v-for="(item, i) in items" :key="i" class="py-5">
          <button class="flex w-full items-center justify-between text-left" @click="toggle(i)">
            <span class="text-sm font-semibold text-surface-900 dark:text-white">
              {{ item.question }}
            </span>
            <span
              :class="[
                'i-lucide-chevron-down size-4 shrink-0 text-surface-400 transition-transform duration-200',
                openIndex === i ? 'rotate-180' : ''
              ]"
            />
          </button>
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div
              v-show="openIndex === i"
              class="mt-3 text-sm leading-relaxed text-surface-600 dark:text-surface-400"
            >
              {{ item.answer }}
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
