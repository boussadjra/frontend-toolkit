<script setup lang="ts">
import type { SkeletonLayout, SkeletonRegion } from '@/data/skeleton-layouts'

defineProps<{
  layout: SkeletonLayout
  /** Scale down for card thumbnails */
  compact?: boolean
}>()

function isContainer(region: SkeletonRegion): boolean {
  return (
    region.class.includes('flex') ||
    region.class.includes('grid') ||
    region.class.includes('columns')
  )
}

function childPlaceholders(region: SkeletonRegion): string[] {
  if (region.class.includes('grid-cols-3') || region.class.includes('columns-3')) {
    return [
      'rounded skeleton-pattern h-24',
      'rounded skeleton-pattern h-24',
      'rounded skeleton-pattern h-24'
    ]
  }
  if (region.class.includes('grid-cols-2') || region.class.includes('columns-2')) {
    return [
      'rounded skeleton-pattern h-28',
      'rounded skeleton-pattern h-28',
      'rounded skeleton-pattern h-28',
      'rounded skeleton-pattern h-28'
    ]
  }
  if (region.class.includes('flex')) {
    return [
      'rounded skeleton-pattern-accent w-40 shrink-0 h-full hidden sm:block',
      'rounded skeleton-pattern flex-1 h-full'
    ]
  }
  return ['rounded skeleton-pattern h-20']
}
</script>

<template>
  <div
    :class="[
      'overflow-hidden rounded-xl border border-surface-200 bg-white p-4 dark:border-surface-700 dark:bg-surface-900',
      compact ? 'pointer-events-none select-none' : ''
    ]"
  >
    <div :class="layout.containerClass">
      <template v-for="(region, i) in layout.regions" :key="i">
        <!-- Container regions that hold child placeholders -->
        <div v-if="isContainer(region)" :class="region.class">
          <div v-for="(child, j) in childPlaceholders(region)" :key="j" :class="child" />
        </div>
        <!-- Simple placeholder regions -->
        <div v-else :class="region.class" />
      </template>
    </div>
  </div>
</template>
