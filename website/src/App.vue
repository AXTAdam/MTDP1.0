<script lang="ts">
import { repositoryUrl, dataPackUrl } from "./repository"
import { CodeDownloadOutline as DownloadIcon } from '@vicons/ionicons5'
import { CloudUploadOutline } from '@vicons/ionicons5'
import { NConfigProvider, GlobalThemeOverrides } from 'naive-ui'
import { NButton } from 'naive-ui'
import { NLayout, NLayoutHeader } from 'naive-ui'
import { defineComponent } from 'vue';
import { useRouter } from 'vue-router'
import { useLoadingBar } from 'naive-ui'

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#3880FF',
    primaryColorHover: '#3880FF',
  },
  Select: {
    peers: {
      InternalSelection: {
        textColor: '#3880FF'
      }
    }
  }
}

const Browse_options = [
  {
    label: 'Disease',
    key: 'disease',
  },
  {
    label: 'Target Group',
    key: 'target group',
  },
  {
    type: 'divider',
    key: 'd1'
  },
  {
    label: 'Music-based intervention',
    key: 'Music-based intervention',
  },
  {
    label: 'Music therapeutic technique',
    key: 'Music therapeutic technique',
  },
  {
    label: 'Session content',
    key: 'Session content',
  },
  {
    label: 'Music selection',
    key: 'Music selection',
  },
  {
    type: 'divider',
    key: 'd1'
  },
  {
    label: 'Study',
    key: 'study',
  },
  {
    label: 'Reference',
    key: 'reference',
  }
]

export default defineComponent({
  setup() {
    const router = useRouter()
    const loadingBar = useLoadingBar()

    // 路由守卫：添加加载进度条
    router.beforeEach(() => {
      loadingBar.start()
    })

    router.afterEach(() => {
      loadingBar.finish()
    })

    return {
      repositoryUrl,
      dataPackUrl,
      themeOverrides,
      Browse_options,
      CloudUploadOutline,
      DownloadIcon

    };
  }
});

</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
      <div class="page-container">
        <n-layout class="main-layout">
          <n-scrollbar trigger="none">
            <n-layout-header>
              <nav style="display: flex; align-items: center; justify-content: space-between; background-color: white; padding: 0 16%; height: 70px;">
                <ul style="display: flex; align-items: center; gap: 20px; list-style: none;">
                  <li>
                    <!-- <img src="./assets/music-therapy (2).png" class="logo" alt="Logo" /> -->
                  </li>
                  <li>
                    <n-button
                      text
                      tag="a"
                      type="primary"
                      @click="$router.push('/')"
                    >
                      <p class="navi">MTKB</p>
                    </n-button>
                  </li>
                  <li>
                    <n-button
                      color="#ECF0F6"
                      size="tiny"
                      @click="$router.push('/')"
                    >
                      <p class="navi">1.0.3</p>
                    </n-button>
                  </li>
                </ul>

                <ul style="display: flex; align-items: center; gap: 30px; list-style: none;">
                  <li>
                    <n-button
                      text
                      tag="a"
                      type="primary"
                      :class="{ active: $route.path === '/' }"
                      @click="$router.push('/')"
                    >
                      <p class="navi">Home</p>
                    </n-button>
                  </li>
                  <li>
                    <n-button
                      text
                      tag="a"
                      type="primary"
                      :class="{ active: $route.path === '/browse' }"
                      @click="$router.push('/browse')"
                    >
                      <p class="navi">Browse</p>
                    </n-button>
                  </li>
                  <li>
                    <n-button
                      text
                      tag="a"
                      type="primary"
                      :class="{ active: $route.path === '/visualization' }"
                      @click="$router.push('/visualization')"
                    >
                      <p class="navi">Visualization</p>
                    </n-button>
                  </li>
                  <li>
                    <n-button
                      text
                      tag="a"
                      type="primary"
                      :class="{ active: $route.path.startsWith('/digital_tool') }"
                      @click="$router.push('/digital_tool/writing-header')"
                    >
                      <p class="navi">Digital Tool</p>
                    </n-button>
                  </li>
                  <li>
                    <n-button
                      text
                      tag="a"
                      type="primary"
                      :class="{ active: $route.path === '/contactus' }"
                      @click="$router.push('/contactus')"
                    >
                      <p class="navi">Help</p>
                    </n-button>
                  </li>
                  <li>
                    <n-button
                      text
                      tag="a"
                      :href="repositoryUrl" rel="noopener"
                      target="_blank"
                      type="primary"
                      icon-placement="right"
                    >
                      <template #icon>
                        <n-icon>
                          <CloudUploadOutline color="#929EB7"/>
                        </n-icon>
                      </template>
                      <p class="navi">Github</p>
                    </n-button>
                  </li>
                  <n-button
                    color="#ECF0F6"
                    border-radius="30"
                    icon-placement="right"
                    tag="a"
                    :href="dataPackUrl"
                    target="_blank"
                    rel="noopener"
                    >
                    <template #icon>
                      <n-icon>
                        <DownloadIcon color="#929EB7"/>
                      </n-icon>
                    </template>
                    <p class="navi">Data Pack</p>
                  </n-button>
                </ul>
              </nav>
            </n-layout-header>
            <div class="content-container">
              <!-- 路由过渡动画 -->
              <router-view v-slot="{ Component }">
                <transition name="fade-slide" mode="out-in">
                  <component :is="Component" />
                </transition>
              </router-view>
            </div>
          </n-scrollbar>
        </n-layout>
        <div id="fixed-player">
            <h2>Music Player</h2>
            <audio controls>
              <source src="./assets/The Way - Florian Bur.mp3" type="audio/mpeg">
              Your browser does not support the audio element.
            </audio>
          </div>
        <n-layout-footer class="footer">
            <div class="footer-container">
              <img src="./assets/west china hospital.png" style="height: 2em;margin-right: 10px;" alt="Logo" />
              <div style="font-size: 12px;color: #a1aab8;">
                Institutes for Systems Genetics, West China Hospital
                <br>
                Copyright @ 2023 ISG. All Rights Reserved.
              </div>
            </div>
        </n-layout-footer>
      </div>
  </n-config-provider>
