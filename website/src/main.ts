import { createApp, h } from 'vue'
import { NLoadingBarProvider } from 'naive-ui'
import './style.css'
import App from './App.vue'
import router from './router'

createApp({ render: () => h(NLoadingBarProvider, null, { default: () => h(App) }) }).use(router).mount('#app')
