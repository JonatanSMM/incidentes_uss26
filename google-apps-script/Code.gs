const REPORT_SHEET_NAME = 'GEA2026';
const REPORT_HEADERS = [
  'fechaRegistro',
  'codigo',
  'fechaNotificacion',
  'servicio',
  'personal',
  'colegiatura',
  'clasificacion',
  'gravedad',
  'nombres',
  'numeroHistoriaClinica',
  'grupoEtario',
  'sexo',
  'diagnostico',
  'fechaSuceso',
  'turno',
  'clasificaciones',
  'descripcion',
  'consecuencias',
  'medidas',
  'servicioOtro',
  'codigoUsuario',
];

const SERVICIOS_SHEET_NAME = 'Servicios';
const SERVICIOS_HEADERS = ['Nombre', 'Activo'];
const SERVICIOS_INICIALES = [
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
];

const CATALOGO_SHEET_NAME = 'CatalogoClasificaciones';
const CATALOGO_HEADERS = [
  'idCategoria',
  'codigoCategoria',
  'titulo',
  'descripcion',
  'categoriaActiva',
  'codigoOpcion',
  'descripcionOpcion',
  'opcionActiva',
  'ordenCategoria',
  'ordenOpcion',
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new Error('La solicitud debe ser un objeto JSON válido.');
    }

    const accionesPermitidas = [
      'registrarReporteSeguridad',
      'consultarReportesPublicos',
      'obtenerReporteSeguridad',
      'obtenerServiciosSeguridad',
      'obtenerCatalogoClasificaciones',
    ];
    if (!accionesPermitidas.includes(body.action)) {
      throw new Error('Acción POST no reconocida.');
    }

    const spreadsheetId = obtenerSpreadsheetId();
    if (body.action === 'registrarReporteSeguridad') {
      return jsonResponse(registrarReporteSeguridad(spreadsheetId, body));
    }
    if (body.action === 'consultarReportesPublicos') {
      return jsonResponse({
        status: 'success',
        reportes: consultarReportesPublicos(spreadsheetId),
      });
    }
    if (body.action === 'obtenerReporteSeguridad') {
      return jsonResponse({
        status: 'success',
        reporte: obtenerReportePublico(spreadsheetId, body.codigo),
      });
    }
    if (body.action === 'obtenerServiciosSeguridad') {
      return jsonResponse({
        status: 'success',
        servicios: obtenerServiciosSeguridad(spreadsheetId),
      });
    }
    if (body.action === 'obtenerCatalogoClasificaciones') {
      return jsonResponse({
        status: 'success',
        catalogo: leerCatalogoPublico(spreadsheetId),
      });
    }
  } catch (error) {
    return jsonResponse({
      status: 'error',
      message: error instanceof Error ? error.message : 'No se pudo procesar la solicitud.',
    });
  }
}

function obtenerSpreadsheetId() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!spreadsheetId) {
    throw new Error('Configura la propiedad de script SPREADSHEET_ID con el ID de la hoja de cálculo.');
  }
  return spreadsheetId;
}

function obtenerHojaReporte(spreadsheetId) {
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  let sheet = spreadsheet.getSheetByName(REPORT_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(REPORT_SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, REPORT_HEADERS.length).setValues([REPORT_HEADERS]);
    sheet.setFrozenRows(1);
  } else {
    const encabezados = sheet.getRange(1, 1, 1, REPORT_HEADERS.length).getDisplayValues()[0];
    if (REPORT_HEADERS.some((header, indice) => encabezados[indice] !== header)) {
      throw new Error(`La fila 1 de la pestaña ${REPORT_SHEET_NAME} tiene columnas inválidas.`);
    }
  }
  return sheet;
}

function obtenerHojaServicios(spreadsheetId) {
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  let sheet = spreadsheet.getSheetByName(SERVICIOS_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SERVICIOS_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const filas = [
      SERVICIOS_HEADERS,
      ...SERVICIOS_INICIALES.map(nombre => [nombre, 'SI']),
    ];
    sheet.getRange(1, 1, filas.length, SERVICIOS_HEADERS.length).setValues(filas);
    sheet.setFrozenRows(1);
  } else {
    const encabezados = sheet.getRange(1, 1, 1, SERVICIOS_HEADERS.length).getDisplayValues()[0];
    if (SERVICIOS_HEADERS.some((header, indice) => encabezados[indice] !== header)) {
      throw new Error(`La fila 1 de la pestaña ${SERVICIOS_SHEET_NAME} debe tener las columnas Nombre y Activo.`);
    }
  }
  return sheet;
}

