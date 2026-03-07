<script setup lang="ts">
import { ref } from 'vue'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    ctaText?: string
    showEmailInput?: boolean
  }>(),
  {
    title: 'Ready to build something amazing?',
    description:
      'Start building professional Vue applications today. Browse our collection of blocks and layouts.',
    ctaText: 'Get Started Free',
    showEmailInput: false
  }
)

const email = ref('')

defineEmits<{
  submit: [email: string]
  ctaClick: []
}>()
</script>

<template>
  <section class="bg-surface-50 py-20 sm:py-28 dark:bg-surface-900">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 px-8 py-16 text-center shadow-2xl shadow-primary-500/20 sm:px-16 sm:py-20 dark:from-primary-700 dark:to-primary-900"
      >
        <div
          class="absolute inset-0 bg-[radial-gradient(circle_at_30%_-20%,_rgba(255,255,255,0.15)_0%,_transparent_60%)]"
        />

        <div class="relative">
          <h2 class="text-3xl font-bold text-white sm:text-4xl">
            {{ title }}
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-lg text-primary-100">
            {{ description }}
          </p>

          <div v-if="showEmailInput" class="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <div class="relative flex-1">
              <span
                class="i-lucide-mail absolute left-3 top-1/2 size-4.5 -translate-y-1/2 text-surface-400"
              />
              <input
                v-model="email"
                type="email"
                placeholder="Enter your email"
                class="w-full rounded-xl border-0 bg-white/10 py-3 pl-10 pr-4 text-sm text-white placeholder-primary-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            <button
              class="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-[0.98]"
              @click="$emit('submit', email)"
            >
              {{ ctaText }}
            </button>
          </div>

          <div v-else class="mt-8">
            <button
              class="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary-700 shadow-lg transition-all hover:bg-primary-50 active:scale-[0.98]"
              @click="$emit('ctaClick')"
            >
              {{ ctaText }}
              <span class="i-lucide-arrow-right size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
