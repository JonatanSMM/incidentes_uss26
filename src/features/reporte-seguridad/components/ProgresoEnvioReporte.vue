<script setup>
defineProps({
  fase: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="progreso-envio" role="dialog" aria-modal="true" aria-labelledby="progreso-envio-titulo"
    aria-describedby="progreso-envio-descripcion">
    <div class="progreso-envio__contenido">
      <span class="progreso-envio__spinner" aria-hidden="true"></span>
      <h2 id="progreso-envio-titulo">Enviando notificación...</h2>
      <p id="progreso-envio-descripcion">Por favor, no cierre esta ventana</p>

      <ol class="progreso-envio__pasos" aria-live="polite">
        <li class="progreso-envio__paso completado">
          <span class="progreso-envio__indicador" aria-hidden="true">✓</span>
          <span>PDF generado</span>
        </li>
        <li
          class="progreso-envio__paso"
          :class="fase === 'registrando' ? 'activo' : 'completado'"
        >
          <span class="progreso-envio__indicador" aria-hidden="true">
            {{ fase === 'registrando' ? '○' : '✓' }}
          </span>
          <span>Registrando en el Excel</span>
        </li>
        <li
          class="progreso-envio__paso"
          :class="fase === 'completado' ? 'completado' : fase === 'verificando' ? 'activo' : 'pendiente'"
        >
          <span class="progreso-envio__indicador" aria-hidden="true">
            {{ fase === 'completado' ? '✓' : '○' }}
          </span>
          <span>Verificando</span>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.progreso-envio {
  position: fixed;
  z-index: 20;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(255, 255, 255, .96);
  color: #173b5b;
}

.progreso-envio__contenido {
  width: min(100%, 520px);
  text-align: center;
}

.progreso-envio__spinner {
  display: block;
  width: 96px;
  height: 96px;
  margin: 0 auto 42px;
  border: 8px solid #e8f2f4;
  border-top-color: #16899a;
  border-radius: 50%;
  animation: progreso-giro .9s linear infinite;
}

.progreso-envio h2 {
  justify-content: center;
  margin: 0 0 12px;
  color: #173b5b;
  font-size: clamp(22px, 4vw, 36px);
}

.progreso-envio__contenido > p {
  margin: 0;
  color: #71859a;
  font-size: clamp(16px, 2.5vw, 24px);
}

.progreso-envio__pasos {
  display: grid;
  gap: 16px;
  width: fit-content;
  margin: 42px auto 0;
  padding: 0;
  list-style: none;
  text-align: left;
  font-size: clamp(16px, 2.5vw, 24px);
}

.progreso-envio__paso {
  display: flex;
  align-items: center;
  gap: 10px;
}

.progreso-envio__indicador {
  flex: 0 0 20px;
  text-align: center;
  font-weight: 400;
}

.progreso-envio__paso.completado { color: #22a36a; }
.progreso-envio__paso.activo { color: #173b5b; font-weight: 700; }
.progreso-envio__paso.pendiente { color: #71859a; }

@keyframes progreso-giro {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .progreso-envio__spinner { animation-duration: 2.5s; }
}
</style>
