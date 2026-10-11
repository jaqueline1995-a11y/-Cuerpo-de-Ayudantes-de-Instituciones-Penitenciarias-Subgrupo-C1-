export type ModuleId = 1 | 2 | 3 | 4;

export interface TopicInfo {
  id: number;
  moduleId: ModuleId;
  numero: number;
  titulo: string;
  resumen: string;
  articulosClave: string[];
}

export interface Question {
  id: string;
  concept_id: string; // e.g. MOD3-T39-ART161-PERMISOS
  moduleId: ModuleId;
  topicId: number;
  pregunta: string;
  opciones: [string, string, string, string];
  respuestaCorrecta: 0 | 1 | 2 | 3; // 0=A, 1=B, 2=C, 3=D
  justificacionLegal: string; // Exact legal article reference with quotes & details
  leyReferencia: string; // e.g. "LOGP Art. 45", "RP RD 190/1996 Art. 154", "CP Art. 90"
  trampaComun: string; // Specific exam trap analysis
  organoCompetente?: string; // e.g. "Juez de Vigilancia Penitenciaria", "Director", "Comisión Disciplinaria"
  plazoClave?: string; // e.g. "72 horas", "2 meses", "1/4 parte de la condena"
  fichaRepasoId?: string; // ID of matching study sheet
}

export interface PracticalCase {
  id: string;
  titulo: string;
  subtitulo: string;
  modulo: ModuleId;
  descripcionCaso: string;
  preguntas: Question[];
}

export interface StudySheet {
  id: string;
  titulo: string;
  subtitulo: string;
  modulo: ModuleId;
  temaRelacionado: string;
  normativa: string;
  resumenLegislativo: string;
  ojoAlBoe: {
    titulo: string;
    contenido: string;
    articulosAfectados: string;
    trampaTipica: string;
  }[];
  esquemaMemorizacion: {
    concepto: string;
    regla: string;
    organoOPlazo: string;
  }[];
  tablaComparativa?: {
    headers: string[];
    rows: string[][];
  };
  googleDriveUrl?: string;
}

export interface UserAnswerRecord {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timestamp: number;
  concept_id: string;
  topicId: number;
  moduleId: ModuleId;
}

export interface FailedQuestionItem {
  question: Question;
  failureCount: number;
  lastFailedAt: number;
  notes?: string;
}

export type ViewMode = 'menu' | 'test-selector' | 'test-runner' | 'practical-cases' | 'modu-fallos' | 'library' | 'exam-mode';
