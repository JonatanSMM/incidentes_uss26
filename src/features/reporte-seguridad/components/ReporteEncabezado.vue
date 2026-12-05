<script setup>
import { institucion } from '../data/institucion'
import fondoHospital from '../../../assets/hospital-entrada.png'

const fondoHeader = `url(${fondoHospital})`
</script>

<template>
  <header class="top" :style="{ '--header-bg': fondoHeader }">
    <div class="brand">
      <slot name="logo">
        <img class="logo-institucional" :src="institucion.logoUrl" alt="Logo de Hospital Las Mercedes">
      </slot>
    </div>

    <div class="title">
      <h1>Seguridad del Paciente</h1>
      <p>Hospital Las Mercedes · Calidad</p>
    </div>

  </header>
</template>

<style scoped src="./ReporteEncabezado.css"></style>
