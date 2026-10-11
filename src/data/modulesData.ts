import { ModuleId, TopicInfo } from '../types/opovision';

export interface ModuleSummary {
  id: ModuleId;
  romano: string;
  nombre: string;
  subtitulo: string;
  temasRango: string;
  prioridad: 'ALTA' | 'MÁXIMA PRIORIDAD' | 'MEDIA';
  descripcion: string;
  normasPrincipales: string[];
}

export const MODULES: ModuleSummary[] = [
  {
    id: 1,
    romano: 'MÓDULO I',
    nombre: 'Organización del Estado y Derecho Administrativo',
    subtitulo: 'Temas 1 al 17 · Constitución, Procedimiento Administrativo y Función Pública',
    temasRango: 'Temas 1 - 17',
    prioridad: 'ALTA',
    descripcion: 'Bases constitucionales de España, poderes del Estado, órganos de gobierno, LPAC 39/2015, LRJSP 40/2015, TREBEP, régimen disciplinario e igualdad.',
    normasPrincipales: ['CE 1978', 'Ley 39/2015 (LPACAP)', 'Ley 40/2015 (LRJSP)', 'RDL 5/2015 (TREBEP)', 'LO 3/2007 Igualdad']
  },
  {
    id: 2,
    romano: 'MÓDULO II',
    nombre: 'Derecho Penal y Procesal Penal',
    subtitulo: 'Temas 18 al 27 · Código Penal, Delitos Especiales y Enjuiciamiento Criminal',
    temasRango: 'Temas 18 - 27',
    prioridad: 'ALTA',
    descripcion: 'Teoría jurídica del delito, penas y medidas de seguridad, suspensión y libertad condicional (Art. 80-92 CP), delitos contra la Administración y LECrim.',
    normasPrincipales: ['LO 10/1995 (Código Penal)', 'RD de 14 de septiembre de 1882 (LECrim)', 'LO 6/1985 (LOPJ)']
  },
  {
    id: 3,
    romano: 'MÓDULO III',
    nombre: 'Derecho Penitenciario',
    subtitulo: 'Temas 28 al 47 · LOGP, Reglamento Penitenciario y Régimen de Prisiones',
    temasRango: 'Temas 28 - 47',
    prioridad: 'MÁXIMA PRIORIDAD',
    descripcion: 'Pilar fundamental de la oposición con el 50%+ de las preguntas oficiales. LOGP 1/1979, RP RD 190/1996, grados de tratamiento, permisos, régimen disciplinario, órganos y JVP.',
    normasPrincipales: ['LO 1/1979 (LOGP)', 'RD 190/1996 (Reglamento Penitenciario)', 'RD 782/2001 (Relación Laboral)']
  },
  {
    id: 4,
    romano: 'MÓDULO IV',
    nombre: 'Conducta Humana y Criminología',
    subtitulo: 'Temas 48 al 50 · Modelos Criminológicos y Psicología Penitenciaria',
    temasRango: 'Temas 48 - 50',
    prioridad: 'MEDIA',
    descripcion: 'Evolución criminológica, factores de riesgo delictivo, subculturas carcelarias, prisionización, patologías y programas de intervención psicosocial.',
    normasPrincipales: ['Modelos de Intervención Tratamental', 'Programas Específicos SGIP (PIDE, PRIA, PPS)']
  }
];

