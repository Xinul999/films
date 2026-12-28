import { createRouter, createWebHistory } from 'vue-router'
import AccueilView from '../views/AccueilView.vue';
import CatalogueView from '../views/CatalogueView.vue';
import FilmNouveauView from '../views/FilmNouveauView.vue';

const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/',
            name: 'accueil',
            component: AccueilView
        },
        {
            path: '/catalogue',
            name: 'catalogue',
            component: CatalogueView
        },
        {
            path: '/film-nouveau',
            name: 'film-nouveau',
            component: FilmNouveauView
        }
    ]
})

/** Name : createRouter
* Comment : fonction pour utiliser le routeur avec ses routes
*/
export default router;