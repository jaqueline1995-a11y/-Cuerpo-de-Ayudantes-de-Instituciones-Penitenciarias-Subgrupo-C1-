import React, { useState } from 'react';
import { PracticalCase, Question } from '../types/opovision';
import { PRACTICAL_CASES } from '../data/practicalCasesData';
import { 
  Target, 
  ArrowLeft, 
  Scale, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  BookOpen, 
  FileText,
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';

interface PracticalCaseViewerProps {
  onBack: () => void;
  onOpenStudySheet: (sheetId: string) => void;
  onSaveFailure: (question: Question) => void;
}

export const PracticalCaseViewer: React.FC<PracticalCaseViewerProps> = ({
  onBack,
  onOpenStudySheet,
  onSaveFailure
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(PRACTICAL_CASES[0].id);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, boolean>>({});

  const activeCase = PRACTICAL_CASES.find(c => c.id === selectedCaseId) || PRACTICAL_CASES[0];
  const currentQuestion = activeCase.preguntas[currentQuestionIndex];

  const handleSelectCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setCurrentQuestionIndex(0);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (submittedAnswers[qId]) return;
    setUserAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = (q: Question) => {
    const selected = userAnswers[q.id];
    if (selected === undefined) return;

    setSubmittedAnswers(prev => ({ ...prev, [q.id]: true }));

    if (selected !== q.respuestaCorrecta) {
      onSaveFailure(q);
    }
  };

  const isSubmitted = submittedAnswers[currentQuestion.id];
  const selectedOpt = userAnswers[currentQuestion.id];
  const isCorrect = isSubmitted && selectedOpt === currentQuestion.respuestaCorrecta;
  const isFailed = isSubmitted && !isCorrect;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {/* Header & Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Menú Principal</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-sky-400 bg-sky-950/40 border border-sky-800/60 px-3 py-1 rounded-lg">
          <Target className="w-3.5 h-3.5" />
          <span>Segundo Ejercicio Oficial · Supuestos Prácticos C1</span>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {PRACTICAL_CASES.map(pc => {
          const isCurrent = pc.id === activeCase.id;
          return (
            <button
              key={pc.id}
              onClick={() => handleSelectCase(pc.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                isCurrent
                  ? 'bg-sky-950/30 border-sky-400 text-white shadow-sm'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <div className="text-[11px] font-mono text-sky-400 font-bold mb-1">
                {pc.modulo === 3 ? 'DERECHO PENITENCIARIO' : 'DERECHO PENAL'}
              </div>
              <div className="text-xs font-bold text-slate-100 line-clamp-1">{pc.titulo}</div>
              <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">{pc.subtitulo}</div>
            </button>
          );
        })}
      </div>

      {/* Main Split Interface: Case Narrative on Left / Case Question on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Case Narrative */}
        <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 lg:sticky lg:top-20">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>HECHOS PROBADOS / ENUNCIADO OFICIAL</span>
          </div>

          <h2 className="text-lg font-bold text-white leading-snug">
            {activeCase.titulo}
          </h2>
          <p className="text-xs text-sky-400 font-mono">
            {activeCase.subtitulo}
          </p>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans whitespace-pre-line max-h-[500px] overflow-y-auto">
            {activeCase.descripcionCaso}
          </div>

          <div className="pt-2 text-[11px] text-slate-500 font-mono">
            * Cuestionario de {activeCase.preguntas.length} preguntas encadenadas relativas al supuesto.
          </div>
        </div>

        {/* Right: Question Runner for Active Case */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
          {/* Progress / Step navigation inside the case */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold font-mono text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded">
                {currentQuestion.concept_id}
              </span>
              <span className="text-xs text-slate-400">
                Pregunta {currentQuestionIndex + 1} de {activeCase.preguntas.length}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {activeCase.preguntas.map((q, idx) => {
                const sub = submittedAnswers[q.id];
                const corr = sub && userAnswers[q.id] === q.respuestaCorrecta;
                const err = sub && userAnswers[q.id] !== q.respuestaCorrecta;
                const curr = idx === currentQuestionIndex;

                let cls = 'bg-slate-800 text-slate-400';
                if (corr) cls = 'bg-emerald-600 text-white font-bold';
                else if (err) cls = 'bg-rose-600 text-white font-bold';
                else if (curr) cls = 'border-2 border-sky-400 text-white font-bold';

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-7 h-7 rounded text-xs font-mono flex items-center justify-center transition-all ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question text */}
          <h3 className="text-base sm:text-lg font-semibold text-white leading-relaxed">
            {currentQuestion.pregunta}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.opciones.map((opcion, optIdx) => {
              const optionLetters = ['A', 'B', 'C', 'D'];
              const isSelected = selectedOpt === optIdx;

              let boxStyle = 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-200';
              let badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';

              if (isSubmitted) {
                if (optIdx === currentQuestion.respuestaCorrecta) {
                  boxStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200';
                  badgeStyle = 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold';
                } else if (isSelected && !isCorrect) {
                  boxStyle = 'bg-rose-950/40 border-rose-500 text-rose-200';
                  badgeStyle = 'bg-rose-500 text-white border-rose-400 font-bold';
                } else {
                  boxStyle = 'opacity-50 border-slate-800 text-slate-400';
                }
              } else if (isSelected) {
                boxStyle = 'bg-sky-950/30 border-sky-400 text-sky-100 shadow-sm';
                badgeStyle = 'bg-sky-400 text-slate-950 border-sky-400 font-bold';
              }

              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${boxStyle}`}
                >
                  <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-mono shrink-0 border ${badgeStyle}`}>
                    {optionLetters[optIdx]}
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed pt-0.5">{opcion}</span>
                </div>
              );
            })}
          </div>

          {/* Submit action */}
          {!isSubmitted ? (
            <div className="flex justify-end pt-2">
              <button
                onClick={() => handleSubmit(currentQuestion)}
                disabled={selectedOpt === undefined}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  selectedOpt !== undefined
                    ? 'bg-sky-400 hover:bg-sky-300 text-slate-950 shadow-md cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>Corregir en el Supuesto</span>
              </button>
            </div>
          ) : (
            /* Detailed legal feedback */
            <div className={`p-5 rounded-xl border space-y-4 ${
              isCorrect ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-rose-950/20 border-rose-500/40'
            }`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-300 uppercase">¡Respuesta Jurídica Correcta!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span className="text-rose-300 uppercase">Respuesta Incorrecta en el Supuesto</span>
                  </>
                )}
              </div>

              <div>
                <div className="text-xs font-mono font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-amber-400" />
                  <span>JUSTIFICACIÓN LEGAL ({currentQuestion.leyReferencia}):</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/70 p-3 rounded-lg border border-slate-800">
                  {currentQuestion.justificacionLegal}
                </p>
              </div>

              <div className="bg-amber-950/20 border border-amber-500/30 p-3 rounded-lg text-xs text-amber-200">
                <span className="font-bold text-amber-300 flex items-center gap-1 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  Criterio del Tribunal en el Supuesto Práctico:
                </span>
                <p className="text-slate-300 text-xs leading-relaxed">{currentQuestion.trampaComun}</p>
              </div>

              {isFailed && currentQuestion.fichaRepasoId && (
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-rose-300">
                    Pregunta agregada a Modu-Fallos para refuerzo intensivo.
                  </span>
                  <button
                    onClick={() => onOpenStudySheet(currentQuestion.fichaRepasoId!)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    <span>Ver Ficha PDF de este artículo</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Next / Prev question in case */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
              disabled={currentQuestionIndex === 0}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                currentQuestionIndex === 0
                  ? 'border-slate-800 text-slate-600 cursor-not-allowed'
                  : 'border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              &larr; Pregunta Anterior
            </button>

            <span className="text-xs font-mono text-slate-400">
              {currentQuestionIndex + 1} / {activeCase.preguntas.length}
            </span>

            {currentQuestionIndex < activeCase.preguntas.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold rounded-lg"
              >
                Siguiente Pregunta &rarr;
              </button>
            ) : (
              <button
                onClick={onBack}
                className="px-4 py-1.5 bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold rounded-lg"
              >
                Finalizar Supuesto
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
