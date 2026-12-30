<script setup lang="ts">
import {computed, type ComputedRef} from "vue";
import {useGetFilms} from "@/api/generated/films.ts";
import FilmListe from "@/components/FilmListe.vue";

const { data: reponse, isPending, isError, error } = useGetFilms();
const films: ComputedRef<any> = computed(() => reponse.value?.data);
</script>

<template>
  <p v-if="isPending">Chargement des films depuis le serveur...</p>
  <p v-else-if="isError" style="color: red;">Impossible de joindre le serveur Prism : {{ error?.message }}</p>
  <template v-else>
    <FilmListe :films />
  </template>

</template>