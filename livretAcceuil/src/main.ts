import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // adapte le chemin

const app = createApp(App)
app.use(router)
app.mount('#app')