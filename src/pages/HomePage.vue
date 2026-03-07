<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const features = [
  {
    icon: 'i-lucide-copy',
    title: 'Copy & Paste',
    description: 'Every component is self-contained. No complex setup required.'
  },
  {
    icon: 'i-lucide-smartphone',
    title: 'Fully Responsive',
    description: 'Mobile-first blocks that look great on every screen size.'
  },
  {
    icon: 'i-lucide-moon',
    title: 'Dark Mode',
    description: 'Toggle seamlessly between light and dark themes.'
  },
  {
    icon: 'i-lucide-code-2',
    title: 'TypeScript',
    description: 'Full type safety with autocomplete and early error catching.'
  },
  {
    icon: 'i-lucide-palette',
    title: 'Tailwind CSS v4',
    description: 'Easy to customize with your brand colors and tokens.'
  },
  {
    icon: 'i-lucide-zap',
    title: 'Production Ready',
    description: 'Tree-shakeable and optimized for performance.'
  }
]

const blockShowcase = [
  {
    title: 'Hero Sections',
    description: 'Gradient text, CTAs, and animations.',
    slug: 'hero',
    icon: 'i-lucide-sparkles'
  },
  {
    title: 'Feature Grids',
    description: 'Beautiful icon grids and cards.',
    slug: 'features',
    icon: 'i-lucide-grid-3x3'
  },
  {
    title: 'Pricing Tables',
    description: 'Conversion-optimized pricing.',
    slug: 'pricing',
    icon: 'i-lucide-credit-card'
  },
  {
    title: 'CTA Sections',
    description: 'Call-to-action with email inputs.',
    slug: 'cta',
    icon: 'i-lucide-megaphone'
  },
  {
    title: 'Content Sections',
    description: 'Split content with stats.',
    slug: 'content',
    icon: 'i-lucide-file-text'
  },
  {
    title: 'Testimonials',
    description: 'Social proof with quotes.',
    slug: 'testimonials',
    icon: 'i-lucide-message-circle'
  },
  {
    title: 'Stats Section',
    description: 'Key metrics display.',
    slug: 'stats',
    icon: 'i-lucide-bar-chart-3'
  },
  {
    title: 'FAQ Section',
    description: 'Accordion Q&A.',
    slug: 'faq',
    icon: 'i-lucide-help-circle'
  },
  {
    title: 'Newsletter',
    description: 'Email capture forms.',
    slug: 'newsletter',
    icon: 'i-lucide-mail'
  }
]

const skeletonCategories = [
  { label: 'Headers', count: '3+', icon: 'i-lucide-panel-top' },
  { label: 'Sidebars', count: '3+', icon: 'i-lucide-panel-left' },
  { label: 'Grids', count: '3+', icon: 'i-lucide-grid-3x3' },
  { label: 'Dashboards', count: '2+', icon: 'i-lucide-layout-dashboard' },
  { label: 'E-commerce', count: '3+', icon: 'i-lucide-shopping-cart' },
  { label: 'And more…', count: '25+', icon: 'i-lucide-ellipsis' }
]

const stats = [
  { value: '11+', label: 'Page blocks' },
  { value: '39+', label: 'Skeleton layouts' },
  { value: '6', label: 'Builder presets' },
  { value: '2', label: 'Design tools' }
]
</script>

