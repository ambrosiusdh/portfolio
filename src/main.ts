import { createApp } from 'vue'
import App from './App.vue'
import { i18n } from './i18n'
import { prepareInitialDocument, router } from './router'
import './assets/main.scss'

void prepareInitialDocument().then(() => {
  createApp(App).use(i18n).use(router).mount('#app')
})
