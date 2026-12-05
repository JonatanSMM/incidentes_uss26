// Listas y constantes de los campos del formulario.

export const CLASIFICACION = Object.freeze({
  INCIDENTE: 'Incidente',
  EVENTO_ADVERSO: 'Evento Adverso',
})

export const servicios = [
  'ONCOLOGÍA',
  'EMERGENCIA',
  'UCI-ADULTO',
  'UCI-NEONATAL',
  'ALOJAMIENTO CONJUNTO',
  'ANESTESIOLOGÍA Y CENTRO QUIRÚRGICO',
  'PUERPERIO',
  'SALA DE PARTOS',
  'MEDICINA INTERNA-MUJERES',
  'MEDICINA INTERNA-VARONES',
  'TBC HOSPITALIZACIÓN',
  'CIRUGÍA VARONES',
  'CIRUGÍA MUJERES',
  'Otro',]

export const turnos = ['Diurno Mañana (M)', 'Diurno Tarde (T)', 'Guardia Diurna (GD)', 'Guardia Nocturna (GN)']

export const gravedades = [
  { valor: 'Leve', clase: 'leve' },
  { valor: 'Moderado', clase: 'moderado' },
  { valor: 'Grave', clase: 'grave' },
  { valor: 'Muerte', clase: 'muerte' },
]

export const gruposPersonal = ['Médico', 'No Médico', 'Personal en Formación']

export const sexos = ['Femenino', 'Masculino']

export const gruposEtarios = [
  'Neonato: < 29 días',
  'Pediátrico: 29 días a < 15 años',
  'Adolescente: 15 a 17 años',
  'Adulto: 18 a 59 años',
  'Adulto Mayor: ≥ 65 años',
]
