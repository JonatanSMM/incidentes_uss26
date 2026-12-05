<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import logoHospital from '../../../assets/HLMCH.png'

const SAFETY_PHRASES = [
  {
    text: 'Los errores deben aceptarse como evidencia de fallos en el sistema, no como fallos de carácter.',
    author: 'Lucian L. Leape',
    subtitle: 'Padre del movimiento moderno de seguridad del paciente',
  },
  {
    text: 'La ausencia de accidentes no es necesariamente una señal de seguridad.',
    author: 'James Reason',
    subtitle: 'Referente en seguridad del paciente',
  },
  {
    text: 'Abandonemos la culpa como herramienta y confiemos en la buena voluntad del personal.',
    author: 'Donald Berwick',
    subtitle: 'Cultura justa y mejora de la calidad',
  },
]

const anio = new Date().getFullYear()
const indiceFrase = ref(0)
const hoverPausado = ref(false)
const focoPausado = ref(false)
const frasesPausadas = computed(() => hoverPausado.value || focoPausado.value)
let intervaloFrases

function cambiarFrase(direccion) {
  indiceFrase.value = (indiceFrase.value + direccion + SAFETY_PHRASES.length) % SAFETY_PHRASES.length
}

function salirDelFoco(evento) {
  if (!evento.currentTarget.contains(evento.relatedTarget)) focoPausado.value = false
}

onMounted(() => {
  intervaloFrases = window.setInterval(() => {
    if (!frasesPausadas.value) cambiarFrase(1)
  }, 7500)
})

onBeforeUnmount(() => window.clearInterval(intervaloFrases))
</script>

<template>
  <footer class="footer-institucional" aria-label="Información institucional y soporte">
    <div class="footer-institucional__cabecera-borde">
      <div class="footer-institucional__cabecera footer-institucional__contenedor">
        <div class="footer-institucional__marca">
          <div class="footer-institucional__logo">
            <img :src="logoHospital" alt="Hospital Las Mercedes">
          </div>
          <div class="footer-institucional__nombre">
            <span>Hospital Las Mercedes</span>
            <small>Unidad de Gestión de la Calidad</small>
          </div>
        </div>

        <div
          class="footer-institucional__frases"
          @mouseenter="hoverPausado = true"
          @mouseleave="hoverPausado = false"
          @focusin="focoPausado = true"
          @focusout="salirDelFoco"
        >
          <blockquote class="footer-institucional__frase">
            “{{ SAFETY_PHRASES[indiceFrase].text }}”
          </blockquote>
          <div class="footer-institucional__frase-pie">
            <p>
              <strong>{{ SAFETY_PHRASES[indiceFrase].author }}</strong>
              <span> · {{ SAFETY_PHRASES[indiceFrase].subtitle }}</span>
            </p>
            <div class="footer-institucional__controles-frase" aria-label="Controles de frases">
              <button type="button" aria-label="Frase anterior" @click="cambiarFrase(-1)">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button type="button" aria-label="Siguiente frase" @click="cambiarFrase(1)">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-institucional__contenido footer-institucional__contenedor">
      <section class="footer-institucional__descripcion">
        <h2>Unidad de Gestión de la Calidad</h2>
        <p>
          Plataforma institucional del Hospital Las Mercedes orientada al registro confidencial,
          análisis y prevención de eventos adversos asistenciales.
        </p>
      </section>

      <nav class="footer-institucional__recursos" aria-label="Recursos">
        <h2>Recursos</h2>
        <ul>
          <li>
            <a href="#manual">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5zM4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8m-8 4h8" />
              </svg>
              <span>Manual de usuario (PDF)</span>
            </a>
          </li>
          <li>
            <a href="#faq">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.6 9a2.5 2.5 0 1 1 4.2 1.8c-1.1 1-1.8 1.3-1.8 2.7m0 3h.01" />
              </svg>
              <span>Preguntas frecuentes</span>
            </a>
          </li>
        </ul>
      </nav>

      <section class="footer-institucional__soporte" aria-label="Soporte técnico">
        <h2>Soporte técnico</h2>
        <a class="footer-institucional__correo" href="mailto:calidadhlmch@gmail.com">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <span>calidadhlmch@gmail.com</span>
        </a>
        <p class="footer-institucional__horario">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>Lun a vie · 08:00 a 17:00</span>
        </p>
      </section>
    </div>

    <div class="footer-institucional__pie">
      <div class="footer-institucional__contenedor">
        <p>© {{ anio }} Hospital Las Mercedes · Todos los derechos reservados</p>
        <p>Sistema de Seguridad del Paciente · v1.0.0</p>
      </div>
    </div>
  </footer>
</template>

<style scoped src="./FooterInstitucional.css"></style>
