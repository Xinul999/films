import { defineConfig } from 'orval';

export default defineConfig({
    cinematheque: {
        input: './openapi.yaml',
        output: {
            target: './src/api/generated/films.ts', // Fichier unique à générer
            client: 'vue-query',                    // Génère des composables TanStack pour Vue
            httpClient: 'fetch',                    // Utilise l'API native fetch
            baseUrl: 'http://127.0.0.1:4010',       // Adresse du serveur simulé Prism
        },
    },
});
