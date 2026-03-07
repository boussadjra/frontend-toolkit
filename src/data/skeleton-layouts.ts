export interface SkeletonLayout {
  id: string
  title: string
  description: string
  category: SkeletonCategory
  tags: string[]
  /** Tailwind classes for the skeleton container */
  containerClass: string
  /** Array of placeholder regions that make up the layout */
  regions: SkeletonRegion[]
  /** Raw HTML/Vue template code the user can copy */
  code: string
}

export interface SkeletonRegion {
  /** Tailwind classes for position, size, and pattern */
  class: string
  label?: string
}

export type SkeletonCategory =
  | 'header'
  | 'sidebar'
  | 'content'
  | 'footer'
  | 'holy-grail'
  | 'grid'
  | 'dashboard'
  | 'auth'
  | 'landing'
  | 'blog'
  | 'ecommerce'

export const categories: { id: SkeletonCategory; label: string; icon: string }[] = [
  { id: 'header', label: 'Headers', icon: 'i-lucide-panel-top' },
  { id: 'sidebar', label: 'Sidebars', icon: 'i-lucide-panel-left' },
  { id: 'content', label: 'Content', icon: 'i-lucide-layout-template' },
  { id: 'footer', label: 'Footers', icon: 'i-lucide-panel-bottom' },
  { id: 'holy-grail', label: 'Holy Grail', icon: 'i-lucide-columns-3' },
  { id: 'grid', label: 'Grids', icon: 'i-lucide-grid-3x3' },
  { id: 'dashboard', label: 'Dashboards', icon: 'i-lucide-layout-dashboard' },
  { id: 'auth', label: 'Authentication', icon: 'i-lucide-lock' },
  { id: 'landing', label: 'Landing Pages', icon: 'i-lucide-rocket' },
  { id: 'blog', label: 'Blog / Article', icon: 'i-lucide-book-open' },
  { id: 'ecommerce', label: 'E-Commerce', icon: 'i-lucide-shopping-cart' }
]

// Pattern CSS class used for placeholder backgrounds
const P = 'rounded skeleton-pattern-accent'
const P2 = 'rounded skeleton-pattern'
const P3 = 'rounded skeleton-pattern-subtle'

