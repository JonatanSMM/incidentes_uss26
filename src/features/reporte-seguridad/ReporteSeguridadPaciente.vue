<script setup>
import './styles/index.css'
import { ref } from 'vue'
import { provideReporte } from './composables/useReporteSeguridad'
import ReporteEncabezado from './components/ReporteEncabezado.vue'
import BarraProgresoReporte from './components/BarraProgresoReporte.vue'
import PasoRegistro from './components/PasoRegistro.vue'
import PasoDetalle from './components/PasoDetalle.vue'
import ConsultaReportes from './components/ConsultaReportes.vue'
import ProgresoEnvioReporte from './components/ProgresoEnvioReporte.vue'
import ConfirmacionReporte from './components/ConfirmacionReporte.vue'
import FooterInstitucional from './components/FooterInstitucional.vue'

const emit = defineEmits(['siguiente', 'salir'])
const { paso, enviando, faseEnvio, reporteGuardado, errorDescargaPdf, iniciarNuevoReporte, descargarPdf } = provideReporte(emit)
const accionReporte = ref('nuevo')

function cambiarAccionPublica(accion) {
  accionReporte.value = accion === 'consultar' ? 'consultar' : 'nuevo'
}
</script>

<template>
  <div class="reporte-seguridad">
    <ReporteEncabezado />
    <div class="panel-con-navegacion panel-con-navegacion--publico">
      <main class="contenido-panel">
        <div class="contenido-panel__principal">
          <BarraProgresoReporte
            :accion="accionReporte"
            :puede-notificar="true"
            :puede-consultar="true"
            @update:accion="cambiarAccionPublica"
          />
          <ConsultaReportes
            v-if="accionReporte === 'consultar'"
            :modo-publico="true"
          />
          <PasoRegistro v-else-if="paso === 1" />
          <PasoDetalle v-else />

          <ProgresoEnvioReporte v-if="enviando" :fase="faseEnvio" />
          <ConfirmacionReporte
            v-if="reporteGuardado"
            :reporte="reporteGuardado"
            :error-descarga="errorDescargaPdf"
            @nueva-notificacion="iniciarNuevoReporte"
            @descargar="descargarPdf"
            @salir="emit('salir', $event)"
          />
        </div>
        <FooterInstitucional />
      </main>
    </div>
  </div>
</template>

<style scoped>
.panel-con-navegacion {
  display: flex;
  min-height: 100vh;
  align-items: flex-start;
}

.panel-con-navegacion--publico .contenido-panel {
  width: 100%;
}

.contenido-panel {
  min-width: 0;
  min-height: 100vh;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.contenido-panel__principal {
  min-height: 100vh;
  flex: 1 0 auto;
  background: #fff;
}

@media (max-width: 760px) {
  .panel-con-navegacion {
    flex-direction: column;
  }

  .contenido-panel {
    min-height: auto;
    width: 100%;
  }
}
</style>