export const TOPICS: TopicInfo[] = [
  // MODULO I: 1-17
  { id: 1, moduleId: 1, numero: 1, titulo: 'La Constitución Española de 1978: Principios y Derechos Fundamentales', resumen: 'Estructura, Título Preliminar y Derechos Fundamentales (Arts. 14 a 29 CE). Garantías y suspensión.', articulosClave: ['Arts. 1-29 CE', 'Art. 53 CE', 'Art. 55 CE'] },
  { id: 2, moduleId: 1, numero: 2, titulo: 'La Corona y las Cortes Generales', resumen: 'El Rey y sus funciones constitucionales. Congreso y Senado: elección, atribuciones y funcionamiento.', articulosClave: ['Arts. 56-65 CE', 'Arts. 66-96 CE'] },
  { id: 3, moduleId: 1, numero: 3, titulo: 'El Gobierno y la Administración General del Estado', resumen: 'Composición y funciones del Gobierno. Ley 50/1997 del Gobierno y Ley 40/2015 del Régimen Jurídico.', articulosClave: ['Arts. 97-107 CE', 'Ley 50/1997', 'Arts. 54-80 Ley 40/2015'] },
  { id: 4, moduleId: 1, numero: 4, titulo: 'El Poder Judicial y el Tribunal Constitucional', resumen: 'CGPJ, Juzgados y Tribunales. Organización del Tribunal Constitucional y recursos.', articulosClave: ['Arts. 117-127 CE', 'Arts. 159-165 CE', 'LOTC'] },
  { id: 5, moduleId: 1, numero: 5, titulo: 'Organización Territorial del Estado: Comunidades Autónomas y EELL', resumen: 'Estatutos de Autonomía, competencias, provincias y municipios.', articulosClave: ['Arts. 137-158 CE', 'LRBRL 7/1985'] },
  { id: 6, moduleId: 1, numero: 6, titulo: 'La Unión Europea: Instituciones y Ordenamiento Jurídico', resumen: 'Comisión, Parlamento, Consejo, TJUE. Tratados y directivas europeas.', articulosClave: ['Tratado de la UE', 'Directivas y Reglamentos'] },
  { id: 7, moduleId: 1, numero: 7, titulo: 'El Procedimiento Administrativo Común: Actos y Plazos (Ley 39/2015)', resumen: 'Fases del procedimiento, eficacia y validez del acto administrativo, cómputo de plazos y silencio.', articulosClave: ['Arts. 21, 24, 30, 39, 47, 48 Ley 39/2015'] },
  { id: 8, moduleId: 1, numero: 8, titulo: 'Recursos Administrativos y Revisión de Oficio (Ley 39/2015)', resumen: 'Recurso de alzada, reposición, extraordinario de revisión y nulidad de pleno derecho.', articulosClave: ['Arts. 106-126 Ley 39/2015'] },
  { id: 9, moduleId: 1, numero: 9, titulo: 'Régimen Jurídico del Sector Público y Responsabilidad Patrimonial (Ley 40/2015)', resumen: 'Principios de actuación, órganos colegiados, delegación y responsabilidad patrimonial.', articulosClave: ['Arts. 8-24, 32-35 Ley 40/2015'] },
  { id: 10, moduleId: 1, numero: 10, titulo: 'El Personal al Servicio de las Administraciones Públicas: El TREBEP', resumen: 'Clases de personal, derechos, deberes y código de conducta (RDL 5/2015).', articulosClave: ['Arts. 8-15, 52-54 RDL 5/2015'] },
  { id: 11, moduleId: 1, numero: 11, titulo: 'Situaciones Administrativas e Incompatibilidades de los Funcionarios', resumen: 'Servicio activo, servicios especiales, excedencias y Ley 53/1984 de Incompatibilidades.', articulosClave: ['Arts. 85-89 TREBEP', 'Ley 53/1984'] },
  { id: 12, moduleId: 1, numero: 12, titulo: 'Régimen Disciplinario de los Funcionarios de Prisiones', resumen: 'Faltas muy graves, graves y leves. Sanciones y procedimiento sancionador (RD 33/1986).', articulosClave: ['Arts. 93-98 TREBEP', 'RD 33/1986'] },
  { id: 13, moduleId: 1, numero: 13, titulo: 'La Seguridad Social de los Funcionarios: Clases Pasivas y MUFACE', resumen: 'Régimen de derechos pasivos, pensiones y mutualismo administrativo.', articulosClave: ['RDL 670/1987', 'RDL 4/2004 MUFACE'] },
  { id: 14, moduleId: 1, numero: 14, titulo: 'Políticas de Igualdad de Género y Violencia de Género', resumen: 'Ley Orgánica 3/2007 para la igualdad efectiva y Ley Orgánica 1/2004 de Medidas de Protección.', articulosClave: ['LO 3/2007', 'LO 1/2004'] },
  { id: 15, moduleId: 1, numero: 15, titulo: 'Transparencia, Acceso a la Información y Buen Gobierno (Ley 19/2013)', resumen: 'Publicidad activa, derecho de acceso a la información pública y Consejo de Transparencia.', articulosClave: ['Arts. 12-24 Ley 19/2013'] },
  { id: 16, moduleId: 1, numero: 16, titulo: 'Protección de Datos Personales (LO 3/2018 y RGPD)', resumen: 'Principios relativos al tratamiento, derechos de los ciudadanos y AEPD.', articulosClave: ['RGPD UE 2016/679', 'LO 3/2018'] },
  { id: 17, moduleId: 1, numero: 17, titulo: 'Estructura Orgánica del Ministerio del Interior y SGIP', resumen: 'Organigrama de la Secretaría General de Instituciones Penitenciarias y centros directivos.', articulosClave: ['RD 207/2024 de estructura de Interior'] },

  // MODULO II: 18-27
  { id: 18, moduleId: 2, numero: 18, titulo: 'El Derecho Penal: Concepto, Fuentes y Principio de Legalidad', resumen: 'Garantías del art. 25 CE y art. 1 a 4 del Código Penal. Vigencia temporal y espacial.', articulosClave: ['Arts. 1-9 CP', 'Art. 25 CE'] },
  { id: 19, moduleId: 2, numero: 19, titulo: 'La Infracción Penal: Concepto de Delito, Dolo e Imprudencia', resumen: 'Consumación, tentativa, autoría y participación en el delito.', articulosClave: ['Arts. 10-16 CP', 'Arts. 27-31 CP'] },
  { id: 20, moduleId: 2, numero: 20, titulo: 'Causas de Exención y Modificación de la Responsabilidad Criminal', resumen: 'Legítima defensa, estado de necesidad, atenuantes, agravantes y parentesco.', articulosClave: ['Arts. 20-23 CP'] },
  { id: 21, moduleId: 2, numero: 21, titulo: 'Las Penas: Clases, Cómputo y Medidas de Seguridad', resumen: 'Penas privativas de libertad, de derechos y multa. Medidas privativas y no privativas.', articulosClave: ['Arts. 32-49 CP', 'Arts. 95-108 CP'] },
  { id: 22, moduleId: 2, numero: 22, titulo: 'Suspensión de la Ejecución de las Penas y Libertad Condicional', resumen: 'Condiciones de suspensión (Art. 80 CP), revocación y libertad condicional (Art. 90-92 CP).', articulosClave: ['Arts. 80-87 CP', 'Arts. 90-93 CP'] },
  { id: 23, moduleId: 2, numero: 23, titulo: 'Delitos contra la Vida y la Integridad Física', resumen: 'Homicidio, asesinato, inducción al suicidio, lesiones y malos tratos.', articulosClave: ['Arts. 138-143 CP', 'Arts. 147-156 CP'] },
  { id: 24, moduleId: 2, numero: 24, titulo: 'Delitos contra la Libertad y la Indemnidad Sexual', resumen: 'Detenciones ilegales, coacciones, agresiones sexuales y acoso sexual.', articulosClave: ['Arts. 163-172 CP', 'Arts. 178-183 CP'] },
  { id: 25, moduleId: 2, numero: 25, titulo: 'Delitos contra el Patrimonio y el Orden Socioeconómico', resumen: 'Hurto, robo con fuerza e intimidación, extorsión, estafa y daños.', articulosClave: ['Arts. 234-242 CP', 'Arts. 248-251 CP'] },
  { id: 26, moduleId: 2, numero: 26, titulo: 'Delitos contra la Administración Pública y contra la Admón de Justicia', resumen: 'Prevaricación, cohecho, malversación, atentado, desobediencia y quebrantamiento.', articulosClave: ['Arts. 404-445 CP', 'Arts. 450-471 CP'] },
  { id: 27, moduleId: 2, numero: 27, titulo: 'El Proceso Penal: Instrucción, Medidas Cautelares y Habeas Corpus', resumen: 'Detención judicial, prisión provisional y Ley Orgánica 6/1984 de Habeas Corpus.', articulosClave: ['Arts. 489-544 LECrim', 'LO 6/1984'] },

  // MODULO III: 28-47 (MAXIMA PRIORIDAD)
  { id: 28, moduleId: 3, numero: 28, titulo: 'Evolución Histórica de los Sistemas Penitenciarios y la LOGP', resumen: 'Sistemas filadélfico, auburniano y progresivo. Principios de la Ley Orgánica 1/1979.', articulosClave: ['Arts. 1-6 LOGP', 'Art. 25.2 CE'] },
  { id: 29, moduleId: 3, numero: 29, titulo: 'Derechos y Deberes de los Internos: Garantías Legales', resumen: 'Derecho a la vida, integridad, intimidad, quejas y peticiones. Deberes regimentales.', articulosClave: ['Arts. 3-5 LOGP', 'Arts. 4-9 RP RD 190/1996'] },
  { id: 30, moduleId: 3, numero: 30, titulo: 'Establecimientos Penitenciarios: Tipología y Arquitectura', resumen: 'Establecimientos de preventivos, de cumplimiento (ordinarios, cerrados, abiertos) y especiales.', articulosClave: ['Arts. 7-14 LOGP', 'Arts. 10-14 RP'] },
  { id: 31, moduleId: 3, numero: 31, titulo: 'Ingreso, Identificación y Expediente del Interno', resumen: 'Requisitos de ingreso, mandamiento judicial, reseña dactilar y fotográfica, paquete inicial.', articulosClave: ['Arts. 15-21 RP', 'Art. 15 LOGP'] },
  { id: 32, moduleId: 3, numero: 32, titulo: 'Régimen Penitenciario: Régimen Ordinario y Vida en Común', resumen: 'Internos en 2º grado y preventivos. Horarios, actividades, aseo, patio y comedor.', articulosClave: ['Arts. 73-88 RP', 'Arts. 22-25 LOGP'] },
  { id: 33, moduleId: 3, numero: 33, titulo: 'Seguridad Interior y Medios Coercitivos', resumen: 'Art. 45 LOGP y 72 RP: aislamiento provisional, fuerza física, defensas de goma, aerosoles, esposas.', articulosClave: ['Art. 45 LOGP', 'Art. 71-72 RP'] },
  { id: 34, moduleId: 3, numero: 34, titulo: 'Régimen Cerrado y Departamentos Especiales', resumen: 'Art. 10 LOGP y Arts. 89-98 RP: primer grado, modalidades departamentales e informe trimestral.', articulosClave: ['Art. 10 LOGP', 'Arts. 89-98 RP'] },
  { id: 35, moduleId: 3, numero: 35, titulo: 'Régimen Abierto: Inserción Social y Secciones Abiertas', resumen: 'Tercer grado, CIS, control telemático (Art. 86.4 RP), salidas de fin de semana y trabajo.', articulosClave: ['Arts. 80-88 RP', 'Art. 86.4 RP'] },
  { id: 36, moduleId: 3, numero: 36, titulo: 'Comunicaciones, Visitas y Relaciones con el Exterior', resumen: 'Comunicaciones orales, íntimas, familiares, de convivencia, telefónicas y con letrados.', articulosClave: ['Arts. 51-53 LOGP', 'Arts. 41-49 RP'] },
  { id: 37, moduleId: 3, numero: 37, titulo: 'Asistencia Sanitaria e Higiene en Centros Penitenciarios', resumen: 'Equipo médico, historia clínica, ingresos hospitalarios, huelgas de hambre y transferencias.', articulosClave: ['Arts. 36-40 LOGP', 'Arts. 207-219 RP'] },
  { id: 38, moduleId: 3, numero: 38, titulo: 'El Tratamiento Penitenciario y el Principio de Individualización', resumen: 'Elementos de tratamiento, voluntariedad, PAI (Programa Individualizado) y Art. 100.2 RP.', articulosClave: ['Arts. 59-62 LOGP', 'Arts. 110-117 RP'] },
  { id: 39, moduleId: 3, numero: 39, titulo: 'Permisos de Salida Ordinarios y Extraordinarios', resumen: 'Requisitos de 2º y 3º grado, plazos de 36 y 48 días, tramitación, informe fiscal y competencias.', articulosClave: ['Arts. 47-48 LOGP', 'Arts. 154-162 RP'] },
  { id: 40, moduleId: 3, numero: 40, titulo: 'Clasificación Penitenciaria: Grados, Propuestas y Recursos', resumen: 'Primer, segundo y tercer grado. Plazo de 2 meses para propuesta inicial y 2 meses para resolver.', articulosClave: ['Arts. 63-72 LOGP', 'Arts. 100-109 RP'] },
  { id: 41, moduleId: 3, numero: 41, titulo: 'Libertad y Excarcelación: Formas, Trámites y Documentación', resumen: 'Libertad definitiva, condicional, licenciamiento definitivo y retención indebida.', articulosClave: ['Arts. 19-21 LOGP', 'Arts. 52-58 RP'] },
  { id: 42, moduleId: 3, numero: 42, titulo: 'Trabajo Penitenciario y Formación para el Empleo (RD 782/2001)', resumen: 'Relación laboral especial de penados en talleres productivos, remuneración y Seguridad Social.', articulosClave: ['Arts. 26-35 LOGP', 'RD 782/2001'] },
  { id: 43, moduleId: 3, numero: 43, titulo: 'Régimen Disciplinario: Catálogo de Faltas y Sanciones', resumen: 'Faltas muy graves (Art. 108 RP), graves (109 RP) y leves (110 RP). Aislamiento y recursos.', articulosClave: ['Arts. 41-44 LOGP', 'Arts. 231-255 RP'] },
  { id: 44, moduleId: 3, numero: 44, titulo: 'Procedimiento Sancionador y Recursos ante el JVP', resumen: 'Incoación, pliegos de cargo, propuesta de resolución, competencias y prescripción.', articulosClave: ['Arts. 240-260 RP', 'Art. 76 LOGP'] },
  { id: 45, moduleId: 3, numero: 45, titulo: 'Recompensas y Cancelación de Sanciones Penitenciarias', resumen: 'Premios, menciones honoríficas, notas meritorias y plazos de cancelación de antecedentes.', articulosClave: ['Arts. 261-264 RP'] },
  { id: 46, moduleId: 3, numero: 46, titulo: 'Organización de los Centros: Órganos Colegiados y Unipersonales', resumen: 'Director, Consejo de Dirección, Comisión Disciplinaria, Junta de Tratamiento y Jefes de Servicio.', articulosClave: ['Arts. 265-285 RP'] },
  { id: 47, moduleId: 3, numero: 47, titulo: 'El Juez de Vigilancia Penitenciaria y el Ministerio Fiscal', resumen: 'Competencias resolutorias y de salvaguarda, recursos de alzada y apelación.', articulosClave: ['Arts. 76-78 LOGP', 'DA 5ª LOPJ'] },

  // MODULO IV: 48-50
  { id: 48, moduleId: 4, numero: 48, titulo: 'Criminología: Teorías y Factores de la Delincuencia', resumen: 'Teorías sociológicas, biológicas y psicológicas del comportamiento criminal.', articulosClave: ['Criminología clásica y positivista', 'Teorías de la anomia y control'] },
  { id: 49, moduleId: 4, numero: 49, titulo: 'Psicología Penitenciaria y Efectos del Encarcelamiento', resumen: 'Prisionización, estrés institucional, motines y dinámica de grupos en reclusión.', articulosClave: ['Efectos psicosociales', 'Clima social penitenciario'] },
  { id: 50, moduleId: 4, numero: 50, titulo: 'Programas de Tratamiento e Intervención Específica en Prisión', resumen: 'Protocolos de prevención de suicidios (PPS), conductas violentas, agresores sexuales y adicciones.', articulosClave: ['Instrucciones SGIP de Programas', 'PPS', 'PRIA', 'PIDE'] }
];
