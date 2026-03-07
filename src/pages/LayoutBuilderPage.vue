<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useClipboard } from '@/composables/useClipboard'
import { useHighlighter } from '@/composables/useHighlighter'

interface BuilderRegion {
  id: string
  type: RegionType
  label: string
}

type RegionType =
  | 'header'
  | 'footer'
  | 'sidebar-left'
  | 'sidebar-right'
  | 'content'
  | 'banner'
  | 'two-column'
  | 'three-column'
  | 'four-column'

interface RegionOption {
  type: RegionType
  label: string
  icon: string
  description: string
}

interface LayoutPreset {
  name: string
  icon: string
  regions: { type: RegionType; label: string }[]
}

const regionOptions: RegionOption[] = [
  {
    type: 'banner',
    label: 'Banner',
    icon: 'i-lucide-megaphone',
    description: 'Top announcement strip'
  },
  { type: 'header', label: 'Header', icon: 'i-lucide-panel-top', description: 'Navigation bar' },
  {
    type: 'sidebar-left',
    label: 'Left Sidebar',
    icon: 'i-lucide-panel-left',
    description: 'Side navigation'
  },
  {
    type: 'sidebar-right',
    label: 'Right Sidebar',
    icon: 'i-lucide-panel-right',
    description: 'Side panel / aside'
  },
  { type: 'content', label: 'Content', icon: 'i-lucide-square', description: 'Main content area' },
  {
    type: 'two-column',
    label: 'Two Columns',
    icon: 'i-lucide-columns-2',
    description: 'Equal 2-col grid'
  },
  {
    type: 'three-column',
    label: 'Three Columns',
    icon: 'i-lucide-columns-3',
    description: 'Equal 3-col grid'
  },
  {
    type: 'four-column',
    label: 'Four Columns',
    icon: 'i-lucide-grid-2x2',
    description: 'Equal 4-col grid'
  },
  { type: 'footer', label: 'Footer', icon: 'i-lucide-panel-bottom', description: 'Page footer' }
]

const presets: LayoutPreset[] = [
  {
    name: 'Basic Page',
    icon: 'i-lucide-file-text',
    regions: [
      { type: 'header', label: 'Header' },
      { type: 'content', label: 'Content' },
      { type: 'footer', label: 'Footer' }
    ]
  },
  {
    name: 'Dashboard',
    icon: 'i-lucide-layout-dashboard',
    regions: [
      { type: 'header', label: 'Header' },
      { type: 'sidebar-left', label: 'Left Sidebar' },
      { type: 'content', label: 'Content' },
      { type: 'footer', label: 'Footer' }
    ]
  },
  {
    name: 'Holy Grail',
    icon: 'i-lucide-columns-3',
    regions: [
      { type: 'header', label: 'Header' },
      { type: 'sidebar-left', label: 'Left Sidebar' },
      { type: 'content', label: 'Content' },
      { type: 'sidebar-right', label: 'Right Sidebar' },
      { type: 'footer', label: 'Footer' }
    ]
  },
  {
    name: 'Landing Page',
    icon: 'i-lucide-rocket',
    regions: [
      { type: 'banner', label: 'Banner' },
      { type: 'header', label: 'Header' },
      { type: 'content', label: 'Content' },
      { type: 'three-column', label: 'Three Columns' },
      { type: 'content', label: 'Content' },
      { type: 'footer', label: 'Footer' }
    ]
  },
  {
    name: 'Blog Article',
    icon: 'i-lucide-book-open',
    regions: [
      { type: 'header', label: 'Header' },
      { type: 'content', label: 'Content' },
      { type: 'sidebar-right', label: 'Right Sidebar' },
      { type: 'footer', label: 'Footer' }
    ]
  },
  {
    name: 'E-Commerce',
    icon: 'i-lucide-shopping-cart',
    regions: [
      { type: 'banner', label: 'Banner' },
      { type: 'header', label: 'Header' },
      { type: 'sidebar-left', label: 'Left Sidebar' },
      { type: 'content', label: 'Content' },
      { type: 'four-column', label: 'Four Columns' },
      { type: 'footer', label: 'Footer' }
    ]
  }
]

const regions = ref<BuilderRegion[]>([
  { id: '1', type: 'header', label: 'Header' },
  { id: '2', type: 'content', label: 'Content' },
  { id: '3', type: 'footer', label: 'Footer' }
])

let nextId = 4

