<script setup lang="ts">
import { computed, ref } from 'vue'
import { useClipboard } from '@/composables/useClipboard'

type ShapeMode = 'polygon' | 'inset' | 'circle'

const shape = ref<ShapeMode>('polygon')

const polygonTopLeft = ref(16)
const polygonTopRight = ref(100)
const polygonRightY = ref(24)
const polygonBottomRight = ref(84)
const polygonBottomLeft = ref(0)
const polygonLeftY = ref(76)

const insetTop = ref(10)
const insetRight = ref(12)
const insetBottom = ref(10)
const insetLeft = ref(12)
const insetRadius = ref(18)

const circleRadius = ref(42)
const circleX = ref(50)
const circleY = ref(50)
const previewTheme = ref<'light' | 'dark'>('dark')

const presets = [
  {
    name: 'Angled panel',
    mode: 'polygon' as const,
    apply() {
      shape.value = 'polygon'
      polygonTopLeft.value = 16
      polygonTopRight.value = 100
      polygonRightY.value = 18
      polygonBottomRight.value = 84
      polygonBottomLeft.value = 0
      polygonLeftY.value = 82
    }
  },
  {
    name: 'Ticket',
    mode: 'inset' as const,
    apply() {
      shape.value = 'inset'
      insetTop.value = 8
      insetRight.value = 8
      insetBottom.value = 8
      insetLeft.value = 8
      insetRadius.value = 28
    }
  },
  {
    name: 'Spotlight',
    mode: 'circle' as const,
    apply() {
      shape.value = 'circle'
      circleRadius.value = 38
      circleX.value = 68
      circleY.value = 36
    }
  }
]

const clipPathValue = computed(() => {
  if (shape.value === 'polygon') {
    return `polygon(${polygonTopLeft.value}% 0%, ${polygonTopRight.value}% 0%, 100% ${polygonRightY.value}%, ${polygonBottomRight.value}% 100%, ${polygonBottomLeft.value}% 100%, 0% ${polygonLeftY.value}%)`
  }

  if (shape.value === 'inset') {
    return `inset(${insetTop.value}% ${insetRight.value}% ${insetBottom.value}% ${insetLeft.value}% round ${insetRadius.value}px)`
  }

  return `circle(${circleRadius.value}% at ${circleX.value}% ${circleY.value}%)`
})

const cssSnippet = computed(() => `clip-path: ${clipPathValue.value};`)
const htmlSnippet = computed(
  () => `<div class="h-64 w-full bg-linear-to-br from-primary-500 via-teal-500 to-emerald-400" style="${cssSnippet.value}"></div>`
)

const previewCanvasClass = computed(() =>
  previewTheme.value === 'light'
    ? 'border-surface-200 bg-[linear-gradient(to_right,var(--color-surface-200)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface-200)_1px,transparent_1px)] bg-size-[2rem_2rem]'
    : 'border-surface-800 bg-[linear-gradient(to_right,var(--color-surface-800)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface-800)_1px,transparent_1px)] bg-size-[2rem_2rem]'
)

