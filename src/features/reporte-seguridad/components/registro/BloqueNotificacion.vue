<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useReporte } from '../../composables/useReporteSeguridad'
import { gruposPersonal } from '../../data/opciones'
import { fechaHoraLocalActual } from '../../data/formulario'
import { obtenerServiciosSeguridad } from '../../services/obtenerServiciosSeguridad'

const { form, errores } = useReporte()
const servicios = ref([])
const cargandoServicios = ref(true)
const mensajeServicios = ref('')
const servicioOtro = 'Otro'
let temporizador

onMounted(async () => {
  form.fechaNotificacion = fechaHoraLocalActual()
  temporizador = setInterval(() => {
    form.fechaNotificacion = fechaHoraLocalActual()
  }, 60_000)

  const resultado = await obtenerServiciosSeguridad()
  servicios.value = resultado.servicios
  mensajeServicios.value = resultado.error || ''
  cargandoServicios.value = false
})

onUnmounted(() => clearInterval(temporizador))

watch(() => form.servicio, (servicio) => {
  if (servicio !== servicioOtro) form.servicioOtro = ''
  delete errores.servicioOtro
})

function normalizarServicioOtro(event) {
  const valor = event.target.value.toLocaleUpperCase('es')
  event.target.value = valor
  form.servicioOtro = valor
  delete errores.servicioOtro
}
</script>

<template>
  <fieldset class="bloque">
    <legend>1. Datos de la notificación</legend>
    <div class="fila">
      <label class="campo-fecha-notificacion">
        <span class="etiqueta-fecha-notificacion">Fecha y hora de notificación</span>
        <span class="control-fecha-notificacion">
          <svg class="icono-fecha-notificacion" aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <input type="datetime-local" v-model="form.fechaNotificacion" disabled :class="{ err: errores.fechaNotificacion }">
        </span>
        <small v-if="errores.fechaNotificacion">{{ errores.fechaNotificacion }}</small>
      </label>
      <label>Servicio <b>*</b>
        <select v-model="form.servicio" :disabled="cargandoServicios" :class="{ err: errores.servicio }">
          <option value="" disabled>{{ cargandoServicios ? 'Cargando servicios...' : 'Seleccione un servicio' }}</option>
          <option v-for="s in servicios" :key="s" :value="s">{{ s }}</option>
          <option :value="servicioOtro">{{ servicioOtro }}</option>
        </select>
        <small v-if="errores.servicio">{{ errores.servicio }}</small>
        <small v-if="mensajeServicios" role="status">{{ mensajeServicios }}</small>
        <input
          v-if="form.servicio === servicioOtro"
          v-model="form.servicioOtro"
          type="text"
          required
          maxlength="120"
          placeholder="Escriba el nombre del servicio"
          :class="{ err: errores.servicioOtro }"
          @input="normalizarServicioOtro"
        >
        <small v-if="errores.servicioOtro">{{ errores.servicioOtro }}</small>
      </label>
    </div>
    <div class="grupo">Personal de salud que notifica <b>*</b></div>
    <div class="radios">
      <label v-for="p in gruposPersonal" :key="p" class="radio">
        <input type="radio" v-model="form.personal" :value="p"> {{ p }}</label>
    </div>
    <small v-if="errores.personal">{{ errores.personal }}</small>
    <label>Número de colegiatura
      <input type="text" inputmode="numeric" autocomplete="off" maxlength="20"
        placeholder="Ingrese el número de colegiatura" v-model="form.colegiatura">
    </label>
  </fieldset>
</template>
