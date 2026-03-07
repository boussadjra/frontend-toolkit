<script setup lang="ts">
interface TeamMember {
  name: string
  role: string
  bio: string
}

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    members?: TeamMember[]
  }>(),
  {
    title: 'Meet the team behind the release',
    subtitle: 'A balanced people section for startups, agencies, and product teams.',
    members: () => [
      {
        name: 'Nadia Brooks',
        role: 'Product Design Lead',
        bio: 'Shapes design systems, interaction models, and the visual language across the platform.'
      },
      {
        name: 'Evan Carter',
        role: 'Frontend Engineer',
        bio: 'Turns rough ideas into resilient interfaces with strong accessibility and performance.'
      },
      {
        name: 'Lina Patel',
        role: 'Developer Experience',
        bio: 'Owns docs, starter kits, and internal tooling so teams can move without friction.'
      }
    ]
  }
)
</script>

<template>
  <section class="bg-surface-50 py-20 sm:py-28 dark:bg-surface-900">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl dark:text-white">
          {{ title }}
        </h2>
        <p class="mt-4 text-lg text-surface-600 dark:text-surface-400">
          {{ subtitle }}
        </p>
      </div>

      <div class="mt-14 grid gap-6 lg:grid-cols-3">
        <article
          v-for="member in members"
          :key="member.name"
          class="rounded-3xl border border-surface-200 bg-white p-6 shadow-sm dark:border-surface-700 dark:bg-surface-950"
        >
          <div class="flex items-center gap-4">
            <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary-500 to-emerald-400 text-base font-bold text-white">
              {{ member.name.split(' ').map((part) => part[0]).join('') }}
            </div>
            <div>
              <h3 class="text-lg font-semibold text-surface-900 dark:text-white">{{ member.name }}</h3>
              <p class="text-sm text-primary-600 dark:text-primary-400">{{ member.role }}</p>
            </div>
          </div>
          <p class="mt-5 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
            {{ member.bio }}
          </p>
          <div class="mt-6 flex gap-2">
            <button class="inline-flex items-center gap-2 rounded-xl border border-surface-200 px-3 py-2 text-xs font-medium text-surface-700 hover:bg-surface-50 dark:border-surface-700 dark:text-surface-300 dark:hover:bg-surface-800">
              <span class="i-lucide-linkedin size-3.5" />
              Profile
            </button>
            <button class="inline-flex items-center gap-2 rounded-xl border border-surface-200 px-3 py-2 text-xs font-medium text-surface-700 hover:bg-surface-50 dark:border-surface-700 dark:text-surface-300 dark:hover:bg-surface-800">
              <span class="i-lucide-mail size-3.5" />
              Contact
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>