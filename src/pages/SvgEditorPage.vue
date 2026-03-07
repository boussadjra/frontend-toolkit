<script setup lang="ts">
import { computed, ref } from 'vue'
import { useClipboard } from '@/composables/useClipboard'

const presets = [
  {
    name: 'Orbital badge',
    value: `<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="200" height="200" rx="48" fill="#0F172A"/>
  <circle cx="120" cy="120" r="54" fill="#14B8A6" fill-opacity="0.18"/>
  <path d="M62 140C92 90 150 70 184 96" stroke="#5EEAD4" stroke-width="14" stroke-linecap="round"/>
  <path d="M68 164C96 130 148 116 178 130" stroke="#14B8A6" stroke-width="12" stroke-linecap="round"/>
  <circle cx="86" cy="86" r="10" fill="#F8FAFC"/>
</svg>`
  },
  {
    name: 'Stacked waves',
    value: `<svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="220" rx="32" fill="#F8FAFC"/>
  <path d="M24 164C64 128 110 126 148 152C186 178 236 182 296 126" stroke="#0F766E" stroke-width="18" stroke-linecap="round"/>
  <path d="M24 124C70 88 110 88 152 112C198 138 244 138 296 96" stroke="#14B8A6" stroke-width="18" stroke-linecap="round"/>
  <path d="M24 84C64 54 112 52 156 74C198 96 242 96 296 58" stroke="#5EEAD4" stroke-width="18" stroke-linecap="round"/>
</svg>`
  }
]

const svgMarkup = ref(presets[0].value)
const previewTheme = ref<'light' | 'dark'>('light')

function resetToPreset(index = 0) {
  svgMarkup.value = presets[index].value
}

const parsedSvg = computed(() => {
  if (typeof DOMParser === 'undefined') {
    return { valid: true, value: svgMarkup.value, error: '' }
  }

  const parser = new DOMParser()
  const doc = parser.parseFromString(svgMarkup.value, 'image/svg+xml')
  const errorNode = doc.querySelector('parsererror')

  if (errorNode) {
    return { valid: false, value: '', error: errorNode.textContent ?? 'Invalid SVG markup.' }
  }

  const svg = doc.documentElement
  if (svg.tagName.toLowerCase() !== 'svg') {
    return { valid: false, value: '', error: 'Markup must contain a root <svg> element.' }
  }

  if (!svg.getAttribute('viewBox')) {
    svg.setAttribute('viewBox', '0 0 240 240')
  }
  svg.setAttribute('width', '100%')
  svg.setAttribute('height', '100%')
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
  svg.setAttribute('role', 'img')
  svg.setAttribute('focusable', 'false')

  return { valid: true, value: svg.outerHTML, error: '' }
})

