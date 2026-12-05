const SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim()

export async function guardarReporteSeguridad(reporte, { alRecibirRespuesta } = {}) {
  if (!SCRIPT_URL) {
    throw new Error('Configura VITE_GOOGLE_APPS_SCRIPT_URL con la URL del despliegue de Apps Script.')
  }

  const cuerpo = { action: 'registrarReporteSeguridad', ...reporte }
  const response = await fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify(cuerpo),
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  })

  const responseText = await response.text()
  await alRecibirRespuesta?.()
  let resultado
  try {
    resultado = JSON.parse(responseText)
  } catch {
    throw new Error('El servidor no devolvió una respuesta JSON válida.')
  }

  if (!response.ok) {
    throw new Error(resultado.message || `Error HTTP ${response.status} al guardar el reporte.`)
  }
  if (resultado.status !== 'success') {
    throw new Error(resultado.message || 'El servidor no pudo guardar el reporte.')
  }

  return resultado
}
