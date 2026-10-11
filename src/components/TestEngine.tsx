import React, { useState } from 'react';
import { Question, ModuleId } from '../types/opovision';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  BookOpen, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft, 
  Scale, 
  FileCheck2,
  ListFilter,
  Check,
  RefreshCw
} from 'lucide-react';

interface TestEngineProps {
  questions: Question[];
  title: string;
  subtitle: string;
  onOpenStudySheet: (sheetId: string) => void;
  onSaveFailure: (question: Question) => void;
  onRemoveFailure?: (questionId: string) => void;
  isModuFallosMode?: boolean;
  onFinish?: () => void;
  onExit: () => void;
}

export const TestEngine: React.FC<TestEngineProps> = ({
  questions,
  title,
  subtitle,
  onOpenStudySheet,
  onSaveFailure,
  onRemoveFailure,
  isModuFallosMode = false,
  onFinish,
  onExit
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayMode, setDisplayMode] = useState<'single' | 'block5'>('single');
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [savedToFallos, setSavedToFallos] = useState<Record<string, boolean>>({});

  if (questions.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center max-w-xl mx-auto my-12">
        <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">¡No hay preguntas disponibles!</h3>
        <p className="text-sm text-slate-400 mb-6">
          {isModuFallosMode
            ? '¡Excelente! No tienes preguntas pendientes en tu lista de fallos. Tu preparación jurídica va por muy buen camino.'
            : 'No se encontraron preguntas para los filtros seleccionados.'}
        </p>
        <button
          onClick={onExit}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm rounded-lg transition-colors"
        >
          Volver al Menú
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submittedQuestions[questionId]) return; // locked after submission
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleSubmitAnswer = (question: Question) => {
    const selected = userAnswers[question.id];
    if (selected === undefined) return;

    setSubmittedQuestions(prev => ({
      ...prev,
      [question.id]: true
    }));

    const isCorrect = selected === question.respuestaCorrecta;
    if (!isCorrect) {
      onSaveFailure(question);
      setSavedToFallos(prev => ({ ...prev, [question.id]: true }));
    } else if (isModuFallosMode && onRemoveFailure) {
      // If user got it right in Modu-Fallos mode, remove it!
      onRemoveFailure(question.id);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Render question card
  const renderQuestionCard = (q: Question, idx: number) => {
    const isSubmitted = submittedQuestions[q.id];
    const selected = userAnswers[q.id];
    const isCorrect = selected === q.respuestaCorrecta;
    const isFailed = isSubmitted && !isCorrect;

    const optionLabels = ['A', 'B', 'C', 'D'];

    return (
      <div 
        key={q.id} 
        className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-7 shadow-sm transition-all"
      >
        {/* Header with concept ID & law reference */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded">
              {q.concept_id}
            </span>
            <span className="text-slate-400 font-medium">·</span>
            <span className="text-slate-400">Pregunta {idx + 1} de {questions.length}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Scale className="w-3.5 h-3.5 text-slate-500" />
            <span>{q.leyReferencia}</span>
          </div>
        </div>

        {/* Question text */}
        <h3 className="text-base sm:text-lg font-semibold text-slate-100 leading-relaxed mb-6">
          {q.pregunta}
        </h3>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {q.opciones.map((opcion, optIndex) => {
            const isSelected = selected === optIndex;
            let containerStyles = 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-200';
            let badgeStyles = 'bg-slate-800 text-slate-300 border-slate-700';

            if (isSubmitted) {
              if (optIndex === q.respuestaCorrecta) {
                containerStyles = 'bg-emerald-950/40 border-emerald-500 text-emerald-200';
                badgeStyles = 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold';
              } else if (isSelected && !isCorrect) {
                containerStyles = 'bg-rose-950/40 border-rose-500 text-rose-200';
                badgeStyles = 'bg-rose-500 text-white border-rose-400 font-bold';
              } else {
                containerStyles = 'opacity-50 border-slate-800 text-slate-400';
              }
            } else if (isSelected) {
              containerStyles = 'bg-amber-950/30 border-amber-500 text-amber-100 shadow-sm';
              badgeStyles = 'bg-amber-400 text-slate-950 border-amber-400 font-bold';
            }

            return (
              <div
                key={optIndex}
                onClick={() => handleSelectOption(q.id, optIndex)}
                className={`p-4 rounded-lg border transition-all cursor-pointer flex items-start gap-3.5 ${containerStyles}`}
              >
                <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-mono shrink-0 border ${badgeStyles}`}>
                  {optionLabels[optIndex]}
                </span>
                <span className="text-sm leading-relaxed pt-0.5">{opcion}</span>
              </div>
            );
          })}
        </div>

        {/* Submit or feedback box */}
        {!isSubmitted ? (
          <div className="flex justify-end pt-2">
            <button
              onClick={() => handleSubmitAnswer(q)}
              disabled={selected === undefined}
              className={`px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                selected !== undefined
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>Corregir Respuesta</span>
            </button>
          </div>
        ) : (
          /* Smart Correction Feedback Box */
          <div className={`mt-6 p-5 rounded-xl border ${
            isCorrect ? 'bg-emerald-950/25 border-emerald-500/40' : 'bg-rose-950/25 border-rose-500/40'
          }`}>
            <div className="flex items-center gap-2 font-bold text-sm mb-3">
              {isCorrect ? (
                <>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-300 uppercase tracking-wide">¡Respuesta Correcta!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-400" />
                  <span className="text-rose-300 uppercase tracking-wide">Respuesta Incorrecta</span>
                </>
              )}
            </div>

            {/* Justificación Legal Exacta */}
            <div className="mb-4">
              <div className="text-xs font-mono font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-amber-400" />
                <span>JUSTIFICACIÓN LEGAL EXACTA ({q.leyReferencia}):</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-lg border border-slate-800">
                {q.justificacionLegal}
              </p>
            </div>

            {/* Trampa Común del Tribunal */}
            <div className="mb-4 bg-amber-950/20 border border-amber-500/30 p-3 rounded-lg text-xs text-amber-200">
              <span className="font-bold text-amber-300 flex items-center gap-1 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                ¡OJO AL BOE! Trampa del Tribunal:
              </span>
              <p className="text-slate-300 text-xs leading-relaxed">{q.trampaComun}</p>
            </div>

            {/* Si el usuario falla: Acción recomendada automática */}
            {isFailed && (
              <div className="pt-3 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>
                    Has fallado en {q.organoCompetente ? `la competencia (${q.organoCompetente})` : 'el plazo legal clave'}.
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {q.fichaRepasoId && (
                    <button
                      onClick={() => onOpenStudySheet(q.fichaRepasoId!)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ver Ficha PDF de Repaso</span>
                    </button>
                  )}

                  <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800 flex items-center gap-1">
                    <RotateCcw className="w-3 h-3 text-rose-400" />
                    <span>Añadido a Modu-Fallos</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // Compute block questions if in block5 mode
  const blockStart = Math.floor(currentIndex / 5) * 5;
  const currentBlockQuestions = questions.slice(blockStart, blockStart + 5);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Top Bar with title & display mode toggles */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={onExit}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a la selección</span>
          </button>
          <h2 className="text-lg font-bold text-white">{title}</h2>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Display Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-950 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setDisplayMode('single')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                displayMode === 'single'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              1 en 1
            </button>
            <button
              onClick={() => setDisplayMode('block5')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                displayMode === 'block5'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Bloques de 5
            </button>
          </div>
        </div>
      </div>

      {/* Progress pills tracker */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 flex flex-wrap items-center gap-1.5 overflow-x-auto">
        {questions.map((q, idx) => {
          const isSub = submittedQuestions[q.id];
          const isCorr = isSub && userAnswers[q.id] === q.respuestaCorrecta;
          const isErr = isSub && userAnswers[q.id] !== q.respuestaCorrecta;
          const isCurr = idx === currentIndex;

          let pillClass = 'bg-slate-800 text-slate-400 hover:bg-slate-700';
          if (isCorr) pillClass = 'bg-emerald-600 text-white font-bold';
          else if (isErr) pillClass = 'bg-rose-600 text-white font-bold';
          else if (isCurr) pillClass = 'border-2 border-amber-400 text-white font-bold';

          return (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(idx)}
              className={`w-7 h-7 rounded text-xs font-mono transition-all flex items-center justify-center shrink-0 ${pillClass}`}
              title={`Pregunta ${idx + 1}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Render Questions according to display mode */}
      {displayMode === 'single' ? (
        <div className="space-y-6">
          {renderQuestionCard(currentQ, currentIndex)}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                currentIndex === 0
                  ? 'border-slate-800 text-slate-600 cursor-not-allowed'
                  : 'border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <span className="text-xs font-mono text-slate-400">
              {currentIndex + 1} / {questions.length}
            </span>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onExit}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold transition-colors"
              >
                Finalizar Test
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="text-xs text-slate-400 font-mono">
            Bloque de preguntas {blockStart + 1} al {Math.min(blockStart + 5, questions.length)}
          </div>
          {currentBlockQuestions.map((q, i) => renderQuestionCard(q, blockStart + i))}
        </div>
      )}
    </div>
  );
};
