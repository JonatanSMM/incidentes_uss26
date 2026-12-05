// Catálogo de respaldo para la primera carga y cuando Google Sheets no está disponible.

export const categorias = [
  {
    id: 'cat-01',
    titulo: 'RELACIONADOS CON LA ADMINISTRACIÓN CLÍNICA',
    desc: 'Fallas en la gestión, coordinación, identificación, traslado o continuidad de la atención clínica.',
    opciones: [
      { codigo: 'CAT-01.01', descripcion: 'Atención no realizada cuando estaba indicada.' },
      { codigo: 'CAT-01.02', descripcion: 'Atención incompleta o inadecuada.' },
      { codigo: 'CAT-01.03', descripcion: 'Omisión de vigilancia o monitorización indicada.' },
      { codigo: 'CAT-01.04', descripcion: 'Error en la identificación del paciente (paciente equivocado).' },
      { codigo: 'CAT-01.05', descripcion: 'Recién nacido equivocado (entrega del neonato o de la madre a datos de otra familia; se declara evento centinela).' },
      { codigo: 'CAT-01.06', descripcion: 'Proceso o servicio equivocado.' },
      { codigo: 'CAT-01.07', descripcion: 'Demora en la atención.' },
      { codigo: 'CAT-01.08', descripcion: 'Error en el traslado del paciente.' },
      { codigo: 'CAT-01.09', descripcion: 'Falla en la comunicación o transmisión de información entre profesionales (cambio de turno, pase, referencia).' },
      { codigo: 'CAT-01.10', descripcion: 'Error en la asignación de pacientes.' },
      { codigo: 'CAT-01.11', descripcion: 'Error en la obtención, registro o verificación del consentimiento informado.' },
      { codigo: 'CAT-01.12', descripcion: 'Demora u omisión de la derivación a otro nivel de atención.' },
      { codigo: 'CAT-01.13', descripcion: 'Falla en la atención por teleconsulta (plataforma, conexión o transmisión de datos).' }
    ]
  },
  {
    id: 'cat-02',
    titulo: 'RELACIONADOS CON PROCESOS O PROCEDIMIENTOS ASISTENCIALES',
    desc: 'Errores, omisiones o complicaciones ocurridas durante intervenciones médicas, quirúrgicas u obstétricas.',
    opciones: [
      { codigo: 'CAT-02.01', descripcion: 'Procedimiento no realizado cuando estaba indicado.' },
      { codigo: 'CAT-02.02', descripcion: 'Procedimiento incompleto o inadecuado.' },
      { codigo: 'CAT-02.03', descripcion: 'Procedimiento realizado al paciente equivocado.' },
      { codigo: 'CAT-02.04', descripcion: 'Procedimiento o tratamiento equivocado.' },
      { codigo: 'CAT-02.05', descripcion: 'Procedimiento realizado en parte o lugar del cuerpo equivocado.' },
      { codigo: 'CAT-02.06', descripcion: 'Complicación anestésica.' },
      { codigo: 'CAT-02.07', descripcion: 'Lesión intraoperatoria de órganos o estructuras adyacentes (incluye perforación accidental).' },
      { codigo: 'CAT-02.08', descripcion: 'Cuerpo extraño retenido después de cirugía.' },
      { codigo: 'CAT-02.09', descripcion: 'Complicación durante procedimientos invasivos (incluye intubación, punción y cateterismo).' },
      { codigo: 'CAT-02.10', descripcion: 'Complicación postoperatoria relacionada con la atención.' },
      { codigo: 'CAT-02.11', descripcion: 'Error durante la atención del parto.' },
      { codigo: 'CAT-02.12', descripcion: 'Complicación relacionada con procedimientos obstétricos.' },
      { codigo: 'CAT-02.13', descripcion: 'Error en la verificación prequirúrgica o no aplicación de la lista de verificación de seguridad quirúrgica.' }
    ]
  },
  {
    id: 'cat-03',
    titulo: 'RELACIONADOS CON ERRORES EN LA DOCUMENTACIÓN',
    desc: 'Fallas en el registro, disponibilidad, legibilidad o asignación de historias clínicas y documentos médicos.',
    opciones: [
      { codigo: 'CAT-03.01', descripcion: 'Historia clínica no disponible o con acceso demorado.' },
      { codigo: 'CAT-03.02', descripcion: 'Historia clínica o documentación asignada a paciente equivocado.' },
      { codigo: 'CAT-03.03', descripcion: 'Documentación incompleta.' },
      { codigo: 'CAT-03.04', descripcion: 'Información ilegible o ambigua.' },
      { codigo: 'CAT-03.05', descripcion: 'Registro incorrecto u omisión de datos clínicos (diagnósticos, procedimientos, medicación, resultados).' },
      { codigo: 'CAT-03.06', descripcion: 'Pérdida de documentación clínica.' },
      { codigo: 'CAT-03.07', descripcion: 'Documentación sin fecha, sin firma o atribuida al profesional equivocado.' },
      { codigo: 'CAT-03.08', descripcion: 'Error en el registro de identificación del recién nacido.' }
    ]
  },
  {
    id: 'cat-04',
    titulo: 'RELACIONADOS CON INFECCIONES ASOCIADAS A LA ATENCIÓN SANITARIA (IAAS)',
    desc: 'Infecciones adquiridas por el paciente durante su estancia o atención en el establecimiento de salud.',
    opciones: [
      { codigo: 'CAT-04.01', descripcion: 'Infección del sitio quirúrgico.' },
      { codigo: 'CAT-04.02', descripcion: 'Infección del torrente sanguíneo asociada a catéter u otro dispositivo intravascular.' },
      { codigo: 'CAT-04.03', descripcion: 'Neumonía asociada a la atención sanitaria (incluye la asociada a ventilación mecánica).' },
      { codigo: 'CAT-04.04', descripcion: 'Infección urinaria asociada a sonda.' },
      { codigo: 'CAT-04.05', descripcion: 'Infección de tejidos blandos y abscesos asociados a la atención.' },
      { codigo: 'CAT-04.06', descripcion: 'Flebitis asociada a catéter.' },
      { codigo: 'CAT-04.07', descripcion: 'Brote (agrupación de casos) de IAAS en un servicio del establecimiento.' },
      { codigo: 'CAT-04.08', descripcion: 'Infección asociada a otro procedimiento o dispositivo.' },
      { codigo: 'CAT-04.09', descripcion: 'Endometritis asociada a la atención del parto o de la cesárea.' },
      { codigo: 'CAT-04.10', descripcion: 'Sepsis neonatal asociada a la atención sanitaria.' },
      { codigo: 'CAT-04.11', descripcion: 'Onfalitis asociada a la atención.' },
      { codigo: 'CAT-04.12', descripcion: 'Conjuntivitis neonatal asociada a la atención.' }
    ]
  },
  {
    id: 'cat-05',
    titulo: 'RELACIONADOS CON LA MEDICACIÓN O SU ADMINISTRACIÓN',
    desc: 'Errores en la prescripción, dispensación, preparación, dosificación o administración de fármacos.',
    opciones: [
      { codigo: 'CAT-05.01', descripcion: 'Paciente equivocado.' },
      { codigo: 'CAT-05.02', descripcion: 'Medicamento equivocado.' },
      { codigo: 'CAT-05.03', descripcion: 'Dosis incorrecta (incluye error de cálculo de dosis).' },
      { codigo: 'CAT-05.04', descripcion: 'Frecuencia incorrecta.' },
      { codigo: 'CAT-05.05', descripcion: 'Vía de administración incorrecta.' },
      { codigo: 'CAT-05.06', descripcion: 'Forma farmacéutica equivocada.' },
      { codigo: 'CAT-05.07', descripcion: 'Prescripción o transcripción incorrecta (incluye abreviaturas inseguras).' },
      { codigo: 'CAT-05.08', descripcion: 'Dispensación incorrecta.' },
      { codigo: 'CAT-05.09', descripcion: 'Preparación incorrecta (incluye error de dilución o reconstitución).' },
      { codigo: 'CAT-05.10', descripcion: 'Omisión de dosis o de medicamento indicado.' },
      { codigo: 'CAT-05.11', descripcion: 'Medicamento contraindicado o interacción medicamentosa no detectada.' },
      { codigo: 'CAT-05.12', descripcion: 'Medicamento caducado o deteriorado.' },
      { codigo: 'CAT-05.13', descripcion: 'Confusión por nombres o envases similares (medicamentos LASA).' },
      { codigo: 'CAT-05.14', descripcion: 'Medicamento administrado sin verificar la alergia documentada del paciente.' },
      { codigo: 'CAT-05.15', descripcion: 'Error de velocidad de infusión.' },
      { codigo: 'CAT-05.16', descripcion: 'Error en la conciliación de medicamentos al ingreso, traslado o alta.' },
      { codigo: 'CAT-05.17', descripcion: 'Error en la administración de medicamentos de alto riesgo.' },
      { codigo: 'CAT-05.18', descripcion: 'Reacción adversa a medicamento (RAM; no constituye error de medicación; canalizar a farmacovigilancia).' }
    ]
  },
  {
    id: 'cat-06',
    titulo: 'RELACIONADOS CON LA SANGRE O SUS DERIVADOS',
    desc: 'Incidentes en el procesamiento, conservación, compatibilidad o transfusión de hemocomponentes.',
    opciones: [
      { codigo: 'CAT-06.01', descripcion: 'Paciente equivocado.' },
      { codigo: 'CAT-06.02', descripcion: 'Producto sanguíneo equivocado (incluye error de identificación o rotulado del hemocomponente).' },
      { codigo: 'CAT-06.03', descripcion: 'Error en la preparación o procesamiento del hemocomponente (fraccionamiento, tamizaje serológico, rotulado de la unidad).' },
      { codigo: 'CAT-06.04', descripcion: 'Cantidad o velocidad de transfusión incorrecta.' },
      { codigo: 'CAT-06.05', descripcion: 'Conservación o cadena de frío inadecuada.' },
      { codigo: 'CAT-06.06', descripcion: 'Hemocomponente caducado.' },
      { codigo: 'CAT-06.07', descripcion: 'Omisión de transfusión indicada.' },
      { codigo: 'CAT-06.08', descripcion: 'Reacción transfusional (la reacción por incompatibilidad ABO se declara además como evento centinela).' },
      { codigo: 'CAT-06.09', descripcion: 'Sobrecarga circulatoria (TACO) o lesión pulmonar relacionada con la transfusión (TRALI).' }
    ]
  },
  {
    id: 'cat-07',
    titulo: 'RELACIONADOS CON LA NUTRICIÓN',
    desc: 'Fallas en la indicación, preparación, conservación o administración de dietas y fórmulas nutricionales.',
    opciones: [
      { codigo: 'CAT-07.01', descripcion: 'Paciente equivocado.' },
      { codigo: 'CAT-07.02', descripcion: 'Dieta equivocada o contraindicada (incluye alergias e intolerancias no respetadas).' },
      { codigo: 'CAT-07.03', descripcion: 'Cantidad incorrecta.' },
      { codigo: 'CAT-07.04', descripcion: 'Frecuencia u horario incorrecto.' },
      { codigo: 'CAT-07.05', descripcion: 'Consistencia o textura incorrecta.' },
      { codigo: 'CAT-07.06', descripcion: 'Dieta indicada no administrada u omitida.' },
      { codigo: 'CAT-07.07', descripcion: 'Preparación o rotulado inadecuado de fórmulas.' },
      { codigo: 'CAT-07.08', descripcion: 'Conservación o cadena de frío inadecuada.' },
      { codigo: 'CAT-07.09', descripcion: 'Contaminación de alimentos o preparados nutricionales.' },
      { codigo: 'CAT-07.10', descripcion: 'Ayuno o alimentación demorados sin justificación clínica.' }
    ]
  },
  {
    id: 'cat-08',
    titulo: 'RELACIONADOS CON LA ADMINISTRACIÓN DE OXÍGENO O GASES MEDICINALES',
    desc: 'Errores en el suministro, conexión, flujo o dosificación de oxígeno y gases terapéuticos.',
    opciones: [
      { codigo: 'CAT-08.01', descripcion: 'Gas medicinal equivocado.' },
      { codigo: 'CAT-08.02', descripcion: 'Flujo, velocidad o concentración incorrectos.' },
      { codigo: 'CAT-08.03', descripcion: 'Modo de administración incorrecto.' },
      { codigo: 'CAT-08.04', descripcion: 'Administración contraindicada.' },
      { codigo: 'CAT-08.05', descripcion: 'Omisión o ausencia de administración del oxígeno o gas indicado.' },
      { codigo: 'CAT-08.06', descripcion: 'Conexión incorrecta del sistema (toma o salida equivocada, rótulo ilegible).' },
      { codigo: 'CAT-08.07', descripcion: 'Contaminación del suministro.' },
      { codigo: 'CAT-08.08', descripcion: 'Falla en el suministro de oxígeno o gases medicinales.' }
    ]
  },
  {
    id: 'cat-09',
    titulo: 'RELACIONADOS CON DISPOSITIVOS Y EQUIPOS MÉDICOS',
    desc: 'Fallas técnicas, mal uso, contaminación o problemas con equipos biomédicos y sistemas clínicos.',
    opciones: [
      { codigo: 'CAT-09.01', descripcion: 'Equipo averiado o defectuoso (falla técnica).' },
      { codigo: 'CAT-09.02', descripcion: 'Equipo inadecuado para la tarea o mal calibrado.' },
      { codigo: 'CAT-09.03', descripcion: 'Equipo contaminado o sin esterilización adecuada.' },
      { codigo: 'CAT-09.04', descripcion: 'Error del usuario durante la utilización del equipo.' },
      { codigo: 'CAT-09.05', descripcion: 'Desconexión accidental de dispositivo.' },
      { codigo: 'CAT-09.06', descripcion: 'Desplazamiento, migración o fijación inadecuada del dispositivo.' },
      { codigo: 'CAT-09.07', descripcion: 'Retiro accidental del dispositivo.' },
      { codigo: 'CAT-09.08', descripcion: 'Obstrucción del dispositivo médico.' },
      { codigo: 'CAT-09.09', descripcion: 'Complicación durante la colocación del dispositivo médico.' },
      { codigo: 'CAT-09.10', descripcion: 'Complicación durante el retiro del dispositivo médico.' },
      { codigo: 'CAT-09.11', descripcion: 'Rotura del dispositivo médico.' },
      { codigo: 'CAT-09.12', descripcion: 'Falla o mal funcionamiento de equipo crítico (ventilador mecánico, bomba de infusión, monitor, equipo de soporte vital).' },
      { codigo: 'CAT-09.13', descripcion: 'Alarma de monitor no escuchada, silenciada o desactivada indebidamente.' },
      { codigo: 'CAT-09.14', descripcion: 'Falla o indisponibilidad del sistema de información clínica (historia clínica electrónica).' }
    ]
  },
  {
    id: 'cat-10',
    titulo: 'RELACIONADOS CON EL COMPORTAMIENTO DEL PERSONAL',
    desc: 'Conductas inadecuadas, agresiones, discriminación o incumplimiento de deberes por parte del personal.',
    opciones: [
      { codigo: 'CAT-10.01', descripcion: 'Conducta imprudente, riesgosa o inapropiada.' },
      { codigo: 'CAT-10.02', descripcion: 'Agresión verbal o amenaza (incluye amenaza de muerte).' },
      { codigo: 'CAT-10.03', descripcion: 'Agresión física.' },
      { codigo: 'CAT-10.04', descripcion: 'Agresión sexual.' },
      { codigo: 'CAT-10.05', descripcion: 'Acoso laboral o sexual.' },
      { codigo: 'CAT-10.06', descripcion: 'Discriminación.' },
      { codigo: 'CAT-10.07', descripcion: 'Problemas relacionados con el consumo de sustancias durante el turno.' },
      { codigo: 'CAT-10.08', descripcion: 'Abandono del puesto de trabajo o inasistencia al turno sin aviso.' }
    ]
  },
  {
    id: 'cat-11',
    titulo: 'RELACIONADOS CON EL COMPORTAMIENTO DEL PACIENTE',
    desc: 'Acciones del paciente o visitantes que comprometen su seguridad, tratamiento o la integridad de terceros.',
    opciones: [
      { codigo: 'CAT-11.01', descripcion: 'Rechazo o incumplimiento de indicaciones y tratamientos.' },
      { codigo: 'CAT-11.02', descripcion: 'Retiro voluntario de dispositivos.' },
      { codigo: 'CAT-11.03', descripcion: 'Abandono del establecimiento (salida sin alta médica).' },
      { codigo: 'CAT-11.04', descripcion: 'Fuga del establecimiento (paciente bajo custodia, aislamiento o riesgo de daño).' },
      { codigo: 'CAT-11.05', descripcion: 'Autolesión (incluye intento de suicidio; el suicidio consumado se declara evento centinela).' },
      { codigo: 'CAT-11.06', descripcion: 'Vagabundeo (paciente desorientado que deambula fuera de su área).' },
      { codigo: 'CAT-11.07', descripcion: 'Agresión verbal.' },
      { codigo: 'CAT-11.08', descripcion: 'Agresión física.' },
      { codigo: 'CAT-11.09', descripcion: 'Agresión entre pacientes.' },
      { codigo: 'CAT-11.10', descripcion: 'Consumo de alcohol o drogas del paciente dentro del establecimiento.' },
      { codigo: 'CAT-11.11', descripcion: 'Incumplimiento de las medidas de aislamiento por el paciente o su familia.' },
      { codigo: 'CAT-11.12', descripcion: 'Incidente provocado por el acompañante o visitante.' }
    ]
  },
  {
    id: 'cat-12',
    titulo: 'RELACIONADOS CON ACCIDENTES DEL PACIENTE',
    desc: 'Caídas, golpes, quemaduras u otros eventos físicos accidentales sufridos por el paciente.',
    opciones: [
      { codigo: 'CAT-12.01', descripcion: 'Caída de la cama o camilla.' },
      { codigo: 'CAT-12.02', descripcion: 'Caída en otras circunstancias del establecimiento (baño, deambulación, traslado, áreas comunes).' },
      { codigo: 'CAT-12.03', descripcion: 'Golpe contra objetos o estructuras.' },
      { codigo: 'CAT-12.04', descripcion: 'Herida superficial o punzante (corte, abrasión, rasguño, punción).' },
      { codigo: 'CAT-12.05', descripcion: 'Quemadura (líquidos calientes, fuego, electrocauterio, superficie caliente).' },
      { codigo: 'CAT-12.06', descripcion: 'Aplastamiento o lesión por maquinaria.' },
      { codigo: 'CAT-12.07', descripcion: 'Lesión por electricidad.' },
      { codigo: 'CAT-12.08', descripcion: 'Lesión por frío excesivo o congelación.' },
      { codigo: 'CAT-12.09', descripcion: 'Mordedura o picadura.' },
      { codigo: 'CAT-12.10', descripcion: 'Exposición a sustancias químicas.' },
      { codigo: 'CAT-12.11', descripcion: 'Ahogamiento o casi ahogamiento; obstrucción de la vía aérea por cuerpo extraño.' },
      { codigo: 'CAT-12.12', descripcion: 'Asfixia o atrapamiento en espacio confinado o con déficit de oxígeno.' },
      { codigo: 'CAT-12.13', descripcion: 'Accidente durante el traslado intrahospitalario o en ambulancia.' }
    ]
  },
  {
    id: 'cat-13',
    titulo: 'RELACIONADOS CON LA INFRAESTRUCTURA',
    desc: 'Deficiencias o fallas en las instalaciones físicas, servicios básicos o condiciones ambientales del centro.',
    opciones: [
      { codigo: 'CAT-13.01', descripcion: 'Infraestructura inadecuada o deteriorada (incluye instalaciones y acabados defectuosos).' },
      { codigo: 'CAT-13.02', descripcion: 'Piso en mal estado, húmedo o resbaladizo.' },
      { codigo: 'CAT-13.03', descripcion: 'Iluminación insuficiente.' },
      { codigo: 'CAT-13.04', descripcion: 'Señalización inadecuada.' },
      { codigo: 'CAT-13.05', descripcion: 'Falla eléctrica.' },
      { codigo: 'CAT-13.06', descripcion: 'Falla en el suministro de agua.' },
      { codigo: 'CAT-13.07', descripcion: 'Falla física en las instalaciones de gases medicinales.' },
      { codigo: 'CAT-13.08', descripcion: 'Temperatura, ventilación o humedad inadecuadas.' },
      { codigo: 'CAT-13.09', descripcion: 'Condición insegura identificada antes de causar daño.' },
      { codigo: 'CAT-13.10', descripcion: 'Incendio o inicio de fuego en el establecimiento.' },
      { codigo: 'CAT-13.11', descripcion: 'Fuga de gas o vapor con exposición ambiental.' }
    ]
  },
  {
    id: 'cat-14',
    titulo: 'RELACIONADOS CON RECURSOS Y GESTIÓN DEL ESTABLECIMIENTO',
    desc: 'Limitaciones de personal, insumos, capacidad operativa o protocolos institucionales.',
    opciones: [
      { codigo: 'CAT-14.01', descripcion: 'Sobrecarga de trabajo del personal.' },
      { codigo: 'CAT-14.02', descripcion: 'Falta de recursos humanos (personal insuficiente para la demanda).' },
      { codigo: 'CAT-14.03', descripcion: 'Falta de medicamentos, insumos o hemocomponentes.' },
      { codigo: 'CAT-14.04', descripcion: 'Falta o demora en la disponibilidad de camas, equipos, procedimientos o servicios.' },
      { codigo: 'CAT-14.05', descripcion: 'Organización inadecuada de equipos o personas.' },
      { codigo: 'CAT-14.06', descripcion: 'Supervisión insuficiente del personal en formación o de nuevo ingreso.' },
      { codigo: 'CAT-14.07', descripcion: 'Protocolo, guía de práctica clínica o procedimiento inexistente, desactualizado o no accesible.' }
    ]
  },
  {
    id: 'cat-15',
    titulo: 'RELACIONADOS CON EL DIAGNÓSTICO: LABORATORIO E IMÁGENES',
    desc: 'Errores en la toma, procesamiento, ejecución, interpretación o entrega de estudios diagnósticos.',
    opciones: [
      { codigo: 'CAT-15.01', descripcion: 'Error de identificación o rotulado de la muestra (paciente equivocado).' },
      { codigo: 'CAT-15.02', descripcion: 'Muestra extraviada.' },
      { codigo: 'CAT-15.03', descripcion: 'Muestra insuficiente o inadecuada.' },
      { codigo: 'CAT-15.04', descripcion: 'Demora en la toma de la muestra o en su envío al laboratorio.' },
      { codigo: 'CAT-15.05', descripcion: 'Error en el procesamiento de las muestras.' },
      { codigo: 'CAT-15.06', descripcion: 'Resultado de laboratorio incorrecto.' },
      { codigo: 'CAT-15.07', descripcion: 'Resultado asignado a paciente equivocado.' },
      { codigo: 'CAT-15.08', descripcion: 'Resultado crítico no comunicado o comunicado con demora.' },
      { codigo: 'CAT-15.09', descripcion: 'Estudio diagnóstico realizado o asignado al paciente equivocado (incluye el error de identificación de imágenes).' },
      { codigo: 'CAT-15.10', descripcion: 'Error en la ejecución del estudio diagnóstico (proyección o zona equivocada, técnica inadecuada).' },
      { codigo: 'CAT-15.11', descripcion: 'Error en la interpretación o en el informe del estudio.' },
      { codigo: 'CAT-15.12', descripcion: 'Estudio diagnóstico no realizado cuando estaba indicado.' },
      { codigo: 'CAT-15.13', descripcion: 'Demora injustificada en la realización del estudio diagnóstico.' }
    ]
  },
  {
    id: 'cat-16',
    titulo: 'RELACIONADOS CON LESIONES Y DAÑOS FÍSICOS ASOCIADOS A LA ATENCIÓN',
    desc: 'Daños tisulares, úlceras o traumas físicos derivados directamente de los cuidados asistenciales.',
    opciones: [
      { codigo: 'CAT-16.01', descripcion: 'Úlcera o lesión por presión.' },
      { codigo: 'CAT-16.02', descripcion: 'Lesión cutánea asociada a la atención (adhesivos, dispositivos, radioterapia).' },
      { codigo: 'CAT-16.03', descripcion: 'Lesión por posicionamiento del paciente (quirúrgico o prolongado).' },
      { codigo: 'CAT-16.04', descripcion: 'Lesión asociada al uso de contenciones físicas o farmacológicas.' },
      { codigo: 'CAT-16.05', descripcion: 'Hematoma o lesión de tejidos blandos asociados a procedimientos (punción, inyección, cirugía menor).' },
      { codigo: 'CAT-16.06', descripcion: 'Trauma obstétrico neonatal o lesión del plexo braquial neonatal asociado a la atención del parto o cesárea.' }
    ]
  },
  {
    id: 'cat-17',
    titulo: 'OTROS EVENTOS E INCIDENTES NO CLASIFICABLES',
    desc: 'Incidentes o eventos adversos que no corresponden a ninguna de las categorías anteriores.',
    opciones: [
      { codigo: 'CAT-17.01', descripcion: 'Otro evento o incidente no clasificable en las categorías anteriores.' }
    ]
  }
];
