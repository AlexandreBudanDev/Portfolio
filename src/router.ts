import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { projects, site } from './content/site'
import { jumpTo, ScrollTrigger } from './lib/motion'
import { coverPage, revealPage } from './lib/transition'
import HomePage from './pages/HomePage.vue'
import LegalPage from './pages/LegalPage.vue'
import ProjectPage from './pages/ProjectPage.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    {
      path: '/projects/:id',
      name: 'project',
      component: ProjectPage,
      props: true,
      beforeEnter: (to) => projects.some((project) => project.id === to.params.id) || { name: 'home' },
    },
    { path: '/mentions-legales', name: 'legal', component: LegalPage },
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
})

// The first load is handled by the preloader; later page changes are covered
// by the transition, swapped while hidden, then revealed.
router.beforeEach(async (to, from) => {
  if (!from.name || to.path === from.path) return
  const project = projects.find((entry) => entry.id === to.params.id)
  await coverPage(project?.ticker ?? site.ticker)
})

router.afterEach(async (to, from) => {
  if (!from.name || to.path === from.path) return
  await nextTick()
  ScrollTrigger.refresh()
  jumpTo(to.hash || 0)
  await revealPage()
})