function obtenerServiciosSeguridad(spreadsheetId) {
  const sheet = obtenerHojaServicios(spreadsheetId);
  if (sheet.getLastRow() <= 1) return [];

  return sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getDisplayValues()
    .filter(([nombre, activo]) => String(nombre).trim() && String(activo).trim().toLocaleUpperCase() !== 'NO')
    .map(([nombre]) => String(nombre).trim())
    .filter(nombre => nombre.toLocaleLowerCase() !== 'otro');
}

function leerCatalogoPublico(spreadsheetId) {
  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(CATALOGO_SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) return null;

  const encabezados = sheet.getRange(1, 1, 1, CATALOGO_HEADERS.length).getDisplayValues()[0];
  if (CATALOGO_HEADERS.some((header, indice) => encabezados[indice] !== header)) {
    throw new Error(`La fila 1 de la pestaña ${CATALOGO_SHEET_NAME} tiene columnas inválidas.`);
  }

  const filas = sheet.getRange(2, 1, sheet.getLastRow() - 1, CATALOGO_HEADERS.length).getValues();
  const categorias = new Map();

  filas.forEach((fila, indice) => {
    const id = String(fila[0] || '').trim();
    if (!id) return;

    const categoriaActiva = String(fila[4] || 'SI').trim().toLocaleUpperCase() !== 'NO';
    if (!categorias.has(id)) {
      categorias.set(id, {
        id,
        codigo: String(fila[1] || '').trim(),
        titulo: String(fila[2] || '').trim(),
        desc: String(fila[3] || '').trim(),
        activa: categoriaActiva,
        orden: Number.isFinite(Number(fila[8])) ? Number(fila[8]) : indice,
        opciones: [],
      });
    }

    const codigoOpcion = String(fila[5] || '').trim();
    if (codigoOpcion) {
      const opcionActiva = String(fila[7] || 'SI').trim().toLocaleUpperCase() !== 'NO';
      categorias.get(id).opciones.push({
        codigo: codigoOpcion,
        descripcion: String(fila[6] || '').trim(),
        activa: opcionActiva,
        orden: Number.isFinite(Number(fila[9])) ? Number(fila[9]) : indice,
      });
    }
  });

  return [...categorias.values()]
    .filter(categoria => categoria.activa)
    .sort((a, b) => a.orden - b.orden)
    .map(categoria => ({
      id: categoria.id,
      codigo: categoria.codigo,
      titulo: categoria.titulo,
      desc: categoria.desc,
      activa: true,
      opciones: categoria.opciones
        .filter(opcion => opcion.activa)
        .sort((a, b) => a.orden - b.orden)
        .map(opcion => ({
          codigo: opcion.codigo,
          descripcion: opcion.descripcion,
          activa: true,
        })),
    }))
    .filter(categoria => categoria.opciones.length);
}

function validarReporte(body) {
  if (typeof body.codigo !== 'string' || !body.codigo.trim()) {
    throw new Error('Falta el código único del reporte.');
  }
  if (!body.formulario || typeof body.formulario !== 'object'
    || !body.detalle || typeof body.detalle !== 'object'
    || !Array.isArray(body.clasificaciones)) {
    throw new Error('El reporte debe incluir formulario, clasificaciones y detalle.');
  }
  return {
    codigo: body.codigo.trim(),
    formulario: body.formulario,
    clasificaciones: body.clasificaciones,
    detalle: body.detalle,
  };
}

