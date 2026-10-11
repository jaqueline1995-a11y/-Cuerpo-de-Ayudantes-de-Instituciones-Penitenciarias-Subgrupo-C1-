import { StudySheet } from '../types/opovision';

export const STUDY_SHEETS: StudySheet[] = [
  {
    id: 'ficha-permisos',
    titulo: 'Ficha 01: Permisos de Salida Ordinarios y Extraordinarios',
    subtitulo: 'Régimen Jurídico Completo · Arts. 47 y 48 LOGP & Arts. 154 a 162 RP (RD 190/1996)',
    modulo: 3,
    temaRelacionado: 'Módulo III · Tema 39',
    normativa: 'Ley Orgánica 1/1979 (LOGP) Arts. 47-48 · Real Decreto 190/1996 (RP) Arts. 154-162',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Permisos-Salida',
    resumenLegislativo: `Los permisos de salida constituyen un instrumento tratamental de preparación para la vida en libertad (ordinarios) o un mecanismo humanitario ante acontecimientos familiares o vitales extraordinarios.

1. **Permisos Ordinarios (Art. 154 RP)**:
   - **Segundo Grado**: Hasta **36 días al año**, distribuidos semestralmente (hasta 18 días en cada semestre). Límite por permiso: **7 días continuados**.
   - **Tercer Grado**: Hasta **48 días al año**, distribuidos semestralmente (hasta 24 días en cada semestre). Límite por permiso: **7 días continuados**.
   - **Requisitos acumulativos**: 
     a) Clasificación en 2º o 3º grado.
     b) Extinción de la **cuarta parte (1/4)** de la totalidad de la condena.
     c) **No observar mala conducta**.
     d) Informe del Equipo Técnico favorable o desfavorable elevado a la Junta de Tratamiento.

2. **Permisos Extraordinarios (Art. 155 RP)**:
   - Supuestos: Fallecimiento o enfermedad grave de padres, cónyuge, hijos o hermanos (y otros allegados íntimos), alumbramiento de la esposa, o motivos análogos.
   - Duración: El tiempo necesario para atender el fin (conforme al informe del Equipo Técnico).
   - Medidas de seguridad: Con custodia policial (salvo autorización expresa de salida sin custodia si no hay riesgo de quebrantamiento).`,
    ojoAlBoe: [
      {
        titulo: 'TRAMPA DE COMPETENCIA: ¿QUIÉN CONCEDE CADA PERMISO?',
        contenido: 'El Tribunal Calificador siempre busca confundir al opositor en la autoridad que autoriza el permiso.',
        articulosAfectados: 'Art. 161 RP y Art. 155 RP',
        trampaTipica: '• Permiso Ordinario en 2º Grado -> Juez de Vigilancia Penitenciaria (JVP).\n• Permiso Ordinario en 3º Grado -> Centro Directivo (SGIP).\n• Permiso Extraordinario en 1º o 2º Grado -> JVP (previo informe del Ministerio Fiscal).\n• Permiso Extraordinario en 3º Grado -> Centro Directivo.\n• Permiso Extraordinario a PREVENTIVOS -> Juez o Tribunal a cuya disposición se encuentren (NUNCA el JVP).'
      },
      {
        titulo: 'TRAMPA DE PLAZOS: DÍAS AL AÑO Y LÍMITE CONTINUADO',
        contenido: 'Nunca un permiso individual ordinario puede durar más de 7 días, ni en segundo ni en tercer grado.',
        articulosAfectados: 'Art. 154.1 y 154.2 RP',
        trampaTipica: 'El tribunal suele afirmar que en 3º grado pueden disfrutarse permisos individuales de 10 o 15 días continuados. ¡FALSO! El tope de cualquier permiso individual es de 7 días ininterrumpidos.'
      },
      {
        titulo: 'TRAMPA DE LA CUARTA PARTE EN REFUNDICIÓN DE CONDENAS',
        contenido: 'Cuando existan varias condenas acumuladas (art. 76 CP o refundición penal), la 1/4 parte se calcula sobre la suma total refundida resultante, no pena por pena de forma aislada.',
        articulosAfectados: 'Art. 154.1 RP y Art. 193 RP',
        trampaTipica: 'Afirmar que un recluso puede obtener permiso ordinario tras cumplir 1/4 de la primera pena individual sin computar el total refundido.'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: '2º Grado Ordinario',
        regla: 'Tope 36 días/año (18/semestre). Límite máx. 7 días/permiso. 1/4 cumplido.',
        organoOPlazo: 'Autoriza: Juez de Vigilancia Penitenciaria'
      },
      {
        concepto: '3º Grado Ordinario',
        regla: 'Tope 48 días/año (24/semestre). Límite máx. 7 días/permiso. 1/4 cumplido.',
        organoOPlazo: 'Autoriza: Centro Directivo (SGIP)'
      },
      {
        concepto: 'Extraordinario (Penados)',
        regla: 'Motivos graves tasados: defunción, enfermedad grave familiar hasta 2º grado.',
        organoOPlazo: '1º y 2º grado: JVP / 3º grado: Centro Directivo'
      },
      {
        concepto: 'Extraordinario (Preventivos)',
        regla: 'Idénticos motivos humanitarios graves.',
        organoOPlazo: 'Autoriza: Autoridad Judicial del proceso (Juzgado instructor/juzgador)'
      }
    ],
    tablaComparativa: {
      headers: ['Tipo de Permiso', 'Grado / Situación', 'Días Anuales', 'Máximo Continuado', 'Órgano que Autoriza'],
      rows: [
        ['Ordinario', 'Segundo Grado', '36 días / año', '7 días', 'Juez de Vigilancia Penitenciaria'],
        ['Ordinario', 'Tercer Grado', '48 días / año', '7 días', 'Centro Directivo (SGIP)'],
        ['Extraordinario', '1º o 2º Grado', 'Tiempo indispensable', 'Según urgencia', 'Juez de Vigilancia Penitenciaria'],
        ['Extraordinario', '3º Grado', 'Tiempo indispensable', 'Según urgencia', 'Centro Directivo (SGIP)'],
        ['Extraordinario', 'Preventivos', 'Tiempo indispensable', 'Con custodia', 'Juez o Tribunal de la causa']
      ]
    }
  },
  {
    id: 'ficha-medios-coercitivos',
    titulo: 'Ficha 02: Seguridad Interior y Medios Coercitivos Tasados',
    subtitulo: 'Régimen de Empleo, Requisitos y Prohibiciones · Art. 45 LOGP & Arts. 71 y 72 RP',
    modulo: 3,
    temaRelacionado: 'Módulo III · Tema 33',
    normativa: 'Ley Orgánica 1/1979 (LOGP) Art. 45 · Real Decreto 190/1996 (RP) Arts. 71-72',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Medios-Coercitivos',
    resumenLegislativo: `Los medios coercitivos son medidas excepcionales de fuerza para restablecer el orden o salvaguardar la vida en los establecimientos penitenciarios.

1. **Catálogo Tasado y Exclusivo (Art. 45.1 LOGP y Art. 72.1 RP)**:
   - Aislamiento provisional.
   - Fuerza física personal.
   - Defensas de goma (porras reglamentarias).
   - Aerosoles de acción adecuada.
   - Esposas.
   *(PROHIBIDO el uso de cualquier otro instrumento lesivo o arma de fuego en el interior de los módulos ordinarios).*

2. **Causas Tasadas de Aplicación (Art. 45.1 LOGP)**:
   - Impedir actos de evasión o violencia de los internos.
   - Evitar daños de los reclusos a sí mismos, a otras personas o a las cosas.
   - Vencer la resistencia activa o pasiva grave a las órdenes del personal penitenciario.

3. **Garantías y Procedimiento**:
   - Autorización previa del **Director** (en caso de urgencia, se aplica inmediatamente y se da cuenta instantánea).
   - Comunicación **INMEDIATA** del Director al **Juez de Vigilancia Penitenciaria**, con expresión de causa y duración.
   - Examen médico preceptivo e inmediato del interno por los servicios sanitarios.`,
    ojoAlBoe: [
      {
        titulo: 'PROHIBICIONES ABSOLUTAS: COLECTIVOS VULNERABLES',
        contenido: 'La ley prohíbe taxativamente la aplicación de medios coercitivos en supuestos concretos de maternidad o salud.',
        articulosAfectados: 'Art. 45.3 LOGP y Art. 72.3 RP',
        trampaTipica: '• Mujeres gestantes.\n• Mujeres hasta seis meses después del parto.\n• Madres lactantes.\n• Enfermos convalecientes de gravedad (salvo extremo peligro para la vida).\n¡El tribunal suele poner "hasta 3 meses" o "hasta un año" tras el parto! La respuesta correcta es exactamente SEIS MESES.'
      },
      {
        titulo: 'COMUNICACIÓN AL JVP: ¡INMEDIATA, NO EN 24 NI 72 HORAS!',
        contenido: 'El Director del Centro no dispone de plazo de días hábiles ni naturales para avisar al Juez de Vigilancia.',
        articulosAfectados: 'Art. 45.2 LOGP',
        trampaTipica: 'El tribunal intenta meter plazos engañosos: "en 24 horas", "en 48 horas", "en la sesión del Consejo de Dirección". El texto literal de la ley es "inmediatamente".'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Medios Tasados (5)',
        regla: 'Aislamiento prov., Fuerza física, Defensas goma, Aerosoles, Esposas.',
        organoOPlazo: 'Catálogo cerrado (numerus clausus)'
      },
      {
        concepto: 'Autorización',
        regla: 'Previa del Director (salvo urgencia -> dar cuenta instantánea).',
        organoOPlazo: 'Director del Centro'
      },
      {
        concepto: 'Dación de Cuentas',
        regla: 'Ponerlo en conocimiento de forma inmediata.',
        organoOPlazo: 'Juez de Vigilancia Penitenciaria'
      },
      {
        concepto: 'Control Sanitario',
        regla: 'Reconocimiento facultativo inmediato e informe médico.',
        organoOPlazo: 'Médico del Centro Penitenciario'
      }
    ]
  },
  {
    id: 'ficha-regimen-disciplinario',
    titulo: 'Ficha 03: Régimen Disciplinario, Faltas y Sanciones',
    subtitulo: 'Catálogo Sancionador y Procedimiento · Arts. 41 a 44 LOGP & Arts. 108 a 110 y 231 a 264 RP',
    modulo: 3,
    temaRelacionado: 'Módulo III · Temas 43 y 44',
    normativa: 'Ley Orgánica 1/1979 (LOGP) Arts. 41-44 · Real Decreto 190/1996 Arts. 108-110 & 231-264',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Regimen-Disciplinario',
    resumenLegislativo: `El régimen disciplinario penitenciario garantiza la seguridad y convivencia ordenada. Solo pueden ser sancionadas las acciones tipificadas como faltas en el Reglamento Penitenciario.

1. **Clasificación de Faltas**:
   - **Muy Graves (Art. 108 RP)**: Motín, toma de rehenes, agresión con arma a funcionarios, resistencia activa grave, evasión o intento con violencia, inutilización deliberada de instalaciones de seguridad.
   - **Graves (Art. 109 RP)**: Desobediencia grave, insultos graves a funcionarios, tenencia de objetos prohibidos (drogas, móviles), peleas o riñas entre internos sin armas.
   - **Leves (Art. 110 RP)**: Faltas de consideración y respeto menores, retrasos no justificados, desaseo en dependencias comunes, desobediencia pasiva leve.

2. **Catálogo de Sanciones (Art. 42 LOGP y Art. 233 RP)**:
   - **Aislamiento en celda**: Máximo **14 días** (para faltas muy graves) o **hasta 7 días** (para faltas graves). Requiere informe médico diario. Prohibido a embarazadas, madres con hijos y enfermos graves.
   - **Aislamiento de hasta siete fines de semana**.
   - **Privación de paseos y actos recreativos comunes**: Hasta 1 mes (muy graves), hasta 15 días (graves).
   - **Limitación de comunicaciones orales**: Hasta 1 mes.
   - **Privación de permisos ordinarios**: Hasta 2 meses (muy graves).
   - **Amonestación**: Para faltas leves.`,
    ojoAlBoe: [
      {
        titulo: 'EL EFECTO SUSPENSIVO DEL RECURSO DE AISLAMIENTO EN CELDA',
        contenido: 'Excepción histórica al Derecho Administrativo en favor de los derechos del recluso.',
        articulosAfectados: 'Art. 44.2 LOGP y Art. 252 RP',
        trampaTipica: '¡OJO AL BOE! La interposición de recurso ante el Juez de Vigilancia Penitenciaria contra la sanción de aislamiento en celda SUSPENDE AUTOMÁTICAMENTE LA EJECUCIÓN de la sanción, salvo que el recluso se halle en estado de agresividad o violencia que ponga en peligro el centro.'
      },
      {
        titulo: 'ÓRGANO SANCIONADOR: COMISIÓN DISCIPLINARIA',
        contenido: 'El Director NO impone las sanciones ordinarias a los internos.',
        articulosAfectados: 'Art. 273 RP',
        trampaTipica: 'El tribunal suele preguntar si el Director o el Consejo de Dirección imponen la sanción de aislamiento. La potestad sancionadora corresponde a la COMISIÓN DISCIPLINARIA.'
      },
      {
        titulo: 'PLAZOS DE PRESCRIPCIÓN DE FALTAS Y SANCIONES',
        contenido: 'Memorizar los plazos del Art. 248 y 258 RP.',
        articulosAfectados: 'Arts. 248 y 258 RP',
        trampaTipica: '• Prescripción de FALTAS: Muy graves (3 años), Graves (2 años), Leves (6 meses).\n• Prescripción de SANCIONES: Muy graves (3 años), Graves (2 años), Leves (6 meses).'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Aislamiento en Celda Muy Grave',
        regla: 'Tope legal absoluto: 14 días. Exige supervisión médica diaria.',
        organoOPlazo: 'Máximo 14 días'
      },
      {
        concepto: 'Aislamiento en Celda Grave',
        regla: 'Tope legal: hasta 7 días.',
        organoOPlazo: 'Máximo 7 días'
      },
      {
        concepto: 'Competencia Sancionadora',
        regla: 'La ejerce el órgano colegiado sancionador del centro.',
        organoOPlazo: 'Comisión Disciplinaria'
      },
      {
        concepto: 'Recurso con Efecto Suspensivo',
        regla: 'Recurso de alzada judicial contra aislamiento en celda suspende ejecución.',
        organoOPlazo: 'Juez de Vigilancia Penitenciaria'
      }
    ]
  },
  {
    id: 'ficha-clasificacion',
    titulo: 'Ficha 04: Clasificación Penitenciaria y Principio de Flexibilidad (Art. 100.2 RP)',
    subtitulo: 'Procedimiento, Grados de Tratamiento y Control Judicial · Arts. 100 a 109 RP',
    modulo: 3,
    temaRelacionado: 'Módulo III · Temas 38 y 40',
    normativa: 'Real Decreto 190/1996 (RP) Arts. 100-109 · LOGP Arts. 62-72',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Clasificacion-Grados',
    resumenLegislativo: `El sistema penitenciario español es de individualización científica con régimen progresivo no rígido (el penado puede acceder a cualquier grado sin pasar obligatoriamente por el anterior, salvo al 3º grado cuando concurra período de seguridad del art. 36.2 CP).

1. **Los Tres Grados de Clasificación**:
   - **Primer Grado**: Destinado a internos calificados de peligrosidad extrema o manifiesta inadaptación a las normas de convivencia (se les aplica el **Régimen Cerrado**).
   - **Segundo Grado**: Destinado a internos con convivencia normal, en los que concurren circunstancias ordinarias (se les aplica el **Régimen Ordinario**).
   - **Tercer Grado**: Destinado a internos capacitados para llevar a cabo un régimen de semilibertad (se les aplica el **Régimen Abierto**, CIS o control telemático art. 86.4 RP).

2. **Plazos Clave del Procedimiento de Clasificación**:
   - **Propuesta Inicial**: La Junta de Tratamiento dispone de **máximo dos meses** desde la recepción en el centro del testimonio de sentencia firme.
   - **Resolución Inicial**: El Centro Directivo (SGIP) dispone de **máximo dos meses** desde la recepción de la propuesta para dictar resolución.
   - **Revisión Periódica de Grado**: La Junta de Tratamiento debe revisar la clasificación de todo penado en un plazo **máximo de seis meses** (o 3 meses para el primer grado en departamentos especiales).

3. **Principio de Flexibilidad (Art. 100.2 RP)**:
   - Permite aplicar a un penado un programa de tratamiento que combine aspectos de distintos grados (ej. interno en 2º grado con salidas laborales propias de 3º grado).
   - Requisito esencial: **Necesita la ulterior aprobación del Juez de Vigilancia Penitenciaria para ser ejecutada**.`,
    ojoAlBoe: [
      {
        titulo: 'TRAMPA: REVISIÓN DE GRADO EN PRIMER GRADO',
        contenido: 'La regla general de revisión es 6 meses, pero en primer grado de régimen cerrado se acorta.',
        articulosAfectados: 'Art. 92 y 105 RP',
        trampaTipica: 'En departamentos especiales (régimen cerrado 1º grado), el protocolo exige revisión cada TRES MESES (informe trimestral), a diferencia de la revisión semestral ordinaria de 6 meses.'
      },
      {
        titulo: 'PERÍODO DE SEGURIDAD (ART. 36.2 CÓDIGO PENAL)',
        contenido: 'Condenas superiores a 5 años de prisión impuestas por delitos graves.',
        articulosAfectados: 'Art. 36.2 CP y Art. 102 RP',
        trampaTipica: 'Cuando la pena sea superior a 5 años, el juez o tribunal sentenciador puede ordenar (o es preceptivo en determinados delitos como terrorismo o menores) que la clasificación en tercer grado no se efectúe hasta el cumplimiento de la mitad (1/2) de la condena.'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Plazo Propuesta Inicial',
        regla: 'Junta de Tratamiento formula propuesta al Centro Directivo.',
        organoOPlazo: 'Máximo 2 meses desde testimonio'
      },
      {
        concepto: 'Plazo Resolución Inicial',
        regla: 'Centro Directivo resuelve confirmando o modificando grado.',
        organoOPlazo: 'Máximo 2 meses desde propuesta'
      },
      {
        concepto: 'Revisión Ordinaria',
        regla: 'Obligatoriedad de reevaluación de la situación de todo penado.',
        organoOPlazo: 'Máximo 6 meses'
      },
      {
        concepto: 'Principio de Flexibilidad',
        regla: 'Combina elementos de distintos grados conservando el grado formal.',
        organoOPlazo: 'Exige aprobación del JVP (Art. 100.2 RP)'
      }
    ]
  },
  {
    id: 'ficha-organos',
    titulo: 'Ficha 05: Órganos Colegiados y Unipersonales de los Centros',
    subtitulo: 'Estructura Orgánica, Composición y Competencias · Arts. 265 a 285 RP',
    modulo: 3,
    temaRelacionado: 'Módulo III · Tema 46',
    normativa: 'Real Decreto 190/1996 (RP) Arts. 265-285',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Organos-Centros',
    resumenLegislativo: `La organización de los centros penitenciarios se divide rígidamente entre órganos directivos unipersonales y órganos colegiados de gobierno.

1. **Órganos Colegiados (Arts. 265 a 279 RP)**:
   - **Consejo de Dirección (Art. 267 RP)**: Órgano rector superior del centro. Presidido por el Director. Aprueba el régimen interior, el presupuesto anual, directrices de seguridad y programación general.
   - **Junta de Tratamiento (Art. 271 RP)**: Órgano técnico y facultativo. Propone clasificaciones de grado, permisos ordinarios y extraordinarios, programas individualizados (PAI) y libertad condicional.
   - **Comisión Disciplinaria (Art. 273 RP)**: Órgano sancionador. Conoce e impone las sanciones por faltas muy graves, graves y leves a los internos.
   - **Junta Económico-Administrativa (Art. 276 RP)**: Gestión patrimonial, contratos, abastecimiento y cuentas de peculio de los reclusos.

2. **Órganos Unipersonales (Arts. 280 a 285 RP)**:
   - **Director**: Representante legal de la Administración en el establecimiento. Ejerce el mando supremo, la seguridad, inspección de dependencias y autorización de medios coercitivos de urgencia.
   - **Subdirectores**: De Régimen, de Tratamiento, de Seguridad y de Personal y Gestión.
   - **Administrador**: Gestión económica, nóminas y suministros.
   - **Jefes de Servicios**: Máxima autoridad en el establecimiento en ausencia del Director y Subdirectores (especialmente en turnos de tarde, noche y festivos). Coordinan la vigilancia interior y el recuento de internos.`,
    ojoAlBoe: [
      {
        titulo: 'TRAMPA: ¿QUIÉN PRESIDE LA JUNTA DE TRATAMIENTO?',
        contenido: 'La presidencia corresponde siempre al Director del Centro.',
        articulosAfectados: 'Art. 271 RP',
        trampaTipica: 'El tribunal intenta asegurar que la preside el Subdirector de Tratamiento. ¡FALSO! El Subdirector de Tratamiento es vicepresidente, pero la presidencia la ostenta el DIRECTOR del Centro.'
      },
      {
        titulo: 'TRAMPA: ¿QUIÉN ADOPTA MEDIDAS COERCITIVAS EN FESTIVOS O NOCHES?',
        contenido: 'Actuación del Jefe de Servicios por urgencia.',
        articulosAfectados: 'Art. 285 y 72 RP',
        trampaTipica: 'En ausencia física del Director o Subdirector de Seguridad, el JEFE DE SERVICIOS asume la potestad para ordenar de urgencia el uso de medios coercitivos reglamentarios, dando cuenta inmediata al Director.'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Consejo de Dirección',
        regla: 'Planificación, régimen general, directrices de seguridad, presupuesto.',
        organoOPlazo: 'Preside: Director'
      },
      {
        concepto: 'Junta de Tratamiento',
        regla: 'Grados, permisos, programas de tratamiento, libertad condicional.',
        organoOPlazo: 'Preside: Director'
      },
      {
        concepto: 'Comisión Disciplinaria',
        regla: 'Potestad sancionadora íntegra e imposición de sanciones.',
        organoOPlazo: 'Preside: Director'
      },
      {
        concepto: 'Jefe de Servicios',
        regla: 'Jefatura de turno, recuentos, coordinación de funcionarios C1.',
        organoOPlazo: 'Máxima autoridad en turnos sin directivos'
      }
    ]
  },
  {
    id: 'ficha-comunicaciones',
    titulo: 'Ficha 06: Comunicaciones, Visitas y Relaciones con el Exterior',
    subtitulo: 'Comunicaciones Orales, Íntimas, Familiares y Telefónicas · Arts. 51-53 LOGP & Arts. 41-49 RP',
    modulo: 3,
    temaRelacionado: 'Módulo III · Tema 36',
    normativa: 'Ley Orgánica 1/1979 (LOGP) Arts. 51-53 · Real Decreto 190/1996 Arts. 41-49',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Comunicaciones-Visitas',
    resumenLegislativo: `El derecho a comunicar de los reclusos solo puede ser restringido por motivos justificados de seguridad, interés del tratamiento o buen orden del establecimiento.

1. **Comunicaciones Orales Ordinarias en Locutorios (Art. 42 RP)**:
   - Frecuencia mínima: **Dos comunicaciones semanales de 20 minutos cada una**, o **una sola de 40 minutos**.
   - Máximo de comunicantes por locutorio: Habitualmente no más de 4 personas.

2. **Comunicaciones Especiales (Art. 45 RP)**:
   - **Comunicaciones Íntimas ("vis a vis" íntimo)**: Mínimo **una al mes**, con duración no inferior a una hora ni superior a tres horas (habitualmente de 1 a 3 horas).
   - **Comunicaciones Familiares**: Al menos **una al mes**, con duración entre 1 y 3 horas, con cónyuge e hijos o familiares allegados directos.
   - **Comunicaciones de Convivencia**: Para internos con cónyuge e hijos menores de diez años, una al trimestre con duración máxima de seis horas.

3. **Comunicaciones con Abogados y Procuradores (Art. 51.2 LOGP y Art. 48 RP)**:
   - Se celebran en locutorios especiales y **no podrán ser suspendidas ni intervenidas** por la autoridad penitenciaria salvo por **orden expresa de la autoridad judicial competente** (en casos de terrorismo conforme a la Ley de Enjuiciamiento Criminal).`,
    ojoAlBoe: [
      {
        titulo: 'TRAMPA: INTERVENCIÓN DE COMUNICACIONES CON LETRADOS',
        contenido: 'Garantía constitucional reforzada del derecho de defensa.',
        articulosAfectados: 'Art. 51.2 LOGP',
        trampaTipica: '¡OJO AL BOE! El Director o el Centro Directivo NUNCA pueden intervenir ni suspender una comunicación con el abogado defensor por decisión administrativa propia. Requiere siempre mandamiento expreso de la AUTORIDAD JUDICIAL.'
      },
      {
        titulo: 'DURACIÓN DE LAS COMUNICACIONES ÍNTIMAS',
        contenido: 'La horquilla temporal reglamentaria.',
        articulosAfectados: 'Art. 45.1 RP',
        trampaTipica: 'Son de 1 a 3 horas, como mínimo una vez al mes. El tribunal suele poner 30 minutos o 4 horas continuadas.'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Orales en Locutorios',
        regla: 'Mínimo 2 de 20 minutos o 1 de 40 minutos semanales.',
        organoOPlazo: 'Semanal'
      },
      {
        concepto: 'Vis a Vis Íntimo',
        regla: 'Mínimo 1 al mes con duración de 1 a 3 horas.',
        organoOPlazo: 'Mensual'
      },
      {
        concepto: 'Convivencia Familiar',
        regla: 'Con hijos menores de 10 años, duración máxima de 6 horas.',
        organoOPlazo: 'Trimestral'
      },
      {
        concepto: 'Abogados Defensores',
        regla: 'Inviolables salvo orden expresa judicial en causas penales.',
        organoOPlazo: 'Solo por Mandamiento Judicial'
      }
    ]
  },
  {
    id: 'ficha-libertad-condicional',
    titulo: 'Ficha 07: Suspensión de la Pena y Libertad Condicional',
    subtitulo: 'Requisitos Temporales, Modalidades y Tramitación · Arts. 80 a 93 Código Penal (LO 10/1995)',
    modulo: 2,
    temaRelacionado: 'Módulo II · Tema 22',
    normativa: 'Ley Orgánica 10/1995 (Código Penal) Arts. 90-93 · Arts. 192 a 201 RP',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Libertad-Condicional',
    resumenLegislativo: `Tras la reforma de la LO 1/2015, la libertad condicional se configura formalmente como una modalidad de suspensión de la ejecución del resto de la pena de prisión.

1. **Régimen Ordinario (Art. 90.1 CP)**:
   - Requisitos acumulativos:
     a) Clasificación en **tercer grado** de tratamiento.
     b) Extinción de las **tres cuartas partes (3/4)** de la condena impuesta.
     c) Observancia de **buena conducta**.
     d) Satisfacción de la **responsabilidad civil** (o compromiso razonable).
   - Competencia: **Juez de Vigilancia Penitenciaria**, a propuesta de la Junta de Tratamiento y previo informe del Ministerio Fiscal.

2. **Régimen Adelantado (Art. 90.2 CP)**:
   - **A las dos terceras partes (2/3)**: Cuando el penado haya desarrollado continuadamente actividades laborales, culturales u ocupacionales de rendimiento satisfactorio.
   - **A la mitad de la condena (1/2)**: En supuestos excepcionales donde concurra progresión inicial al 3er grado, extinción de la mitad de la pena y participación exitosa en programas específicos de deshabituación o reparación.

3. **Septuagenarios y Enfermos Muy Graves (Art. 91 CP)**:
   - Penados que hayan cumplido **70 años de edad** o padezcan una **enfermedad muy grave con padecimientos incurables**: Podrán acceder a la libertad condicional sin necesidad de cumplir el requisito temporal de 3/4 partes (basta informe médico y 3er grado).`,
    ojoAlBoe: [
      {
        titulo: 'TRAMPA: FRACCIONES TEMPORALES DEL CÓDIGO PENAL',
        contenido: 'Diferencia estricta entre permisos, libertad condicional y adelantada.',
        articulosAfectados: 'Art. 90 y 91 CP',
        trampaTipica: '• Permisos Ordinarios: 1/4 parte de condena (Art. 154 RP).\n• Libertad Condicional Ordinaria: 3/4 partes de condena (Art. 90.1 CP).\n• Libertad Condicional Adelantada: 2/3 partes de condena (Art. 90.2 CP).\n• Libertad Condicional Cualificada Especial: 1/2 parte de condena (Art. 90.2 párrafo 2º CP).'
      },
      {
        titulo: 'ENFERMOS INCURABLES: NO REQUIEREN PLAZO TEMPORAL CUMPLIDO',
        contenido: 'Exención humanitaria contemplada en el artículo 91 del Código Penal.',
        articulosAfectados: 'Art. 91 CP y Art. 196 RP',
        trampaTipica: 'El tribunal suele preguntar si un interno con cáncer terminal en fase incurable necesita haber cumplido 1/4 o 1/2 de condena. ¡NO! Con informe médico y 3º grado, el JVP puede otorgar la suspensión condicional de inmediato.'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Ordinaria (Regla General)',
        regla: '3/4 partes extinguidas + 3º grado + buena conducta + responsabilidad civil.',
        organoOPlazo: 'Juez de Vigilancia Penitenciaria'
      },
      {
        concepto: 'Adelantada (Trabajo/Cultura)',
        regla: '2/3 partes cumplidas + actividades acreditadas continuadas.',
        organoOPlazo: 'Juez de Vigilancia Penitenciaria'
      },
      {
        concepto: 'Excepcional Especial',
        regla: '1/2 de condena cumplida + programas cualificados superados.',
        organoOPlazo: 'Juez de Vigilancia Penitenciaria'
      },
      {
        concepto: 'Humanitaria (70 años / Enfermos)',
        regla: 'Sin requisito temporal de fracción de condena previa.',
        organoOPlazo: 'Juez de Vigilancia Penitenciaria con informe médico'
      }
    ]
  },
  {
    id: 'ficha-administrativo',
    titulo: 'Ficha 08: Procedimiento Administrativo Común: Plazos y Recursos',
    subtitulo: 'Reglas de Cómputo, Silencio y Recursos Ordinarios · Ley 39/2015 (LPACAP)',
    modulo: 1,
    temaRelacionado: 'Módulo I · Temas 7 y 8',
    normativa: 'Ley 39/2015 del Procedimiento Administrativo Común (Arts. 21, 24, 30, 112-126)',
    googleDriveUrl: 'https://drive.google.com/drive/folders/1Opovision-IIPP-Procedimiento-Administrativo',
    resumenLegislativo: `La Ley 39/2015 unificó el régimen del procedimiento administrativo común para todas las Administraciones Públicas, incluyendo la Administración Penitenciaria.

1. **Cómputo de Plazos (Art. 30 Ley 39/2015)**:
   - **Plazos por horas**: Salvo disposición en contrario, son hábiles todas las horas del día que formen parte de un día hábil. No pueden tener una duración superior a 24 horas.
   - **Plazos por días**: Se entienden que son **días hábiles**, excluyéndose sábados, domingos y los festivos declarados. Comienzan a contarse a partir del día siguiente al de la notificación o publicación.
   - **Plazos por meses o años**: Se computan de fecha a fecha. Si en el mes de vencimiento no hubiera día equivalente, el plazo expirará el último día del mes.

2. **Régimen de Recursos Administrativos Ordinarios**:
   - **Recurso de Alzada (Art. 121 y 122)**: Procede contra actos que NO ponen fin a la vía administrativa ante el superior jerárquico. Plazo de interposición: **1 mes** (acto expreso) o en cualquier momento tras silencio. Plazo de resolución: **3 meses** (desestimatorio por silencio salvo alzada contra desestimación previa art. 24.1).
   - **Recurso potestativo de Reposición (Art. 123 y 124)**: Procede contra actos que SÍ ponen fin a la vía administrativa ante el mismo órgano que los dictó. Plazo de interposición: **1 mes**. Plazo de resolución: **1 mes**.`,
    ojoAlBoe: [
      {
        titulo: 'TRAMPA: LOS SÁBADOS SON INHÁBILES EN LA LEY 39/2015',
        contenido: 'Cambio trascendental frente a la derogada Ley 30/1992.',
        articulosAfectados: 'Art. 30.2 Ley 39/2015',
        trampaTipica: 'El tribunal aún incluye preguntas trampa afirmando que los sábados son hábiles hasta las 14:00 horas. Con la Ley 39/2015, los sábados son PLENAMENTE INHÁBILES a efectos de cómputo administrativo.'
      },
      {
        titulo: 'TRAMPA: PLAZOS DE RESOLUCIÓN DE RECURSOS',
        contenido: 'Diferencia estricta entre alzada y reposición.',
        articulosAfectados: 'Art. 122 y 124 Ley 39/2015',
        trampaTipica: '• Alzada: 1 mes para interponer / 3 meses para resolver.\n• Reposición: 1 mes para interponer / 1 mes para resolver.'
      }
    ],
    esquemaMemorizacion: [
      {
        concepto: 'Días Administrativos',
        regla: 'Días hábiles (excluye sábados, domingos y festivos declarados).',
        organoOPlazo: 'A partir del día siguiente'
      },
      {
        concepto: 'De Fecha a Fecha',
        regla: 'Meses y años: si no hay día equivalente, expira el último día del mes.',
        organoOPlazo: 'Vencimiento exacto'
      },
      {
        concepto: 'Recurso de Alzada',
        regla: 'Actos que no agotan la vía administrativa, ante superior jerárquico.',
        organoOPlazo: '1 mes interposición / 3 meses resolución'
      },
      {
        concepto: 'Recurso de Reposición',
        regla: 'Actos que sí agotan la vía administrativa, ante el mismo órgano.',
        organoOPlazo: '1 mes interposición / 1 mes resolución'
      }
    ]
  }
];
