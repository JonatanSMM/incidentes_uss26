const SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim()

export async function solicitarAppsScript(payload, operacion) {
  if (!SCRIPT_URL) {
    throw new Error('Configura VITE_GOOGLE_APPS_SCRIPT_URL con la URL del despliegue de Apps Script.')
  }

  const response = await fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  })

  const responseText = await response.text()
  let resultado
  try {
    resultado = JSON.parse(responseText)
  } catch {
    throw new Error('El servidor no devolvió una respuesta JSON válida.')
  }

  if (!response.ok) {
    throw new Error(resultado.message || `Error HTTP ${response.status} al ${operacion}.`)
  }
  if (resultado.status !== 'success') {
    if (resultado.message === 'Acción POST no reconocida.') {
      throw new Error('El despliegue de Apps Script está desactualizado. Actualiza el código Code.gs y publica una nueva versión.')
    }
    throw new Error(resultado.message || `El servidor no pudo ${operacion}.`)
  }

  return resultado
}

export async function consultarReportesPublicos() {
  const resultado = await solicitarAppsScript(
    { action: 'consultarReportesPublicos' },
    'consultar los reportes públicos',
  )
  if (!Array.isArray(resultado.reportes)) {
    throw new Error('El servidor devolvió una lista de reportes públicos inválida.')
  }

  return resultado.reportes
}

export async function obtenerReportePublico(codigoUsuario) {
  const resultado = await solicitarAppsScript(
    { action: 'obtenerReporteSeguridad', codigo: codigoUsuario },
    'obtener el reporte público',
  )
  if (!resultado.reporte || typeof resultado.reporte !== 'object') {
    throw new Error('El servidor devolvió un reporte público inválido.')
  }
  return resultado.reporte
}
