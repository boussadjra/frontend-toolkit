<script setup lang="ts">
import { cn } from '@/lib/utils'
import { ref } from 'vue'

const sidebarOpen = ref(true)
const mobileSidebarOpen = ref(false)

interface NavItem {
  icon: string
  label: string
  active?: boolean
  badge?: string
}

const navItems: NavItem[] = [
  { icon: 'i-lucide-home', label: 'Dashboard', active: true },
  { icon: 'i-lucide-bar-chart-3', label: 'Analytics', badge: '3' },
  { icon: 'i-lucide-users', label: 'Customers' },
  { icon: 'i-lucide-layout-dashboard', label: 'Projects' },
  { icon: 'i-lucide-settings', label: 'Settings' }
]
</script>

<template>
  <div class="flex h-screen bg-surface-50 dark:bg-surface-950">
    <!-- Desktop Sidebar -->
    <aside
      :class="
        cn(
          'hidden flex-col border-r border-surface-200 bg-white transition-all duration-300 lg:flex dark:border-surface-800 dark:bg-surface-900',
          sidebarOpen ? 'w-64' : 'w-[72px]'
        )
      "
    >
      <!-- Logo -->
      <div
        class="flex h-16 items-center gap-3 border-b border-surface-200 px-4 dark:border-surface-800"
      >
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white"
        >
          FTK
        </div>
        <span
          v-if="sidebarOpen"
          class="truncate text-lg font-semibold text-surface-900 dark:text-white"
        >
          Frontend Toolkit
        </span>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 space-y-1 p-3">
        <button
          v-for="item in navItems"
          :key="item.label"
          :class="
            cn(
              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
              item.active
                ? 'bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300'
                : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800'
            )
          "
        >
          <span :class="[item.icon, 'size-5 shrink-0']" />
          <span v-if="sidebarOpen" class="truncate">{{ item.label }}</span>
          <span
            v-if="item.badge && sidebarOpen"
            class="ml-auto rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900 dark:text-primary-300"
          >
            {{ item.badge }}
          </span>
        </button>
      </nav>

      <!-- Collapse toggle -->
      <div class="border-t border-surface-200 p-3 dark:border-surface-800">
        <button
          class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
          @click="sidebarOpen = !sidebarOpen"
        >
          <span class="i-lucide-menu size-5 shrink-0" />
          <span v-if="sidebarOpen">Collapse</span>
        </button>
      </div>
    </aside>

    <!-- Mobile Sidebar Overlay -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="mobileSidebarOpen"
          class="fixed inset-0 z-40 bg-black/50 lg:hidden"
          @click="mobileSidebarOpen = false"
        />
      </Transition>
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="-translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="translate-x-0"
        leave-to-class="-translate-x-full"
      >
        <aside
          v-if="mobileSidebarOpen"
          class="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-surface-200 bg-white lg:hidden dark:border-surface-800 dark:bg-surface-900"
        >
          <div
            class="flex h-16 items-center justify-between border-b border-surface-200 px-4 dark:border-surface-800"
          >
            <div class="flex items-center gap-3">
              <div
                class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-sm font-bold text-white"
              >
                FTK
              </div>
              <span class="text-lg font-semibold text-surface-900 dark:text-white"
                >Frontend Toolkit</span
              >
            </div>
            <button
              class="rounded-lg p-1.5 text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800"
              @click="mobileSidebarOpen = false"
            >
              <span class="i-lucide-x size-5" />
            </button>
          </div>
          <nav class="flex-1 space-y-1 p-3">
            <button
              v-for="item in navItems"
              :key="item.label"
              :class="
                cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  item.active
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300'
                    : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800'
                )
              "
              @click="mobileSidebarOpen = false"
            >
              <span :class="[item.icon, 'size-5']" />
              <span>{{ item.label }}</span>
              <span
                v-if="item.badge"
                class="ml-auto rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900 dark:text-primary-300"
              >
                {{ item.badge }}
              </span>
            </button>
          </nav>
        </aside>
      </Transition>
    </Teleport>

    <!-- Main Content -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <!-- Top bar -->
      <header
        class="flex h-16 items-center justify-between border-b border-surface-200 bg-white px-4 sm:px-6 dark:border-surface-800 dark:bg-surface-900"
      >
        <div class="flex items-center gap-4">
          <button
            class="rounded-lg p-1.5 text-surface-500 hover:bg-surface-100 lg:hidden dark:hover:bg-surface-800"
            @click="mobileSidebarOpen = true"
          >
            <span class="i-lucide-menu size-5" />
          </button>

          <div class="relative hidden sm:block">
            <span
              class="i-lucide-search absolute left-3 top-1/2 size-4 -translate-y-1/2 text-surface-400"
            />
            <input
              type="text"
              placeholder="Search..."
              class="w-64 rounded-lg border border-surface-200 bg-surface-50 py-2 pl-9 pr-4 text-sm text-surface-900 placeholder-surface-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-surface-700 dark:bg-surface-800 dark:text-white"
            />
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            class="relative rounded-lg p-2 text-surface-500 transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
          >
            <span class="i-lucide-bell size-4.5" />
            <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <div class="flex items-center gap-2">
            <div
              class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700 dark:bg-primary-900 dark:text-primary-300"
            >
              JD
            </div>
            <span class="i-lucide-chevron-down hidden size-3.5 text-surface-400 sm:block" />
          </div>
        </div>
      </header>

      <!-- Content Area -->
      <main class="flex-1 overflow-y-auto p-4 sm:p-6">
        <slot>
          <!-- Default dashboard content -->
          <div class="mb-6">
            <h1 class="text-2xl font-bold text-surface-900 dark:text-white">Dashboard</h1>
            <p class="mt-1 text-sm text-surface-500 dark:text-surface-400">
              Welcome back! Here's an overview of your project.
            </p>
          </div>

          <!-- Stats Grid -->
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="(stat, i) in [
                { label: 'Total Revenue', value: '$45,231.89', change: '+20.1%' },
                { label: 'Subscriptions', value: '2,350', change: '+180.1%' },
                { label: 'Sales', value: '12,234', change: '+19%' },
                { label: 'Active Now', value: '573', change: '+201' }
              ]"
              :key="i"
              class="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800"
            >
              <div class="text-sm font-medium text-surface-500 dark:text-surface-400">
                {{ stat.label }}
              </div>
              <div class="mt-2 text-2xl font-bold text-surface-900 dark:text-white">
                {{ stat.value }}
              </div>
              <div class="mt-1 text-xs font-medium text-green-600 dark:text-green-400">
                {{ stat.change }} from last month
              </div>
            </div>
          </div>

          <!-- Chart Placeholder -->
          <div
            class="mt-6 rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800"
          >
            <h2 class="text-lg font-semibold text-surface-900 dark:text-white">Overview</h2>
            <div
              class="mt-4 flex h-64 items-center justify-center rounded-lg bg-surface-50 text-sm text-surface-400 dark:bg-surface-900"
            >
              Chart placeholder — integrate your preferred charting library
            </div>
          </div>
        </slot>
      </main>
    </div>
  </div>
</template>
