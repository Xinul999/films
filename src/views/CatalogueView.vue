<script setup lang="ts">
import {computed} from "vue";
import {type Film, useGetFilms} from "@/api/generated/films.ts";
import FilmListe from "@/components/FilmListe.vue";
import {premierePhrase} from "@/utile/utile.ts";
import {NSpin} from "naive-ui";
// TODO : Ajouter un composant pour le filtrage
const { data: reponse, isPending, isError, error } = useGetFilms();

const films = computed<Film[]>(() => {
  if(reponse.value?.status === 200){
    return premierePhrase(reponse.value?.data);
  }
  return [];
});

</script>

<template>
  <p v-if="isPending" class="flex-container">Chargement des films depuis le serveur  <NSpin/></p>
  <p v-else-if="isError" class="error">Impossible de joindre le serveur Prism : {{ error?.message }}</p>
  <template v-else>
    <FilmListe :films />
  </template>

</template>