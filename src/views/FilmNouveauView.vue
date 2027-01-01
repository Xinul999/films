<script setup lang="ts">
import { useRouter } from 'vue-router';

import FilmAjout from '../components/FilmAjout.vue';

const routeur = useRouter();

const ajouter = (donnees: any) => {
  // la méthode push() du routeur redirige vers une autre vue de l'application ;
  // ici, une fois l'ajout d'un film effectué, on renvoie directement l'utilisateur
  // vers le catalogue de films modifié, grâce à une route nommée
  routeur.push({ name: 'catalogue' });
}
</script>

<template>
  <section>
    <h2>Ajouter un film</h2>

    <!--FilmAjout :genres="magasin.genres" @ajouter="ajouter" /-->
  </section>
</template>