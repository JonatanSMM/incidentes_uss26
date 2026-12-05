<script setup>
defineProps({
  accion: {
    type: String,
    required: true,
  },
  puedeNotificar: {
    type: Boolean,
    default: true,
  },
  puedeConsultar: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['update:accion'])
</script>

<template>
  <section class="barra-reporte" aria-labelledby="titulo-reporte">
    <div class="contexto-reporte">
      <nav class="migas-reporte" aria-label="Migas de pan">
        <span>Seguridad del Paciente</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ accion === 'consultar' ? 'Consultar Reportes' : 'Nuevo Reporte de Incidente' }}</span>
      </nav>
      <h2 id="titulo-reporte">
        {{ accion === 'consultar' ? 'Consulta de Reportes de Incidentes y Eventos Adversos' : 'Formulario de Notificación de Incidentes y Eventos Adversos' }}
      </h2>
      <p v-if="accion === 'consultar'">
        {{ puedeNotificar
          ? 'Visualice, registre y haga seguimiento a los reportes de incidentes y eventos adversos'
          : 'Consulte y descargue reportes de incidentes y eventos adversos' }}
      </p>
    </div>

    <nav class="acciones-reporte" aria-label="Acciones del reporte">
      <button
        v-if="puedeNotificar"
        class="boton-reporte"
        :class="{ activo: accion === 'nuevo' }"
        type="button"
        :aria-pressed="accion === 'nuevo'"
        @click="emit('update:accion', 'nuevo')"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Nuevo reporte
      </button>
      <button
        v-if="puedeConsultar"
        class="boton-reporte"
        :class="{ activo: accion === 'consultar' }"
        type="button"
        :aria-pressed="accion === 'consultar'"
        @click="emit('update:accion', 'consultar')"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.5 15.5 4 4" />
        </svg>
        Consultar reporte
      </button>
    </nav>
  </section>
</template>

<style scoped src="./BarraProgresoReporte.css"></style>
