import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import '@fontsource/lexend/400.css'
import '@fontsource/lexend/600.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
