import './assets/style.css'

import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import { VueQueryPlugin } from '@tanstack/vue-query';
import {createPinia} from "pinia";

createApp(App)
    .use(VueQueryPlugin)
    .use(createPinia())
    .use(router)
    .mount('#app')