// Undo stack
const undoStack = ref<string[]>([])
function snapshot() {
  undoStack.value.push(JSON.stringify(regions.value))
  if (undoStack.value.length > 30) undoStack.value.shift()
}
function undo() {
  const prev = undoStack.value.pop()
  if (prev) regions.value = JSON.parse(prev)
}

function addRegion(type: RegionType) {
  snapshot()
  const option = regionOptions.find((o) => o.type === type)!
  regions.value.push({
    id: String(nextId++),
    type,
    label: option.label
  })
}

function removeRegion(id: string) {
  snapshot()
  regions.value = regions.value.filter((r) => r.id !== id)
}

function moveUp(index: number) {
  if (index <= 0) return
  snapshot()
  const arr = [...regions.value]
  ;[arr[index - 1], arr[index]] = [arr[index], arr[index - 1]]
  regions.value = arr
}

function moveDown(index: number) {
  if (index >= regions.value.length - 1) return
  snapshot()
  const arr = [...regions.value]
  ;[arr[index], arr[index + 1]] = [arr[index + 1], arr[index]]
  regions.value = arr
}

function clearAll() {
  snapshot()
  regions.value = []
}

function loadPreset(preset: LayoutPreset) {
  snapshot()
  regions.value = preset.regions.map((r, i) => ({
    id: String(nextId++),
    type: r.type,
    label: r.label
  }))
}

// Preview size toggle
const previewSize = ref<'desktop' | 'tablet' | 'mobile'>('desktop')
const previewMaxWidth: Record<string, string> = {
  desktop: 'max-w-full',
  tablet: 'max-w-md',
  mobile: 'max-w-[320px]'
}

// Skeleton preview class mapping
const previewClass: Record<RegionType, string> = {
  banner: 'rounded skeleton-pattern-subtle h-6 w-full',
  header: 'rounded skeleton-pattern-accent h-10 w-full',
  footer: 'rounded skeleton-pattern-accent h-10 w-full',
  'sidebar-left': 'rounded skeleton-pattern-accent w-40 shrink-0 h-full hidden sm:block',
  'sidebar-right': 'rounded skeleton-pattern-accent w-40 shrink-0 h-full hidden sm:block',
  content: 'rounded skeleton-pattern flex-1 h-full min-h-[120px]',
  'two-column': '',
  'three-column': '',
  'four-column': ''
}

// Check if a row of adjacent items should be flex (sidebar + content combos)
const flexTypes = new Set<RegionType>(['sidebar-left', 'sidebar-right', 'content'])
const isFlexType = (t: RegionType) => flexTypes.has(t)

// Group regions into rows for preview rendering
const previewRows = computed(() => {
  const rows: BuilderRegion[][] = []
  let currentRow: BuilderRegion[] = []

  for (const region of regions.value) {
    if (isFlexType(region.type)) {
      currentRow.push(region)
    } else {
      if (currentRow.length > 0) {
        rows.push(currentRow)
        currentRow = []
      }
      rows.push([region])
    }
  }
  if (currentRow.length > 0) rows.push(currentRow)
  return rows
})

// Code generation
const generatedCode = computed(() => {
  const lines: string[] = ['<div class="flex min-h-screen flex-col">']

  const rows = previewRows.value
  for (const row of rows) {
    if (row.length === 1) {
      const r = row[0]
      lines.push(regionToHtml(r))
    } else {
      // Flex row (sidebar + content combos)
      lines.push('  <div class="flex flex-1 flex-col md:flex-row">')
      for (const r of row) {
        lines.push('  ' + regionToHtml(r))
      }
      lines.push('  </div>')
    }
  }

  lines.push('</div>')
  return lines.join('\n')
})

