import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

// 使用路由懒加载优化性能，按需加载组件
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: () => import('../views/Home.vue'),
    meta: { preload: true } // 首页预加载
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
    meta: { chunkName: 'visualization' } // 大型图表页面单独chunk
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
        redirect: { path: '/', hash: '#basics' }
      }
    ]
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes, // 路由配置信息
  // 添加平滑滚动行为
  scrollBehavior(to, _from, savedPosition) {
    if (to.path === '/' && to.hash === '#basics') return false
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

export default router // 导出路由实例