</template>


<style scoped>
html, body {
  height: 100%;
  margin: 0;
}

.page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-layout {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.content-container {
  flex: 1;
  padding: 16px; /* 可选：添加内容容器的内边距 */
}

.logo {
  height: 2em; /* 设置logo的高度为2em */
  padding: 0em; /* 设置logo的内边距为0em */
  will-change: filter; /* 声明filter属性将会被改变 */
  transition: filter 300ms; /* 设置过渡效果，当filter属性改变时，过渡时间为300毫秒 */
}

.logo:hover {
  filter: drop-shadow(0 0 2em #242424); /* 当鼠标悬停在logo上时，添加一个2em的阴影效果，颜色为#242424 */
}

/* 普通状态 */
.navi {
  color: #3d3d3d;
  font-weight: bold;
  transition: color 0.3s ease, transform 0.3s ease; /* 平滑过渡 */
  position: relative;
  display: inline-block; /* 使下划线动画有效 */
}

/* 悬停状态 */
.navi:hover {
  color: #3880FF; /* 鼠标悬停时的颜色 */
  transform: translateY(-2px); /* 悬停时文字轻微向上移动 */
  text-shadow: 0px 4px 10px rgba(56, 128, 255, 0.4); /* 悬停时的文字阴影 */
}

/* 悬停时的下划线动画 */
.navi::before {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background-color: #3880FF; /* 下划线颜色 */
  transition: width 0.3s ease;
}

/* 鼠标悬停时下划线展开 */
.navi:hover::before {
  width: 100%;
}

/* 激活状态 */
.active .navi {
  color: #3880FF; /* 激活状态的按钮文字颜色 */
  font-weight: bold; /* 激活状态的按钮文字加粗 */
  position: relative;
}

/* 激活状态的背景渐变和下划线动画 */
.active .navi::before {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 100%;
  height: 2px;
  background-color: #3880FF;
}

/* 激活状态时鼠标悬停的效果 */
.active .navi:hover {
  background: linear-gradient(90deg, rgba(56,128,255,1) 0%, rgba(28,110,209,1) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent; /* 渐变文字效果 */
  transform: scale(1.05); /* 激活状态下悬停时轻微放大 */
}


body {
  font-family: var(--f-family-display);
}

.footer {
  margin-top: auto; /* 确保页脚推到页面底部 */
}

.footer-container {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #F8F8FC;
  padding: 0 16%;
  height: 128px;
}

a {
  margin-left: 20px;
}

#fixed-player {
  position: fixed;
  bottom: 20px; /* Adjust this value to set the distance from the bottom */
  left: 10%;
  width: 300px;
  transform: translateX(-50%);
  background-color: transparent; /* Set background to transparent */
  padding: 10px; /* Optional: Add padding */
  z-index: 1000; /* Ensure it's above other elements */
}

audio {
  width: 100%; /* Make the audio player full width */
  color:#3880FF
}

/* 路由过渡动画 */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* 移动端响应式适配 */
@media (max-width: 768px) {
  /* 导航栏调整 */
  nav {
    padding: 0 20px !important;
    height: auto !important;
    flex-wrap: wrap;
    padding-top: 10px !important;
    padding-bottom: 10px !important;
  }

  nav ul:first-child {
    gap: 10px !important;
  }

  nav ul:last-child {
    gap: 15px !important;
    flex-wrap: wrap;
    justify-content: center;
  }

  .navi {
    font-size: 14px !important;
  }

  /* 隐藏部分导航按钮或调整布局 */
  nav ul:last-child li:nth-child(n+4) {
    display: none; /* 移动端隐藏部分导航 */
  }

  /* 音乐播放器调整 */
  #fixed-player {
    width: 90% !important;
    left: 5% !important;
    bottom: 10px !important;
    transform: none !important;
  }

  #fixed-player h2 {
    font-size: 14px !important;
  }

  /* 页脚调整 */
  .footer-container {
    padding: 0 20px !important;
    height: auto !important;
    padding-top: 20px !important;
    padding-bottom: 20px !important;
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }

  .content-container {
    padding: 10px !important;
  }

  /* 移动端缩短过渡时间 */
  .fade-slide-enter-active,
  .fade-slide-leave-active {
    transition: all 0.2s ease;
  }
}

@media (max-width: 480px) {
  /* 小屏幕进一步优化 */
  .navi {
    font-size: 12px !important;
  }

  nav ul:last-child li {
    display: none; /* 小屏幕隐藏更多导航 */
  }

  nav ul:last-child li:first-child,
  nav ul:last-child li:nth-child(2) {
    display: block; /* 仅保留主要导航 */
  }

  /* 内容区域调整 */
  .content-container {
    padding: 5px !important;
  }

  /* 页脚进一步优化 */
  .footer-container {
    font-size: 10px !important;
  }

  #fixed-player {
    width: 95% !important;
    left: 2.5% !important;
  }
}

/* 平板设备优化 */
@media (min-width: 769px) and (max-width: 1024px) {
  nav {
    padding: 0 10% !important;
  }

  .footer-container {
    padding: 0 10% !important;
  }

  #fixed-player {
    width: 400px !important;
    left: 50% !important;
  }
}
</style>
