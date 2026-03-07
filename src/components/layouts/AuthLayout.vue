<script setup lang="ts">
import { ref } from 'vue'

const showPassword = ref(false)
const email = ref('')
const password = ref('')
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Left Panel - Form -->
    <div class="flex w-full flex-col justify-center px-4 py-12 sm:px-6 lg:w-1/2 lg:px-12 xl:px-24">
      <div class="mx-auto w-full max-w-sm">
        <div class="flex items-center gap-2.5">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white"
          >
            FTK
          </div>
          <span class="text-xl font-semibold text-surface-900 dark:text-white"
            >Frontend Toolkit</span
          >
        </div>

        <div class="mt-8">
          <h1 class="text-2xl font-bold text-surface-900 dark:text-white">Welcome back</h1>
          <p class="mt-2 text-sm text-surface-500 dark:text-surface-400">
            Sign in to your account to continue
          </p>
        </div>

        <form class="mt-8 space-y-5" @submit.prevent>
          <div>
            <label
              for="email"
              class="block text-sm font-medium text-surface-700 dark:text-surface-300"
            >
              Email
            </label>
            <div class="relative mt-1.5">
              <span
                class="i-lucide-mail absolute left-3 top-1/2 size-4 -translate-y-1/2 text-surface-400"
              />
              <input
                id="email"
                v-model="email"
                type="email"
                placeholder="you@example.com"
                autocomplete="email"
                class="w-full rounded-xl border border-surface-300 bg-white py-2.5 pl-10 pr-4 text-sm text-surface-900 placeholder-surface-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-surface-600 dark:bg-surface-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              for="password"
              class="block text-sm font-medium text-surface-700 dark:text-surface-300"
            >
              Password
            </label>
            <div class="relative mt-1.5">
              <span
                class="i-lucide-lock absolute left-3 top-1/2 size-4 -translate-y-1/2 text-surface-400"
              />
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                autocomplete="current-password"
                class="w-full rounded-xl border border-surface-300 bg-white py-2.5 pl-10 pr-10 text-sm text-surface-900 placeholder-surface-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-surface-600 dark:bg-surface-800 dark:text-white"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <span v-if="showPassword" class="i-lucide-eye-off size-4" />
                <span v-else class="i-lucide-eye size-4" />
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2">
              <input
                type="checkbox"
                class="h-4 w-4 rounded border-surface-300 text-primary-600 focus:ring-primary-500 dark:border-surface-600"
              />
              <span class="text-sm text-surface-600 dark:text-surface-400">Remember me</span>
            </label>
            <a
              href="#"
              class="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            class="w-full rounded-xl bg-primary-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-700 active:scale-[0.98]"
          >
            Sign in
          </button>

          <div class="relative my-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-surface-200 dark:border-surface-700" />
            </div>
            <div class="relative flex justify-center text-xs">
              <span
                class="bg-white px-3 text-surface-500 dark:bg-surface-950 dark:text-surface-400"
              >
                Or continue with
              </span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="flex items-center justify-center gap-2 rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm font-medium text-surface-700 transition-colors hover:bg-surface-50 dark:border-surface-600 dark:bg-surface-800 dark:text-surface-300 dark:hover:bg-surface-700"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              class="flex items-center justify-center gap-2 rounded-xl border border-surface-300 bg-white px-4 py-2.5 text-sm font-medium text-surface-700 transition-colors hover:bg-surface-50 dark:border-surface-600 dark:bg-surface-800 dark:text-surface-300 dark:hover:bg-surface-700"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                />
              </svg>
              GitHub
            </button>
          </div>
        </form>

        <p class="mt-8 text-center text-sm text-surface-500 dark:text-surface-400">
          Don't have an account?
          <a
            href="#"
            class="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          >
            Sign up for free
          </a>
        </p>
      </div>
    </div>

    <!-- Right Panel - Decorative -->
    <div
      class="hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 lg:flex lg:w-1/2 lg:items-center lg:justify-center"
    >
      <div class="max-w-md px-12 text-center">
        <div
          class="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm"
        >
          <div class="text-3xl font-bold text-white">FTK</div>
        </div>
        <h2 class="text-3xl font-bold text-white">Start building today</h2>
        <p class="mt-4 text-lg text-primary-200">
          Access premium Vue 3 components, layouts, and blocks. Copy, paste, and ship.
        </p>
      </div>
    </div>
  </div>
</template>
