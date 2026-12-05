<script setup>
import { useReporte } from '../../composables/useReporteSeguridad'
import { CLASIFICACION, gruposEtarios, sexos } from '../../data/opciones'

const { form, errores } = useReporte()
</script>

<template>
  <fieldset class="bloque">
    <legend>3. Datos del paciente</legend>
    <div class="fila">
      <label>Nombres del paciente <b v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO">*</b>
        <input type="text" autocomplete="name" v-model="form.nombres" :class="{ err: form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.nombres }">
        <small v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.nombres">{{ errores.nombres }}</small>
      </label>
      <label>N° de Historia Clínica <b v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO">*</b>
        <input type="text" autocomplete="off" v-model="form.numeroHistoriaClinica" :class="{ err: form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.numeroHistoriaClinica }">
        <small v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.numeroHistoriaClinica">{{ errores.numeroHistoriaClinica }}</small>
      </label>
    </div>
    <div class="fila">
      <label>Grupo Etario <b v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO">*</b>
        <select v-model="form.grupoEtario" :class="{ err: form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.grupoEtario }">
          <option value="" disabled>Seleccione un grupo etario</option>
          <option v-for="grupo in gruposEtarios" :key="grupo" :value="grupo">{{ grupo }}</option>
        </select>
        <small v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.grupoEtario">{{ errores.grupoEtario }}</small></label>
      <label>Sexo <b v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO">*</b>
        <select v-model="form.sexo" :class="{ err: form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.sexo }">
          <option value="" disabled>Seleccione un sexo</option>
          <option v-for="s in sexos" :key="s">{{ s }}</option>
        </select>
        <small v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.sexo">{{ errores.sexo }}</small></label>
    </div>
    <label>Diagnóstico <b v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO">*</b>
      <textarea rows="3" placeholder="Ingrese el diagnóstico principal o motivo de atención" v-model="form.diagnostico" :class="{ err: form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.diagnostico }"></textarea>
      <small v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO && errores.diagnostico">{{ errores.diagnostico }}</small></label>
  </fieldset>
</template>
