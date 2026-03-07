<script setup lang="ts">
import { ref, computed } from 'vue'
import { skeletonLayouts, categories, type SkeletonCategory } from '@/data/skeleton-layouts'
import SkeletonCard from '@/components/skeletons/SkeletonCard.vue'

const activeCategory = ref<SkeletonCategory | 'all'>('all')
const searchQuery = ref('')

function resetFilters() {
  searchQuery.value = ''
  activeCategory.value = 'all'
}

const filteredLayouts = computed(() => {
  let layouts =
    activeCategory.value === 'all'
      ? skeletonLayouts
      : skeletonLayouts.filter((l) => l.category === activeCategory.value)

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    layouts = layouts.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.tags.some((t) => t.toLowerCase().includes(q))
    )
  }

  return layouts
})
</script>

<template>
  <div class="bg-white dark:bg-surface-950">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <!-- Page header -->
      <div class="mb-10">
        <div
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
        >
          <span class="i-lucide-layout-template size-3.5" />
          Skeleton Layouts
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">
          Browse Skeleton Layouts
        </h1>
        <p class="mt-3 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Responsive page layout skeletons ready to copy and paste. Each layout is a wireframe
          structure you can fill with your own content.
        </p>
      </div>

      <!-- Search + Category filter -->
      <div class="mb-8 space-y-4">
        <div class="relative max-w-md">
          <span
            class="i-lucide-search pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-surface-400"
          />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search layouts by name, description, or tag..."
            class="w-full rounded-xl border border-surface-200 bg-white py-2.5 pl-10 pr-4 text-sm text-surface-900 placeholder:text-surface-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-surface-700 dark:bg-surface-800 dark:text-white dark:placeholder:text-surface-500 dark:focus:border-primary-600"
          />
          <button
            v-if="searchQuery"
            class="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300"
            @click="searchQuery = ''"
          >
            <span class="i-lucide-x size-3.5" />
          </button>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            :class="[
              'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
              activeCategory === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-300 dark:hover:bg-surface-700'
            ]"
            @click="activeCategory = 'all'"
          >
            All
            <span class="ml-1 text-xs opacity-70">({{ skeletonLayouts.length }})</span>
          </button>
          <button
            v-for="cat in categories"
            :key="cat.id"
            :class="[
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
              activeCategory === cat.id
                ? 'bg-primary-600 text-white'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-300 dark:hover:bg-surface-700'
            ]"
            @click="activeCategory = cat.id"
          >
            <span :class="[cat.icon, 'size-3.5']" />
            {{ cat.label }}
          </button>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <SkeletonCard v-for="layout in filteredLayouts" :key="layout.id" :layout="layout" />
      </div>

      <!-- Empty state -->
      <div v-if="filteredLayouts.length === 0" class="py-20 text-center">
        <span class="i-lucide-search size-10 text-surface-300 dark:text-surface-600" />
        <p class="mt-4 text-surface-500 dark:text-surface-400">
          {{
            searchQuery
              ? `No layouts matching "${searchQuery}"`
              : 'No layouts found for this category.'
          }}
        </p>
        <button
          v-if="searchQuery || activeCategory !== 'all'"
          class="mt-4 inline-flex items-center gap-2 rounded-lg border border-surface-200 px-4 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50 dark:border-surface-700 dark:text-surface-400 dark:hover:bg-surface-800"
          @click="resetFilters"
        >
          <span class="i-lucide-rotate-ccw size-3.5" />
          Reset filters
        </button>
      </div>
    </div>
  </div>
</template>
