import { createApp } from 'vue'
import './style.css' // Pastikan file ini ada dan isinya @import "tailwindcss";
import App from './App.vue'
import router from './router' // Mengarah ke src/router/index.js

const app = createApp(App)
app.use(router) // Router harus di-use sebelum mount
app.mount('#app')