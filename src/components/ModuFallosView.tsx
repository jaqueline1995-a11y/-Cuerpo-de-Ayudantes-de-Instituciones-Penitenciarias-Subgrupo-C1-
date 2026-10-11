import React from 'react';
import { FailedQuestionItem, Question } from '../types/opovision';
import { 
  RotateCcw, 
  Trash2, 
  Play, 
  CheckCircle, 
  AlertTriangle, 
  ArrowLeft, 
  BookOpen, 
  Scale, 
  ShieldAlert,
  Flame
} from 'lucide-react';

interface ModuFallosViewProps {
  failedList: FailedQuestionItem[];
  onStartRetest: (questions: Question[]) => void;
  onRemoveQuestion: (questionId: string) => void;
  onClearAll: () => void;
  onOpenStudySheet: (sheetId: string) => void;
  onBack: () => void;
}

export const ModuFallosView: React.FC<ModuFallosViewProps> = ({
  failedList,
  onStartRetest,
  onRemoveQuestion,
  onClearAll,
  onOpenStudySheet,
  onBack
}) => {
  const totalFailed = failedList.length;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={onBack}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 mb-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Menú Principal</span>
          </button>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Modu-Fallos: Test Inteligente de Refuerzo
            </h2>
            <span className="text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2.5 py-0.5 rounded">
              {totalFailed} activos
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Aísla tus puntos ciegos legislativos. Las preguntas acertadas se eliminarán automáticamente de esta lista.
          </p>
        </div>

        {totalFailed > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={onClearAll}
              className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-900 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpiar Todos</span>
            </button>

            <button
              onClick={() => onStartRetest(failedList.map(item => item.question))}
              className="px-5 py-2.5 bg-rose-500 hover:bg-rose-400 active:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Entrenar Preguntas Falladas</span>
            </button>
          </div>
        )}
      </div>

      {totalFailed === 0 ? (
        /* Empty State */
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-10 text-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">¡Historial de Fallos Limpio!</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            No tienes preguntas falladas pendientes de refuerzo. Continúa realizando simulacros por módulo o supuestos prácticos; cualquier error legislativo se registrará aquí para que puedas repasarlo.
          </p>
          <button
            onClick={onBack}
            className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs rounded-lg transition-colors"
          >
            Ir a Tests por Módulo
          </button>
        </div>
      ) : (
        /* Failed Questions Feed */
        <div className="space-y-4">
          <div className="text-xs text-slate-400 font-mono flex items-center justify-between">
            <span>Listado de conceptos y artículos a reforzar:</span>
            <span>Total: {totalFailed} preguntas</span>
          </div>

          <div className="space-y-4">
            {failedList.map((item, idx) => {
              const q = item.question;
              return (
                <div
                  key={q.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4 shadow-sm hover:border-slate-700 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded">
                        {q.concept_id}
                      </span>
                      <span className="text-slate-400 font-mono">
                        Fallada {item.failureCount} {item.failureCount === 1 ? 'vez' : 'veces'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-400 font-mono text-[11px]">
                      <Scale className="w-3.5 h-3.5 text-amber-400" />
                      <span>{q.leyReferencia}</span>
                    </div>
                  </div>

                  <h4 className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                    {q.pregunta}
                  </h4>

                  <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-3.5 text-xs text-slate-300 space-y-2">
                    <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Motivo del fallo & justificación exacta:</span>
                    </div>
                    <p className="leading-relaxed text-slate-300">
                      {q.justificacionLegal}
                    </p>
                    <div className="pt-2 text-[11px] text-amber-200/90 italic border-t border-slate-800/80">
                      Trampa oficial: {q.trampaComun}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      {q.fichaRepasoId && (
                        <button
                          onClick={() => onOpenStudySheet(q.fichaRepasoId!)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                          <span>Ver Ficha PDF de este artículo</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => onRemoveQuestion(q.id)}
                      className="text-xs text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors"
                      title="Eliminar manualmente de Modu-Fallos"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Marcar como superada</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
