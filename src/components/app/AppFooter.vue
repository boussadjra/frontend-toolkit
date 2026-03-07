<script setup lang="ts"></script>

<template>
  <footer
    class="border-t border-surface-200 bg-surface-50 dark:border-surface-800 dark:bg-surface-900"
  >
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid gap-8 md:grid-cols-3">
        <div>
          <div class="flex items-center gap-2.5">
            <div
              class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white"
            >
              FTK
            </div>
            <span class="text-lg font-semibold tracking-tight text-surface-900 dark:text-white">
              Frontend Toolkit
            </span>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
            Copy-paste-ready Vue 3 component layouts, blocks, and premium UI assets. Built with
            Tailwind CSS and TypeScript.
          </p>
        </div>

        <div>
          <h3
            class="text-sm font-semibold uppercase tracking-wider text-surface-900 dark:text-white"
          >
            Resources
          </h3>
          <ul class="mt-3 space-y-2">
            <li>
              <RouterLink
                to="/blocks"
                class="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
              >
                Blocks
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/layouts"
                class="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
              >
                Layouts
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/tools"
                class="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
              >
                Tools
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h3
            class="text-sm font-semibold uppercase tracking-wider text-surface-900 dark:text-white"
          >
            Community
          </h3>
          <ul class="mt-3 space-y-2">
            <li>
              <a
                href="https://github.com/boussadjra/vue-pro-sidebar"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://github.com/boussadjra/vue-pro-sidebar/issues"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
              >
                Report Issue
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-surface-200 pt-8 sm:flex-row dark:border-surface-800"
      >
        <p class="text-sm text-surface-500 dark:text-surface-400">
          &copy; {{ new Date().getFullYear() }} Frontend Toolkit. All rights reserved.
        </p>
        <p class="flex items-center gap-1 text-sm text-surface-500 dark:text-surface-400">
          Made with <span class="i-lucide-heart size-3.5 text-red-500" /> using Vue 3 + Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
</template>