function regionToHtml(r: BuilderRegion): string {
  switch (r.type) {
    case 'banner':
      return `  <div class="bg-primary-600 px-4 py-2 text-center text-sm text-white">
    🎉 Announcement banner — <a href="#" class="underline">Learn more</a>
  </div>`
    case 'header':
      return `  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold text-gray-900 dark:text-white">Logo</a>
      <nav class="hidden gap-6 md:flex">
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Home</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">About</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Contact</a>
      </nav>
      <button class="text-gray-700 dark:text-gray-200 md:hidden">☰</button>
    </div>
  </header>`
    case 'footer':
      return `  <footer class="border-t border-gray-200 bg-white px-6 py-6 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <p class="text-sm text-gray-500 dark:text-gray-400">© 2026 Your Company</p>
      <nav class="flex gap-4">
        <a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Privacy</a>
        <a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Terms</a>
      </nav>
    </div>
  </footer>`
    case 'sidebar-left':
      return `    <aside class="hidden w-64 border-r border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 md:block">
      <nav class="space-y-1">
        <a href="#" class="block rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-900 dark:bg-gray-800 dark:text-white">Dashboard</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800">Settings</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800">Profile</a>
      </nav>
    </aside>`
    case 'sidebar-right':
      return `    <aside class="hidden w-64 border-l border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 md:block">
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Sidebar</h3>
      <div class="mt-4 space-y-3">
        <div class="h-20 rounded bg-gray-100 dark:bg-gray-800"></div>
        <div class="h-20 rounded bg-gray-100 dark:bg-gray-800"></div>
      </div>
    </aside>`
    case 'content':
      return `    <main class="flex-1 p-6">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Content Area</h1>
      <p class="mt-2 text-gray-600 dark:text-gray-400">Your main content goes here.</p>
    </main>`
    case 'two-column':
      return `  <div class="mx-auto grid max-w-7xl gap-6 px-6 py-8 md:grid-cols-2">
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 1</div>
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 2</div>
  </div>`
    case 'three-column':
      return `  <div class="mx-auto grid max-w-7xl gap-6 px-6 py-8 md:grid-cols-3">
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 1</div>
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 2</div>
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 3</div>
  </div>`
    case 'four-column':
      return `  <div class="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 1</div>
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 2</div>
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 3</div>
    <div class="rounded-lg border border-gray-200 bg-white p-6 text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">Column 4</div>
  </div>`
    default:
      return ''
  }
}

const { copied, copy } = useClipboard()
const { html: highlightedHtml, loading: hlLoading, highlight } = useHighlighter()
const showCode = ref(false)

watch(
  [generatedCode, showCode],
  ([code, codeVisible]) => {
    if (codeVisible) highlight(code)
  },
  { immediate: true }
)
</script>

