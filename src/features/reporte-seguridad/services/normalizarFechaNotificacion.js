export function normalizarFechaNotificacion(fecha) {
  const valor = String(fecha)
  const fechaLocal = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?)?$/.exec(valor)
  if (fechaLocal) {
    const [, anio, mes, dia, hora = '00', minuto = '00', segundo = '00'] = fechaLocal
    const componentes = [Number(anio), Number(mes), Number(dia), Number(hora), Number(minuto), Number(segundo)]
    const fechaValidada = new Date(Date.UTC(...componentes))
    const fechaValida = fechaValidada.getUTCFullYear() === componentes[0]
      && fechaValidada.getUTCMonth() + 1 === componentes[1]
      && fechaValidada.getUTCDate() === componentes[2]
      && componentes[3] <= 23
      && componentes[4] <= 59
      && componentes[5] <= 59

    if (fechaValida) {
      return `${anio}-${mes}-${dia}T${hora.padStart(2, '0')}:${minuto}`
    }
  }

  const fechaLocalizada = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ ,T]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(valor)
  if (fechaLocalizada) {
    const [, dia, mes, anio, hora = '00', minuto = '00', segundo = '00'] = fechaLocalizada
    const componentes = [Number(anio), Number(mes), Number(dia), Number(hora), Number(minuto), Number(segundo)]
    const fechaValidada = new Date(Date.UTC(...componentes))
    const fechaValida = fechaValidada.getUTCFullYear() === componentes[0]
      && fechaValidada.getUTCMonth() + 1 === componentes[1]
      && fechaValidada.getUTCDate() === componentes[2]
      && componentes[3] <= 23
      && componentes[4] <= 59
      && componentes[5] <= 59

    if (fechaValida) {
      return `${anio}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}T${hora.padStart(2, '0')}:${minuto}`
    }
  }

  const fechaParseada = new Date(valor)
  if (Number.isNaN(fechaParseada.getTime())) {
    throw new Error(`La fecha de notificación no tiene un formato válido: ${valor}`)
  }

  const partesFecha = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fechaParseada)
  const partes = Object.fromEntries(partesFecha.map(({ type, value }) => [type, value]))

  return `${partes.year}-${partes.month}-${partes.day}T${partes.hour}:${partes.minute}`
}
