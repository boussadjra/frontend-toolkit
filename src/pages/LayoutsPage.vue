<script setup lang="ts">
const layouts = [
  {
    title: 'Dashboard Layout',
    description:
      'Complete admin dashboard with collapsible sidebar, search bar, notifications, stats cards, and responsive mobile navigation.',
    route: '/layouts/dashboard',
    icon: 'i-lucide-layout-dashboard',
    tags: ['Admin', 'Dashboard', 'Sidebar']
  },
  {
    title: 'Authentication Layout',
    description:
      'Split-screen auth page with email/password form, social login buttons, password visibility toggle, and decorative branding panel.',
    route: '/layouts/auth',
    icon: 'i-lucide-layers',
    tags: ['Auth', 'Login', 'Sign Up']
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
          <span class="i-lucide-layout-dashboard size-3.5" />
          Page Layouts
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">
          Browse Layouts
        </h1>
        <p class="mt-3 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Full-page layouts ready to use as starting points. Each layout is complete with
          navigation, content areas, and responsive design.
        </p>
      </div>

      <div class="grid gap-8 md:grid-cols-2">
        <RouterLink
          v-for="layout in layouts"
          :key="layout.route"
          :to="layout.route"
          class="group overflow-hidden rounded-2xl border border-surface-200 bg-white transition-all duration-300 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-primary-800"
        >
          <div
            class="flex h-56 items-center justify-center bg-gradient-to-br from-surface-50 to-surface-100 dark:from-surface-800 dark:to-surface-900"
          >
            <span
              :class="[
                layout.icon,
                'size-14 text-surface-300 transition-transform duration-300 group-hover:scale-110 dark:text-surface-600'
              ]"
            />
          </div>
          <div class="p-6">
            <div class="flex items-start justify-between">
              <h3
                class="text-xl font-semibold text-surface-900 transition-colors group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400"
              >
                {{ layout.title }}
              </h3>
              <span
                class="i-lucide-external-link mt-1 size-4 shrink-0 text-surface-400 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
            <p class="mt-2 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
              {{ layout.description }}
            </p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span
                v-for="tag in layout.tags"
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
