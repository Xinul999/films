import './assets/style.css'

import { createApp } from 'vue'
import router from './router/index.js'
import App from './App.vue'
import {createPinia} from "pinia";

createApp(App)
    .use(createPinia())
    .use(router)
    .mount('#app')
