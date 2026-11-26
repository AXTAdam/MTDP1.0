import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'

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

  build: {
    rollupOptions: {
      output: {

        manualChunks: {

          'vue-vendor': ['vue', 'vue-router'],

          'naive-ui': ['naive-ui'],

          'echarts': ['echarts'],

          'icons': ['@vicons/ionicons5']
        },

        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },

    chunkSizeWarningLimit: 1000,

    cssCodeSplit: true,

    minify: 'terser',
    terserOptions: {
      compress: {

        drop_console: true,

        drop_debugger: true,

        pure_funcs: ['console.log']
      }
    },

    sourcemap: false,

    assetsInlineLimit: 4096
  },

  server: {
    port: 5173,
    open: true,

    watch: {
      usePolling: false
    }
  },

  preview: {
    port: 4173,
    open: true
  }
})
