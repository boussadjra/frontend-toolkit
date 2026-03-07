<script setup lang="ts">
import { cn } from '@/lib/utils'

interface PricingPlan {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    plans?: PricingPlan[]
  }>(),
  {
    title: 'Simple, transparent pricing',
    subtitle: 'Choose the plan that fits your needs. No hidden fees.',
    plans: () => [
      {
        name: 'Starter',
        price: 'Free',
        description: 'Perfect for side projects and learning.',
        features: ['All open-source blocks', 'Community support', 'MIT licensed', 'Tailwind CSS'],
        cta: 'Get Started'
      },
      {
        name: 'Pro',
        price: '$49',
        period: '/one-time',
        description: 'For teams building production apps.',
        features: [
          'Everything in Starter',
          'Premium layouts',
          'Dashboard templates',
          'Priority support',
          'Lifetime updates'
        ],
        cta: 'Get Pro Access',
        popular: true
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        description: 'For organizations with specific needs.',
        features: [
          'Everything in Pro',
          'Custom components',
          'Dedicated support',
          'SLA guarantee',
          'Private repo access'
        ],
        cta: 'Contact Us'
      }
    ]
  }
)

defineEmits<{
  selectPlan: [plan: PricingPlan]
}>()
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

      <div class="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
        <div
          v-for="(plan, index) in plans"
          :key="index"
          :class="
            cn(
              'relative flex flex-col rounded-2xl border p-8 transition-all duration-300',
              plan.popular
                ? 'border-primary-500 bg-primary-50/50 shadow-xl shadow-primary-500/10 dark:border-primary-600 dark:bg-primary-950/30'
                : 'border-surface-200 bg-white hover:border-surface-300 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-surface-600'
            )
          "
        >
          <div
            v-if="plan.popular"
            class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-4 py-1 text-xs font-semibold text-white"
          >
            Most Popular
          </div>

          <div>
            <h3 class="text-lg font-semibold text-surface-900 dark:text-white">
              {{ plan.name }}
            </h3>
            <div class="mt-4 flex items-baseline gap-1">
              <span class="text-4xl font-bold text-surface-900 dark:text-white">
                {{ plan.price }}
              </span>
              <span v-if="plan.period" class="text-sm text-surface-500 dark:text-surface-400">
                {{ plan.period }}
              </span>
            </div>
            <p class="mt-2 text-sm text-surface-600 dark:text-surface-400">
              {{ plan.description }}
            </p>
          </div>

          <ul class="mt-8 flex-1 space-y-3">
            <li
              v-for="(feature, fIndex) in plan.features"
              :key="fIndex"
              class="flex items-start gap-3"
            >
              <span
                class="i-lucide-check mt-0.5 size-4 shrink-0 text-primary-600 dark:text-primary-400"
              />
              <span class="text-sm text-surface-600 dark:text-surface-400">
                {{ feature }}
              </span>
            </li>
          </ul>

          <button
            :class="
              cn(
                'mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-all active:scale-[0.98]',
                plan.popular
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25 hover:bg-primary-700'
                  : 'border border-surface-300 bg-white text-surface-700 hover:bg-surface-50 dark:border-surface-600 dark:bg-surface-700 dark:text-surface-200 dark:hover:bg-surface-600'
              )
            "
            @click="$emit('selectPlan', plan)"
          >
            {{ plan.cta }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
