<!-- Textarea con etiqueta, error y contador. Uso: <CampoDetalle v-model="..." etiqueta="..." :maxlength="1000" /> -->
<script setup>
import { onBeforeUnmount, ref, useId } from 'vue'

const props = defineProps({
  etiqueta: { type: String, required: true },
  maxlength: { type: Number, required: true },
  rows: { type: Number, default: 4 },
  placeholder: { type: String, default: '' },
  requerido: { type: Boolean, default: false },
  error: { type: String, default: '' },
  dictado: { type: Boolean, default: false },
})
const modelo = defineModel({ type: String, default: '' })
const id = useId()
const dictadoDisponible = typeof window !== 'undefined'
  && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
const dictadoActivo = ref(false)
const mensajeDictado = ref(dictadoDisponible ? '' : 'El dictado por voz no está disponible en este navegador.')
let reconocimiento

function alternarDictado() {
  if (dictadoActivo.value) {
    reconocimiento?.stop()
    return
  }

  const ConstructorReconocimiento = window.SpeechRecognition || window.webkitSpeechRecognition
  reconocimiento = new ConstructorReconocimiento()
  reconocimiento.lang = 'es-ES'
  reconocimiento.continuous = true
  reconocimiento.interimResults = false

  reconocimiento.onstart = () => {
    dictadoActivo.value = true
    mensajeDictado.value = 'Escuchando...'
  }
  reconocimiento.onresult = (evento) => {
    let textoReconocido = ''
    for (let indice = evento.resultIndex; indice < evento.results.length; indice += 1) {
      if (evento.results[indice].isFinal) textoReconocido += evento.results[indice][0].transcript
    }

    const texto = textoReconocido.trim()
    if (!texto) return

    const separador = modelo.value && !/\s$/.test(modelo.value) ? ' ' : ''
    const disponible = props.maxlength - modelo.value.length - separador.length
    if (disponible <= 0) {
      mensajeDictado.value = `Se alcanzó el límite de ${props.maxlength} caracteres.`
      reconocimiento.stop()
      return
    }

    modelo.value += `${separador}${texto.slice(0, disponible)}`
    if (texto.length > disponible) {
      mensajeDictado.value = `Se alcanzó el límite de ${props.maxlength} caracteres.`
      reconocimiento.stop()
    }
  }
  reconocimiento.onerror = (evento) => {
    const mensajes = {
      'not-allowed': 'Permite el acceso al micrófono para usar el dictado.',
      'service-not-allowed': 'El servicio de dictado por voz no está disponible.',
      'audio-capture': 'No se encontró un micrófono disponible.',
      'no-speech': 'No se detectó voz. Inténtalo de nuevo.',
      network: 'No se pudo conectar con el servicio de dictado.',
    }
    if (evento.error !== 'aborted') {
      mensajeDictado.value = mensajes[evento.error] || 'No se pudo iniciar el dictado por voz.'
    }
  }
  reconocimiento.onend = () => {
    dictadoActivo.value = false
    if (mensajeDictado.value === 'Escuchando...') mensajeDictado.value = 'Dictado finalizado.'
  }

  try {
    reconocimiento.start()
  } catch {
    dictadoActivo.value = false
    mensajeDictado.value = 'No se pudo iniciar el dictado por voz. Inténtalo de nuevo.'
  }
}

onBeforeUnmount(() => reconocimiento?.abort())
</script>

<template>
  <div class="campo-detalle">
    <label :for="id">{{ etiqueta }} <b v-if="requerido">*</b></label>
    <div class="control-texto" :class="{ 'con-dictado': dictado }">
      <textarea :id="id" v-model="modelo" :rows="rows" :maxlength="maxlength" :placeholder="placeholder"
        :class="{ err: error }" :aria-invalid="error ? 'true' : undefined"></textarea>
      <button v-if="dictado" class="boton-dictado" type="button" :disabled="!dictadoDisponible"
        :aria-label="dictadoActivo ? 'Detener dictado por voz' : 'Iniciar dictado por voz'"
        :title="dictadoActivo ? 'Detener dictado' : 'Dictar por voz'" @click="alternarDictado">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <rect x="9" y="2.5" width="6" height="12" rx="3" />
          <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M9 21.5h6" />
        </svg>
      </button>
    </div>
    <small v-if="error">{{ error }}</small>
    <small v-if="dictado" class="estado-dictado" role="status" aria-live="polite">{{ mensajeDictado }}</small>
    <span class="contador">{{ modelo.length }} / {{ maxlength }}</span>
  </div>
</template>

<style scoped src="./CampoDetalle.css"></style>
