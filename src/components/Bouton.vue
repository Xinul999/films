<script setup lang="ts">

const {nom = "Bouton"} = defineProps<{
  nom?: string;
}>()

const emitEvent = defineEmits<{
  action: [];
}>()
</script>

<template>
  <button type="button" @click="emitEvent('action')">{{ nom }}</button>
</template>

<style scoped>
button{
  appearance: none;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
}
</style>