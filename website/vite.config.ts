import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
// 图片压缩插件（需要先安装依赖）
// import viteImagemin from 'vite-plugin-imagemin'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/MTDP1.0/',
  plugins: [
    vue(),
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        {
          'naive-ui': [
            'useDialog',
            'useMessage',
            'useNotification',
            'useLoadingBar'
          ]
        }
      ],
      dts: 'auto-imports.d.ts'
    }),
    Components({
      resolvers: [NaiveUiResolver()],
      dts: 'components.d.ts'
    })
    // 图片压缩插件配置（需要先安装依赖）
    // viteImagemin({
    //   mozjpeg: { quality: 80, progressive: true },
    //   pngquant: { quality: [0.65, 0.8] },
    //   svgo: {
    //     plugins: [
    //       { name: 'removeViewBox', active: false },
    //       { name: 'removeEmptyAttrs', active: false }
    //     ]
    //   }
    // })
  ],
  // 构建优化配置
  build: {
    rollupOptions: {
      output: {
        // 代码分割策略
        manualChunks: {
          // Vue核心库单独打包
          'vue-vendor': ['vue', 'vue-router'],
          // Naive UI单独打包
          'naive-ui': ['naive-ui'],
          // ECharts图表库单独打包
          'echarts': ['echarts'],
          // 图标库单独打包
          'icons': ['@vicons/ionicons5']
        },
        // 文件命名规则，添加hash便于缓存管理
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },
    // chunk大小警告限制提高到1000KB
    chunkSizeWarningLimit: 1000,
    // 启用CSS代码分割
    cssCodeSplit: true,
    // 使用terser进行代码压缩
    minify: 'terser',
    terserOptions: {
      compress: {
        // 生产环境移除console.log
        drop_console: true,
        // 移除debugger
        drop_debugger: true,
        // 移除无用代码
        pure_funcs: ['console.log']
      }
    },
    // 生产环境不生成source map，减小体积
    sourcemap: false,
    // 资源内联限制：小于4KB的资源转为base64
    assetsInlineLimit: 4096
  },
  // 开发服务器配置
  server: {
    port: 5173,
    open: true,
    // 自动监听文件变化
    watch: {
      usePolling: false
    }
  },
  // 预览服务器配置
  preview: {
    port: 4173,
    open: true
  }
})
