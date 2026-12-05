<script setup>
import { ref } from 'vue'
import { ReporteSeguridadPaciente } from './features/reporte-seguridad'

const aplicacionFinalizada = ref(false)

function salirAplicacion() {
  window.close()
  if (!window.closed) aplicacionFinalizada.value = true
}
</script>

<template>
  <main v-if="aplicacionFinalizada" class="aplicacion-finalizada">
    <h1>Aplicación finalizada</h1>
    <p>Ya puede cerrar esta pestaña.</p>
  </main>
  <ReporteSeguridadPaciente
    v-else
    @salir="salirAplicacion"
  />
</template>

<style>
.aplicacion-finalizada {
  display: grid;
  min-height: 100vh;
  place-content: center;
  padding: 24px;
  color: #173b5b;
  font-family: Arial, sans-serif;
  text-align: center;
}

.aplicacion-finalizada h1 { margin-bottom: 8px; }
.aplicacion-finalizada p { margin: 0; color: #71859a; }
</style>
