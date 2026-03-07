<script setup lang="ts">
const blocks = [
  {
    title: 'Hero Section',
    description: 'Eye-catching hero with gradient text, badge, and dual CTAs.',
    slug: 'hero',
    tags: ['Landing Page', 'CTA']
  },
  {
    title: 'Features Grid',
    description: 'Responsive feature cards with icons, configurable columns.',
    slug: 'features',
    tags: ['Landing Page', 'Grid']
  },
  {
    title: 'Pricing Section',
    description: 'Three-tier pricing with popular plan highlighting.',
    slug: 'pricing',
    tags: ['Landing Page', 'Pricing']
  },
  {
    title: 'CTA Section',
    description: 'Call-to-action block with gradient background and email input.',
    slug: 'cta',
    tags: ['Landing Page', 'CTA']
  },
  {
    title: 'Content Section',
    description: 'Split-view content block with stats and testimonial support.',
    slug: 'content',
    tags: ['Landing Page', 'Content']
  },
  {
    title: 'Testimonials',
    description: 'Social proof section with quote cards and author info.',
    slug: 'testimonials',
    tags: ['Social Proof', 'Reviews']
  },
  {
    title: 'Stats Section',
    description: 'Key metrics display with large numbers and descriptions.',
    slug: 'stats',
    tags: ['Metrics', 'Numbers']
  },
  {
    title: 'FAQ Section',
    description: 'Accordion-style frequently asked questions with smooth transitions.',
    slug: 'faq',
    tags: ['Support', 'Accordion']
  },
  {
    title: 'Newsletter',
    description: 'Email capture section with input field and subscribe button.',
    slug: 'newsletter',
    tags: ['Email', 'Signup']
  },
  {
    title: 'Logo Cloud',
    description: 'Brand strip with trusted-by headline and adaptable logo grid.',
    slug: 'logo-cloud',
    tags: ['Brands', 'Social Proof']
  },
  {
    title: 'Team Section',
    description: 'Editorial team grid with roles, bios, and profile actions.',
    slug: 'team',
    tags: ['People', 'Company']
  }
]
</script>

<template>
  <div class="bg-white dark:bg-surface-950">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div class="mb-12">
        <div
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
        >
          <span class="i-lucide-blocks size-3.5" />
          Page Blocks
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">
          Browse Blocks
        </h1>
        <p class="mt-3 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Copy-paste-ready page sections for your Vue 3 applications. Each block is responsive,
          dark-mode aware, and fully typed.
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="block in blocks"
          :key="block.slug"
          :to="`/blocks/${block.slug}`"
          class="group rounded-2xl border border-surface-200 bg-white transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-primary-800"
        >
          <div
            class="flex h-40 items-center justify-center rounded-t-2xl bg-linear-to-br from-surface-50 to-surface-100 dark:from-surface-800 dark:to-surface-900"
          >
            <div
              class="flex items-center gap-2 text-surface-300 transition-transform duration-300 group-hover:scale-105 dark:text-surface-600"
            >
              <span class="i-lucide-blocks size-8" />
            </div>
          </div>
          <div class="p-5">
            <div class="flex items-start justify-between">
              <h3
                class="text-base font-semibold text-surface-900 transition-colors group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400"
              >
                {{ block.title }}
              </h3>
              <span
                class="i-lucide-external-link mt-0.5 size-3.5 shrink-0 text-surface-400 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
            <p class="mt-1.5 text-sm text-surface-500 dark:text-surface-400">
              {{ block.description }}
            </p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              <span
                v-for="tag in block.tags"
                :key="tag"
                class="rounded-md bg-surface-100 px-2 py-0.5 text-xs font-medium text-surface-600 dark:bg-surface-700 dark:text-surface-300"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
