import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/HomePage.vue')
    },
    {
      path: '/blocks',
      name: 'blocks',
      component: () => import('@/pages/BlocksPage.vue')
    },
    {
      path: '/blocks/:slug',
      name: 'block-preview',
      component: () => import('@/pages/BlockPreviewPage.vue'),
      props: true
    },
    {
      path: '/layouts',
      name: 'layouts',
      component: () => import('@/pages/LayoutsPage.vue')
    },
    {
      path: '/layouts/dashboard',
      name: 'layout-dashboard',
      component: () => import('@/pages/layouts/DashboardPreview.vue')
    },
    {
      path: '/layouts/auth',
      name: 'layout-auth',
      component: () => import('@/pages/layouts/AuthPreview.vue')
    },
    {
      path: '/skeleton-layouts',
      name: 'skeleton-layouts',
      component: () => import('@/pages/SkeletonLayoutsPage.vue')
    },
    {
      path: '/skeleton-layouts/:id',
      name: 'skeleton-preview',
      component: () => import('@/pages/SkeletonPreviewPage.vue')
    },
    {
      path: '/layout-builder',
      name: 'layout-builder',
      component: () => import('@/pages/LayoutBuilderPage.vue')
    },
    {
      path: '/tools',
      name: 'tools',
      component: () => import('@/pages/ToolsPage.vue')
    },
    {
      path: '/tools/clip-path-builder',
      name: 'clip-path-builder',
      component: () => import('@/pages/ClipPathBuilderPage.vue')
    },
    {
      path: '/tools/svg-editor',
      name: 'svg-editor',
      component: () => import('@/pages/SvgEditorPage.vue')
    }
  ]
})

export default router
