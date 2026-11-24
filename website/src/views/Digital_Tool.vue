<script lang="ts">
import type { MenuOption } from 'naive-ui'
// import Questionaire_tool from '../components/Questionnaire_tool.vue'
import { useRoute, RouterLink } from 'vue-router'
import { defineComponent, h, ref, watch} from 'vue'

const menuOptions: MenuOption[] = [
  {
    label: () => h('strong', { style: 'font-weight: bold; color: black;' }, 'Preface'),// 通过strong标签加粗，不可点击
    key: 'preface-group',
    type: 'group', // 作为分组，不可点击
    children: [
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'writing-header'
              }
            },
            { default: () => 'Start from Here' }
          ),
        key: 'writing-header'
      }
    ]
  },
  {
    label: () => h('strong', { style: 'font-weight: bold; color: black;' }, 'Usage Instructions'), // 加粗并设置为黑色
    key: 'usage-instructions-group',
    type: 'group',
    children: [
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'introduction'
              },
            },
            { default: () => 'Introduction' }
          ),
        key: 'introduction'
      },
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'how-to-start'
              }
            },
            { default: () => 'How to Begin' }
          ),
        key: 'how-to-start'
      },
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'disorders-questionnaire'
              }
            },
            { default: () => 'Assessment Questionnaire' }
          ),
        key: 'disorders-questionnaire'
      },
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'literature-system'
              }
            },
            { default: () => 'Recommendation System' }
          ),
        key: 'literature-system'
      },
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'download-mtdp'
              }
            },
            { default: () => 'Download' }
          ),
        key: 'download-mtdp'
      },
    ]
  },
  {
    label: () => h('strong', { style: 'font-weight: bold; color: black;' }, 'Common Issues'), // 加粗并设置为黑色
    key: 'common-issues-group',
    type: 'group',
    children: [
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'troubleshooting'
              }
            },
            { default: () => 'Q&A' }
          ),
        key: 'troubleshooting'
      },
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'learning-resources'
              }
            },
            { default: () => 'Links' }
          ),
        key: 'learning-resources'
      }
    ]
  },
  {
    label: () => h('strong', { style: 'font-weight: bold; color: black;' }, 'Thanks'), // 加粗并设置为黑色
    key: 'thanks-group',
    type: 'group',
    children: [
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'thanks'
              }
            },
            { default: () => 'Support / Funding' }
          ),
        key: 'thanks'
      }
    ]
  }
]

export default defineComponent({
  setup() {
    const route = useRoute()

    const selectedKey = ref(route.name as string)

    // 监听路由变化，更新 selectedKey 的值
    watch(route, () => {
      selectedKey.value = route.name as string
    })
    return {
      menuOptions,
      selectedKey

    }
  }
})

</script>

<template>
  <n-space vertical size="large">
    <!-- 整体布局 -->
    <n-layout has-sider style="width: 100%; margin-left: auto; margin-right: auto;">
      <!-- 左侧悬浮菜单栏 -->
      <n-layout-sider width="300" style="position: fixed; top: 0; left: 10%; margin-left: 100px; height: 100vh; padding-top: 200px; height: 1000px; display: flex; justify-content: center; align-items: center;">
        
          <n-menu 
          :options="menuOptions" 
          v-model:value="selectedKey"
          accordion
          />

        
      </n-layout-sider>

      <!-- 右侧内容区域 -->
      <n-layout style="margin-left: 250px; padding: 24px">
        <n-layout-content style="background-color: #fff; padding: 20px;">
          <!-- 路由视图 -->
          <router-view></router-view>
        </n-layout-content>
      </n-layout>
    </n-layout>
  </n-space>
</template>

<!-- scoped关键词是限定样式的作用范围 -->
<style scoped>
/* 设置整个页面的背景色和基本布局 */
n-layout {
  background-color: #f4f4f5;
}

n-layout-header {
  background-color: #fff;
  height: 60px;
  border-bottom: 1px solid #e0e0e0;
}

n-layout-content {
  background-color: #fff;
  padding: 20px;
}

/* .n-layout-sider {
  background-color: #f4f4f5;
  border-right: 1px solid #e0e0e0;
} */

h2{
  font-size: 24px;
  margin-bottom: 0px;
  margin-top: 60px;
  letter-spacing: -0.03em;
}

p{
  color: #3c4b62;
  font-size: 14px;
  line-height: 28px;
  margin-top: 10px;
  letter-spacing: 0px;
}

.lead{
  font-size: 18px;
  line-height: 32px;
  font-weight: 500;
  margin-bottom: 0px;
  /* margin-top: 40px; */
  line-height: 2;
  color: #647080;
}

a {
  color: #3880FF;
  text-decoration: none;
  transition:border-color 0.3s;
  border-bottom:1px solid transparent;
}

</style>
