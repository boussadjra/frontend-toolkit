<script setup lang="ts">
import type { SkeletonLayout } from '@/data/skeleton-layouts'
import SkeletonRenderer from './SkeletonRenderer.vue'
import { useClipboard } from '@/composables/useClipboard'

const props = defineProps<{
  layout: SkeletonLayout
}>()

const { copied, copy } = useClipboard()
</script>

<template>
  <div
    class="group relative overflow-hidden rounded-2xl border border-surface-200 bg-white transition-all duration-300 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-primary-800"
  >
    <!-- Skeleton preview thumbnail -->
    <div class="bg-surface-50 p-4 dark:bg-surface-900">
      <SkeletonRenderer :layout="props.layout" compact />
    </div>

    <!-- Info -->
    <div class="p-5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="text-base font-semibold text-surface-900 dark:text-white">
            {{ layout.title }}
          </h3>
          <p class="mt-1 text-sm text-surface-500 dark:text-surface-400">
            {{ layout.description }}
          </p>
        </div>
      </div>

      <div class="mt-3 flex flex-wrap gap-1.5">
        <span
          v-for="tag in layout.tags"
          :key="tag"
          class="rounded-md bg-surface-100 px-2 py-0.5 text-xs font-medium text-surface-600 dark:bg-surface-700 dark:text-surface-300"
        >
          {{ tag }}
        </span>
      </div>

      <!-- Actions -->
      <div class="mt-4 flex items-center gap-2">
        <button
          class="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-surface-200 bg-white px-3 py-2 text-xs font-medium text-surface-700 transition-colors hover:bg-surface-50 dark:border-surface-600 dark:bg-surface-700 dark:text-surface-200 dark:hover:bg-surface-600"
          @click="copy(layout.code)"
        >
          <span v-if="copied" class="i-lucide-check size-3.5 text-green-500" />
          <span v-else class="i-lucide-copy size-3.5" />
          {{ copied ? 'Copied!' : 'Copy Code' }}
        </button>
        <RouterLink
          :to="`/skeleton-layouts/${layout.id}`"
          class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-700"
        >
          <span class="i-lucide-eye size-3.5" />
          Preview
        </RouterLink>
      </div>
    </div>
  </div>
</template>
