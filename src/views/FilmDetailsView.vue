<script setup lang="ts">
import {computed, ref} from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
  id: {
    type: String,
    required: true
  }
});


// création d'une propriété calculée nommée film qui recherche un film spécifique
// dans le magasin, en comparant son identifiant à celui passé en paramètre du composant ;
// si props.id ou la liste des films change, film se met à jour automatiquement
const film = ref(null);
const supprimerFilm = (id :number) => {

}
</script>

<template>
  <section>
    <!--Affichage des détails du film : titre du film dans un titre HTML,
    année et genre dans des paragraphes distincts, bouton de suppression à la suite -->
    <article v-if="film">

    </article>

    <p v-else>
      Film introuvable.
    </p>

    <p>
      <RouterLink :to="{ name: 'catalogue' }">
        Retour au catalogue
      </RouterLink>
    </p>
  </section>
</template>