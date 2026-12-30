<script setup lang="ts">
import {computed} from "vue";
import {type Film, useGetFilms} from "@/api/generated/films.ts";
import FilmListe from "@/components/FilmListe.vue";

const { data: reponse, isPending, isError, error } = useGetFilms();

const films = computed<Film[]>(() => {
  if(reponse.value?.status === 200){
    return reponse.value?.data.slice(0, 6)
  }
  return []
});
</script>

<template>
  <p v-if="isPending">Chargement des films depuis le serveur...</p>
  <p v-else-if="isError" class="error">Impossible de joindre le serveur Prism : {{ error?.message }}</p>
  <template v-else>
    <FilmListe :films />
  </template>

</template>