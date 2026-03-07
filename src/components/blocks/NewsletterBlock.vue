<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    buttonText?: string
    disclaimer?: string
  }>(),
  {
    title: 'Stay in the loop',
    subtitle: 'Get notified about new components, updates, and tips. No spam, unsubscribe anytime.',
    buttonText: 'Subscribe',
    disclaimer: 'We respect your privacy. Unsubscribe at any time.'
  }
)

defineEmits<{
  subscribe: [email: string]
}>()
</script>

<template>
  <section class="bg-surface-50 py-20 sm:py-28 dark:bg-surface-900">
    <div class="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
      <div
        class="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
      >
        <span class="i-lucide-mail size-3.5" />
        Newsletter
      </div>
      <h2
        class="mt-6 text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
      >
        {{ title }}
      </h2>
      <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
        {{ subtitle }}
      </p>
      <form
        class="mx-auto mt-8 flex max-w-md gap-2"
        @submit.prevent="$emit('subscribe', ($event.target as HTMLFormElement).email.value)"
      >
        <input
          name="email"
          type="email"
          required
          placeholder="Enter your email"
          class="flex-1 rounded-xl border border-surface-300 bg-white px-4 py-3 text-sm text-surface-900 placeholder:text-surface-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-surface-600 dark:bg-surface-800 dark:text-white dark:placeholder:text-surface-500 dark:focus:border-primary-500"
        />
        <button
          type="submit"
          class="shrink-0 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-700 active:scale-[0.98]"
        >
          {{ buttonText }}
        </button>
      </form>
      <p class="mt-4 text-xs text-surface-400 dark:text-surface-500">
        {{ disclaimer }}
      </p>
    </div>
  </section>
</template>
