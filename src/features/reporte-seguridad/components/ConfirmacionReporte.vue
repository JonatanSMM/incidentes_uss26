<script setup>
import { computed } from 'vue'
import { CLASIFICACION } from '../data/opciones'

const props = defineProps({
  reporte: {
    type: Object,
    required: true,
  },
  errorDescarga: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['nueva-notificacion', 'descargar', 'salir'])

const tipoSuceso = computed(() => props.reporte.formulario.clasificacion === CLASIFICACION.EVENTO_ADVERSO
  ? 'Evento adverso'
  : 'Incidente')

const fechaNotificacion = computed(() => {
  const fecha = new Date(props.reporte.formulario.fechaNotificacion)
  if (Number.isNaN(fecha.getTime())) return props.reporte.formulario.fechaNotificacion

  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(fecha)
})
</script>

<template>
  <div class="confirmacion-reporte" role="dialog" aria-modal="true" aria-labelledby="confirmacion-titulo">
    <section class="confirmacion-reporte__contenido">
      <span class="confirmacion-reporte__check" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="m5 12.5 4.5 4.5L19 7" />
        </svg>
      </span>
      <h2 id="confirmacion-titulo">¡Notificación registrada!</h2>
      <p class="confirmacion-reporte__agradecimiento">
        Gracias por reportar. Su aporte fortalece la seguridad del paciente.
      </p>

      <div class="confirmacion-reporte__codigo">
        <span>Código de seguimiento</span>
        <strong>{{ reporte.codigoUsuario }}</strong>
      </div>

      <div class="confirmacion-reporte__detalle">
        <span>{{ tipoSuceso }}</span>
        <time :datetime="reporte.formulario.fechaNotificacion">{{ fechaNotificacion }}</time>
      </div>

      <p v-if="errorDescarga" class="confirmacion-reporte__error" role="alert">
        {{ errorDescarga }}
      </p>

      <div class="confirmacion-reporte__acciones">
        <button type="button" class="confirmacion-reporte__boton principal" @click="emit('nueva-notificacion')">
          + Registrar nueva notificación
        </button>
        <button type="button" class="confirmacion-reporte__boton" @click="emit('descargar')">
          ↓ Descargar PDF
        </button>
        <button type="button" class="confirmacion-reporte__boton" @click="emit('salir', reporte)">
          Salir
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.confirmacion-reporte {
  position: fixed;
  z-index: 21;
  inset: 0;
  display: grid;
  place-items: center;
  overflow-y: auto;
  padding: 24px;
  background: rgba(255, 255, 255, .98);
  color: #173b5b;
}

.confirmacion-reporte__contenido {
  width: min(100%, 600px);
  margin: auto;
  text-align: center;
}

.confirmacion-reporte__check {
  display: grid;
  width: 92px;
  height: 92px;
  margin: 0 auto 20px;
  place-items: center;
  border-radius: 50%;
  background: #e7f7ee;
  color: #20a45b;
}

.confirmacion-reporte__check svg {
  width: 48px;
  height: 48px;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.confirmacion-reporte h2 {
  justify-content: center;
  margin: 0 0 8px;
  color: #173b5b;
  font-size: clamp(22px, 3.5vw, 28px);
}

.confirmacion-reporte__agradecimiento {
  margin: 0 0 24px;
  color: #71859a;
  font-size: 16px;
}

.confirmacion-reporte__codigo {
  display: grid;
  gap: 4px;
  padding: 18px 12px;
  border: 1px dashed #1a91a4;
  border-radius: 18px;
  background: #eaf5f7;
}

.confirmacion-reporte__codigo span {
  color: #71859a;
  font-size: 14px;
  text-transform: uppercase;
}

.confirmacion-reporte__codigo strong {
  overflow-wrap: anywhere;
  color: #128398;
  font-size: clamp(22px, 5vw, 32px);
  letter-spacing: .08em;
}

.confirmacion-reporte__detalle {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin: 24px 0;
  padding-top: 16px;
  border-top: 1px solid #dfe7ef;
  color: #71859a;
  text-align: left;
}

.confirmacion-reporte__error {
  margin: 0 0 12px;
  color: #c62828;
  text-align: left;
}

.confirmacion-reporte__acciones {
  display: grid;
  gap: 10px;
}

.confirmacion-reporte__boton {
  min-height: 58px;
  padding: 12px 16px;
  border: 1px solid #dfe7ef;
  border-radius: 16px;
  background: #fff;
  color: #173b5b;
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.confirmacion-reporte__boton:focus-visible {
  outline: 3px solid #80acd0;
  outline-offset: 2px;
}

.confirmacion-reporte__boton.principal {
  border-color: #108294;
  background: #108294;
  color: #fff;
}

@media (max-width: 480px) {
  .confirmacion-reporte__detalle { flex-direction: column; gap: 6px; }
}
</style>
