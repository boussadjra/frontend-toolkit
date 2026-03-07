<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getLayoutById } from '@/data/skeleton-layouts'
import SkeletonRenderer from '@/components/skeletons/SkeletonRenderer.vue'
import { useClipboard } from '@/composables/useClipboard'
import { useHighlighter } from '@/composables/useHighlighter'

const route = useRoute()
const router = useRouter()
const { copied, copy } = useClipboard()
const { html: highlightedHtml, loading: hlLoading, highlight } = useHighlighter()

const id = computed(() => route.params.id as string)
const layout = computed(() => getLayoutById(id.value))

const activeTab = ref<'preview' | 'code'>('preview')

watch(
  [() => layout.value?.code, activeTab],
  ([code, tab]) => {
    if (tab === 'code' && code) highlight(code)
  },
  { immediate: true }
)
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
          @click="router.push('/skeleton-layouts')"
        >
          <span class="i-lucide-arrow-left size-4" />
          Back to Skeleton Layouts
        </button>
        <div v-if="layout" class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              class="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300"
            >
              {{ layout.category }}
            </div>
            <h1 class="text-3xl font-bold text-surface-900 dark:text-white">
              {{ layout.title }}
            </h1>
            <p class="mt-2 max-w-2xl text-surface-600 dark:text-surface-400">
              {{ layout.description }}
            </p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              <span
                v-for="tag in layout.tags"
                :key="tag"
                class="rounded-md bg-surface-200 px-2 py-0.5 text-xs font-medium text-surface-600 dark:bg-surface-700 dark:text-surface-300"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          <button
            class="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 active:scale-[0.98]"
            @click="copy(layout.code)"
          >
            <span v-if="copied" class="i-lucide-check size-4" />
            <span v-else class="i-lucide-clipboard size-4" />
            {{ copied ? 'Copied!' : 'Copy Code' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="layout" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <!-- Tab switcher -->
      <div class="mb-6 flex items-center gap-1 rounded-lg bg-surface-100 p-1 dark:bg-surface-800">
        <button
          :class="[
            'flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors sm:flex-none',
            activeTab === 'preview'
              ? 'bg-white text-surface-900 shadow-sm dark:bg-surface-700 dark:text-white'
              : 'text-surface-500 hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-200'
          ]"
          @click="activeTab = 'preview'"
        >
          <span class="inline-flex items-center gap-1.5">
            <span class="i-lucide-eye size-4" />
            Preview
          </span>
        </button>
        <button
          :class="[
            'flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors sm:flex-none',
            activeTab === 'code'
              ? 'bg-white text-surface-900 shadow-sm dark:bg-surface-700 dark:text-white'
              : 'text-surface-500 hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-200'
          ]"
          @click="activeTab = 'code'"
        >
          <span class="inline-flex items-center gap-1.5">
            <span class="i-lucide-code-2 size-4" />
            Code
          </span>
        </button>
      </div>

      <!-- Preview panel -->
      <div v-show="activeTab === 'preview'">
        <SkeletonRenderer :layout="layout" />
      </div>

      <!-- Code panel -->
      <div v-show="activeTab === 'code'">
        <div class="overflow-hidden rounded-xl border border-surface-200 dark:border-surface-700">
          <div
            class="flex items-center justify-between border-b border-surface-200 bg-surface-50 px-4 py-2 dark:border-surface-700 dark:bg-surface-800"
          >
            <span class="text-xs font-medium text-surface-500 dark:text-surface-400">
              HTML / Vue Template
            </span>
            <button
              class="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-surface-500 transition-colors hover:bg-surface-200 hover:text-surface-700 dark:text-surface-400 dark:hover:bg-surface-700 dark:hover:text-surface-200"
              @click="copy(layout.code)"
            >
              <span v-if="copied" class="i-lucide-check size-3 text-green-500" />
              <span v-else class="i-lucide-copy size-3" />
              {{ copied ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <div class="overflow-x-auto bg-white p-4 text-sm leading-relaxed dark:bg-surface-950">
            <div v-if="hlLoading" class="text-surface-400">Loading...</div>
            <div v-else v-html="highlightedHtml" />
          </div>
        </div>
      </div>
    </div>

    <!-- Not found -->
    <div v-else class="flex min-h-[50vh] items-center justify-center">
      <div class="text-center">
        <h2 class="text-2xl font-bold text-surface-900 dark:text-white">Layout not found</h2>
        <p class="mt-2 text-surface-500 dark:text-surface-400">
          The requested skeleton layout doesn't exist.
        </p>
        <button
          class="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
          @click="router.push('/skeleton-layouts')"
        >
          <span class="i-lucide-arrow-left size-4" />
          Browse Layouts
        </button>
      </div>
    </div>
  </div>
</template>
