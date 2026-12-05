<script setup>
import { useReporte } from '../../composables/useReporteSeguridad'
import { CLASIFICACION, gravedades } from '../../data/opciones'

const { form, errores } = useReporte()
</script>

<template>
  <fieldset class="bloque">
    <legend>2. Clasificación del suceso</legend>
    <label class="radio grande"><input type="radio" v-model="form.clasificacion" :value="CLASIFICACION.INCIDENTE">
      <span><b>Incidente</b><em>Suceso que no llegó a causar daño al paciente.</em></span></label>
    <label class="radio grande"><input type="radio" v-model="form.clasificacion" :value="CLASIFICACION.EVENTO_ADVERSO">
      <span><b>Evento Adverso</b><em>Suceso que sí causó daño al paciente.</em></span></label>
    <small v-if="errores.clasificacion">{{ errores.clasificacion }}</small>
    <template v-if="form.clasificacion === CLASIFICACION.EVENTO_ADVERSO">
      <div class="grupo">Gravedad del evento adverso <b>*</b></div>
      <div class="pills">
        <label v-for="g in gravedades" :key="g.valor" :class="['pill', g.clase, { on: form.gravedad === g.valor }]">
          <input type="radio" v-model="form.gravedad" :value="g.valor"> {{ g.valor }}</label>
      </div>
      <small v-if="errores.gravedad">{{ errores.gravedad }}</small>
    </template>
  </fieldset>
</template>
