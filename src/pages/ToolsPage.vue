<script setup lang="ts">
const tools = [
  {
    title: 'Clip Path Builder',
    description: 'Craft inset, circle, and polygon shapes with a live preview and copyable CSS output.',
    to: '/tools/clip-path-builder',
    icon: 'i-lucide-spline-pointer',
    accent: 'from-primary-500 to-emerald-400'
  },
  {
    title: 'SVG Editor',
    description: 'Edit raw SVG, validate markup in real time, and preview it on dark or light canvases.',
    to: '/tools/svg-editor',
    icon: 'i-lucide-file-image',
    accent: 'from-sky-500 to-cyan-400'
  }
]
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-surface-950">
    <div class="mx-auto max-w-[1680px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div class="max-w-4xl">
        <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300">
          <span class="i-lucide-wand-sparkles size-3.5" />
          Design Tools
        </div>
        <h1 class="text-3xl font-bold text-surface-900 sm:text-4xl dark:text-white">Build the supporting visuals too</h1>
        <p class="mt-4 max-w-2xl text-lg text-surface-600 dark:text-surface-400">
          Beyond blocks and layouts, Frontend Toolkit now includes lightweight generators for shape work and SVG iteration so you can stay inside one workflow.
        </p>
      </div>

      <div class="mt-12 grid gap-8 xl:grid-cols-2">
        <RouterLink
          v-for="tool in tools"
          :key="tool.to"
          :to="tool.to"
          class="group relative overflow-hidden rounded-[2rem] border border-surface-200 bg-surface-50 p-8 transition-all hover:border-primary-200 hover:bg-white hover:shadow-2xl hover:shadow-primary-500/5 dark:border-surface-700 dark:bg-surface-900 dark:hover:border-primary-800 dark:hover:bg-surface-800"
        >
          <div :class="['absolute inset-x-0 top-0 h-1 bg-linear-to-r', tool.accent]" />
          <div class="flex items-start justify-between gap-4">
            <div>
              <div class="inline-flex rounded-2xl bg-primary-100 p-3 text-primary-600 dark:bg-primary-900/40 dark:text-primary-400">
                <span :class="[tool.icon, 'size-5']" />
              </div>
              <h2 class="mt-5 text-2xl font-semibold text-surface-900 dark:text-white">{{ tool.title }}</h2>
              <p class="mt-3 max-w-lg text-sm leading-relaxed text-surface-500 dark:text-surface-400">{{ tool.description }}</p>
            </div>
            <span class="i-lucide-arrow-up-right size-5 text-surface-300 transition-colors group-hover:text-primary-500 dark:text-surface-600 dark:group-hover:text-primary-400" />
          </div>

          <div class="mt-8 rounded-[1.75rem] border border-surface-200 bg-white p-5 dark:border-surface-700 dark:bg-surface-950">
            <div v-if="tool.to.includes('clip-path')" class="grid min-h-[360px] gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div class="rounded-[1.5rem] border border-surface-200 bg-[linear-gradient(to_right,var(--color-surface-200)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface-200)_1px,transparent_1px)] bg-size-[2rem_2rem] p-6 dark:border-surface-800 dark:bg-[linear-gradient(to_right,var(--color-surface-800)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-surface-800)_1px,transparent_1px)]">
                <div class="flex h-full items-center justify-center rounded-[1.5rem] border border-dashed border-primary-200 bg-linear-to-br from-white to-primary-50 p-6 dark:border-primary-900 dark:from-surface-900 dark:to-surface-950">
                  <div class="h-56 w-full max-w-md bg-linear-to-br from-primary-500 via-teal-500 to-emerald-400 shadow-2xl shadow-primary-500/20 [clip-path:polygon(10%_0%,100%_0%,88%_100%,0%_100%)]" />
                </div>
              </div>
              <div class="space-y-4 rounded-[1.5rem] bg-surface-950 p-5 text-emerald-300 dark:bg-black">
                <div class="h-2.5 w-20 rounded bg-surface-700" />
                <div class="rounded-2xl border border-white/10 p-4 text-xs leading-6">clip-path: polygon(10% 0%, 100% 0%, 88% 100%, 0% 100%);</div>
                <div class="grid grid-cols-2 gap-3">
                  <div class="rounded-2xl bg-surface-900 p-4 dark:bg-surface-950">
                    <div class="h-3 w-16 rounded bg-surface-700" />
                    <div class="mt-3 h-10 rounded bg-surface-800" />
                  </div>
                  <div class="rounded-2xl bg-surface-900 p-4 dark:bg-surface-950">
                    <div class="h-3 w-12 rounded bg-surface-700" />
                    <div class="mt-3 h-10 rounded bg-surface-800" />
                  </div>
                </div>
              </div>
            </div>

            <div v-else class="grid min-h-[360px] gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div class="rounded-[1.5rem] border border-surface-200 bg-surface-50 p-6 dark:border-surface-800 dark:bg-black">
                <div class="flex h-full items-center justify-center rounded-[1.5rem] border border-dashed border-surface-300 bg-white p-6 dark:border-surface-700 dark:bg-surface-950">
                  <svg viewBox="0 0 240 240" class="h-56 w-56 max-w-full">
                    <rect x="20" y="20" width="200" height="200" rx="48" fill="#0F172A" />
                    <circle cx="120" cy="120" r="54" fill="#14B8A6" fill-opacity="0.18" />
                    <path d="M62 140C92 90 150 70 184 96" stroke="#5EEAD4" stroke-width="14" stroke-linecap="round" />
                    <path d="M68 164C96 130 148 116 178 130" stroke="#14B8A6" stroke-width="12" stroke-linecap="round" />
                    <circle cx="86" cy="86" r="10" fill="#F8FAFC" />
                  </svg>
                </div>
              </div>
              <div class="rounded-[1.5rem] bg-surface-950 p-5 text-emerald-300 dark:bg-black">
                <div class="h-2.5 w-20 rounded bg-surface-700" />
                <div class="mt-4 space-y-2 text-xs leading-6">
                  <div class="rounded-xl border border-white/10 p-3">&lt;svg viewBox=&quot;0 0 240 240&quot; ...&gt;</div>
                  <div class="rounded-xl border border-white/10 p-3">&lt;rect ... /&gt;</div>
                  <div class="rounded-xl border border-white/10 p-3">&lt;path ... /&gt;</div>
                  <div class="rounded-xl border border-white/10 p-3">&lt;/svg&gt;</div>
                </div>
              </div>
            </div>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>