export const skeletonLayouts: SkeletonLayout[] = [
  // ─── HEADER LAYOUTS ─────────────────────────────────────
  {
    id: 'header-simple',
    title: 'Simple Header',
    description: 'Navbar with logo and horizontal navigation links.',
    category: 'header',
    tags: ['Navbar', 'Responsive'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-12 w-full`, label: 'Header' },
      { class: `${P2} h-64 w-full`, label: 'Content' }
    ],
    code: `<header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
  <div class="mx-auto flex max-w-7xl items-center justify-between">
    <a href="/" class="text-xl font-bold">Logo</a>
    <nav class="hidden gap-6 md:flex">
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Home</a>
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">About</a>
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Contact</a>
    </nav>
    <button class="md:hidden">☰</button>
  </div>
</header>
<main class="mx-auto max-w-7xl flex-1 px-6 py-8">
  <!-- Your content here -->
</main>`
  },
  {
    id: 'header-centered',
    title: 'Centered Header',
    description: 'Logo centered, navigation on both sides.',
    category: 'header',
    tags: ['Navbar', 'Centered'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-14 w-full flex items-center justify-center` },
      { class: `${P2} h-64 w-full` }
    ],
    code: `<header class="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <nav class="hidden gap-4 md:flex">
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Features</a>
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Pricing</a>
    </nav>
    <a href="/" class="text-xl font-bold">Logo</a>
    <nav class="hidden gap-4 md:flex">
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Blog</a>
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Contact</a>
    </nav>
    <button class="md:hidden">☰</button>
  </div>
</header>
<main class="mx-auto max-w-7xl flex-1 px-6 py-8">
  <!-- Your content here -->
</main>`
  },
  {
    id: 'header-with-banner',
    title: 'Header with Top Banner',
    description: 'Announcement banner above the main navigation bar.',
    category: 'header',
    tags: ['Navbar', 'Banner', 'Promotion'],
    containerClass: 'flex flex-col gap-0',
    regions: [
      { class: `${P3} h-8 w-full rounded-b-none`, label: 'Banner' },
      { class: `${P} h-12 w-full rounded-t-none`, label: 'Header' },
      { class: `${P2} mt-4 h-56 w-full`, label: 'Content' }
    ],
    code: `<div class="bg-primary-600 px-4 py-2 text-center text-sm text-white">
  🎉 New release available! <a href="#" class="underline">Learn more</a>
</div>
<header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
  <div class="mx-auto flex max-w-7xl items-center justify-between">
    <a href="/" class="text-xl font-bold">Logo</a>
    <nav class="hidden gap-6 md:flex">
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Home</a>
      <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Docs</a>
    </nav>
  </div>
</header>
<main class="mx-auto max-w-7xl flex-1 px-6 py-8">
  <!-- Your content here -->
</main>`
  },

  // ─── SIDEBAR LAYOUTS ────────────────────────────────────
  {
    id: 'sidebar-left',
    title: 'Left Sidebar',
    description: 'Fixed left sidebar with main content area on the right.',
    category: 'sidebar',
    tags: ['Sidebar', 'Navigation'],
    containerClass: 'flex gap-4 h-72',
    regions: [
      { class: `${P} w-48 shrink-0 h-full hidden sm:block`, label: 'Sidebar' },
      { class: `${P2} flex-1 h-full`, label: 'Content' }
    ],
    code: `<div class="flex min-h-screen">
  <aside class="hidden w-64 border-r border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 sm:block">
    <nav class="space-y-2">
      <a href="#" class="block rounded px-3 py-2 text-sm font-medium text-gray-900 bg-gray-100 dark:text-white dark:bg-gray-800">Dashboard</a>
      <a href="#" class="block rounded px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800">Settings</a>
      <a href="#" class="block rounded px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800">Profile</a>
    </nav>
  </aside>
  <main class="flex-1 p-6">
    <!-- Your content here -->
  </main>
</div>`
  },
  {
    id: 'sidebar-right',
    title: 'Right Sidebar',
    description: 'Content on the left with a sidebar on the right.',
    category: 'sidebar',
    tags: ['Sidebar', 'Aside'],
    containerClass: 'flex gap-4 h-72',
    regions: [
      { class: `${P2} flex-1 h-full`, label: 'Content' },
      { class: `${P} w-48 shrink-0 h-full hidden sm:block`, label: 'Sidebar' }
    ],
    code: `<div class="flex min-h-screen">
  <main class="flex-1 p-6">
    <!-- Your content here -->
  </main>
  <aside class="hidden w-64 border-l border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 sm:block">
    <h3 class="mb-4 text-sm font-semibold text-gray-900 dark:text-white">Related</h3>
    <div class="space-y-3">
      <div class="h-20 rounded bg-gray-100 dark:bg-gray-800" />
      <div class="h-20 rounded bg-gray-100 dark:bg-gray-800" />
    </div>
  </aside>
</div>`
  },
  {
    id: 'sidebar-collapsible',
    title: 'Collapsible Sidebar',
    description: 'Sidebar that can toggle between expanded and icon-only states.',
    category: 'sidebar',
    tags: ['Sidebar', 'Collapsible', 'Toggle'],
    containerClass: 'flex gap-4 h-72',
    regions: [
      { class: `${P} w-16 sm:w-48 shrink-0 h-full transition-all`, label: 'Sidebar' },
      { class: `${P2} flex-1 h-full`, label: 'Content' }
    ],
    code: `<div class="flex min-h-screen">
  <aside class="group w-16 border-r border-gray-200 bg-white p-2 transition-all hover:w-64 dark:border-gray-700 dark:bg-gray-900 sm:w-64 sm:p-4">
    <nav class="space-y-2">
      <a href="#" class="flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-gray-900 bg-gray-100 dark:text-white dark:bg-gray-800">
        <span class="shrink-0">🏠</span>
        <span class="hidden overflow-hidden group-hover:inline sm:inline">Dashboard</span>
      </a>
      <a href="#" class="flex items-center gap-3 rounded px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800">
        <span class="shrink-0">⚙️</span>
        <span class="hidden overflow-hidden group-hover:inline sm:inline">Settings</span>
      </a>
    </nav>
  </aside>
  <main class="flex-1 p-6">
    <!-- Your content here -->
  </main>
</div>`
  },

  // ─── CONTENT LAYOUTS ────────────────────────────────────
  {
    id: 'content-single-column',
    title: 'Single Column',
    description: 'Centered single-column content layout with max-width container.',
    category: 'content',
    tags: ['Article', 'Centered'],
    containerClass: 'flex flex-col items-center gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P2} h-56 w-full max-w-2xl`, label: 'Content' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <main class="mx-auto max-w-2xl px-6 py-12">
    <h1 class="text-3xl font-bold">Page Title</h1>
    <p class="mt-4 text-gray-600 dark:text-gray-400">Your content goes here...</p>
  </main>
  <footer class="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Your Company
  </footer>
</div>`
  },
  {
    id: 'content-two-column',
    title: 'Two Column',
    description: 'Two equal columns layout, stacking on mobile.',
    category: 'content',
    tags: ['Grid', 'Two Column'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      {
        class: 'flex flex-col sm:flex-row gap-4 flex-1',
        label: ''
      },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <main class="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-2">
    <section class="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h2 class="text-xl font-semibold">Column 1</h2>
      <p class="mt-2 text-gray-600 dark:text-gray-400">Content for the first column.</p>
    </section>
    <section class="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h2 class="text-xl font-semibold">Column 2</h2>
      <p class="mt-2 text-gray-600 dark:text-gray-400">Content for the second column.</p>
    </section>
  </main>
  <footer class="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Your Company
  </footer>
</div>`
  },
  {
    id: 'content-three-column',
    title: 'Three Column',
    description: 'Three equal columns that stack responsively.',
    category: 'content',
    tags: ['Grid', 'Three Column'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      {
        class: 'grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1',
        label: ''
      },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <main class="mx-auto grid max-w-7xl gap-6 px-6 py-12 md:grid-cols-3">
    <section class="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 class="font-semibold">Column 1</h3>
    </section>
    <section class="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 class="font-semibold">Column 2</h3>
    </section>
    <section class="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 class="font-semibold">Column 3</h3>
    </section>
  </main>
  <footer class="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Your Company
  </footer>
</div>`
  },

  // ─── FOOTER LAYOUTS ─────────────────────────────────────
  {
    id: 'footer-simple',
    title: 'Simple Footer',
    description: 'Minimal footer with copyright and links.',
    category: 'footer',
    tags: ['Footer', 'Minimal'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P2} h-56 w-full`, label: 'Content' },
      { class: `${P} h-14 w-full`, label: 'Footer' }
    ],
    code: `<main class="flex-1 p-6">
  <!-- Your page content -->
</main>
<footer class="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
  <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
    <p class="text-sm text-gray-500 dark:text-gray-400">© 2026 Your Company. All rights reserved.</p>
    <nav class="flex gap-6">
      <a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Privacy</a>
      <a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Terms</a>
    </nav>
  </div>
</footer>`
  },
  {
    id: 'footer-multi-column',
    title: 'Multi-Column Footer',
    description: 'Footer with multiple link columns and branding.',
    category: 'footer',
    tags: ['Footer', 'Links', 'Sitemap'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P2} h-48 w-full`, label: 'Content' },
      { class: `${P} h-32 w-full`, label: 'Footer' }
    ],
    code: `<main class="flex-1 p-6">
  <!-- Your page content -->
</main>
<footer class="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
  <div class="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
    <div>
      <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Product</h4>
      <ul class="mt-4 space-y-2">
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Features</a></li>
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Pricing</a></li>
      </ul>
    </div>
    <div>
      <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Company</h4>
      <ul class="mt-4 space-y-2">
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">About</a></li>
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Blog</a></li>
      </ul>
    </div>
    <div>
      <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Support</h4>
      <ul class="mt-4 space-y-2">
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Docs</a></li>
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Contact</a></li>
      </ul>
    </div>
    <div>
      <h4 class="text-sm font-semibold text-gray-900 dark:text-white">Legal</h4>
      <ul class="mt-4 space-y-2">
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Privacy</a></li>
        <li><a href="#" class="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Terms</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t border-gray-200 px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700">
    © 2026 Your Company
  </div>
</footer>`
  },

  // ─── HOLY GRAIL LAYOUTS ──────────────────────────────────
  {
    id: 'holy-grail-classic',
    title: 'Classic Holy Grail',
    description: 'Header, left sidebar, main content, right sidebar, footer.',
    category: 'holy-grail',
    tags: ['Holy Grail', 'Three Column'],
    containerClass: 'flex flex-col gap-4 h-80',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-4 flex-1' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="flex min-h-screen flex-col">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <div class="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 py-8 md:flex-row">
    <aside class="w-full rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:w-56">
      <h3 class="text-sm font-semibold">Navigation</h3>
    </aside>
    <main class="flex-1 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h1 class="text-2xl font-bold">Main Content</h1>
    </main>
    <aside class="w-full rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:w-56">
      <h3 class="text-sm font-semibold">Sidebar</h3>
    </aside>
  </div>
  <footer class="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Your Company
  </footer>
</div>`
  },
  {
    id: 'holy-grail-sticky-header',
    title: 'Sticky Header Holy Grail',
    description: 'Same as classic but the header stays fixed at the top on scroll.',
    category: 'holy-grail',
    tags: ['Holy Grail', 'Sticky'],
    containerClass: 'flex flex-col gap-4 h-80',
    regions: [
      { class: `${P3} h-10 w-full`, label: 'Sticky Header' },
      { class: 'flex flex-col sm:flex-row gap-4 flex-1' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="flex min-h-screen flex-col">
  <header class="sticky top-0 z-50 border-b border-gray-200 bg-white/90 px-6 py-4 backdrop-blur dark:border-gray-700 dark:bg-gray-900/90">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold">Logo</a>
      <nav class="hidden gap-6 md:flex">
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Home</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">About</a>
      </nav>
    </div>
  </header>
  <div class="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 py-8 md:flex-row">
    <aside class="w-full rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:w-56">
      Navigation
    </aside>
    <main class="flex-1 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      Main Content
    </main>
    <aside class="w-full rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:w-56">
      Sidebar
    </aside>
  </div>
  <footer class="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Your Company
  </footer>
</div>`
  },

  // ─── GRID LAYOUTS ───────────────────────────────────────
  {
    id: 'grid-cards-2',
    title: 'Two Column Card Grid',
    description: 'Responsive 2-column grid of cards.',
    category: 'grid',
    tags: ['Grid', 'Cards'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'grid grid-cols-1 sm:grid-cols-2 gap-4' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <main class="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:grid-cols-2">
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 1</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 2</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 3</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 4</div>
  </main>
</div>`
  },
  {
    id: 'grid-cards-3',
    title: 'Three Column Card Grid',
    description: 'Responsive 3-column grid of cards.',
    category: 'grid',
    tags: ['Grid', 'Cards'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <main class="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 1</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 2</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 3</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 4</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 5</div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Card 6</div>
  </main>
</div>`
  },
  {
    id: 'grid-masonry',
    title: 'Masonry-style Grid',
    description: 'CSS columns-based masonry layout for varied-height cards.',
    category: 'grid',
    tags: ['Grid', 'Masonry'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Logo</a>
  </header>
  <main class="mx-auto max-w-7xl columns-1 gap-6 space-y-6 px-6 py-12 sm:columns-2 lg:columns-3">
    <div class="break-inside-avoid rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <p>Short card content</p>
    </div>
    <div class="break-inside-avoid rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <p>Taller card with more content. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </div>
    <div class="break-inside-avoid rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <p>Medium height</p>
    </div>
    <div class="break-inside-avoid rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <p>Another card with varied height. Duis aute irure dolor in reprehenderit.</p>
    </div>
  </main>
</div>`
  },

  // ─── DASHBOARD LAYOUTS ──────────────────────────────────
  {
    id: 'dashboard-sidebar',
    title: 'Dashboard with Sidebar',
    description: 'Full dashboard with left sidebar, top bar, and card grid content.',
    category: 'dashboard',
    tags: ['Dashboard', 'Admin', 'Sidebar'],
    containerClass: 'flex h-80 gap-0',
    regions: [
      { class: `${P} w-14 sm:w-44 shrink-0 h-full`, label: 'Sidebar' },
      { class: 'flex flex-1 flex-col gap-3' }
    ],
    code: `<div class="flex h-screen">
  <aside class="hidden w-64 flex-col border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 lg:flex">
    <div class="border-b border-gray-200 px-4 py-4 dark:border-gray-700">
      <span class="text-lg font-bold">App</span>
    </div>
    <nav class="flex-1 space-y-1 p-3">
      <a href="#" class="flex items-center gap-3 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium dark:bg-gray-800">Dashboard</a>
      <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800">Users</a>
      <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800">Settings</a>
    </nav>
  </aside>
  <div class="flex flex-1 flex-col">
    <header class="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-gray-700 dark:bg-gray-900">
      <input type="text" placeholder="Search..." class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800" />
      <div class="flex items-center gap-3">
        <button class="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800">🔔</button>
        <div class="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
      </div>
    </header>
    <main class="flex-1 overflow-y-auto p-6">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p class="text-sm text-gray-500">Revenue</p>
          <p class="mt-1 text-2xl font-bold">$12,345</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p class="text-sm text-gray-500">Users</p>
          <p class="mt-1 text-2xl font-bold">1,234</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p class="text-sm text-gray-500">Orders</p>
          <p class="mt-1 text-2xl font-bold">567</p>
        </div>
        <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <p class="text-sm text-gray-500">Growth</p>
          <p class="mt-1 text-2xl font-bold">+12%</p>
        </div>
      </div>
    </main>
  </div>
</div>`
  },
  {
    id: 'dashboard-topnav',
    title: 'Dashboard with Top Nav',
    description: 'Dashboard without sidebar, using top navigation with tab-style links.',
    category: 'dashboard',
    tags: ['Dashboard', 'Top Nav', 'Tabs'],
    containerClass: 'flex flex-col gap-4 h-80',
    regions: [
      { class: `${P} h-12 w-full`, label: 'Top Nav' },
      { class: `${P3} h-8 w-full`, label: 'Tabs' },
      { class: `${P2} flex-1 w-full`, label: 'Content' }
    ],
    code: `<div class="flex min-h-screen flex-col">
  <header class="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
      <span class="text-lg font-bold">Dashboard</span>
      <div class="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
    </div>
    <div class="mx-auto flex max-w-7xl gap-6 px-6">
      <a href="#" class="border-b-2 border-primary-500 px-1 py-2 text-sm font-medium text-primary-600">Overview</a>
      <a href="#" class="px-1 py-2 text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Analytics</a>
      <a href="#" class="px-1 py-2 text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400">Settings</a>
    </div>
  </header>
  <main class="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Widget 1</div>
      <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Widget 2</div>
      <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">Widget 3</div>
    </div>
  </main>
</div>`
  },

  // ─── AUTH LAYOUTS ───────────────────────────────────────
  {
    id: 'auth-centered',
    title: 'Centered Auth',
    description: 'Login/signup form centered on screen with optional background.',
    category: 'auth',
    tags: ['Auth', 'Login', 'Centered'],
    containerClass:
      'flex items-center justify-center h-72 bg-surface-100 dark:bg-surface-800 rounded',
    regions: [{ class: `${P} w-72 h-56 sm:w-80`, label: 'Form Card' }],
    code: `<div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-950">
  <div class="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-700 dark:bg-gray-900">
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Sign in</h1>
    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Welcome back</p>
    <form class="mt-6 space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
        <input type="email" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
        <input type="password" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" />
      </div>
      <button type="submit" class="w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">Sign in</button>
    </form>
  </div>
</div>`
  },
  {
    id: 'auth-split-screen',
    title: 'Split Screen Auth',
    description: 'Form on one side, decorative panel on the other.',
    category: 'auth',
    tags: ['Auth', 'Login', 'Split'],
    containerClass: 'flex h-72',
    regions: [
      { class: `${P2} flex-1 h-full`, label: 'Form' },
      { class: `${P} flex-1 h-full hidden sm:block`, label: 'Brand Panel' }
    ],
    code: `<div class="flex min-h-screen">
  <div class="flex w-full flex-col justify-center px-8 py-12 lg:w-1/2 lg:px-16">
    <div class="mx-auto w-full max-w-sm">
      <h1 class="text-2xl font-bold">Welcome back</h1>
      <form class="mt-8 space-y-4">
        <div>
          <label class="block text-sm font-medium">Email</label>
          <input type="email" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" />
        </div>
        <div>
          <label class="block text-sm font-medium">Password</label>
          <input type="password" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" />
        </div>
        <button type="submit" class="w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white">Sign in</button>
      </form>
    </div>
  </div>
  <div class="hidden items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 lg:flex lg:w-1/2">
    <div class="max-w-md text-center text-white">
      <h2 class="text-3xl font-bold">Start building today</h2>
      <p class="mt-4 text-primary-200">Access premium components and ship faster.</p>
    </div>
  </div>
</div>`
  },

  // ─── LANDING PAGE LAYOUTS ───────────────────────────────
  {
    id: 'landing-basic',
    title: 'Basic Landing Page',
    description: 'Header, hero, features section, CTA, and footer.',
    category: 'landing',
    tags: ['Landing', 'Marketing'],
    containerClass: 'flex flex-col gap-3',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-32 w-full`, label: 'Hero' },
      { class: 'grid grid-cols-1 sm:grid-cols-3 gap-3' },
      { class: `${P3} h-20 w-full`, label: 'CTA' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="flex min-h-screen flex-col">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold">Brand</a>
      <nav class="hidden gap-6 md:flex">
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Features</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300">Pricing</a>
      </nav>
      <a href="#" class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700">Get Started</a>
    </div>
  </header>
  <section class="bg-gradient-to-b from-white to-gray-50 px-6 py-20 text-center dark:from-gray-900 dark:to-gray-950">
    <h1 class="mx-auto max-w-3xl text-4xl font-bold sm:text-5xl">Build something amazing</h1>
    <p class="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">Your product description goes here.</p>
    <div class="mt-8 flex justify-center gap-4">
      <a href="#" class="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700">Get Started</a>
      <a href="#" class="rounded-lg border border-gray-300 px-6 py-3 font-semibold dark:border-gray-600">Learn More</a>
    </div>
  </section>
  <section class="mx-auto grid max-w-7xl gap-8 px-6 py-20 sm:grid-cols-3">
    <div class="text-center"><h3 class="text-lg font-semibold">Feature 1</h3><p class="mt-2 text-sm text-gray-500">Description</p></div>
    <div class="text-center"><h3 class="text-lg font-semibold">Feature 2</h3><p class="mt-2 text-sm text-gray-500">Description</p></div>
    <div class="text-center"><h3 class="text-lg font-semibold">Feature 3</h3><p class="mt-2 text-sm text-gray-500">Description</p></div>
  </section>
  <section class="bg-primary-600 px-6 py-16 text-center text-white">
    <h2 class="text-3xl font-bold">Ready to get started?</h2>
    <a href="#" class="mt-6 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-primary-600 hover:bg-gray-100">Start Free</a>
  </section>
  <footer class="border-t border-gray-200 bg-white px-6 py-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Brand. All rights reserved.
  </footer>
</div>`
  },
  {
    id: 'landing-with-sidebar',
    title: 'Landing with Side Navigation',
    description: 'Docs-style landing with sidebar navigation and scrollable content.',
    category: 'landing',
    tags: ['Landing', 'Docs', 'Sidebar'],
    containerClass: 'flex flex-col gap-3 h-80',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-3 flex-1' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="flex min-h-screen flex-col">
  <header class="sticky top-0 z-50 border-b border-gray-200 bg-white/90 px-6 py-4 backdrop-blur dark:border-gray-700 dark:bg-gray-900/90">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold">Docs</a>
      <input type="text" placeholder="Search..." class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800" />
    </div>
  </header>
  <div class="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-6 py-8">
    <aside class="hidden w-56 shrink-0 md:block">
      <nav class="sticky top-20 space-y-1">
        <a href="#" class="block rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium dark:bg-gray-800">Getting Started</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400">Components</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400">API Reference</a>
      </nav>
    </aside>
    <main class="flex-1">
      <h1 class="text-3xl font-bold">Documentation</h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">Welcome to the documentation.</p>
    </main>
  </div>
  <footer class="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900">
    © 2026 Docs
  </footer>
</div>`
  },

  // ─── BLOG LAYOUTS ───────────────────────────────────────
  {
    id: 'blog-list',
    title: 'Blog Post List',
    description: 'Grid of blog post cards with featured image and excerpt.',
    category: 'blog',
    tags: ['Blog', 'Posts', 'Grid'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-16 w-full`, label: 'Page Title' },
      { class: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Blog</a>
  </header>
  <div class="mx-auto max-w-7xl px-6 py-12">
    <h1 class="text-3xl font-bold">Latest Posts</h1>
    <div class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <article class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div class="h-40 bg-gray-100 dark:bg-gray-700" />
        <div class="p-5">
          <span class="text-xs font-medium text-primary-600">Category</span>
          <h3 class="mt-1 text-lg font-semibold">Post Title</h3>
          <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Brief excerpt of the blog post content...</p>
        </div>
      </article>
    </div>
  </div>
</div>`
  },
  {
    id: 'blog-article',
    title: 'Blog Article',
    description: 'Single blog article with hero image, author info, and table of contents sidebar.',
    category: 'blog',
    tags: ['Blog', 'Article', 'Reading'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-32 w-full`, label: 'Hero Image' },
      { class: 'flex flex-col sm:flex-row gap-4 flex-1' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Blog</a>
  </header>
  <div class="h-64 w-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900" />
  <div class="mx-auto flex max-w-5xl gap-10 px-6 py-12">
    <article class="flex-1 prose prose-lg dark:prose-invert max-w-none">
      <h1>Article Title</h1>
      <div class="flex items-center gap-3 text-sm text-gray-500">
        <div class="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700" />
        <span>Author Name · Jan 1, 2026</span>
      </div>
      <p>Your article content goes here...</p>
    </article>
    <aside class="hidden w-48 shrink-0 lg:block">
      <div class="sticky top-20">
        <h4 class="text-sm font-semibold">Table of Contents</h4>
        <nav class="mt-3 space-y-2 text-sm text-gray-500">
          <a href="#" class="block hover:text-gray-900 dark:hover:text-white">Introduction</a>
          <a href="#" class="block hover:text-gray-900 dark:hover:text-white">Main Content</a>
          <a href="#" class="block hover:text-gray-900 dark:hover:text-white">Conclusion</a>
        </nav>
      </div>
    </aside>
  </div>
</div>`
  },

  // ─── E-COMMERCE LAYOUTS ─────────────────────────────────
  {
    id: 'ecommerce-product-grid',
    title: 'Product Grid',
    description: 'E-commerce product listing with filters sidebar and product card grid.',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Products', 'Grid'],
    containerClass: 'flex flex-col gap-4 h-80',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-4 flex-1' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold">Store</a>
      <div class="flex items-center gap-4">
        <input type="text" placeholder="Search products..." class="hidden rounded-lg border border-gray-200 px-3 py-1.5 text-sm sm:block dark:border-gray-700 dark:bg-gray-800" />
        <button class="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800">🛒</button>
      </div>
    </div>
  </header>
  <div class="mx-auto flex max-w-7xl gap-8 px-6 py-8">
    <aside class="hidden w-56 shrink-0 md:block">
      <h3 class="text-sm font-semibold">Filters</h3>
      <div class="mt-4 space-y-4">
        <div><h4 class="text-xs font-medium text-gray-500">Category</h4>
          <div class="mt-2 space-y-2"><label class="flex items-center gap-2 text-sm"><input type="checkbox" /> Electronics</label></div>
        </div>
        <div><h4 class="text-xs font-medium text-gray-500">Price</h4>
          <input type="range" class="mt-2 w-full" />
        </div>
      </div>
    </aside>
    <main class="flex-1">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div class="h-48 bg-gray-100 dark:bg-gray-700" />
          <div class="p-4">
            <h3 class="font-semibold">Product Name</h3>
            <p class="mt-1 text-lg font-bold text-primary-600">$29.99</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>`
  },
  {
    id: 'ecommerce-product-detail',
    title: 'Product Detail',
    description: 'Single product page with image gallery, info, and related products.',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Product', 'Detail'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-4' },
      { class: `${P2} h-24 w-full`, label: 'Related Products' }
    ],
    code: `<div class="min-h-screen">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Store</a>
  </header>
  <div class="mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-2">
    <div class="space-y-4">
      <div class="aspect-square rounded-xl bg-gray-100 dark:bg-gray-800" />
      <div class="grid grid-cols-4 gap-2">
        <div class="aspect-square rounded bg-gray-100 dark:bg-gray-800" />
        <div class="aspect-square rounded bg-gray-100 dark:bg-gray-800" />
        <div class="aspect-square rounded bg-gray-100 dark:bg-gray-800" />
        <div class="aspect-square rounded bg-gray-100 dark:bg-gray-800" />
      </div>
    </div>
    <div>
      <h1 class="text-3xl font-bold">Product Name</h1>
      <p class="mt-2 text-2xl font-bold text-primary-600">$99.99</p>
      <p class="mt-4 text-gray-600 dark:text-gray-400">Product description goes here.</p>
      <button class="mt-6 w-full rounded-lg bg-primary-600 py-3 font-semibold text-white hover:bg-primary-700 sm:w-auto sm:px-8">Add to Cart</button>
    </div>
  </div>
  <section class="mx-auto max-w-7xl px-6 pb-12">
    <h2 class="text-xl font-bold">Related Products</h2>
    <div class="mt-4 grid gap-4 sm:grid-cols-4">
      <div class="rounded-xl border border-gray-200 p-4 dark:border-gray-700"><div class="h-32 rounded bg-gray-100 dark:bg-gray-800" /></div>
      <div class="rounded-xl border border-gray-200 p-4 dark:border-gray-700"><div class="h-32 rounded bg-gray-100 dark:bg-gray-800" /></div>
      <div class="rounded-xl border border-gray-200 p-4 dark:border-gray-700"><div class="h-32 rounded bg-gray-100 dark:bg-gray-800" /></div>
      <div class="rounded-xl border border-gray-200 p-4 dark:border-gray-700"><div class="h-32 rounded bg-gray-100 dark:bg-gray-800" /></div>
    </div>
  </section>
</div>`
  },
  {
    id: 'ecommerce-checkout',
    title: 'Checkout',
    description: 'Two-column checkout with form and order summary.',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Checkout', 'Form'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-4' }
    ],
    code: `<div class="min-h-screen bg-gray-50 dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Checkout</a>
  </header>
  <div class="mx-auto grid max-w-5xl gap-8 px-6 py-12 lg:grid-cols-5">
    <div class="lg:col-span-3">
      <h2 class="text-xl font-bold">Shipping</h2>
      <form class="mt-6 space-y-4">
        <div class="grid gap-4 sm:grid-cols-2">
          <div><label class="block text-sm font-medium">First Name</label><input class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" /></div>
          <div><label class="block text-sm font-medium">Last Name</label><input class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" /></div>
        </div>
        <div><label class="block text-sm font-medium">Address</label><input class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" /></div>
        <button type="submit" class="w-full rounded-lg bg-primary-600 py-3 font-semibold text-white hover:bg-primary-700">Continue</button>
      </form>
    </div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800 lg:col-span-2">
      <h3 class="text-lg font-semibold">Order Summary</h3>
      <div class="mt-4 space-y-3 divide-y divide-gray-100 dark:divide-gray-700">
        <div class="flex justify-between py-2"><span class="text-sm">Product 1</span><span class="text-sm font-medium">$29.99</span></div>
        <div class="flex justify-between py-2"><span class="text-sm">Shipping</span><span class="text-sm font-medium">$4.99</span></div>
        <div class="flex justify-between py-2 font-bold"><span>Total</span><span>$34.98</span></div>
      </div>
    </div>
  </div>
</div>`
  },

  // ─── SETTINGS / PROFILE LAYOUTS ──────────────────────────
  {
    id: 'settings-sidebar',
    title: 'Settings with Sidebar',
    description: 'Account settings page with tabbed sidebar navigation and form content.',
    category: 'dashboard',
    tags: ['Settings', 'Profile', 'Form'],
    containerClass: 'flex flex-col gap-4 h-80',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-4 flex-1' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="flex min-h-screen flex-col">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold">Settings</a>
  </header>
  <div class="mx-auto flex w-full max-w-5xl flex-1 gap-8 px-6 py-8">
    <aside class="hidden w-48 shrink-0 md:block">
      <nav class="space-y-1">
        <a href="#" class="block rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium dark:bg-gray-800">Profile</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400">Account</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400">Notifications</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400">Security</a>
        <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400">Billing</a>
      </nav>
    </aside>
    <main class="flex-1">
      <h1 class="text-2xl font-bold dark:text-white">Profile Settings</h1>
      <form class="mt-6 space-y-6">
        <div class="flex items-center gap-4">
          <div class="h-16 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
          <button type="button" class="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600">Change Avatar</button>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div><label class="block text-sm font-medium dark:text-gray-300">First Name</label><input class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" /></div>
          <div><label class="block text-sm font-medium dark:text-gray-300">Last Name</label><input class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" /></div>
        </div>
        <div><label class="block text-sm font-medium dark:text-gray-300">Email</label><input type="email" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800" /></div>
        <div><label class="block text-sm font-medium dark:text-gray-300">Bio</label><textarea rows="3" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"></textarea></div>
        <button type="submit" class="rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">Save Changes</button>
      </form>
    </main>
  </div>
</div>`
  },
  {
    id: 'messaging-layout',
    title: 'Messaging / Chat',
    description: 'Three-panel chat layout with contacts list, conversation, and details.',
    category: 'dashboard',
    tags: ['Chat', 'Messaging', 'Real-time'],
    containerClass: 'flex h-80 gap-0',
    regions: [
      { class: `${P} w-16 sm:w-44 shrink-0 h-full`, label: 'Contacts' },
      { class: `${P2} flex-1 h-full`, label: 'Chat' },
      { class: `${P3} w-16 sm:w-36 shrink-0 h-full hidden lg:block`, label: 'Details' }
    ],
    code: `<div class="flex h-screen">
  <aside class="hidden w-72 flex-col border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 md:flex">
    <div class="border-b border-gray-200 p-4 dark:border-gray-700">
      <input type="text" placeholder="Search conversations..." class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800" />
    </div>
    <div class="flex-1 overflow-y-auto">
      <div class="border-b border-gray-100 bg-primary-50 p-4 dark:border-gray-800 dark:bg-primary-950">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-primary-200 dark:bg-primary-800" />
          <div><p class="text-sm font-medium dark:text-white">Alice Johnson</p><p class="text-xs text-gray-500">Hey, how are you?</p></div>
        </div>
      </div>
      <div class="border-b border-gray-100 p-4 dark:border-gray-800">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
          <div><p class="text-sm font-medium dark:text-white">Bob Smith</p><p class="text-xs text-gray-500">See you tomorrow!</p></div>
        </div>
      </div>
    </div>
  </aside>
  <main class="flex flex-1 flex-col">
    <div class="flex items-center gap-3 border-b border-gray-200 px-6 py-3 dark:border-gray-700 dark:bg-gray-900">
      <div class="h-8 w-8 rounded-full bg-primary-200 dark:bg-primary-800" />
      <div><p class="text-sm font-semibold dark:text-white">Alice Johnson</p><p class="text-xs text-green-500">Online</p></div>
    </div>
    <div class="flex-1 overflow-y-auto p-6">
      <div class="mb-4 flex justify-start"><div class="max-w-xs rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2 text-sm dark:bg-gray-800 dark:text-gray-200">Hey! How are you doing?</div></div>
      <div class="mb-4 flex justify-end"><div class="max-w-xs rounded-2xl rounded-br-sm bg-primary-600 px-4 py-2 text-sm text-white">I'm great, thanks! Working on the new project.</div></div>
    </div>
    <div class="border-t border-gray-200 p-4 dark:border-gray-700">
      <div class="flex gap-2">
        <input type="text" placeholder="Type a message..." class="flex-1 rounded-lg border border-gray-200 px-4 py-2 text-sm dark:border-gray-700 dark:bg-gray-800" />
        <button class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Send</button>
      </div>
    </div>
  </main>
</div>`
  },
  {
    id: 'kanban-board',
    title: 'Kanban Board',
    description: 'Project management kanban board with draggable columns and cards.',
    category: 'dashboard',
    tags: ['Kanban', 'Project', 'Agile'],
    containerClass: 'flex flex-col gap-4 h-80',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-8 w-full`, label: 'Toolbar' },
      { class: 'grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1' }
    ],
    code: `<div class="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-bold dark:text-white">Project Board</h1>
      <button class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">+ New Task</button>
    </div>
  </header>
  <div class="flex-1 overflow-x-auto p-6">
    <div class="flex min-w-[768px] gap-4">
      <div class="w-80 shrink-0 rounded-xl bg-white p-4 dark:bg-gray-900">
        <h3 class="mb-3 text-sm font-semibold text-gray-500 dark:text-gray-400">TO DO <span class="ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-800">3</span></h3>
        <div class="space-y-3">
          <div class="rounded-lg border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800"><p class="text-sm font-medium dark:text-white">Design homepage</p><div class="mt-2 flex gap-1"><span class="rounded bg-blue-100 px-1.5 py-0.5 text-xs text-blue-700 dark:bg-blue-900 dark:text-blue-300">Design</span></div></div>
          <div class="rounded-lg border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800"><p class="text-sm font-medium dark:text-white">API integration</p><div class="mt-2 flex gap-1"><span class="rounded bg-green-100 px-1.5 py-0.5 text-xs text-green-700 dark:bg-green-900 dark:text-green-300">Dev</span></div></div>
        </div>
      </div>
      <div class="w-80 shrink-0 rounded-xl bg-white p-4 dark:bg-gray-900">
        <h3 class="mb-3 text-sm font-semibold text-gray-500 dark:text-gray-400">IN PROGRESS <span class="ml-1 rounded-full bg-yellow-100 px-2 py-0.5 text-xs text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">2</span></h3>
        <div class="space-y-3">
          <div class="rounded-lg border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800"><p class="text-sm font-medium dark:text-white">User authentication</p></div>
        </div>
      </div>
      <div class="w-80 shrink-0 rounded-xl bg-white p-4 dark:bg-gray-900">
        <h3 class="mb-3 text-sm font-semibold text-gray-500 dark:text-gray-400">DONE <span class="ml-1 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700 dark:bg-green-900 dark:text-green-300">4</span></h3>
        <div class="space-y-3">
          <div class="rounded-lg border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800"><p class="text-sm font-medium dark:text-white">Setup project</p></div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description: 'Data-heavy analytics page with charts area, metrics, and filters.',
    category: 'dashboard',
    tags: ['Analytics', 'Charts', 'Metrics'],
    containerClass: 'flex flex-col gap-3 h-80',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-8 w-full`, label: 'Filters' },
      { class: 'grid grid-cols-2 sm:grid-cols-4 gap-3' },
      { class: 'grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-bold dark:text-white">Analytics</h1>
      <div class="flex gap-2">
        <select class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
          <option>Last 7 days</option><option>Last 30 days</option><option>Last 90 days</option>
        </select>
        <button class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">Export</button>
      </div>
    </div>
  </header>
  <main class="flex-1 p-6">
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <p class="text-sm text-gray-500 dark:text-gray-400">Page Views</p><p class="mt-1 text-2xl font-bold dark:text-white">45,678</p>
        <p class="mt-1 text-xs text-green-600">↑ 12.5%</p>
      </div>
      <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <p class="text-sm text-gray-500 dark:text-gray-400">Visitors</p><p class="mt-1 text-2xl font-bold dark:text-white">12,345</p>
        <p class="mt-1 text-xs text-green-600">↑ 8.2%</p>
      </div>
      <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <p class="text-sm text-gray-500 dark:text-gray-400">Bounce Rate</p><p class="mt-1 text-2xl font-bold dark:text-white">34.5%</p>
        <p class="mt-1 text-xs text-red-600">↑ 2.1%</p>
      </div>
      <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <p class="text-sm text-gray-500 dark:text-gray-400">Avg. Session</p><p class="mt-1 text-2xl font-bold dark:text-white">4m 32s</p>
        <p class="mt-1 text-xs text-green-600">↑ 5.7%</p>
      </div>
    </div>
    <div class="mt-6 grid gap-4 lg:grid-cols-3">
      <div class="rounded-xl border border-gray-200 bg-white p-6 lg:col-span-2 dark:border-gray-700 dark:bg-gray-900">
        <h3 class="text-sm font-semibold dark:text-white">Traffic Overview</h3>
        <div class="mt-4 h-48 rounded-lg bg-gray-50 dark:bg-gray-800" />
      </div>
      <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 class="text-sm font-semibold dark:text-white">Top Pages</h3>
        <div class="mt-4 space-y-3">
          <div class="flex justify-between text-sm"><span class="text-gray-600 dark:text-gray-400">/home</span><span class="font-medium dark:text-white">2,345</span></div>
          <div class="flex justify-between text-sm"><span class="text-gray-600 dark:text-gray-400">/pricing</span><span class="font-medium dark:text-white">1,234</span></div>
          <div class="flex justify-between text-sm"><span class="text-gray-600 dark:text-gray-400">/about</span><span class="font-medium dark:text-white">987</span></div>
        </div>
      </div>
    </div>
  </main>
</div>`
  },

  // ─── ERROR / UTILITY PAGES ──────────────────────────────
  {
    id: 'error-404',
    title: '404 Error Page',
    description: 'Centered error page with illustration area and back-to-home CTA.',
    category: 'landing',
    tags: ['Error', '404', 'Not Found'],
    containerClass: 'flex flex-col items-center justify-center h-72 gap-4',
    regions: [
      { class: `${P3} h-20 w-32`, label: 'Illustration' },
      { class: `${P2} h-6 w-40`, label: 'Title' },
      { class: `${P} h-8 w-24`, label: 'CTA' }
    ],
    code: `<div class="flex min-h-screen flex-col items-center justify-center bg-white px-4 dark:bg-gray-950">
  <div class="text-center">
    <p class="text-7xl font-extrabold text-primary-600 dark:text-primary-400">404</p>
    <h1 class="mt-4 text-3xl font-bold text-gray-900 dark:text-white">Page not found</h1>
    <p class="mt-2 text-gray-500 dark:text-gray-400">Sorry, we couldn't find the page you're looking for.</p>
    <div class="mt-8 flex justify-center gap-4">
      <a href="/" class="rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">Go Home</a>
      <a href="#" class="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 dark:border-gray-600 dark:text-gray-300">Contact Support</a>
    </div>
  </div>
</div>`
  },
  {
    id: 'portfolio-grid',
    title: 'Portfolio Grid',
    description: 'Portfolio layout with filterable project grid and modal-ready cards.',
    category: 'landing',
    tags: ['Portfolio', 'Gallery', 'Creative'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-16 w-full`, label: 'Hero' },
      { class: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen bg-white dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold dark:text-white">Portfolio</a>
      <nav class="hidden gap-6 md:flex">
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Work</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">About</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Contact</a>
      </nav>
    </div>
  </header>
  <section class="px-6 py-16 text-center">
    <h1 class="text-4xl font-bold dark:text-white">My Work</h1>
    <p class="mt-4 text-gray-600 dark:text-gray-400">A collection of projects I've worked on.</p>
    <div class="mx-auto mt-8 flex max-w-md justify-center gap-2">
      <button class="rounded-full bg-gray-900 px-4 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-gray-900">All</button>
      <button class="rounded-full border border-gray-200 px-4 py-1.5 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">Web</button>
      <button class="rounded-full border border-gray-200 px-4 py-1.5 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">Mobile</button>
      <button class="rounded-full border border-gray-200 px-4 py-1.5 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">Design</button>
    </div>
  </section>
  <main class="mx-auto grid max-w-7xl gap-6 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
    <div class="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
      <div class="aspect-video bg-gray-100 transition-transform group-hover:scale-105 dark:bg-gray-800" />
      <div class="p-4"><h3 class="font-semibold dark:text-white">Project Name</h3><p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Web Design</p></div>
    </div>
    <div class="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
      <div class="aspect-video bg-gray-100 transition-transform group-hover:scale-105 dark:bg-gray-800" />
      <div class="p-4"><h3 class="font-semibold dark:text-white">Project Name</h3><p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Mobile App</p></div>
    </div>
    <div class="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
      <div class="aspect-video bg-gray-100 transition-transform group-hover:scale-105 dark:bg-gray-800" />
      <div class="p-4"><h3 class="font-semibold dark:text-white">Project Name</h3><p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Branding</p></div>
    </div>
  </main>
</div>`
  },
  {
    id: 'newsletter-page',
    title: 'Newsletter / Coming Soon',
    description: 'Centered page with email capture form, countdown-ready layout.',
    category: 'landing',
    tags: ['Newsletter', 'Coming Soon', 'Email'],
    containerClass: 'flex flex-col items-center justify-center h-72 gap-3',
    regions: [
      { class: `${P3} h-6 w-20`, label: 'Logo' },
      { class: `${P2} h-8 w-56`, label: 'Title' },
      { class: `${P} h-8 w-64`, label: 'Email Input' },
      { class: `${P2} h-4 w-40`, label: 'Subtitle' }
    ],
    code: `<div class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-white to-gray-50 px-4 dark:from-gray-950 dark:to-gray-900">
  <div class="mx-auto max-w-md text-center">
    <div class="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 dark:bg-primary-900">
      <span class="text-xl">🚀</span>
    </div>
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Coming Soon</h1>
    <p class="mt-3 text-gray-600 dark:text-gray-400">We're working on something awesome. Get notified when we launch.</p>
    <form class="mt-8 flex gap-2">
      <input type="email" placeholder="Enter your email" class="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
      <button type="submit" class="shrink-0 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700">Notify Me</button>
    </form>
    <p class="mt-4 text-xs text-gray-400 dark:text-gray-500">No spam. Unsubscribe at any time.</p>
  </div>
</div>`
  },
  {
    id: 'social-profile',
    title: 'Social Profile',
    description: 'Social media-style profile page with cover image, avatar, tabs, and post feed.',
    category: 'blog',
    tags: ['Profile', 'Social', 'Feed'],
    containerClass: 'flex flex-col gap-3',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-24 w-full`, label: 'Cover' },
      { class: `${P2} h-8 w-full`, label: 'Profile Info' },
      { class: 'grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1' }
    ],
    code: `<div class="min-h-screen bg-gray-50 dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <a href="/" class="text-xl font-bold dark:text-white">Network</a>
  </header>
  <div class="h-48 bg-gradient-to-r from-primary-400 to-primary-600 dark:from-primary-800 dark:to-primary-900" />
  <div class="mx-auto max-w-4xl px-6">
    <div class="-mt-12 flex items-end gap-4">
      <div class="h-24 w-24 rounded-full border-4 border-white bg-gray-200 dark:border-gray-900 dark:bg-gray-700" />
      <div class="mb-2">
        <h1 class="text-xl font-bold dark:text-white">Jane Doe</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400">@janedoe · 1,234 followers</p>
      </div>
    </div>
    <nav class="mt-6 flex gap-6 border-b border-gray-200 dark:border-gray-700">
      <a href="#" class="border-b-2 border-primary-500 pb-3 text-sm font-medium text-primary-600 dark:text-primary-400">Posts</a>
      <a href="#" class="pb-3 text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">About</a>
      <a href="#" class="pb-3 text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Photos</a>
    </nav>
    <div class="mt-6 grid gap-4 pb-12 lg:grid-cols-3">
      <div class="lg:col-span-2 space-y-4">
        <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
          <div class="flex items-center gap-3"><div class="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" /><div><p class="text-sm font-medium dark:text-white">Jane Doe</p><p class="text-xs text-gray-500">2 hours ago</p></div></div>
          <p class="mt-3 text-sm text-gray-600 dark:text-gray-400">Just shipped a new feature! 🎉</p>
        </div>
      </div>
      <aside class="space-y-4">
        <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <h3 class="text-sm font-semibold dark:text-white">About</h3>
          <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Full-stack developer. Open source enthusiast.</p>
        </div>
      </aside>
    </div>
  </div>
</div>`
  },
  {
    id: 'ecommerce-cart',
    title: 'Shopping Cart',
    description: 'Cart page with item list, quantity controls, and order summary.',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Cart', 'Shopping'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'flex flex-col sm:flex-row gap-4 flex-1' }
    ],
    code: `<div class="min-h-screen bg-gray-50 dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold dark:text-white">Store</a>
      <span class="text-sm text-gray-500 dark:text-gray-400">Cart (3 items)</span>
    </div>
  </header>
  <div class="mx-auto grid max-w-5xl gap-8 px-6 py-8 lg:grid-cols-3">
    <div class="lg:col-span-2 space-y-4">
      <div class="flex gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <div class="h-20 w-20 shrink-0 rounded-lg bg-gray-100 dark:bg-gray-800" />
        <div class="flex-1">
          <div class="flex justify-between"><h3 class="font-semibold dark:text-white">Product Name</h3><button class="text-sm text-red-500 hover:text-red-700">Remove</button></div>
          <p class="text-sm text-gray-500 dark:text-gray-400">Size: M · Color: Blue</p>
          <div class="mt-2 flex items-center justify-between">
            <div class="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700"><button class="px-3 py-1 text-sm">−</button><span class="px-2 text-sm dark:text-white">1</span><button class="px-3 py-1 text-sm">+</button></div>
            <p class="font-semibold dark:text-white">$29.99</p>
          </div>
        </div>
      </div>
    </div>
    <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900 h-fit">
      <h3 class="text-lg font-semibold dark:text-white">Order Summary</h3>
      <div class="mt-4 space-y-2 text-sm">
        <div class="flex justify-between"><span class="text-gray-500 dark:text-gray-400">Subtotal</span><span class="dark:text-white">$89.97</span></div>
        <div class="flex justify-between"><span class="text-gray-500 dark:text-gray-400">Shipping</span><span class="dark:text-white">$4.99</span></div>
        <div class="border-t border-gray-200 pt-2 dark:border-gray-700"><div class="flex justify-between font-bold"><span class="dark:text-white">Total</span><span class="dark:text-white">$94.96</span></div></div>
      </div>
      <button class="mt-4 w-full rounded-lg bg-primary-600 py-3 text-sm font-semibold text-white hover:bg-primary-700">Checkout</button>
    </div>
  </div>
</div>`
  },
  {
    id: 'docs-command-center',
    title: 'Docs Command Center',
    description: 'Documentation page with command palette trigger, article rail, and sticky table of contents.',
    category: 'blog',
    tags: ['Docs', 'Knowledge Base', 'Sidebar'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-10 w-full`, label: 'Command Bar' },
      { class: 'flex flex-col gap-4 lg:flex-row' },
      { class: `${P} h-10 w-full`, label: 'Footer' }
    ],
    code: `<div class="min-h-screen bg-white dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold text-gray-900 dark:text-white">Docs Hub</a>
      <button class="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-300">⌘K Search</button>
    </div>
  </header>
  <div class="mx-auto max-w-7xl px-6 py-8">
    <div class="mb-6 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">Quick actions, shortcuts, and recent articles.</div>
    <div class="flex flex-col gap-8 lg:flex-row">
      <aside class="w-full rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 lg:w-64">
        <nav class="space-y-1">
          <a href="#" class="block rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-900 dark:bg-gray-800 dark:text-white">Getting Started</a>
          <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800">Components</a>
          <a href="#" class="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800">Patterns</a>
        </nav>
      </aside>
      <article class="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-900">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Build faster with reusable primitives</h1>
        <p class="mt-4 text-gray-600 dark:text-gray-400">Long-form documentation content, examples, and callouts live here.</p>
      </article>
      <aside class="w-full rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 lg:w-56">
        <p class="text-sm font-semibold text-gray-900 dark:text-white">On this page</p>
        <div class="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
          <a href="#" class="block hover:text-gray-900 dark:hover:text-white">Overview</a>
          <a href="#" class="block hover:text-gray-900 dark:hover:text-white">Usage</a>
          <a href="#" class="block hover:text-gray-900 dark:hover:text-white">Examples</a>
        </div>
      </aside>
    </div>
  </div>
</div>`
  },
  {
    id: 'support-hub',
    title: 'Support Hub',
    description: 'Help center landing page with search, status cards, and issue categories.',
    category: 'landing',
    tags: ['Support', 'Help Center', 'Search'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: `${P3} h-24 w-full`, label: 'Hero Search' },
      { class: 'grid grid-cols-1 gap-4 sm:grid-cols-3' },
      { class: 'grid grid-cols-1 gap-4 md:grid-cols-2' }
    ],
    code: `<div class="min-h-screen bg-surface-50 dark:bg-gray-950">
  <header class="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <a href="/" class="text-xl font-bold text-gray-900 dark:text-white">Support</a>
      <a href="#" class="text-sm text-gray-500 dark:text-gray-400">System status</a>
    </div>
  </header>
  <section class="mx-auto max-w-7xl px-6 py-16">
    <div class="rounded-3xl bg-linear-to-br from-primary-600 to-emerald-500 px-8 py-12 text-white">
      <p class="text-sm font-medium text-primary-100">How can we help?</p>
      <h1 class="mt-3 text-4xl font-bold">Search guides, incidents, and FAQs</h1>
      <div class="mt-6 rounded-2xl bg-white/95 p-2 text-gray-900">
        <input type="text" placeholder="Search for articles or issues..." class="w-full rounded-xl px-4 py-3 outline-none" />
      </div>
    </div>
    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900"><p class="text-sm text-gray-500 dark:text-gray-400">Live status</p><p class="mt-2 text-xl font-semibold text-gray-900 dark:text-white">All systems operational</p></div>
      <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900"><p class="text-sm text-gray-500 dark:text-gray-400">Avg. response</p><p class="mt-2 text-xl font-semibold text-gray-900 dark:text-white">12 minutes</p></div>
      <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900"><p class="text-sm text-gray-500 dark:text-gray-400">Resolved today</p><p class="mt-2 text-xl font-semibold text-gray-900 dark:text-white">48 tickets</p></div>
    </div>
  </section>
</div>`
  },
  {
    id: 'pricing-comparison',
    title: 'Pricing Comparison',
    description: 'Plan comparison page with sticky billing toggle and feature matrix.',
    category: 'landing',
    tags: ['Pricing', 'Comparison', 'Plans'],
    containerClass: 'flex flex-col gap-4',
    regions: [
      { class: `${P3} h-16 w-full`, label: 'Hero' },
      { class: `${P} h-10 w-full`, label: 'Billing Toggle' },
      { class: `${P2} h-64 w-full`, label: 'Comparison Table' }
    ],
    code: `<div class="min-h-screen bg-white px-6 py-16 dark:bg-gray-950">
  <div class="mx-auto max-w-7xl">
    <div class="mx-auto max-w-3xl text-center">
      <p class="text-sm font-semibold text-primary-600 dark:text-primary-400">Pricing</p>
      <h1 class="mt-3 text-4xl font-bold text-gray-900 dark:text-white">Choose the plan that fits your team</h1>
      <div class="mt-6 inline-flex rounded-full bg-gray-100 p-1 dark:bg-gray-900">
        <button class="rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-900 dark:bg-gray-800 dark:text-white">Monthly</button>
        <button class="rounded-full px-4 py-2 text-sm text-gray-500 dark:text-gray-400">Yearly</button>
      </div>
    </div>
    <div class="mt-10 overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700">
      <div class="grid grid-cols-4 border-b border-gray-200 bg-gray-50 text-sm font-medium text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400">
        <div class="p-4">Feature</div><div class="p-4">Starter</div><div class="p-4">Growth</div><div class="p-4">Scale</div>
      </div>
      <div class="grid grid-cols-4 divide-x divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-950">
        <div class="space-y-4 p-4 text-sm text-gray-600 dark:text-gray-400"><p>Projects</p><p>Team members</p><p>Analytics</p></div>
        <div class="space-y-4 p-4 text-sm text-gray-900 dark:text-white"><p>3</p><p>2</p><p>Basic</p></div>
        <div class="space-y-4 p-4 text-sm text-gray-900 dark:text-white"><p>20</p><p>10</p><p>Advanced</p></div>
        <div class="space-y-4 p-4 text-sm text-gray-900 dark:text-white"><p>Unlimited</p><p>Unlimited</p><p>Custom</p></div>
      </div>
    </div>
  </div>
</div>`
  },
  {
    id: 'control-room',
    title: 'Control Room',
    description: 'Operational dashboard shell with KPI strip, alert feed, and command rail.',
    category: 'dashboard',
    tags: ['Operations', 'Monitoring', 'Command Center'],
    containerClass: 'flex h-80 flex-col gap-4',
    regions: [
      { class: `${P} h-10 w-full`, label: 'Header' },
      { class: 'grid grid-cols-2 gap-3 sm:grid-cols-4' },
      { class: 'grid flex-1 grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]' }
    ],
    code: `<div class="min-h-screen bg-gray-950 text-white">
  <header class="border-b border-white/10 px-6 py-4">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <h1 class="text-xl font-semibold">Control Room</h1>
      <button class="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">Run sync</button>
    </div>
  </header>
  <main class="mx-auto max-w-7xl px-6 py-8">
    <div class="grid gap-4 md:grid-cols-4">
      <div class="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4"><p class="text-sm text-emerald-200/80">Healthy services</p><p class="mt-2 text-3xl font-bold">18</p></div>
      <div class="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4"><p class="text-sm text-amber-100/80">Warnings</p><p class="mt-2 text-3xl font-bold">03</p></div>
      <div class="rounded-2xl border border-red-500/20 bg-red-500/10 p-4"><p class="text-sm text-red-100/80">Incidents</p><p class="mt-2 text-3xl font-bold">01</p></div>
      <div class="rounded-2xl border border-white/10 bg-white/5 p-4"><p class="text-sm text-white/60">Latency</p><p class="mt-2 text-3xl font-bold">82ms</p></div>
    </div>
    <div class="mt-6 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <section class="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 class="text-sm font-semibold text-white/80">Live signal map</h2>
        <div class="mt-4 h-72 rounded-2xl border border-dashed border-white/10 bg-[radial-gradient(circle_at_top,rgba(20,184,166,0.18),transparent_40%)]" />
      </section>
      <aside class="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 class="text-sm font-semibold text-white/80">Alerts</h2>
        <div class="mt-4 space-y-3 text-sm">
          <div class="rounded-2xl border border-red-500/20 bg-red-500/10 p-3">API edge latency spike</div>
          <div class="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3">Cache warmup delayed</div>
          <div class="rounded-2xl border border-white/10 bg-black/20 p-3">Deploy queue is clear</div>
        </div>
      </aside>
    </div>
  </main>
</div>`
  }
]


export function getLayoutsByCategory(category: SkeletonCategory): SkeletonLayout[] {
  return skeletonLayouts.filter((l) => l.category === category)
}

export function getLayoutById(id: string): SkeletonLayout | undefined {
  return skeletonLayouts.find((l) => l.id === id)
}