const previewSvgUrl = computed(() => {
  if (!parsedSvg.value.valid) return ''

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(parsedSvg.value.value)}`
})

const canvasClass = computed(() =>
  previewTheme.value === 'light'
    ? 'bg-white border-surface-200'
    : 'bg-surface-950 border-surface-800'
)

const { copied, copy } = useClipboard()
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-surface-950">
    <div class="mx-auto max-w-[1780px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div class="max-w-4xl">
        <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300">
          <span class="i-lucide-file-image size-3.5" />
          SVG Editor
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">Edit and validate SVG inline</h1>
        <p class="mt-4 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Load a preset, tweak the markup, and instantly preview the result against both themes before pasting it into your components.
        </p>
      </div>

      <div class="mt-10 grid gap-8 xl:grid-cols-[340px_minmax(0,1fr)]">
        <aside class="space-y-6 rounded-3xl border border-surface-200 bg-surface-50 p-6 xl:sticky xl:top-24 xl:h-fit dark:border-surface-700 dark:bg-surface-900">
          <div>
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Starter presets</p>
            <div class="mt-3 grid gap-2">
              <button
                v-for="preset in presets"
                :key="preset.name"
                class="rounded-2xl border border-surface-200 bg-white px-4 py-3 text-left text-sm font-medium text-surface-700 transition hover:border-primary-300 hover:bg-primary-50 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-300 dark:hover:border-primary-700 dark:hover:bg-primary-950"
                @click="svgMarkup = preset.value"
              >
                {{ preset.name }}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button class="inline-flex items-center justify-center gap-2 rounded-2xl border border-surface-200 px-4 py-3 text-sm font-medium text-surface-700 hover:bg-surface-100 dark:border-surface-700 dark:text-surface-300 dark:hover:bg-surface-800" @click="resetToPreset()">
              <span class="i-lucide-rotate-ccw size-4" />
              Reset
            </button>
            <button class="inline-flex items-center justify-center gap-2 rounded-2xl border border-surface-200 px-4 py-3 text-sm font-medium text-surface-700 hover:bg-surface-100 dark:border-surface-700 dark:text-surface-300 dark:hover:bg-surface-800" @click="svgMarkup = ''">
              <span class="i-lucide-eraser size-4" />
              Clear
            </button>
          </div>

          <div>
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Canvas</p>
            <div class="mt-3 grid grid-cols-2 gap-2">
              <button
                :class="[
                  'rounded-2xl px-3 py-2 text-sm font-medium transition',
                  previewTheme === 'light'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-surface-600 hover:bg-surface-100 dark:bg-surface-950 dark:text-surface-300 dark:hover:bg-surface-800'
                ]"
                @click="previewTheme = 'light'"
              >
                Light
              </button>
              <button
                :class="[
                  'rounded-2xl px-3 py-2 text-sm font-medium transition',
                  previewTheme === 'dark'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-surface-600 hover:bg-surface-100 dark:bg-surface-950 dark:text-surface-300 dark:hover:bg-surface-800'
                ]"
                @click="previewTheme = 'dark'"
              >
                Dark
              </button>
            </div>
          </div>

          <div class="rounded-2xl border border-surface-200 bg-white p-4 dark:border-surface-700 dark:bg-surface-950">
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Validation</p>
            <p
              :class="[
                'mt-3 text-sm leading-relaxed',
                parsedSvg.valid ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              ]"
            >
              {{ parsedSvg.valid ? 'SVG is valid and ready to preview.' : parsedSvg.error }}
            </p>
          </div>
        </aside>

        <div class="space-y-6">
          <div class="overflow-hidden rounded-3xl border border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-900">
            <div class="flex items-center justify-between border-b border-surface-200 px-5 py-3 dark:border-surface-700">
              <div>
                <p class="text-sm font-semibold text-surface-900 dark:text-white">Live preview</p>
                <p class="mt-1 text-xs text-surface-500 dark:text-surface-400">Uses a data URL preview so valid SVG renders consistently while you edit.</p>
              </div>
              <button class="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700" @click="copy(svgMarkup)">
                <span class="i-lucide-clipboard size-4" />
                {{ copied ? 'Copied' : 'Copy SVG' }}
              </button>
            </div>
            <div class="grid gap-6 p-6 2xl:grid-cols-[minmax(0,1fr)_420px]">
              <div :class="['flex min-h-[34rem] items-center justify-center rounded-3xl border p-10 transition-colors', canvasClass]">
                <img v-if="parsedSvg.valid" :src="previewSvgUrl" alt="SVG preview" class="max-h-[28rem] max-w-full object-contain" />
                <div v-else class="text-sm text-surface-500 dark:text-surface-400">Fix the SVG markup to render a preview.</div>
              </div>
              <div class="rounded-3xl border border-surface-200 bg-white p-5 dark:border-surface-700 dark:bg-surface-950">
                <p class="text-sm font-semibold text-surface-900 dark:text-white">Editor tips</p>
                <div class="mt-4 space-y-3 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
                  <p>Use the preset buttons as a starting point, then tweak fills, strokes, and viewBox values.</p>
                  <p>Dark canvas is useful for icons and badges used on dark surfaces. Light canvas catches washed-out strokes early.</p>
                  <p>If the preview disappears, the validation card on the left will show the parser error.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="overflow-hidden rounded-3xl border border-surface-200 dark:border-surface-700">
            <div class="border-b border-surface-200 bg-surface-50 px-5 py-3 dark:border-surface-700 dark:bg-surface-900">
              <div class="flex items-center justify-between gap-3">
                <p class="text-sm font-semibold text-surface-900 dark:text-white">SVG markup</p>
                <span class="rounded-full bg-surface-100 px-3 py-1 text-xs font-medium text-surface-500 dark:bg-surface-800 dark:text-surface-300">{{ parsedSvg.valid ? 'Valid' : 'Invalid' }}</span>
              </div>
            </div>
            <textarea
              v-model="svgMarkup"
              spellcheck="false"
              class="min-h-[32rem] w-full resize-y border-0 bg-surface-950 p-5 font-mono text-sm leading-6 text-emerald-300 outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>