import "@/assets/root.css";
import '@/assets/style.css';

import { createApp } from 'vue';
import router from './router';
import App from "@/App.vue";
import {QueryClient, VueQueryPlugin} from '@tanstack/vue-query';
/*10 * 60 * 1000 millesecondes pour rafraichire le cache */
/* Explciation Grafikart.fr sur Tanstack Vue Query 6:50 */
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 600_000
        }
    }
});

createApp(App)
    .use(VueQueryPlugin, { queryClient: queryClient })
    .use(router)
    .mount('#app')
