<script setup>
import mainnav from './components/mainnav.vue'
</script>

<template>

<div class="app-shell">

  <mainnav />

  <main class="contenedor">

    <RouterView />

  </main>

</div>

</template>

<style>

body{
  margin:0;
  font-family:Arial, Helvetica, sans-serif;
  background:#eef3ff;
}

.app-shell{
  min-height:100vh;
}

.contenedor{
  max-width:1200px;
  margin:auto;
  padding:30px;
}

</style>