<template>
  <div>
    <!-- ═══════════ HERO ═══════════ -->
    <section class="relative overflow-hidden bg-white dark:bg-surface-950">
      <!-- Decorative grid bg -->
      <div
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-surface-200)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface-200)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,var(--color-surface-800)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface-800)_1px,transparent_1px)] dark:opacity-30"
      />
      <div class="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pb-32 sm:pt-36 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <!-- Left: copy -->
          <div>
            <div
              class="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
            >
              <span class="i-lucide-sparkles size-3.5" />
              Open Source & Free
            </div>
            <h1
              class="text-4xl font-extrabold leading-[1.1] tracking-tight text-surface-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Build stunning UIs
              <span
                class="bg-gradient-to-r from-primary-500 to-emerald-400 bg-clip-text text-transparent dark:from-primary-400 dark:to-emerald-300"
              >
                effortlessly
              </span>
            </h1>
            <p class="mt-6 max-w-lg text-lg leading-relaxed text-surface-600 dark:text-surface-400">
              A curated collection of responsive Vue 3 components, page blocks, and layouts. Copy,
              paste, customize, and ship.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <button
                class="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-700 hover:shadow-xl active:scale-[0.98]"
                @click="router.push('/blocks')"
              >
                Browse Blocks
                <span class="i-lucide-arrow-right size-4" />
              </button>
              <button
                class="inline-flex items-center gap-2 rounded-xl border border-surface-300 bg-white px-6 py-3 text-sm font-semibold text-surface-700 transition-all hover:bg-surface-50 active:scale-[0.98] dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300 dark:hover:bg-surface-800"
                @click="router.push('/skeleton-layouts')"
              >
                Skeleton Layouts
              </button>
            </div>
            <div
              class="mt-5 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-2 text-sm text-emerald-800 backdrop-blur dark:border-emerald-900/80 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <span class="i-lucide-cloud-upload size-4" />
              Netlify-ready static deployment with SPA routing configured.
            </div>
          </div>
          <!-- Right: bento mini-preview -->
          <div class="relative hidden lg:block">
            <div class="grid grid-cols-2 gap-3">
              <!-- Mock block cards -->
              <div class="space-y-3">
                <div
                  class="rounded-2xl border border-surface-200 bg-white p-4 shadow-sm dark:border-surface-700 dark:bg-surface-800"
                >
                  <div class="skeleton-pattern-accent h-20 rounded-lg" />
                  <div class="mt-3 h-3 w-3/4 rounded skeleton-pattern" />
                  <div class="mt-2 h-2 w-1/2 rounded skeleton-pattern" />
                </div>
                <div
                  class="rounded-2xl border border-surface-200 bg-white p-4 shadow-sm dark:border-surface-700 dark:bg-surface-800"
                >
                  <div class="grid grid-cols-2 gap-2">
                    <div class="skeleton-pattern h-14 rounded-lg" />
                    <div class="skeleton-pattern h-14 rounded-lg" />
                  </div>
                  <div class="mt-3 h-3 w-2/3 rounded skeleton-pattern" />
                </div>
              </div>
              <div class="mt-8 space-y-3">
                <div
                  class="rounded-2xl border border-surface-200 bg-white p-4 shadow-sm dark:border-surface-700 dark:bg-surface-800"
                >
                  <div class="flex gap-2">
                    <div class="skeleton-pattern-accent h-24 w-10 rounded-lg" />
                    <div class="skeleton-pattern flex-1 rounded-lg" />
                  </div>
                </div>
                <div
                  class="rounded-2xl border border-surface-200 bg-white p-4 shadow-sm dark:border-surface-700 dark:bg-surface-800"
                >
                  <div class="skeleton-pattern-subtle h-8 rounded-lg" />
                  <div class="mt-2 skeleton-pattern h-16 rounded-lg" />
                  <div class="mt-2 skeleton-pattern-accent h-8 rounded-lg" />
                </div>
              </div>
            </div>
            <!-- Decorative blur blob -->
            <div
              class="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-primary-400/20 blur-3xl dark:bg-primary-500/10"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ STATS STRIP ═══════════ -->
    <section
      class="border-y border-surface-200 bg-surface-50 dark:border-surface-800 dark:bg-surface-900"
    >
      <div
        class="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-surface-200 sm:grid-cols-4 dark:divide-surface-700"
      >
        <div v-for="stat in stats" :key="stat.label" class="px-6 py-8 text-center">
          <div class="text-3xl font-extrabold text-primary-600 dark:text-primary-400">
            {{ stat.value }}
          </div>
          <div class="mt-1 text-sm text-surface-500 dark:text-surface-400">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- ═══════════ FEATURES BENTO ═══════════ -->
    <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2
            class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
          >
            Built for modern development
          </h2>
          <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
            Every block follows best practices and integrates seamlessly into your workflow.
          </p>
        </div>
        <div class="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(feature, i) in features"
            :key="i"
            class="group rounded-2xl border border-surface-200 bg-surface-50 p-6 transition-all duration-300 hover:border-primary-200 hover:bg-white hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800/50 dark:hover:border-primary-800 dark:hover:bg-surface-800"
          >
            <div
              class="mb-3 inline-flex rounded-xl bg-primary-100 p-2.5 text-primary-600 dark:bg-primary-900/40 dark:text-primary-400"
            >
              <span :class="[feature.icon, 'size-5']" />
            </div>
            <h3 class="font-semibold text-surface-900 dark:text-white">{{ feature.title }}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ BLOCKS SHOWCASE ═══════════ -->
    <section class="bg-surface-50 py-20 sm:py-28 dark:bg-surface-900">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              class="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
            >
              <span class="i-lucide-blocks size-3" />
              Page Blocks
            </div>
            <h2
              class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
            >
              Ready-to-use page sections
            </h2>
          </div>
          <RouterLink
            to="/blocks"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            View all blocks
            <span class="i-lucide-arrow-right size-3.5" />
          </RouterLink>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <RouterLink
            v-for="block in blockShowcase.slice(0, 5)"
            :key="block.slug"
            :to="`/blocks/${block.slug}`"
            class="group flex flex-col items-center gap-3 rounded-2xl border border-surface-200 bg-white p-6 text-center transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-primary-800"
          >
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 transition-colors group-hover:bg-primary-200 dark:bg-primary-900/40 dark:group-hover:bg-primary-900/60"
            >
              <span :class="[block.icon, 'size-6 text-primary-600 dark:text-primary-400']" />
            </div>
            <h3 class="text-sm font-semibold text-surface-900 dark:text-white">
              {{ block.title }}
            </h3>
            <p class="text-xs text-surface-400">{{ block.description }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ═══════════ SKELETON LAYOUTS ═══════════ -->
    <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <!-- Left: skeleton wireframe preview -->
          <div class="grid grid-cols-2 gap-3">
            <div
              v-for="cat in skeletonCategories"
              :key="cat.label"
              class="flex items-center gap-3 rounded-xl border border-surface-200 bg-surface-50 px-4 py-3 dark:border-surface-700 dark:bg-surface-800/50"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/40"
              >
                <span :class="[cat.icon, 'size-4 text-primary-600 dark:text-primary-400']" />
              </div>
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-surface-900 dark:text-white">
                  {{ cat.label }}
                </p>
                <p class="text-xs text-surface-400">{{ cat.count }} layouts</p>
              </div>
            </div>
          </div>
          <!-- Right: copy -->
          <div>
            <div
              class="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
            >
              <span class="i-lucide-frame size-3" />
              Skeleton Layouts
            </div>
            <h2
              class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
            >
              Wireframe-ready page skeletons
            </h2>
            <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
              Copy-paste responsive layout skeletons covering every common page structure — from
              headers and sidebars to full dashboards and e-commerce pages.
            </p>
            <RouterLink
              to="/skeleton-layouts"
              class="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-700 active:scale-[0.98]"
            >
              Browse Skeleton Layouts
              <span class="i-lucide-arrow-right size-4" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ LAYOUT BUILDER ═══════════ -->
    <section class="bg-surface-50 py-20 sm:py-28 dark:bg-surface-900">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <!-- Left: copy -->
          <div>
            <div
              class="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
            >
              <span class="i-lucide-hammer size-3" />
              Layout Builder
            </div>
            <h2
              class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
            >
              Compose your own layouts
            </h2>
            <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
              Add, reorder, and remove regions to build custom page layouts visually. Get instant
              preview and generated code you can copy-paste.
            </p>
            <RouterLink
              to="/layout-builder"
              class="mt-6 inline-flex items-center gap-2 rounded-xl bg-surface-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-surface-800 active:scale-[0.98] dark:bg-white dark:text-surface-900 dark:hover:bg-surface-100"
            >
              Open Layout Builder
              <span class="i-lucide-arrow-right size-4" />
            </RouterLink>
          </div>
          <!-- Right: Builder mockup -->
          <div
            class="overflow-hidden rounded-2xl border border-surface-200 bg-white shadow-xl dark:border-surface-700 dark:bg-surface-800"
          >
            <div
              class="flex items-center gap-1.5 border-b border-surface-200 bg-surface-100 px-4 py-2.5 dark:border-surface-700 dark:bg-surface-900"
            >
              <div class="h-2.5 w-2.5 rounded-full bg-red-400" />
              <div class="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <div class="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span class="ml-2 text-[10px] text-surface-400">layout-builder</span>
            </div>
            <div class="p-4">
              <div class="flex flex-col gap-2">
                <div class="skeleton-pattern-accent h-8 rounded-lg" />
                <div class="flex gap-2">
                  <div class="hidden skeleton-pattern-accent h-28 w-20 rounded-lg sm:block" />
                  <div class="skeleton-pattern flex-1 rounded-lg h-28" />
                  <div class="hidden skeleton-pattern-accent h-28 w-16 rounded-lg sm:block" />
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <div class="skeleton-pattern h-10 rounded-lg" />
                  <div class="skeleton-pattern h-10 rounded-lg" />
                  <div class="skeleton-pattern h-10 rounded-lg" />
                </div>
                <div class="skeleton-pattern-accent h-8 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════ DESIGN TOOLS ═══════════ -->
    <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              class="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
            >
              <span class="i-lucide-wand-sparkles size-3" />
              Design Tools
            </div>
            <h2
              class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white"
            >
              Build assets, not just pages
            </h2>
            <p class="mt-4 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
              Use interactive helpers for clip paths and SVG markup when you need custom visuals to
              match your layouts.
            </p>
          </div>
          <RouterLink
            to="/tools"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            Open tools hub
            <span class="i-lucide-arrow-right size-3.5" />
          </RouterLink>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-2">
          <RouterLink
            to="/tools/clip-path-builder"
            class="group overflow-hidden rounded-3xl border border-surface-200 bg-surface-50 p-6 transition-all hover:border-primary-200 hover:bg-white hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800/50 dark:hover:border-primary-800 dark:hover:bg-surface-800"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-sm font-semibold text-surface-900 dark:text-white">
                  Clip Path Builder
                </p>
                <p class="mt-2 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
                  Generate `polygon()`, `inset()`, and `circle()` shapes with live CSS output and
                  quick presets.
                </p>
              </div>
              <span class="i-lucide-spline-pointer size-5 text-primary-500 dark:text-primary-400" />
            </div>
            <div
              class="mt-6 rounded-2xl border border-surface-200 bg-white p-4 dark:border-surface-700 dark:bg-surface-900"
            >
              <div class="flex gap-3">
                <div
                  class="h-24 w-24 rounded-2xl bg-linear-to-br from-primary-500 to-emerald-400 [clip-path:polygon(16%_0%,100%_0%,84%_100%,0%_100%)]"
                />
                <div class="flex-1 space-y-2">
                  <div class="h-3 w-1/3 rounded skeleton-pattern-subtle" />
                  <div class="h-9 rounded skeleton-pattern" />
                  <div class="grid grid-cols-3 gap-2">
                    <div class="h-7 rounded skeleton-pattern-accent" />
                    <div class="h-7 rounded skeleton-pattern-accent" />
                    <div class="h-7 rounded skeleton-pattern-accent" />
                  </div>
                </div>
              </div>
            </div>
          </RouterLink>

          <RouterLink
            to="/tools/svg-editor"
            class="group overflow-hidden rounded-3xl border border-surface-200 bg-surface-50 p-6 transition-all hover:border-primary-200 hover:bg-white hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800/50 dark:hover:border-primary-800 dark:hover:bg-surface-800"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-sm font-semibold text-surface-900 dark:text-white">SVG Editor</p>
                <p class="mt-2 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
                  Edit raw SVG, load starter presets, validate markup, and preview the result
                  against light or dark canvases.
                </p>
              </div>
              <span class="i-lucide-file-image size-5 text-primary-500 dark:text-primary-400" />
            </div>
            <div
              class="mt-6 rounded-2xl border border-surface-200 bg-white p-4 dark:border-surface-700 dark:bg-surface-900"
            >
              <div class="grid grid-cols-[120px,1fr] gap-4">
                <div class="rounded-2xl bg-surface-100 p-3 dark:bg-surface-800">
                  <div
                    class="flex h-full items-center justify-center rounded-xl border border-dashed border-primary-300 bg-white dark:border-primary-700 dark:bg-surface-900"
                  >
                    <div
                      class="h-12 w-12 rounded-full bg-linear-to-br from-primary-500 to-emerald-400"
                    />
                  </div>
                </div>
                <div class="space-y-2 rounded-2xl bg-surface-950 p-3 dark:bg-black">
                  <div class="h-2.5 w-16 rounded bg-surface-700" />
                  <div class="h-2.5 w-full rounded bg-surface-800" />
                  <div class="h-2.5 w-5/6 rounded bg-surface-800" />
                  <div class="h-2.5 w-2/3 rounded bg-surface-800" />
                </div>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ═══════════ CTA ═══════════ -->
    <section class="bg-white py-20 sm:py-28 dark:bg-surface-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-emerald-500 px-8 py-16 text-center shadow-2xl shadow-primary-500/20 sm:px-16 sm:py-20 dark:from-primary-700 dark:to-emerald-600"
        >
          <div
            class="absolute inset-0 bg-[radial-gradient(circle_at_30%_-20%,rgba(255,255,255,0.15)_0%,transparent_60%)]"
          />
          <div class="relative">
            <h2 class="text-3xl font-bold text-white sm:text-4xl">
              Ready to accelerate your workflow?
            </h2>
            <p class="mx-auto mt-4 max-w-xl text-lg text-primary-50">
              Start building professional Vue 3 applications today. All blocks are free and open
              source.
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-4">
              <button
                class="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-primary-700 shadow-lg transition-all hover:bg-primary-50 active:scale-[0.98]"
                @click="router.push('/blocks')"
              >
                Browse All Blocks
                <span class="i-lucide-arrow-right size-4" />
              </button>
              <button
                class="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10 active:scale-[0.98]"
                @click="router.push('/layout-builder')"
              >
                Try the Builder
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