<template>
  <div class="bg-white dark:bg-surface-950">
    <div class="mx-auto max-w-430 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <!-- Page header -->
      <div class="mb-10">
        <div
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300"
        >
          <span class="i-lucide-hammer size-3.5" />
          Layout Builder
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">
          Build Your Layout
        </h1>
        <p class="mt-3 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Compose a page layout by adding and reordering building blocks. Start from a preset or
          build from scratch.
        </p>
      </div>

      <!-- Presets -->
      <div class="mb-8">
        <h2 class="mb-3 text-sm font-semibold text-surface-900 dark:text-white">
          <span class="i-lucide-layout-template mr-1 inline-block size-3.5 align-[-2px]" />
          Start from a Preset
        </h2>
        <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <button
            v-for="preset in presets"
            :key="preset.name"
            class="flex flex-col items-center gap-2 rounded-xl border border-surface-200 bg-surface-50 p-4 text-center transition-all hover:border-primary-300 hover:bg-primary-50 hover:shadow-sm dark:border-surface-700 dark:bg-surface-800/50 dark:hover:border-primary-700 dark:hover:bg-primary-950"
            @click="loadPreset(preset)"
          >
            <span :class="[preset.icon, 'size-5 text-primary-500 dark:text-primary-400']" />
            <span class="text-xs font-medium text-surface-700 dark:text-surface-300">{{
              preset.name
            }}</span>
          </button>
        </div>
      </div>

      <div class="grid gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
        <!-- Left panel: region palette + current stack -->
        <div class="xl:sticky xl:top-24 xl:h-fit">
          <!-- Add regions -->
          <h2 class="mb-3 text-sm font-semibold text-surface-900 dark:text-white">Add Regions</h2>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
            <button
              v-for="option in regionOptions"
              :key="option.type"
              class="flex items-center gap-2 rounded-lg border border-surface-200 bg-white px-3 py-2.5 text-left text-sm transition-colors hover:border-primary-300 hover:bg-primary-50 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-primary-700 dark:hover:bg-primary-950"
              @click="addRegion(option.type)"
            >
              <span :class="[option.icon, 'size-4 shrink-0 text-primary-500']" />
              <div class="min-w-0">
                <div class="truncate font-medium text-surface-900 dark:text-white">
                  {{ option.label }}
                </div>
                <div class="hidden truncate text-xs text-surface-400 sm:block">
                  {{ option.description }}
                </div>
              </div>
            </button>
          </div>

          <!-- Current stack -->
          <div class="mb-3 mt-8 flex items-center justify-between">
            <h2 class="text-sm font-semibold text-surface-900 dark:text-white">
              Layout Stack
              <span class="ml-1 text-xs font-normal text-surface-400">({{ regions.length }})</span>
            </h2>
            <div class="flex items-center gap-1">
              <button
                :disabled="undoStack.length === 0"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-surface-500 transition-colors hover:bg-surface-100 hover:text-surface-700 disabled:opacity-40 dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-white"
                @click="undo"
              >
                <span class="i-lucide-undo-2 size-3" />
                Undo
              </button>
              <button
                :disabled="regions.length === 0"
                class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-500 transition-colors hover:bg-red-50 disabled:opacity-40 dark:text-red-400 dark:hover:bg-red-950"
                @click="clearAll"
              >
                <span class="i-lucide-trash size-3" />
                Clear
              </button>
            </div>
          </div>
          <div class="space-y-2">
            <div
              v-for="(region, index) in regions"
              :key="region.id"
              class="group flex items-center gap-2 rounded-lg border border-surface-200 bg-white px-3 py-2 transition-colors hover:border-surface-300 dark:border-surface-700 dark:bg-surface-800 dark:hover:border-surface-600"
            >
              <span class="i-lucide-grip-vertical size-4 text-surface-300 dark:text-surface-600" />
              <span
                :class="[
                  regionOptions.find((o) => o.type === region.type)?.icon,
                  'size-3.5 text-primary-500 dark:text-primary-400'
                ]"
              />
              <span class="flex-1 text-sm font-medium text-surface-700 dark:text-surface-200">
                {{ region.label }}
              </span>
              <button
                class="rounded p-1 text-surface-400 opacity-0 transition-all hover:bg-surface-100 hover:text-surface-700 group-hover:opacity-100 dark:hover:bg-surface-700 dark:hover:text-white"
                :disabled="index === 0"
                @click="moveUp(index)"
              >
                <span class="i-lucide-chevron-up size-3.5" />
              </button>
              <button
                class="rounded p-1 text-surface-400 opacity-0 transition-all hover:bg-surface-100 hover:text-surface-700 group-hover:opacity-100 dark:hover:bg-surface-700 dark:hover:text-white"
                :disabled="index === regions.length - 1"
                @click="moveDown(index)"
              >
                <span class="i-lucide-chevron-down size-3.5" />
              </button>
              <button
                class="rounded p-1 text-surface-400 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:hover:bg-red-950 dark:hover:text-red-400"
                @click="removeRegion(region.id)"
              >
                <span class="i-lucide-x size-3.5" />
              </button>
            </div>
          </div>

          <div
            v-if="regions.length === 0"
            class="mt-2 rounded-xl border-2 border-dashed border-surface-200 px-4 py-10 text-center dark:border-surface-700"
          >
            <span class="i-lucide-layout-template size-8 text-surface-300 dark:text-surface-600" />
            <p class="mt-3 text-sm font-medium text-surface-500 dark:text-surface-400">
              No regions yet
            </p>
            <p class="mt-1 text-xs text-surface-400 dark:text-surface-500">
              Add regions or pick a preset to get started
            </p>
          </div>
        </div>

        <!-- Right panel: live preview + code -->
        <div>
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-semibold text-surface-900 dark:text-white">Live Preview</h2>
            <div class="flex items-center gap-1">
              <!-- Responsive preview toggles -->
              <div
                class="mr-2 hidden items-center gap-0.5 rounded-lg bg-surface-100 p-0.5 sm:flex dark:bg-surface-800"
              >
                <button
                  :class="[
                    'rounded-md p-1.5 transition-colors',
                    previewSize === 'desktop'
                      ? 'bg-white shadow-sm dark:bg-surface-700'
                      : 'text-surface-400 hover:text-surface-600 dark:hover:text-surface-300'
                  ]"
                  @click="previewSize = 'desktop'"
                  title="Desktop"
                >
                  <span class="i-lucide-monitor size-3.5" />
                </button>
                <button
                  :class="[
                    'rounded-md p-1.5 transition-colors',
                    previewSize === 'tablet'
                      ? 'bg-white shadow-sm dark:bg-surface-700'
                      : 'text-surface-400 hover:text-surface-600 dark:hover:text-surface-300'
                  ]"
                  @click="previewSize = 'tablet'"
                  title="Tablet"
                >
                  <span class="i-lucide-tablet size-3.5" />
                </button>
                <button
                  :class="[
                    'rounded-md p-1.5 transition-colors',
                    previewSize === 'mobile'
                      ? 'bg-white shadow-sm dark:bg-surface-700'
                      : 'text-surface-400 hover:text-surface-600 dark:hover:text-surface-300'
                  ]"
                  @click="previewSize = 'mobile'"
                  title="Mobile"
                >
                  <span class="i-lucide-smartphone size-3.5" />
                </button>
              </div>
              <button
                :class="[
                  'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                  showCode
                    ? 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-300'
                    : 'bg-primary-600 text-white'
                ]"
                @click="showCode = false"
              >
                <span class="i-lucide-eye size-3.5" />
                Preview
              </button>
              <button
                :class="[
                  'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                  showCode
                    ? 'bg-primary-600 text-white'
                    : 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-300'
                ]"
                @click="showCode = true"
              >
                <span class="i-lucide-code-2 size-3.5" />
                Code
              </button>
              <button
                class="inline-flex items-center gap-1.5 rounded-lg border border-surface-200 bg-white px-3 py-1.5 text-xs font-medium text-surface-600 transition-colors hover:bg-surface-50 dark:border-surface-600 dark:bg-surface-700 dark:text-surface-300 dark:hover:bg-surface-600"
                @click="copy(generatedCode)"
              >
                <span v-if="copied" class="i-lucide-check size-3.5 text-green-500" />
                <span v-else class="i-lucide-clipboard size-3.5" />
                {{ copied ? 'Copied!' : 'Copy' }}
              </button>
            </div>
          </div>

          <!-- Preview skeleton -->
          <div
            v-show="!showCode"
            class="mt-4 flex justify-center overflow-hidden rounded-xl border border-surface-200 bg-surface-50 p-4 dark:border-surface-700 dark:bg-black"
          >
            <div
              :class="[
                'w-full rounded-2xl border border-surface-200 bg-white p-5 transition-all duration-300 dark:border-surface-800 dark:bg-surface-900',
                previewMaxWidth[previewSize]
              ]"
            >
              <div v-if="regions.length" class="flex flex-col gap-3">
                <template v-for="(row, rowIndex) in previewRows" :key="rowIndex">
                  <!-- Single-region row -->
                  <template v-if="row.length === 1">
                    <div
                      v-if="row[0].type === 'two-column'"
                      class="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      <div class="rounded skeleton-pattern h-24" />
                      <div class="rounded skeleton-pattern h-24" />
                    </div>
                    <div
                      v-else-if="row[0].type === 'three-column'"
                      class="grid grid-cols-1 gap-3 sm:grid-cols-3"
                    >
                      <div class="rounded skeleton-pattern h-24" />
                      <div class="rounded skeleton-pattern h-24" />
                      <div class="rounded skeleton-pattern h-24" />
                    </div>
                    <div
                      v-else-if="row[0].type === 'four-column'"
                      class="grid grid-cols-2 gap-3 sm:grid-cols-4"
                    >
                      <div class="rounded skeleton-pattern h-24" />
                      <div class="rounded skeleton-pattern h-24" />
                      <div class="rounded skeleton-pattern h-24" />
                      <div class="rounded skeleton-pattern h-24" />
                    </div>
                    <div v-else :class="previewClass[row[0].type]" />
                  </template>
                  <!-- Multi-region flex row (sidebars + content) -->
                  <div v-else class="flex min-h-44 gap-3">
                    <div v-for="item in row" :key="item.id" :class="previewClass[item.type]" />
                  </div>
                </template>
              </div>
              <div v-else class="flex h-48 items-center justify-center text-sm text-surface-400">
                Add regions to see a preview
              </div>
            </div>
          </div>

          <!-- Code output -->
          <div
            v-show="showCode"
            class="mt-4 overflow-hidden rounded-xl border border-surface-200 dark:border-surface-700"
          >
            <div
              class="border-b border-surface-200 bg-surface-50 px-4 py-2.5 dark:border-surface-700 dark:bg-surface-800"
            >
              <span class="text-xs font-medium text-surface-500 dark:text-surface-400">
                HTML / Vue Template
              </span>
            </div>
            <div class="overflow-x-auto bg-white p-4 text-sm leading-relaxed dark:bg-surface-950">
              <div v-if="hlLoading" class="text-surface-400">Loading...</div>
              <div v-else v-html="highlightedHtml" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
