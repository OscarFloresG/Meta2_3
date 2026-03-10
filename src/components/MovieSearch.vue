<template>
  <v-card class="pa-4">
    <v-card-title class="d-flex align-center">
      <v-icon icon="mdi-magnify" class="mr-2"></v-icon>
      Buscar Películas
    </v-card-title>
    
    <v-form @submit.prevent="buscarPeliculas">
      <v-text-field
        v-model="searchQuery"
        label="Título de la película"
        variant="outlined"
        density="compact"
      ></v-text-field>

      <v-select
        v-model="searchType"
        label="Tipo"
        :items="['movie', 'series', 'episode']"
        variant="outlined"
        density="compact"
      ></v-select>

      <v-text-field
        v-model="searchYear"
        label="Año"
        variant="outlined"
        density="compact"
      ></v-text-field>

      <v-btn
        block
        color="primary"
        prepend-icon="mdi-magnify"
        type="submit"
        class="mb-2"
      >
        BUSCAR
      </v-btn>

      <v-btn
        block
        variant="outlined"
        prepend-icon="mdi-close"
        @click="limpiar"
      >
        LIMPIAR
      </v-btn>
    </v-form>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search-movies', 'clear-results'])

const searchQuery = ref('')
const searchType = ref('movie')
const searchYear = ref('')

const buscarPeliculas = () => {
  if (!searchQuery.value.trim()) return
  
  emit('search-movies', {
    query: searchQuery.value,
    type: searchType.value,
    year: searchYear.value
  })
}

const limpiar = () => {
  searchQuery.value = ''
  searchType.value = 'movie'
  searchYear.value = ''
  emit('clear-results')
}
</script>