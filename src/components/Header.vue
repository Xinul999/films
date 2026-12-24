<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <header>
    <h1>Cinémathèque</h1>

    <!-- menu de navigation de l'application -->
    <nav>
      <p>
        <RouterLink :to="{ name: 'accueil' }">
          Accueil
        </RouterLink>
      </p>

      <p>
        <RouterLink :to="{ name: 'catalogue' }">
          Catalogue
        </RouterLink>
      </p>

      <p>
        <RouterLink :to="{ name: 'film-nouveau' }">
          Ajouter un film
        </RouterLink>
      </p>

    </nav>
  </header>

  <main>
    <!--  le composant correspondant à l'URL courante est injecté/affiché dynamiquement
      à la place de <RouterView /> -->
    <RouterView />
  </main>
</template>
<style scoped src="../assets/header.css"></style>