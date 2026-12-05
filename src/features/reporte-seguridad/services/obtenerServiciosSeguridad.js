const SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim()
const CACHE_KEY = 'reporte-seguridad-servicios-v1'

function normalizarServicios(servicios) {
  if (!Array.isArray(servicios) || !servicios.every(servicio => typeof servicio === 'string')) {
    throw new Error('El servidor devolvió una lista de servicios no válida.')
  }

  return [...new Set(servicios.map(servicio => servicio.trim()).filter(servicio => servicio && servicio.toLocaleLowerCase() !== 'otro'))]
    .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }))
}

function leerRespaldo() {
  try {
    const respaldo = localStorage.getItem(CACHE_KEY)
    if (respaldo === null) return null
    return normalizarServicios(JSON.parse(respaldo))
  } catch (error) {
    console.warn('No se pudo leer el respaldo local de servicios:', error)
    return null
  }
}

export async function obtenerServiciosSeguridad() {
  try {
    if (!SCRIPT_URL) {
      throw new Error('No está configurada la URL de Google Apps Script.')
    }

    const cuerpo = { action: 'obtenerServiciosSeguridad' }
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(cuerpo),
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
      throw new Error(resultado.message || `Error HTTP ${response.status} al cargar los servicios.`)
    }
    if (resultado.status !== 'success') {
      throw new Error(resultado.message || 'El servidor no pudo cargar los servicios.')
    }

    const servicios = normalizarServicios(resultado.servicios)
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(servicios))
    } catch (error) {
      console.warn('No se pudo guardar el respaldo local de servicios:', error)
    }
    return { servicios, desdeRespaldo: false }
  } catch (error) {
    console.error('No se pudieron cargar los servicios:', error)
    const respaldo = leerRespaldo()
    return {
      servicios: respaldo || [],
      desdeRespaldo: respaldo !== null,
      error: respaldo === null
        ? 'No se pudieron cargar los servicios y no hay una lista guardada. Puede seleccionar “Otro” e ingresar el servicio.'
        : 'No se pudo actualizar la lista. Se está usando el último respaldo guardado.',
    }
  }
}