const { copied, copy } = useClipboard()
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-surface-950">
    <div class="mx-auto max-w-[1720px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div class="max-w-4xl">
        <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300">
          <span class="i-lucide-spline-pointer size-3.5" />
          Clip Path Builder
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">Shape sections without leaving the app</h1>
        <p class="mt-4 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Tune the geometry, preview the result, and copy production-ready CSS for hero edges, cards, masks, and decorative panels.
        </p>
      </div>

      <div class="mt-10 grid gap-8 xl:grid-cols-[380px_minmax(0,1fr)]">
        <aside class="space-y-6 rounded-3xl border border-surface-200 bg-surface-50 p-6 xl:sticky xl:top-24 xl:h-fit dark:border-surface-700 dark:bg-surface-900">
          <div>
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Presets</p>
            <div class="mt-3 grid gap-2 sm:grid-cols-3 xl:grid-cols-1">
              <button
                v-for="preset in presets"
                :key="preset.name"
                class="rounded-2xl border border-surface-200 bg-white px-4 py-3 text-left text-sm font-medium text-surface-700 transition hover:border-primary-300 hover:bg-primary-50 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-300 dark:hover:border-primary-700 dark:hover:bg-primary-950"
                @click="preset.apply()"
              >
                {{ preset.name }}
              </button>
            </div>
          </div>

          <div>
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Shape mode</p>
            <div class="mt-3 grid grid-cols-3 gap-2">
              <button
                v-for="mode in ['polygon', 'inset', 'circle']"
                :key="mode"
                :class="[
                  'rounded-2xl px-3 py-2 text-sm font-medium transition',
                  shape === mode
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-surface-600 hover:bg-surface-100 dark:bg-surface-950 dark:text-surface-300 dark:hover:bg-surface-800'
                ]"
                @click="shape = mode as ShapeMode"
              >
                {{ mode }}
              </button>
            </div>
          </div>

          <div>
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Preview canvas</p>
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

          <div v-if="shape === 'polygon'" class="space-y-3">
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Polygon points</p>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Top left: {{ polygonTopLeft }}%
              <input v-model="polygonTopLeft" type="range" min="0" max="40" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Top right: {{ polygonTopRight }}%
              <input v-model="polygonTopRight" type="range" min="60" max="100" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Right edge Y: {{ polygonRightY }}%
              <input v-model="polygonRightY" type="range" min="0" max="100" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Bottom right: {{ polygonBottomRight }}%
              <input v-model="polygonBottomRight" type="range" min="60" max="100" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Bottom left: {{ polygonBottomLeft }}%
              <input v-model="polygonBottomLeft" type="range" min="0" max="40" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Left edge Y: {{ polygonLeftY }}%
              <input v-model="polygonLeftY" type="range" min="0" max="100" class="mt-2 w-full" />
            </label>
          </div>

          <div v-else-if="shape === 'inset'" class="space-y-3">
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Inset controls</p>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Top: {{ insetTop }}%
              <input v-model="insetTop" type="range" min="0" max="35" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Right: {{ insetRight }}%
              <input v-model="insetRight" type="range" min="0" max="35" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Bottom: {{ insetBottom }}%
              <input v-model="insetBottom" type="range" min="0" max="35" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Left: {{ insetLeft }}%
              <input v-model="insetLeft" type="range" min="0" max="35" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Radius: {{ insetRadius }}px
              <input v-model="insetRadius" type="range" min="0" max="48" class="mt-2 w-full" />
            </label>
          </div>

          <div v-else class="space-y-3">
            <p class="text-sm font-semibold text-surface-900 dark:text-white">Circle controls</p>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Radius: {{ circleRadius }}%
              <input v-model="circleRadius" type="range" min="10" max="60" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Center X: {{ circleX }}%
              <input v-model="circleX" type="range" min="0" max="100" class="mt-2 w-full" />
            </label>
            <label class="block text-sm text-surface-500 dark:text-surface-400">Center Y: {{ circleY }}%
              <input v-model="circleY" type="range" min="0" max="100" class="mt-2 w-full" />
            </label>
          </div>
        </aside>

        <div class="space-y-6">
          <div class="overflow-hidden rounded-3xl border border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-900">
            <div class="border-b border-surface-200 px-5 py-3 dark:border-surface-700">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p class="text-sm font-semibold text-surface-900 dark:text-white">Live preview</p>
                  <p class="mt-1 text-xs text-surface-500 dark:text-surface-400">A large workspace so the clip path is readable while editing.</p>
                </div>
                <div class="rounded-full bg-surface-100 px-3 py-1 text-xs font-medium text-surface-500 dark:bg-surface-800 dark:text-surface-300">{{ shape }}</div>
              </div>
            </div>
            <div class="grid gap-6 p-6 2xl:grid-cols-[minmax(0,1fr)_360px]">
              <div :class="['rounded-[2rem] border p-6', previewCanvasClass]">
                <div class="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-surface-950/70">
                  <div
                    class="h-[30rem] w-full rounded-[1.5rem] bg-linear-to-br from-primary-500 via-teal-500 to-emerald-400 shadow-2xl shadow-primary-500/20"
                    :style="{ clipPath: clipPathValue }"
                  />
                </div>
              </div>
              <div class="rounded-3xl border border-surface-200 bg-white p-5 dark:border-surface-700 dark:bg-surface-950">
                <p class="text-sm font-semibold text-surface-900 dark:text-white">Current value</p>
                <code class="mt-3 block rounded-2xl bg-surface-950 p-4 text-xs leading-relaxed text-emerald-300 dark:bg-black">{{ clipPathValue }}</code>
                <div class="mt-4 grid gap-2">
                  <button class="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white hover:bg-primary-700" @click="copy(cssSnippet)">
                    <span class="i-lucide-clipboard size-4" />
                    {{ copied ? 'Copied' : 'Copy CSS' }}
                  </button>
                  <button class="inline-flex items-center justify-center gap-2 rounded-2xl border border-surface-200 px-4 py-3 text-sm font-semibold text-surface-700 hover:bg-surface-50 dark:border-surface-700 dark:text-surface-300 dark:hover:bg-surface-800" @click="copy(htmlSnippet)">
                    <span class="i-lucide-code-2 size-4" />
                    Copy HTML snippet
                  </button>
                </div>
                <div class="mt-5 rounded-2xl border border-surface-200 bg-surface-50 p-4 text-xs leading-6 text-surface-500 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-400">
                  Use this for hero diagonals, masked cards, angled media frames, and spotlight cutouts. Switch the canvas theme to check contrast before copying.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>