function registrarReporteSeguridad(spreadsheetId, body) {
  const reporte = validarReporte(body);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = obtenerHojaReporte(spreadsheetId);
    asegurarCodigosPublicos(sheet);

    const ultimaFila = sheet.getLastRow();
    const codigosInternos = ultimaFila > 1
      ? sheet.getRange(2, 2, ultimaFila - 1, 1).getDisplayValues().flat()
      : [];
    const indiceDuplicado = codigosInternos.indexOf(reporte.codigo);
    if (indiceDuplicado >= 0) {
      const codigoUsuario = sheet
        .getRange(indiceDuplicado + 2, REPORT_HEADERS.length)
        .getDisplayValue();
      return {
        status: 'success',
        duplicate: true,
        message: 'Este reporte ya estaba guardado.',
        codigoUsuario,
      };
    }

    const formulario = reporte.formulario;
    const secuencia = siguienteCodigoPublico(sheet, formulario.clasificacion);
    const fila = [
      new Date(),
      reporte.codigo,
      formulario.fechaNotificacion,
      formulario.servicio,
      formulario.personal,
      formulario.colegiatura,
      formulario.clasificacion,
      formulario.gravedad,
      formulario.nombres,
      formulario.numeroHistoriaClinica,
      formulario.grupoEtario,
      formulario.sexo,
      formulario.diagnostico,
      formulario.fechaSuceso,
      formulario.turno,
      JSON.stringify(reporte.clasificaciones),
      reporte.detalle.descripcion,
      reporte.detalle.consecuencias,
      reporte.detalle.medidas,
      String(formulario.servicioOtro || '').toLocaleUpperCase(),
      secuencia.codigo,
    ].map(valorSeguroParaCelda);

    PropertiesService.getScriptProperties().setProperty(secuencia.clave, String(secuencia.numero));
    sheet.appendRow(fila);
    return {
      status: 'success',
      message: 'Reporte guardado correctamente.',
      codigoUsuario: secuencia.codigo,
    };
  } finally {
    lock.releaseLock();
  }
}

function prefijoCodigo(tipo) {
  const clasificacion = String(tipo || '').trim().toLocaleLowerCase();
  if (clasificacion === 'evento adverso') return 'EA';
  if (clasificacion === 'incidente') return 'ISP';
  throw new Error('El tipo de reporte no permite generar un código público.');
}

function claveContador(prefijo, anio) {
  return `CODIGO_PUBLICO_${prefijo}_${anio}`;
}

function siguienteCodigoPublico(sheet, tipo) {
  const prefijo = prefijoCodigo(tipo);
  const anio = Utilities.formatDate(
    new Date(),
    sheet.getParent().getSpreadsheetTimeZone(),
    'yyyy',
  );
  const clave = claveContador(prefijo, anio);
  const valor = PropertiesService.getScriptProperties().getProperty(clave);
  const numeroAnterior = valor === null ? 0 : Number(valor);
  if (!Number.isSafeInteger(numeroAnterior) || numeroAnterior < 0) {
    throw new Error(`El consecutivo ${clave} tiene un valor inválido.`);
  }
  const numero = numeroAnterior + 1;
  return {
    codigo: `${prefijo}-${anio}-${String(numero).padStart(4, '0')}`,
    clave,
    numero,
  };
}

function asegurarCodigosPublicos(sheet) {
  if (sheet.getLastRow() <= 1) return;

  const filas = sheet.getRange(2, 1, sheet.getLastRow() - 1, REPORT_HEADERS.length).getValues();
  const propiedades = PropertiesService.getScriptProperties();
  const zonaHoraria = sheet.getParent().getSpreadsheetTimeZone();
  const codigos = filas.map(fila => String(fila[20] || '').trim());
  const contadores = {};

  codigos.forEach(codigo => {
    if (!codigo) return;
    const partes = /^(EA|ISP)-(\d{4})-(\d+)$/.exec(codigo);
    if (!partes) throw new Error(`El código público ${codigo} tiene un formato inválido.`);
    const clave = claveContador(partes[1], partes[2]);
    contadores[clave] = Math.max(contadores[clave] || 0, Number(partes[3]));
  });

  let escribir = false;
  filas.forEach((fila, indice) => {
    if (codigos[indice]) return;

    const prefijo = prefijoCodigo(fila[6]);
    const fecha = fila[0] || fila[2];
    const anio = fecha instanceof Date
      ? Utilities.formatDate(fecha, zonaHoraria, 'yyyy')
      : String(fecha).slice(0, 4);
    const clave = claveContador(prefijo, anio);
    const valor = propiedades.getProperty(clave);
    const anterior = valor === null ? 0 : Number(valor);
    const numero = Math.max(contadores[clave] || 0, anterior) + 1;
    codigos[indice] = `${prefijo}-${anio}-${String(numero).padStart(4, '0')}`;
    contadores[clave] = numero;
    escribir = true;
  });

  if (escribir) {
    sheet.getRange(2, REPORT_HEADERS.length, filas.length, 1)
      .setValues(codigos.map(codigo => [codigo]));
  }

  Object.keys(contadores).forEach(clave => {
    const guardado = Number(propiedades.getProperty(clave) || 0);
    if (contadores[clave] > guardado) {
      propiedades.setProperty(clave, String(contadores[clave]));
    }
  });
}

