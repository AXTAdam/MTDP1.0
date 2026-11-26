import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'


const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'welcome',
    component: () => import('../views/Welcome.vue')
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: { preload: true }
  },
  {
    path: '/browse',
    component: () => import('../views/Browse.vue')
  },
  {
    path: '/contactus',
    component: () => import('../views/Contact-us.vue')
  },
  {
    path: '/download',
    component: () => import('../views/Download.vue')
  },
  {
    path: '/visualization',
    component: () => import('../views/Visualization.vue'),
    meta: { chunkName: 'visualization' }
  },
  {
    path: '/dtool_detail',
    component: () => import('../views/DTool_detail.vue'),
    props: route => ({
      pmids: typeof route.query.pmids === 'string' ? route.query.pmids.split(',') : []
    })
  },
  {
    path: '/dtool_detail2',
    component: () => import('../views/DTool_detail2.vue'),
    props: route => ({
      pmids: typeof route.query.pmids === 'string' ? route.query.pmids.split(',') : []
    })
  },
  {
    path: '/digital_tool',
    component: () => import('../views/Digital_Tool.vue'),
    redirect: '/digital_tool/writing-header',
    children: [
      {
        path: 'writing-header',
        name: 'writing-header',
        component: () => import('../components/DT_WritingHeader.vue')
      },
      {
        path: 'introduction',
        name: 'introduction',
        component: () => import('../components/DT_Introduction.vue')
      },
      {
        path: 'how-to-start',
        name: 'how-to-start',
        component: () => import('../components/DT_HowToStart.vue')
      },
      {
        path: 'troubleshooting',
        name: 'troubleshooting',
        component: () => import('../components/DT_Troubleshooting.vue')
      },
      {
        path: 'thanks',
        name: 'thanks',
        component: () => import('../components/DT_Thanks.vue')
      },
      {
        path: 'disorders-questionnaire',
        name: 'disorders-questionnaire',
        component: () => import('../components/DT_DisordersQuestionnaire.vue')
      },
      {
        path: 'music-preference',
        name: 'music-preference',
        component: () => import('../components/DT_MusicPreference.vue')
      },
      {
        path: 'literature-system',
        name: 'literature-system',
        component: () => import('../components/DT_LiteratureSystem.vue')
      },
      {
        path: 'download-mtdp',
        name: 'download-mtdp',
        component: () => import('../components/DT_DownloadMTDP.vue')
      },
      {
        path: 'learning-resources',
        name: 'learning-resources',
        redirect: { name: 'home', hash: '#basics', force: true }
      }
    ]
  }
]


const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior(to, _from, savedPosition) {
    if (to.name === 'home' && to.hash === '#basics') return false
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

router.beforeEach(to => {
  if (to.name === 'welcome' && to.hash === '#basics') {
    return { name: 'home', hash: to.hash, query: to.query, replace: true, force: true }
  }
  return true
})

export default router
