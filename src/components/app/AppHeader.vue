<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ref } from 'vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'

const mobileMenuOpen = ref(false)

const navLinks = [
  { to: '/blocks', label: 'Blocks', icon: 'i-lucide-blocks' },
  { to: '/layouts', label: 'Layouts', icon: 'i-lucide-layout-dashboard' },
  { to: '/skeleton-layouts', label: 'Skeletons', icon: 'i-lucide-frame' },
  { to: '/layout-builder', label: 'Builder', icon: 'i-lucide-hammer' },
  { to: '/tools', label: 'Tools', icon: 'i-lucide-wand-sparkles' }
]
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-surface-200 bg-white/80 backdrop-blur-lg dark:border-surface-800 dark:bg-surface-950/80"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <RouterLink to="/" class="flex items-center gap-2.5">
        <div
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white"
        >
          FTK
        </div>
        <span class="text-lg font-semibold tracking-tight text-surface-900 dark:text-white">
          Frontend Toolkit
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-1 md:flex">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-100 hover:text-surface-900 dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-white"
          active-class="!text-primary-600 !bg-primary-50 dark:!text-primary-400 dark:!bg-primary-950"
        >
          <span :class="[link.icon, 'size-4']" />
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <ThemeToggle />

        <a
          href="https://github.com/boussadjra/vue-pro-sidebar"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden rounded-lg p-2 text-surface-500 transition-colors hover:bg-surface-100 hover:text-surface-900 dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-white sm:inline-flex"
          aria-label="GitHub"
        >
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
            />
          </svg>
        </a>

        <button
          class="inline-flex rounded-lg p-2 text-surface-500 transition-colors hover:bg-surface-100 md:hidden dark:text-surface-400 dark:hover:bg-surface-800"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
        >
          <span v-if="mobileMenuOpen" class="i-lucide-x size-5" />
          <span v-else class="i-lucide-menu size-5" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav
        v-if="mobileMenuOpen"
        class="border-t border-surface-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-surface-800 dark:bg-surface-950"
      >
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
          active-class="!text-primary-600 !bg-primary-50 dark:!text-primary-400 dark:!bg-primary-950"
          @click="mobileMenuOpen = false"
        >
          <span :class="[link.icon, 'size-4']" />
          {{ link.label }}
        </RouterLink>
      </nav>
    </Transition>
  </header>
</template>
