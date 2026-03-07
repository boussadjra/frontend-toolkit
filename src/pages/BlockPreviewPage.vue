<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import HeroBlock from '@/components/blocks/HeroBlock.vue'
import FeaturesBlock from '@/components/blocks/FeaturesBlock.vue'
import PricingBlock from '@/components/blocks/PricingBlock.vue'
import CtaBlock from '@/components/blocks/CtaBlock.vue'
import ContentBlock from '@/components/blocks/ContentBlock.vue'
import TestimonialsBlock from '@/components/blocks/TestimonialsBlock.vue'
import StatsBlock from '@/components/blocks/StatsBlock.vue'
import FAQBlock from '@/components/blocks/FAQBlock.vue'
import NewsletterBlock from '@/components/blocks/NewsletterBlock.vue'
import LogoCloudBlock from '@/components/blocks/LogoCloudBlock.vue'
import TeamBlock from '@/components/blocks/TeamBlock.vue'

const route = useRoute()
const router = useRouter()

const slug = computed(() => route.params.slug as string)

const blockMeta: Record<string, { title: string; description: string; component: string }> = {
  hero: {
    title: 'Hero Section',
    description:
      'Eye-catching hero block with gradient text, badge, dual CTAs, and radial gradient background.',
    component: 'HeroBlock'
  },
  features: {
    title: 'Features Grid',
    description: 'Responsive feature cards with icons and configurable grid columns (2, 3, or 4).',
    component: 'FeaturesBlock'
  },
  pricing: {
    title: 'Pricing Section',
    description:
      'Three-tier pricing cards with popular plan highlighting, feature lists, and CTAs.',
    component: 'PricingBlock'
  },
  cta: {
    title: 'CTA Section',
    description:
      'Call-to-action block with gradient background, optional email input, and radial overlay.',
    component: 'CtaBlock'
  },
  content: {
    title: 'Content Section',
    description: 'Split-view content block with stats, testimonial support, and image placeholder.',
    component: 'ContentBlock'
  },
  testimonials: {
    title: 'Testimonials',
    description: 'Social proof section with quote cards, author info, and avatars.',
    component: 'TestimonialsBlock'
  },
  stats: {
    title: 'Stats Section',
    description: 'Key metrics display with large numbers, labels, and optional descriptions.',
    component: 'StatsBlock'
  },
  faq: {
    title: 'FAQ Section',
    description: 'Accordion-style FAQ with smooth expand/collapse transitions.',
    component: 'FAQBlock'
  },
  newsletter: {
    title: 'Newsletter',
    description: 'Email capture section with input, button, and privacy disclaimer.',
    component: 'NewsletterBlock'
  },
  'logo-cloud': {
    title: 'Logo Cloud',
    description: 'Brand logo strip with strong hierarchy and trust-building messaging.',
    component: 'LogoCloudBlock'
  },
  team: {
    title: 'Team Section',
    description: 'Showcase teammates, roles, and company culture with a polished people grid.',
    component: 'TeamBlock'
  }
}

const meta = computed(() => blockMeta[slug.value])

const demoFeatures = [
  { icon: 'i-lucide-copy', title: 'Copy & Paste', description: 'Drop directly into your project.' },
  { icon: 'i-lucide-smartphone', title: 'Responsive', description: 'Works on every screen size.' },
  { icon: 'i-lucide-moon', title: 'Dark Mode', description: 'Seamless theme switching.' },
  { icon: 'i-lucide-code-2', title: 'TypeScript', description: 'Full type safety included.' },
  { icon: 'i-lucide-palette', title: 'Tailwind CSS', description: 'Easy to customize.' },
  { icon: 'i-lucide-zap', title: 'Performant', description: 'Optimized for speed.' }
]
</script>

<template>
  <div class="bg-white dark:bg-surface-950">
    <!-- Header -->
    <div
      class="border-b border-surface-200 bg-surface-50 dark:border-surface-800 dark:bg-surface-900"
    >
      <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          class="mb-4 inline-flex items-center gap-2 text-sm font-medium text-surface-500 transition-colors hover:text-surface-900 dark:text-surface-400 dark:hover:text-white"
          @click="router.push('/blocks')"
        >
          <span class="i-lucide-arrow-left size-4" />
          Back to Blocks
        </button>
        <h1 v-if="meta" class="text-3xl font-bold text-surface-900 dark:text-white">
          {{ meta.title }}
        </h1>
        <p v-if="meta" class="mt-2 max-w-2xl text-surface-600 dark:text-surface-400">
          {{ meta.description }}
        </p>
      </div>
    </div>

    <!-- Preview -->
    <div v-if="meta" class="border-b border-surface-200 dark:border-surface-800">
      <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div
          class="flex items-center gap-2 text-sm font-medium text-surface-500 dark:text-surface-400"
        >
          <span
            class="inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-300"
          >
            Live Preview
          </span>
          <span class="text-surface-300 dark:text-surface-600">|</span>
          <code class="font-mono text-xs text-surface-500 dark:text-surface-400">
            &lt;{{ meta.component }} /&gt;
          </code>
        </div>
      </div>

      <template v-if="slug === 'hero'">
        <HeroBlock />
      </template>
      <template v-else-if="slug === 'features'">
        <FeaturesBlock :features="demoFeatures" />
      </template>
      <template v-else-if="slug === 'pricing'">
        <PricingBlock />
      </template>
      <template v-else-if="slug === 'cta'">
        <CtaBlock :show-email-input="true" />
      </template>
      <template v-else-if="slug === 'content'">
        <ContentBlock />
      </template>
      <template v-else-if="slug === 'testimonials'">
        <TestimonialsBlock />
      </template>
      <template v-else-if="slug === 'stats'">
        <StatsBlock />
      </template>
      <template v-else-if="slug === 'faq'">
        <FAQBlock />
      </template>
      <template v-else-if="slug === 'newsletter'">
        <NewsletterBlock />
      </template>
      <template v-else-if="slug === 'logo-cloud'">
        <LogoCloudBlock />
      </template>
      <template v-else-if="slug === 'team'">
        <TeamBlock />
      </template>
    </div>

    <!-- Not found -->
    <div v-else class="flex min-h-[50vh] items-center justify-center">
      <div class="text-center">
        <h2 class="text-2xl font-bold text-surface-900 dark:text-white">Block not found</h2>
        <p class="mt-2 text-surface-500 dark:text-surface-400">
          The requested block doesn't exist.
        </p>
        <button
          class="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
          @click="router.push('/blocks')"
        >
          <span class="i-lucide-arrow-left size-4" />
          Browse Blocks
        </button>
      </div>
    </div>

    <!-- Usage info -->
    <div v-if="meta" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="text-xl font-bold text-surface-900 dark:text-white">Usage</h2>
      <div
        class="mt-4 overflow-hidden rounded-xl border border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-900"
      >
        <div class="border-b border-surface-200 px-4 py-2 dark:border-surface-700">
          <span class="text-xs font-medium text-surface-500 dark:text-surface-400">Vue</span>
        </div>
        <pre class="overflow-x-auto p-4 text-sm">
<code class="text-surface-800 dark:text-surface-200">&lt;script setup lang="ts"&gt;
import {{ meta.component }} from "@/components/blocks/{{ meta.component }}.vue";
&lt;/script&gt;

&lt;template&gt;
  &lt;{{ meta.component }} /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </div>
  </div>
</template>