function consultarReportesPublicos(spreadsheetId) {
  const sheet = obtenerHojaReporte(spreadsheetId);
  asegurarCodigosPublicos(sheet);
  if (sheet.getLastRow() <= 1) return [];

  const filas = sheet.getRange(2, 1, sheet.getLastRow() - 1, REPORT_HEADERS.length).getValues();
  const zonaHoraria = sheet.getParent().getSpreadsheetTimeZone();
  return filas
    .map(fila => ({
      codigoUsuario: String(fila[20] || '').trim(),
      fechaNotificacion: fila[2] instanceof Date
        ? Utilities.formatDate(fila[2], zonaHoraria, 'yyyy-MM-dd H:mm')
        : String(fila[2] || ''),
      servicio: String(fila[3] || '').trim() === 'Otro' && String(fila[19] || '').trim()
        ? String(fila[19]).trim()
        : String(fila[3] || '').trim(),
      tipo: String(fila[6] || '').trim(),
    }))
    .filter(reporte => reporte.codigoUsuario);
}

function obtenerReportePublico(spreadsheetId, codigo) {
  if (typeof codigo !== 'string' || !codigo.trim()) {
    throw new Error('Falta el código público del reporte.');
  }

  const sheet = obtenerHojaReporte(spreadsheetId);
  asegurarCodigosPublicos(sheet);
  if (sheet.getLastRow() <= 1) {
    throw new Error('No se encontró el reporte solicitado.');
  }

  const codigos = sheet
    .getRange(2, REPORT_HEADERS.length, sheet.getLastRow() - 1, 1)
    .getDisplayValues()
    .flat();
  const indice = codigos.findIndex(valor => String(valor).trim() === codigo.trim());
  if (indice < 0) {
    throw new Error('No se encontró el reporte solicitado.');
  }

  const fila = sheet
    .getRange(indice + 2, 1, 1, REPORT_HEADERS.length)
    .getValues()[0];
  const zonaHoraria = sheet.getParent().getSpreadsheetTimeZone();
  let clasificaciones;
  try {
    clasificaciones = JSON.parse(String(fila[15] || '[]'));
  } catch {
    throw new Error('Las clasificaciones guardadas tienen un formato inválido.');
  }
  if (!Array.isArray(clasificaciones)) {
    throw new Error('Las clasificaciones guardadas tienen un formato inválido.');
  }

  return {
    codigo: String(fila[1] || ''),
    codigoUsuario: String(fila[20] || ''),
    formulario: {
      fechaNotificacion: fila[2] instanceof Date
        ? Utilities.formatDate(fila[2], zonaHoraria, 'yyyy-MM-dd H:mm')
        : String(fila[2] || ''),
      servicio: String(fila[3] || '').trim() === 'Otro' && String(fila[19] || '').trim()
        ? String(fila[19]).trim()
        : String(fila[3] || ''),
      personal: String(fila[4] || ''),
      colegiatura: String(fila[5] || ''),
      clasificacion: String(fila[6] || ''),
      gravedad: String(fila[7] || ''),
      nombres: String(fila[8] || ''),
      numeroHistoriaClinica: String(fila[9] || ''),
      grupoEtario: String(fila[10] || ''),
      sexo: String(fila[11] || ''),
      diagnostico: String(fila[12] || ''),
      fechaSuceso: fila[13] instanceof Date
        ? Utilities.formatDate(fila[13], zonaHoraria, 'yyyy-MM-dd')
        : String(fila[13] || ''),
      turno: String(fila[14] || ''),
      servicioOtro: String(fila[19] || ''),
    },
    clasificaciones,
    detalle: {
      descripcion: String(fila[16] || ''),
      consecuencias: String(fila[17] || ''),
      medidas: String(fila[18] || ''),
    },
  };
}

function valorSeguroParaCelda(valor) {
  if (typeof valor === 'string' && /^[=+\-@]/.test(valor)) return `'${valor}`;
  return valor;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
