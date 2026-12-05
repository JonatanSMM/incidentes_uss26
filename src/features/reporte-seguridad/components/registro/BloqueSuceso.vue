<script setup>
import { useReporte } from '../../composables/useReporteSeguridad'
import { turnos } from '../../data/opciones'

const { form, errores } = useReporte()
</script>

<template>
  <fieldset class="bloque">
    <legend>4. Fecha y turno del suceso</legend>
    <div class="fila">
      <label>Fecha del suceso <b>*</b>
        <input type="date" v-model="form.fechaSuceso" :class="{ err: errores.fechaSuceso }">
        <small v-if="errores.fechaSuceso">{{ errores.fechaSuceso }}</small></label>
      <label>Turno <b>*</b>
        <select v-model="form.turno" :class="{ err: errores.turno }">
          <option value="" disabled>Seleccione un turno</option>
          <option v-for="t in turnos" :key="t">{{ t }}</option>
        </select>
        <small v-if="errores.turno">{{ errores.turno }}</small></label>
    </div>
  </fieldset>
</template>
