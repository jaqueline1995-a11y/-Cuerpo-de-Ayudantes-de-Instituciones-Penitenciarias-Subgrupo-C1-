import { Question } from '../types/opovision';

export const QUESTIONS: Question[] = [
  // --- MÓDULO III: DERECHO PENITENCIARIO (MÁXIMA PRIORIDAD) ---
  {
    id: 'Q-M3-001',
    concept_id: 'MOD3-T39-ART154-PERMISOS-ORDINARIOS',
    moduleId: 3,
    topicId: 39,
    pregunta: 'Para la concesión de permisos de salida ordinarios a un interno clasificado en segundo grado de tratamiento, ¿cuál es la duración máxima total acumulable por año y cuál es el límite máximo de cada permiso individual?',
    opciones: [
      'Hasta 36 días al año, sin que ningún permiso pueda exceder de 7 días continuados.',
      'Hasta 48 días al año, sin que ningún permiso pueda exceder de 7 días continuados.',
      'Hasta 36 días al año, sin que ningún permiso pueda exceder de 15 días continuados.',
      'Hasta 30 días al año, sin que ningún permiso pueda exceder de 6 días continuados.'
    ],
    respuestaCorrecta: 0,
    leyReferencia: 'Art. 154.1 del Real Decreto 190/1996 (Reglamento Penitenciario)',
    justificacionLegal: 'El Art. 154.1 del RP dispone taxativamente: "Se podrán conceder, como preparación para la vida en libertad, permisos de salida ordinarios de hasta **treinta y seis días al año a los clasificados en segundo grado** y de hasta **cuarenta y ocho días al año a los clasificados en tercer grado**, siempre que hayan extinguido la **cuarta parte de la condena** y no observen mala conducta. El límite máximo de cada permiso será de **siete días**".',
    trampaComun: 'El tribunal suele intercambiar los días anuales de segundo grado (36 días) con los de tercer grado (48 días), o alterar el límite por permiso que es inamovible de 7 días.',
    organoCompetente: 'Juez de Vigilancia Penitenciaria (para 2º grado, previo informe del Equipo Técnico y propuesta de la Junta de Tratamiento)',
    plazoClave: '36 días/año y máximo 7 días continuados',
    fichaRepasoId: 'ficha-permisos'
  },
  {
    id: 'Q-M3-002',
    concept_id: 'MOD3-T39-ART161-COMPETENCIA-PERMISOS',
    moduleId: 3,
    topicId: 39,
    pregunta: 'Según el artículo 161 del Reglamento Penitenciario, ¿qué órgano ostenta la competencia exclusiva para autorizar un permiso de salida ordinario solicitado por un interno clasificado en tercer grado de tratamiento penitenciario?',
    opciones: [
      'El Juez de Vigilancia Penitenciaria, previo informe del Ministerio Fiscal.',
      'El Centro Directivo (Secretaría General de Instituciones Penitenciarias).',
      'El Director del Centro Penitenciario por delegación del Consejo de Dirección.',
      'La Comisión Disciplinaria del Centro Penitenciario.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 161.1.b del Real Decreto 190/1996 (Reglamento Penitenciario)',
    justificacionLegal: 'El Art. 161.1 del RP establece la distribución competencial: Para internos en **segundo grado**, la autorización corresponde al **Juez de Vigilancia Penitenciaria**. Por el contrario, para internos en **tercer grado**, la autorización corresponde al **Centro Directivo** (SGIP). La Junta de Tratamiento eleva la propuesta, pero la competencia resolutoria en 3º grado es de la Administración Penitenciaria Central.',
    trampaComun: 'Pensar que todos los permisos ordinarios los autoriza el JVP. El JVP autoriza los de segundo grado; el Centro Directivo autoriza los de tercer grado.',
    organoCompetente: 'Centro Directivo (Secretaría General de IIPP)',
    plazoClave: 'Tercer grado = Centro Directivo / Segundo grado = JVP',
    fichaRepasoId: 'ficha-permisos'
  },
  {
    id: 'Q-M3-003',
    concept_id: 'MOD3-T33-ART45-MEDIOS-COERCITIVOS',
    moduleId: 3,
    topicId: 33,
    pregunta: 'Conforme al artículo 45 de la Ley Orgánica General Penitenciaria (LOGP) y el artículo 72 del RP, ¿a cuál de los siguientes colectivos está terminantemente PROHIBIDO aplicar la sanción o medida de aislamiento provisional o medios coercitivos?',
    opciones: [
      'A los internos clasificados en tercer grado de tratamiento que hayan cometido falta grave.',
      'A las mujeres gestantes y a las que hayan dado a luz hasta seis meses después del parto, así como a las madres lactantes.',
      'A los internos preventivos extranjeros que carezcan de arraigo legal en territorio español.',
      'A los internos mayores de sesenta años que padezcan enfermedades crónicas no invalidantes.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 45.3 LOGP y Art. 72.3 RP',
    justificacionLegal: 'El Art. 45.3 de la LOGP prohíbe de forma absoluta: "No podrán ser aplicados los medios coercitivos a las **mujeres gestantes y a las mujeres hasta seis meses después de la terminación del embarazo**, a las **madres lactantes** ni a los enfermos convalecientes de enfermedad grave, salvo en casos extremos de peligro inmediato para sus vidas o la de terceros". Además, el aislamiento en celda nunca se aplicará a mujeres gestantes o con hijos en su compañía.',
    trampaComun: 'Ojo con el plazo posterior al parto: el texto legal fija exactamente "hasta seis meses después de la terminación del embarazo", no un año ni tres meses.',
    organoCompetente: 'Director del Centro Penitenciario (autoriza el uso de medios coercitivos)',
    plazoClave: 'Hasta 6 meses después del parto / lactantes',
    fichaRepasoId: 'ficha-medios-coercitivos'
  },
  {
    id: 'Q-M3-004',
    concept_id: 'MOD3-T33-ART45-COMUNICACION-JVP-COERCITIVOS',
    moduleId: 3,
    topicId: 33,
    pregunta: 'Cuando el Director del establecimiento penitenciario hace uso de medios coercitivos tasados en el artículo 45 de la LOGP, ¿a qué autoridad debe ponerlo en conocimiento INMEDIATAMENTE y cuál es el medio preferente?',
    opciones: [
      'Al Delegado del Gobierno de la Comunidad Autónoma en el plazo de 24 horas.',
      'Al Juez de Vigilancia Penitenciaria de forma inmediata, expresando la causa y duración de la medida.',
      'Al Consejo de Dirección en su sesión mensual ordinaria.',
      'Al Tribunal Sentenciador en el plazo improrrogable de 72 horas con informe médico.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 45.2 LOGP y Art. 72.2 RP',
    justificacionLegal: 'El Art. 45.2 de la LOGP señala: "El uso de los medios coercitivos será previamente autorizado por el **Director**, salvo que la urgencia exija actuar de inmediato, en cuyo caso se le pondrá en su conocimiento al instante. El Director lo pondrá **inmediatamente en conocimiento del Juez de Vigilancia**, con expresión de los motivos y de su duración".',
    trampaComun: 'El tribunal intenta sustituir al Juez de Vigilancia Penitenciaria por el Tribunal Sentenciador o por el Centro Directivo, o fijar plazos ficticios como "en 24 horas" en lugar de "inmediatamente".',
    organoCompetente: 'Director comunica a Juez de Vigilancia Penitenciaria',
    plazoClave: 'Inmediatamente',
    fichaRepasoId: 'ficha-medios-coercitivos'
  },
  {
    id: 'Q-M3-005',
    concept_id: 'MOD3-T43-ART233-AISLAMIENTO-LIMITE',
    moduleId: 3,
    topicId: 43,
    pregunta: '¿Cuál es la duración máxima permitida por la Ley Orgánica General Penitenciaria para la sanción de aislamiento en celda por la comisión de una infracción disciplinaria muy grave?',
    opciones: [
      'No podrá exceder de catorce días, salvo en casos de reiteración.',
      'No podrá exceder de siete días naturales.',
      'No podrá exceder de veintiún días con salidas de una hora al patio.',
      'No podrá exceder de diez días previa ratificación de la Junta de Tratamiento.'
    ],
    respuestaCorrecta: 0,
    leyReferencia: 'Art. 42.2 LOGP y Art. 233.1.a RP',
    justificacionLegal: 'El Art. 42.2 de la LOGP determina con absoluta claridad: "El aislamiento en celda **no podrá exceder de catorce días**. No se aplicará esta sanción a las mujeres gestantes ni a las madres lactantes o que tuvieran hijos consigo".',
    trampaComun: 'No confundir los 14 días de sanción disciplinaria de la LOGP con el aislamiento provisional como medio coercitivo (que es el tiempo estrictamente necesario hasta que cese la violencia) ni con sanciones de 7 días.',
    organoCompetente: 'Comisión Disciplinaria (impone) / JVP (recursos y quejas)',
    plazoClave: 'Máximo 14 días',
    fichaRepasoId: 'ficha-regimen-disciplinario'
  },
  {
    id: 'Q-M3-006',
    concept_id: 'MOD3-T40-ART103-PLAZO-PROPUESTA-CLASIFICACION',
    moduleId: 3,
    topicId: 40,
    pregunta: 'Desde la recepción en el establecimiento penitenciario del testimonio de sentencia firme de condena, ¿en qué plazo máximo debe la Junta de Tratamiento formular y elevar al Centro Directivo la propuesta de clasificación inicial de grado?',
    opciones: [
      'En el plazo máximo de quince días.',
      'En el plazo máximo de dos meses.',
      'En el plazo de tres meses improrrogables.',
      'En el plazo de un mes, prorrogable por otro mes más por causa motivada.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 103.4 del Real Decreto 190/1996 (Reglamento Penitenciario)',
    justificacionLegal: 'El Art. 103.4 del RP establece: "La propuesta de clasificación inicial se formulará por la Junta de Tratamiento en el plazo **máximo de dos meses desde la recepción en el Centro del testimonio de la sentencia firme**". A su vez, el Centro Directivo tiene otro plazo máximo de dos meses para dictar resolución.',
    trampaComun: 'Muchos opositores confunden el plazo de propuesta inicial (2 meses) con el de revisión periódica ordinaria de grado (máximo 6 meses, art. 105.1 RP).',
    organoCompetente: 'Junta de Tratamiento (propone) -> Centro Directivo (resuelve)',
    plazoClave: 'Máximo 2 meses',
    fichaRepasoId: 'ficha-clasificacion'
  },
  {
    id: 'Q-M3-007',
    concept_id: 'MOD3-T38-ART100-PRINCIPIO-FLEXIBILIDAD',
    moduleId: 3,
    topicId: 38,
    pregunta: 'El artículo 100.2 del Reglamento Penitenciario regula el principio de flexibilidad. Respecto a su aplicación, señale la afirmación rigurosamente CORRECTA:',
    opciones: [
      'Solo puede aplicarse a penados clasificados en tercer grado de tratamiento penitenciario.',
      'Requiere que el interno mantenga formalmente su grado de clasificación, pero incorporando aspectos característicos de otro grado, necesitando la ulterior aprobación del Juez de Vigilancia Penitenciaria.',
      'Puede ser adoptado por decisión unilateral del Jefe de Servicios en casos de buen comportamiento.',
      'No necesita la intervención ni aprobación de ninguna autoridad judicial por tratarse de materia estrictamente regimental.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 100.2 del Real Decreto 190/1996 (Reglamento Penitenciario)',
    justificacionLegal: 'El Art. 100.2 RP recoge: "Con el fin de hacer el tratamiento más flexible, el Equipo Técnico podrá proponer a la Junta de Tratamiento que respecto a un penado se aplique un modelo de ejecución en el que se combinen aspectos característicos de los **distintos grados de clasificación**. Dicha propuesta **necesitará la ulterior aprobación del Juez de Vigilancia Penitenciaria** para ser ejecutada".',
    trampaComun: 'La trampa clásica del Tribunal consiste en afirmar que no requiere aprobación del Juez de Vigilancia Penitenciaria, o que implica un cambio formal de grado (no es así: el interno conserva su grado original).',
    organoCompetente: 'Junta de Tratamiento formula / Juez de Vigilancia Penitenciaria aprueba',
    plazoClave: 'Ulterior aprobación del JVP',
    fichaRepasoId: 'ficha-clasificacion'
  },
  {
    id: 'Q-M3-008',
    concept_id: 'MOD3-T46-ART265-ORGANO-SANCIONADOR',
    moduleId: 3,
    topicId: 46,
    pregunta: '¿Cuál de los siguientes órganos de un Centro Penitenciario ostenta legalmente la competencia para acordar la imposición de sanciones por faltas disciplinarias cometidas por los internos?',
    opciones: [
      'El Consejo de Dirección del establecimiento.',
      'La Comisión Disciplinaria.',
      'La Junta de Tratamiento.',
      'El Subdirector de Seguridad del Centro.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 273 del Real Decreto 190/1996 y Art. 43 LOGP',
    justificacionLegal: 'El Art. 273 del RP y el Art. 43 LOGP determinan taxativamente que la potestad disciplinaria y la imposición de sanciones a los internos corresponde exclusivamente a la **Comisión Disciplinaria**. El Consejo de Dirección se encarga de la gestión general y económico-administrativa.',
    trampaComun: 'El tribunal busca confundir entre el Consejo de Dirección (órgano colegiado gestor) y la Comisión Disciplinaria (órgano sancionador colegiado).',
    organoCompetente: 'Comisión Disciplinaria',
    plazoClave: 'Competencia exclusiva',
    fichaRepasoId: 'ficha-organos'
  },
  {
    id: 'Q-M3-009',
    concept_id: 'MOD3-T36-ART42-COMUNICACIONES-ORALES',
    moduleId: 3,
    topicId: 36,
    pregunta: 'En relación con las comunicaciones orales ordinarias en locutorios previstas en el artículo 42 del RP, ¿cuál es el mínimo legal garantizado?',
    opciones: [
      'Una comunicación semanal de quince minutos de duración.',
      'Dos comunicaciones semanales de al menos veinte minutos, o una de cuarenta minutos de duración.',
      'Tres comunicaciones mensuales acumulables de una hora.',
      'Una comunicación cada quince días de treinta minutos de duración.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 42.1 del Real Decreto 190/1996 (Reglamento Penitenciario)',
    justificacionLegal: 'El Art. 42.1 del RP indica textualmente: "Los internos tendrán derecho a comunicar periódicamente, de forma oral, con sus familiares y allegados. Se concederán normalmente **dos comunicaciones por semana de veinte minutos cada una, como mínimo**, o **una sola de cuarenta minutos**".',
    trampaComun: 'Memorizar los minutos exactos: son 2 de 20 min o 1 de 40 min por semana. No son comunicaciones de 15 minutos ni 30 minutos.',
    organoCompetente: 'Dirección del Centro (organiza horarios)',
    plazoClave: '2 de 20 min / 1 de 40 min a la semana',
    fichaRepasoId: 'ficha-comunicaciones'
  },
  {
    id: 'Q-M3-010',
    concept_id: 'MOD3-T47-ART76-RECURSOS-JVP-ALZADA',
    moduleId: 3,
    topicId: 47,
    pregunta: 'Contra las resoluciones de la Comisión Disciplinaria que impongan la sanción de aislamiento en celda, ¿qué recurso cabe interponer y qué efecto produce sobre la ejecución de dicha sanción?',
    opciones: [
      'Recurso de alzada ante el Centro Directivo, que no suspende la ejecución en ningún caso.',
      'Recurso de queja ante el Director del Centro, quien podrá suspenderla discrecionalmente.',
      'Recurso ante el Juez de Vigilancia Penitenciaria, suspendiendo de plano la ejecución de la sanción hasta que el JVP resuelva.',
      'Recurso contencioso-administrativo ante la Audiencia Nacional en el plazo de dos meses.'
    ],
    respuestaCorrecta: 2,
    leyReferencia: 'Art. 44.2 de la Ley Orgánica General Penitenciaria (LOGP) y Art. 252 RP',
    justificacionLegal: 'El Art. 44.2 de la LOGP establece: "Contra las resoluciones sancionadoras de aislamiento en celda podrá el interno recurrir ante el **Juez de Vigilancia Penitenciaria**. La interposición del recurso **suspenderá la ejecución de la sanción**, salvo que el interno se halle en estado de agresividad o violencia que haga peligrar la seguridad del centro".',
    trampaComun: '¡OJO AL BOE! La regla general en Derecho Administrativo es que los recursos no suspenden el acto administrativo, ¡PERO EN AISLAMIENTO EN CELDA EL RECURSO ANTE EL JVP SÍ SUSPENDE DE PLANO LA EJECUCIÓN!',
    organoCompetente: 'Juez de Vigilancia Penitenciaria',
    plazoClave: 'Suspensión automática de la ejecución',
    fichaRepasoId: 'ficha-regimen-disciplinario'
  },

  // --- MÓDULO II: DERECHO PENAL Y PROCESAL PENAL ---
  {
    id: 'Q-M2-001',
    concept_id: 'MOD2-T22-ART90-LIBERTAD-CONDICIONAL',
    moduleId: 2,
    topicId: 22,
    pregunta: 'Conforme al artículo 90 del Código Penal, ¿cuál de los siguientes NO es un requisito ordinario para la concesión de la suspensión del resto de la pena y concesión de la libertad condicional?',
    opciones: [
      'Que el penado se encuentre clasificado en tercer grado de tratamiento penitenciario.',
      'Que haya extinguido las tres cuartas partes de la condena impuesta.',
      'Que haya observado buena conducta.',
      'Que cuente con el indulto parcial previo concedido por el Consejo de Ministros.'
    ],
    respuestaCorrecta: 3,
    leyReferencia: 'Art. 90.1 de la Ley Orgánica 10/1995 (Código Penal)',
    justificacionLegal: 'El Art. 90.1 del CP requiere: 1º Clasificación en **tercer grado**, 2º Haber extinguido las **tres cuartas partes de la condena**, 3º Haber observado **buena conducta**, y 4º Haber satisfecho las **responsabilidades civiles** derivadas del delito (o compromiso razonable). El indulto del Consejo de Ministros no es jamás un requisito ordinario de libertad condicional.',
    trampaComun: 'Recordar las fracciones temporales del CP: 3/4 partes (régimen ordinario), 2/3 partes (adelantada por actividades laborales/culturales art. 90.2), y 1/2 condena (supuesto cualificado art. 90.2 párrafo 2º).',
    organoCompetente: 'Juez de Vigilancia Penitenciaria',
    plazoClave: '3/4 partes de la condena y 3er grado',
    fichaRepasoId: 'ficha-libertad-condicional'
  },
  {
    id: 'Q-M2-002',
    concept_id: 'MOD2-T20-ART20-EXIMENTES-LEGITIMA-DEFENSA',
    moduleId: 2,
    topicId: 20,
    pregunta: 'En la eximente de legítima defensa prevista en el artículo 20.4 del Código Penal, ¿cuál de los siguientes requisitos tiene la consideración de ineludible o esencial para que pueda apreciarse incluso como eximente incompleta?',
    opciones: [
      'La agresión ilegítima.',
      'La necesidad racional del medio empleado para impedirla o repelerla.',
      'La falta de provocación suficiente por parte del defensor.',
      'La inexistencia de relación de parentesco con el agresor.'
    ],
    respuestaCorrecta: 0,
    leyReferencia: 'Art. 20.4 del Código Penal (LO 10/1995)',
    justificacionLegal: 'La jurisprudencia reiterada del Tribunal Supremo y la doctrina penal consideran que la **agresión ilegítima es el requisito nuclear y esencial** (sine qua non). Si falta la agresión ilegítima, no cabe apreciar legítima defensa ni de forma completa ni de forma incompleta (art. 21.1 CP). Los otros dos requisitos pueden fallar y dar lugar a la eximente incompleta.',
    trampaComun: 'Confundir el requisito esencial (agresión ilegítima) con los requisitos accidentales o graduables (necesidad racional del medio y falta de provocación).',
    organoCompetente: 'Juzgados y Tribunales de lo Penal',
    plazoClave: 'Requisito nuclear e ineludible',
    fichaRepasoId: 'ficha-penal-conceptos'
  },
  {
    id: 'Q-M2-003',
    concept_id: 'MOD2-T26-ART468-QUEBRANTAMIENTO-CONDENA',
    moduleId: 2,
    topicId: 26,
    pregunta: 'El interno que quebrante su condena de privación de libertad estando recluido en un establecimiento penitenciario comete el delito del artículo 468 del Código Penal. Si para la fuga se hubiere empleado violencia o intimidación en las personas o fuerza en las cosas, la pena a imponer será:',
    opciones: [
      'Prisión de seis meses a un año.',
      'Prisión de seis meses a cuatro años.',
      'Prisión de dos a cinco años con inhabilitación absoluta.',
      'Multa de doce a veinticuatro meses.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 468.1 del Código Penal',
    justificacionLegal: 'El Art. 468.1 CP castiga con prisión de 6 meses a 1 año a los que quebrantaren su condena. No obstante, el párrafo segundo señala: "Se impondrá la pena de **prisión de seis meses a cuatro años** si el culpable se encontrare privado de libertad y hubiere empleado **violencia o intimidación en las personas o fuerza en las cosas**".',
    trampaComun: 'Ojo con el tipo agravado: la fuga simple privativa de libertad es de 6 meses a 1 año; con fuerza, violencia o intimidación sube de 6 meses a 4 años.',
    organoCompetente: 'Juzgado de lo Penal',
    plazoClave: 'Prisión de 6 meses a 4 años',
    fichaRepasoId: 'ficha-penal-conceptos'
  },

  // --- MÓDULO I: ORGANIZACIÓN DEL ESTADO Y DERECHO ADMINISTRATIVO ---
  {
    id: 'Q-M1-001',
    concept_id: 'MOD1-T7-ART30-COMPUTO-PLAZOS-HORAS-DIAS',
    moduleId: 1,
    topicId: 7,
    pregunta: 'De acuerdo con el artículo 30 de la Ley 39/2015 del Procedimiento Administrativo Común de las Administraciones Públicas (LPACAP), cuando un plazo se señale por días:',
    opciones: [
      'Se entiende que éstos son días naturales, salvo que por Ley o en el Derecho de la Unión Europea se disponga otro cómputo.',
      'Se entiende que éstos son días hábiles, excluyéndose del cómputo los sábados, los domingos y los declarados festivos.',
      'Se computan los sábados por la mañana pero se excluyen los domingos y festivos.',
      'Comienza a contar desde el mismo día de la notificación o publicación.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 30.2 de la Ley 39/2015 (LPACAP)',
    justificacionLegal: 'El Art. 30.2 de la Ley 39/2015 establece la regla fundamental: "Siempre que por Ley o en el Derecho de la Unión Europea no se exprese otro cómputo, cuando los plazos se señalen por días, **se entiende que éstos son hábiles, excluyéndose del cómputo los sábados, los domingos y los declarados festivos**". Además, el cómputo se inicia a partir del día siguiente.',
    trampaComun: 'Recordar que con la Ley 39/2015 LOS SÁBADOS SON INHÁBILES en vía administrativa (en la antigua Ley 30/1992 eran hábiles). En el cómputo penal o regimental de permisos/sanciones de la LOGP, en cambio, los días son naturales.',
    organoCompetente: 'Administraciones Públicas',
    plazoClave: 'Días hábiles = se excluyen sábados, domingos y festivos',
    fichaRepasoId: 'ficha-administrativo'
  },
  {
    id: 'Q-M1-002',
    concept_id: 'MOD1-T1-ART25-PRINCIPIO-LEGALIDAD-CE',
    moduleId: 1,
    topicId: 1,
    pregunta: 'Según el artículo 25.2 de la Constitución Española de 1978, las penas privativas de libertad y las medidas de seguridad:',
    opciones: [
      'Estarán orientadas primordialmente al castigo y a la retribución del daño causado a la sociedad.',
      'Estarán orientadas hacia la reeducación y reinserción social y no podrán consistir en trabajos forzados.',
      'Impedirán en todo caso el ejercicio de los derechos laborales y de la Seguridad Social del penado.',
      'Quedarán supeditadas en exclusiva a la discrecionalidad de la autoridad gubernativa penitenciaria.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 25.2 de la Constitución Española de 1978',
    justificacionLegal: 'El Art. 25.2 CE prescribe: "Las penas privativas de libertad y las medidas de seguridad estarán orientadas hacia la **reeducación y reinserción social y no podrán consistir en trabajos forzados**. El condenado a pena de prisión gozará de los derechos fundamentales de este Capítulo, a excepción de los que se vean expresamente limitados por el contenido del fallo condenatorio, el sentido de la pena y la ley penitenciaria".',
    trampaComun: 'Aprender de memoria los verbos constitucionales: "reeducación y reinserción social", y la prohibición de "trabajos forzados".',
    organoCompetente: 'Constitución Española / Poder Judicial / SGIP',
    plazoClave: 'Reeducación y reinserción social',
    fichaRepasoId: 'ficha-administrativo'
  },
  {
    id: 'Q-M1-003',
    concept_id: 'MOD1-T10-ART95-FALTAS-MUY-GRAVES-TREBEP',
    moduleId: 1,
    topicId: 10,
    pregunta: 'Conforme al artículo 95.2 del Real Decreto Legislativo 5/2015 (TREBEP), ¿cuál de las siguientes conductas cometidas por un funcionario público constituye en todo caso una falta MUY GRAVE?',
    opciones: [
      'El retraso injustificado de un día en la entrega de partes de servicio.',
      'La notoria falta de rendimiento que comporte inhibición en el cumplimiento de las tareas encomendadas.',
      'La falta de asistencia al trabajo de un solo día lectivo.',
      'El descuido menor en la conservación de los locales e instalaciones penitenciarias.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Art. 95.2.c del RDL 5/2015 (TREBEP)',
    justificacionLegal: 'El Art. 95.2 del TREBEP tipifica como falta muy grave: "c) El abandono del servicio, así como **la notoria falta de rendimiento que comporte inhibición en el cumplimiento de las tareas encomendadas**". También el acoso laboral o sexual, la publicación indebida de secretos oficiales y la vulneración de la fidelidad a la Constitución.',
    trampaComun: 'Ojo con el matiz: no es cualquier falta de rendimiento, sino la "notoria falta de rendimiento que comporte inhibición".',
    organoCompetente: 'Secretaría de Estado de Seguridad / SGIP',
    plazoClave: 'Falta Muy Grave',
    fichaRepasoId: 'ficha-administrativo'
  },

  // --- MÓDULO IV: CONDUCTA HUMANA Y CRIMINOLOGÍA ---
  {
    id: 'Q-M4-001',
    concept_id: 'MOD4-T49-PRISIONIZACION-CLEMMER',
    moduleId: 4,
    topicId: 49,
    pregunta: 'En el ámbito de la psicología penitenciaria y la criminología, el concepto de "prisionización", acuñado originalmente por Donald Clemmer, define:',
    opciones: [
      'El régimen arquitectónico de celdas modulares independientes desarrollado en el siglo XIX.',
      'El proceso de asimilación e interiorización por parte del recluso de las normas, valores, costumbres y código de conducta de la subcultura carcelaria.',
      'El momento exacto en que un interno recibe la notificación de su sentencia condenatoria firme.',
      'La expulsión temporal del interno a departamentos especiales por motivos disciplinarios.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Tema 49 - Psicología Penitenciaria (Donald Clemmer, 1940: "The Prison Community")',
    justificacionLegal: 'Donald Clemmer definió la prisionización como la asunción gradual por parte del recluso del folklore, las costumbres y la cultura de la prisión ("código del recluso"). A mayor grado de prisionización, mayor despersonalización y mayor resistencia al tratamiento resocializador.',
    trampaComun: 'No confundir prisionización (proceso psicosocial de aculturación en prisión) con institucionalización genérica ni con el mero ingreso material.',
    organoCompetente: 'Equipo Técnico / Psicólogos Penitenciarios',
    plazoClave: 'Interiorización de la subcultura carcelaria',
    fichaRepasoId: 'ficha-criminologia'
  },
  {
    id: 'Q-M4-002',
    concept_id: 'MOD4-T50-PPS-PROTOCOLO-PREVENCION-SUICIDIOS',
    moduleId: 4,
    topicId: 50,
    pregunta: 'En la aplicación del Protocolo de Prevención de Suicidios (PPS) de Instituciones Penitenciarias, ¿cuál es la figura asignada para convivir permanentemente y acompañar en celda a un interno incluido en riesgo alto de conducta autolítica?',
    opciones: [
      'El Funcionario de Vigilancia de Guardia en el departamento de ingresos.',
      'El Interno de Apoyo (o interno sombra / acompañante).',
      'Un trabajador social del Equipo Técnico de guardia.',
      'El Capellán o Mediador cultural del Centro.'
    ],
    respuestaCorrecta: 1,
    leyReferencia: 'Instrucción 5/2014 de la SGIP sobre Protocolo de Prevención de Suicidios',
    justificacionLegal: 'La figura nuclear del Protocolo de Prevención de Suicidios (PPS) es el **"interno de apoyo" o "interno sombra"**, un recluso debidamente seleccionado, formado y supervisado por el equipo multidisciplinar que acompaña 24 horas al recluso en riesgo para alertar precozmente a los funcionarios de servicio ante cualquier signo de alarma.',
    trampaComun: 'Pensar que la custodia continua en celda la realiza un funcionario; reglamentariamente se ubica en celda compartida con un "interno de apoyo".',
    organoCompetente: 'Comisión de Prevención de Suicidios del Centro',
    plazoClave: 'Interno de Apoyo 24 horas',
    fichaRepasoId: 'ficha-criminologia'
  }
];
