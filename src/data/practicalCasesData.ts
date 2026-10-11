import { PracticalCase } from '../types/opovision';

export const PRACTICAL_CASES: PracticalCase[] = [
  {
    id: 'CASO-01-MEDIOS-COERCITIVOS',
    titulo: 'Supuesto Práctico 1: Incidente Regimental y Aplicación de Medios Coercitivos',
    subtitulo: 'Módulo III (Temas 33, 43, 46) · Violencia inminente, defensas de goma y comunicación judicial',
    modulo: 3,
    descripcionCaso: `En el Centro Penitenciario de Madrid VII (Estremera), a las 11:30 horas, el interno penado D. Javier G.M., clasificado en segundo grado, inicia una violenta discusión en la sala común del Módulo 3, rompiendo una silla metálica y amenazando de muerte a dos internos de nacionalidad rumana mientras blande una pata cortante del mobiliario. 

Al personarse de urgencia los funcionarios del área de vigilancia interior requiriéndole deponer pacíficamente su actitud, el interno arremete violentamente contra un funcionario, causándole contusiones de consideración en el antebrazo. Ante el grave peligro inminente para las personas y las instalaciones, y fracasada la persuasión verbal, el Jefe de Servicios, ante la imposibilidad temporal de contactar de inmediato con el Director, ordena a los funcionarios el empleo de defensas de goma reglamentarias para su inmovilización y reducción física, y su posterior traslado a una celda del departamento de aislamiento provisional esposado. El interno manifiesta hallarse en tratamiento psiquiátrico ambulatorio.`,
    preguntas: [
      {
        id: 'CASO-01-Q1',
        concept_id: 'MOD3-T33-ART45-MEDIOS-URGENCIA',
        moduleId: 3,
        topicId: 33,
        pregunta: 'En relación con la orden adoptada por el Jefe de Servicios para el uso de las defensas de goma y esposas sin autorización previa del Director del establecimiento, señale la validez legal conforme al artículo 45 de la LOGP:',
        opciones: [
          'Es nula de pleno derecho, pues el uso de medios coercitivos requiere sin excepción autorización previa por escrito del Director.',
          'Es plenamente válida y legal, pues concurriendo urgencia inaplazable que impida la autorización previa, puede ordenarse de inmediato, debiendo ponerlo en conocimiento del Director de manera instantánea.',
          'Es ilegal, dado que las defensas de goma sólo pueden ser autorizadas por el Juez de Vigilancia Penitenciaria.',
          'Sólo es válida si el funcionario agredido consiente expresamente la medida por escrito.'
        ],
        respuestaCorrecta: 1,
        leyReferencia: 'Art. 45.2 LOGP y Art. 72.2 RP',
        justificacionLegal: 'El Art. 45.2 de la LOGP y 72.2 del RP establecen: "El uso de los medios coercitivos será previamente autorizado por el **Director**, salvo que **razones de urgencia no lo permitan, en cuyo caso se pondrá en su conocimiento inmediatamente**". En situaciones de peligro grave e inminente para la vida o integridad física, los funcionarios actúan de inmediato y dan cuenta instantánea.',
        trampaComun: 'Creer que la ausencia previa de la firma del Director invalida la reducción física ante una agresión armada en curso. La ley contempla la excepción por urgencia sobrevenida.',
        organoCompetente: 'Jefe de Servicios / Director del Centro',
        plazoClave: 'Conocimiento inmediato',
        fichaRepasoId: 'ficha-medios-coercitivos'
      },
      {
        id: 'CASO-01-Q2',
        concept_id: 'MOD3-T33-ART45-COMUNICACION-JVP-OBLIGADA',
        moduleId: 3,
        topicId: 33,
        pregunta: 'Una vez informado el Director del Centro Penitenciario sobre el uso de los medios coercitivos y el aislamiento provisional del interno D. Javier G.M., ¿qué obligación legal le impone de modo preceptivo el ordenamiento penitenciario?',
        opciones: [
          'Convocar en 48 horas al Consejo de Dirección para ratificar el informe.',
          'Ponerlo inmediatamente en conocimiento del Juez de Vigilancia Penitenciaria, expresando los motivos y la duración estimada de la medida.',
          'Remitir expediente disciplinario al Tribunal Sentenciador en el plazo de 10 días.',
          'Ordenar la libertad provisional del interno por padecer patología psiquiátrica.'
        ],
        respuestaCorrecta: 1,
        leyReferencia: 'Art. 45.2 LOGP y Art. 72.2 del Real Decreto 190/1996',
        justificacionLegal: 'El Art. 45.2 LOGP determina: "El Director lo pondrá **inmediatamente en conocimiento del Juez de Vigilancia Penitenciaria**, con expresión de los motivos y de su duración". Asimismo, el interno deberá ser examinado de inmediato por el Médico del establecimiento (Art. 72.4 RP).',
        trampaComun: 'El tribunal suele incluir como señuelo al "Tribunal Sentenciador" o un plazo de "72 horas". La ley exige comunicación inmediata al Juez de Vigilancia Penitenciaria.',
        organoCompetente: 'Director comunica a Juez de Vigilancia Penitenciaria',
        plazoClave: 'Inmediatamente',
        fichaRepasoId: 'ficha-medios-coercitivos'
      },
      {
        id: 'CASO-01-Q3',
        concept_id: 'MOD3-T43-ART108-CALIFICACION-FALTA',
        moduleId: 3,
        topicId: 43,
        pregunta: 'La conducta de D. Javier G.M. (arremeter violentamente contra el funcionario causándole lesiones y amenazar gravemente a otros reclusos con arma o instrumento peligroso) debe ser calificada disciplinariamente como:',
        opciones: [
          'Falta leve contra el orden regimental.',
          'Falta grave tipificada en el artículo 109 del RP.',
          'Falta muy grave tipificada en el artículo 108 del RP.',
          'Mera infracción administrativa sin trascendencia disciplinaria interna.'
        ],
        respuestaCorrecta: 2,
        leyReferencia: 'Art. 108 del Real Decreto 190/1996 (Reglamento Penitenciario)',
        justificacionLegal: 'El Art. 108.b y 108.c del RP tipifica como **faltas muy graves**: "b) Agredir, amenazar o coaccionar gravemente a cualquier persona dentro del establecimiento", y "c) La resistencia activa y grave al cumplimiento de las órdenes de los funcionarios en el ejercicio de su cargo".',
        trampaComun: 'No rebajar la calificación a grave: cuando hay acometimiento físico con resultado lesivo a funcionario y esgrimiendo objeto cortante, es taxativamente FALTA MUY GRAVE.',
        organoCompetente: 'Comisión Disciplinaria',
        plazoClave: 'Falta Muy Grave (Art. 108 RP)',
        fichaRepasoId: 'ficha-regimen-disciplinario'
      }
    ]
  },
  {
    id: 'CASO-02-TRAMITACION-PERMISOS',
    titulo: 'Supuesto Práctico 2: Tramitación de Permisos Ordinarios y Extraordinarios',
    subtitulo: 'Módulo III (Tema 39) · Penado en segundo grado vs Preventivo, requisitos temporales y autoridades',
    modulo: 3,
    descripcionCaso: `El interno penado D. Roberto V.S. cumple una condena de 6 años de prisión por robo con fuerza en las cosas. A fecha 1 de marzo de 2026, lleva extinguidos 1 año y 8 meses de condena de forma ininterrumpida, encontrándose clasificado en segundo grado penitenciario. Durante los últimos 6 meses no consta ninguna sanción disciplinaria en su expediente y participa asiduamente en el taller productivo de carpintería.

El día 2 de marzo, solicita por escrito un permiso de salida ordinario de 6 días de duración. Paralelamente, el 10 de marzo, su padre sufre un infarto agudo de miocardio de extrema gravedad encontrándose en la UCI del hospital de la provincia, por lo que su letrado solicita de urgencia un permiso extraordinario de salida con custodia policial. En el mismo módulo convive D. Carlos M.L., interno en situación de prisión preventiva por causa pendiente ante el Juzgado de Instrucción nº 4.`,
    preguntas: [
      {
        id: 'CASO-02-Q1',
        concept_id: 'MOD3-T39-ART154-REQUISITOS-TEMPORALES',
        moduleId: 3,
        topicId: 39,
        pregunta: 'Respecto a la solicitud de permiso ordinario de 6 días cursada por D. Roberto V.S., señale si cumple el requisito de extinción temporal de condena exigido por el artículo 154 del Reglamento Penitenciario:',
        opciones: [
          'No lo cumple, pues al estar condenado a 6 años requiere haber cumplido al menos 3 años (la mitad de la condena).',
          'Sí lo cumple, puesto que la cuarta parte de 6 años es 1 año y 6 meses (18 meses), y ya lleva extinguidos 1 año y 8 meses (20 meses).',
          'No lo cumple, pues en segundo grado se exige haber extinguido las dos terceras partes.',
          'No lo cumple, porque los permisos ordinarios nunca pueden superar 3 días de duración continuada.'
        ],
        respuestaCorrecta: 1,
        leyReferencia: 'Art. 154.1 RP y Art. 47.2 LOGP',
        justificacionLegal: 'Para permisos ordinarios, el Art. 154.1 RP exige: **clasificación en segundo o tercer grado, no observar mala conducta y haber extinguido la cuarta parte (1/4) de la condena**. Condena total: 6 años (72 meses). 1/4 parte = 18 meses (1 año y 6 meses). Como Roberto lleva 1 año y 8 meses (20 meses), el requisito temporal está plenamente superado.',
        trampaComun: 'Calcular erróneamente la cuarta parte de la pena o confundirla con la mitad (1/2) o con las 3/4 partes necesarias para la libertad condicional.',
        organoCompetente: 'Junta de Tratamiento (propone) -> Juez de Vigilancia Penitenciaria (autoriza)',
        plazoClave: '1/4 parte de la condena cumplida',
        fichaRepasoId: 'ficha-permisos'
      },
      {
        id: 'CASO-02-Q2',
        concept_id: 'MOD3-T39-ART155-PERMISO-EXTRAORDINARIO-PREVENTIVO',
        moduleId: 3,
        topicId: 39,
        pregunta: 'Si el interno en situación de prisión preventiva (D. Carlos M.L.) solicitase asimismo un permiso extraordinario por enfermedad grave de su padre, ¿qué autoridad judicial ostenta la competencia exclusiva para autorizar su salida?',
        opciones: [
          'El Juez de Vigilancia Penitenciaria.',
          'La Autoridad Judicial a cuya disposición se encuentre el interno (en este caso, el Juzgado de Instrucción nº 4).',
          'El Director del Centro Penitenciario previa conformidad del Jefe de Servicios.',
          'El Delegado del Gobierno en la Comunidad Autónoma.'
        ],
        respuestaCorrecta: 1,
        leyReferencia: 'Art. 155.4 del Real Decreto 190/1996 (Reglamento Penitenciario)',
        justificacionLegal: 'El Art. 155.4 del RP estipula con absoluta precisión: "Tratándose de **internos preventivos**, la concesión del permiso extraordinario corresponderá a la **Autoridad judicial a cuya disposición se encuentren**". El Juez de Vigilancia Penitenciaria solo interviene tratándose de penados clasificados en segundo o primer grado.',
        trampaComun: '¡Gran trampa de examen! A los preventivos NUNCA les concede el permiso el JVP ni el Centro Directivo, sino el Juez o Tribunal que instruye o juzga la causa preventiva.',
        organoCompetente: 'Juzgado o Tribunal a cuya disposición se halle el preventivo',
        plazoClave: 'Preventivo = Autoridad Judicial del proceso',
        fichaRepasoId: 'ficha-permisos'
      }
    ]
  },
  {
    id: 'CASO-03-CLASIFICACION-FLEXIBILIDAD',
    titulo: 'Supuesto Práctico 3: Clasificación Inicial y Principio de Flexibilidad (Art. 100.2 RP)',
    subtitulo: 'Módulo III (Temas 38, 40) · Procedimiento de grado, recurso del Fiscal y efectos suspensivos',
    modulo: 3,
    descripcionCaso: `D. Alberto F.C., condenado por sentencia firme a 4 años y 6 meses por delito continuado de estafa agravada, ingresa en el Centro Penitenciario. Transcurrido 1 mes y 15 días desde la recepción del testimonio de sentencia, la Junta de Tratamiento se reúne para estudiar su clasificación inicial. El penado carece de antecedentes penales previos, cuenta con oferta laboral solvente de un familiar en el exterior y ha depositado el 60% de la responsabilidad civil con compromiso de fraccionamiento mensual.

El Equipo Técnico formula propuesta mayoritaria de clasificación en segundo grado de tratamiento pero con aplicación del principio de flexibilidad del artículo 100.2 del Reglamento Penitenciario, autorizándole salidas diarias para desarrollar la actividad laboral remunerada. El Ministerio Fiscal, disconforme con la flexibilización, interpone recurso de alzada ante el Juez de Vigilancia Penitenciaria solicitando efecto suspensivo inmediato.`,
    preguntas: [
      {
        id: 'CASO-03-Q1',
        concept_id: 'MOD3-T38-ART100-APROBACION-JUDICIAL',
        moduleId: 3,
        topicId: 38,
        pregunta: 'Para que la aplicación del artículo 100.2 del Reglamento Penitenciario acordada por la Junta de Tratamiento sea plenamente ejecutable respecto a D. Alberto F.C., ¿qué requisito legal es imprescindible?',
        opciones: [
          'La ratificación exclusiva por el Director del establecimiento penitenciario.',
          'La ulterior aprobación preceptiva del Juez de Vigilancia Penitenciaria.',
          'La autorización expresa del Ministerio de Justicia mediante Real Decreto.',
          'Que el penado haya extinguido las tres cuartas partes de la condena impuesta.'
        ],
        respuestaCorrecta: 1,
        leyReferencia: 'Art. 100.2 del Real Decreto 190/1996 (Reglamento Penitenciario)',
        justificacionLegal: 'El Art. 100.2 RP dispone con claridad que la propuesta de combinación de aspectos característicos de distintos grados de clasificación "necesitará la **ulterior aprobación del Juez de Vigilancia Penitenciaria para ser ejecutada**". No surte efecto ejecutivo hasta la resolución aprobatoria judicial.',
        trampaComun: 'Olvidar que el Art. 100.2 RP siempre exige control y aprobación judicial del JVP.',
        organoCompetente: 'Juez de Vigilancia Penitenciaria',
        plazoClave: 'Ulterior aprobación del JVP',
        fichaRepasoId: 'ficha-clasificacion'
      },
      {
        id: 'CASO-03-Q2',
        concept_id: 'MOD3-T47-DA5-EFECTO-SUSPENSIVO-FISCAL',
        moduleId: 3,
        topicId: 47,
        pregunta: 'Conforme a la Disposición Adicional Quinta de la Ley Orgánica del Poder Judicial (LOPJ), ¿en qué casos el recurso del Ministerio Fiscal contra la clasificación en tercer grado o medidas del 100.2 RP que impliquen salida del centro produce efecto suspensivo automático?',
        opciones: [
          'En todos los delitos castigados con pena privativa de libertad superior a un año.',
          'Cuando se trate de delitos graves castigados con penas de prisión superiores a cinco años o delitos especialmente cualificados (terrorismo, delitos contra la indemnidad sexual, etc.).',
          'Únicamente en delitos leves cometidos por reincidentes.',
          'El recurso del Fiscal nunca suspende la salida del interno en ningún tipo delictivo.'
        ],
        respuestaCorrecta: 1,
        leyReferencia: 'Disposición Adicional 5ª, apartado 5 de la Ley Orgánica 6/1985 (LOPJ)',
        justificacionLegal: 'La DA 5ª.5 LOPJ establece que el recurso del Ministerio Fiscal suspenderá la ejecución de la resolución cuando se trate de la **clasificación en tercer grado o de la adopción del art. 100.2 RP que implique salida del centro, en relación con condenados por delitos graves o delitos contra la libertad sexual, terrorismo o cometidos en el seno de organizaciones criminales**.',
        trampaComun: 'Saber que no todo delito produce suspensión automática: está reservado a delitos graves tasados legalmente.',
        organoCompetente: 'Ministerio Fiscal / Tribunal Sentenciador / JVP',
        plazoClave: 'Suspensión del art. 100.2 y 3º grado en delitos graves',
        fichaRepasoId: 'ficha-clasificacion'
      }
    ]
  }
];
