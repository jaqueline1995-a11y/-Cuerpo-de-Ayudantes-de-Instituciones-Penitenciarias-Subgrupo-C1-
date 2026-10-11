import React from 'react';
import { ViewMode } from '../types/opovision';
import { MODULES } from '../data/modulesData';
import { 
  FileText, 
  Target, 
  RotateCcw, 
  BookOpen, 
  Flame, 
  CheckCircle2, 
  AlertTriangle, 
  Scale, 
  ArrowRight, 
  ShieldAlert,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import heroImg from '../assets/images/iipp_portal_hero_1791740272237.jpg';

interface MainMenuProps {
  onSelectOption: (view: ViewMode) => void;
  onSelectModule: (moduleId: number) => void;
  failedCount: number;
  stats: {
    totalAnswered: number;
    totalCorrect: number;
    accuracyPct: number;
    activeFailedCount: number;
  };
  onOpenDriveConfig: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  onSelectOption,
  onSelectModule,
  failedCount,
  stats,
  onOpenDriveConfig
}) => {
  return (
    <div className="space-y-10 pb-16">
      {/* Hero Institutional Presentation */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 shadow-xl">
        <div className="relative h-72 sm:h-80 md:h-96 w-full">
          <img
            src={heroImg}
            alt="Mesa de estudio de Instituciones Penitenciarias"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-75 contrast-105"
          />
          {/* Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/30" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-10 max-w-4xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase mb-2">
              <Scale className="w-4 h-4" />
              <span>Ministerio del Interior · SGIP · Escala de Ayudantes C1</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight text-balance mb-3">
              Opovisión Inteligente <span className="text-amber-400">IIPP</span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mb-6">
              Plataforma y simulador adaptativo para la oposición de Ayudantes de Instituciones Penitenciarias de España. 
              Entrena con preguntas con trampas reales del tribunal calificador, corrección justificada en la LOGP y el Reglamento Penitenciario, y fichas de repaso imprimibles.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectOption('test-selector')}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-semibold rounded-lg shadow-md transition-all flex items-center gap-2"
              >
                <span>Comenzar Test por Módulo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectOption('practical-cases')}
                className="px-4 py-2.5 bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border border-slate-700 text-sm font-medium rounded-lg transition-all flex items-center gap-2"
              >
                <Target className="w-4 h-4 text-sky-400" />
                <span>Simulador de Supuestos</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Metrics Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-800 border-t border-slate-800 bg-slate-950/80 text-center py-4 px-2">
          <div className="p-2">
            <div className="text-2xl font-bold font-mono text-white tabular-nums">{stats.totalAnswered}</div>
            <div className="text-xs text-slate-400">Preguntas respondidas</div>
          </div>
          <div className="p-2">
            <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">{stats.accuracyPct}%</div>
            <div className="text-xs text-slate-400">Tasa de acierto global</div>
          </div>
          <div className="p-2">
            <div className="text-2xl font-bold font-mono text-rose-400 tabular-nums">{failedCount}</div>
            <div className="text-xs text-slate-400">Preguntas en Modu-Fallos</div>
          </div>
          <div className="p-2">
            <div className="text-2xl font-bold font-mono text-amber-400 tabular-nums">50 Temas</div>
            <div className="text-xs text-slate-400">Temario oficial integrado</div>
          </div>
        </div>
      </div>

      {/* Menú Principal 4 Opciones Fundamentales */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Menú Principal de Estudio</h2>
            <p className="text-xs text-slate-400">Selecciona el modo de preparación que deseas ejecutar</p>
          </div>
          <span className="text-xs font-mono text-slate-500">IIPP · C1 Convocatoria Oficial</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Opción 1: Test por Módulo / Tema */}
          <div
            onClick={() => onSelectOption('test-selector')}
            className="group relative bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-xl p-6 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  Opción [1]
                </span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors mb-1">
                📝 Test por Módulo / Tema
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Entrena por bloques específicos: Organización del Estado (I), Penal (II), Penitenciario (III - Máxima Prioridad) y Criminología (IV). Cuestionarios configurables de 1 en 1 o en bloques de 5.
              </p>
            </div>
            
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-amber-400">
              <span>50 temas disponibles</span>
              <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Iniciar Test <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Opción 2: Simulador de Supuestos Prácticos */}
          <div
            onClick={() => onSelectOption('practical-cases')}
            className="group relative bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/50 rounded-xl p-6 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                  <Target className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  Opción [2]
                </span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors mb-1">
                🎯 Simulador de Supuestos Prácticos
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                El segundo ejercicio oficial de la oposición: Incidentes regimentales con defensas de goma, tramitación de permisos de salida (penado vs preventivo), principio de flexibilidad (100.2 RP) y recursos ante el JVP.
              </p>
            </div>
            
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-sky-400">
              <span>Módulo III & Módulo II</span>
              <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Resolver Casos <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Opción 3: Modu-Fallos */}
          <div
            onClick={() => onSelectOption('modu-fallos')}
            className="group relative bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-rose-500/50 rounded-xl p-6 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  {failedCount > 0 && (
                    <span className="text-[11px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded">
                      {failedCount} pendientes
                    </span>
                  )}
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    Opción [3]
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition-colors mb-1">
                🔄 Modu-Fallos: Test Inteligente de Refuerzo
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Motor adaptativo que aísla únicamente las preguntas y artículos que has fallado previamente en la plataforma. Elimínalos al acertarlos y domina los puntos donde el tribunal intenta cazarte.
              </p>
            </div>
            
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-rose-400">
              <span>{failedCount === 0 ? 'Sin fallos pendientes' : `${failedCount} preguntas a recuperar`}</span>
              <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Entrenar Fallos <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Opción 4: Biblioteca de Fichas de Repaso PDF */}
          <div
            onClick={() => onSelectOption('library')}
            className="group relative bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-6 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  Opción [4]
                </span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors mb-1">
                📄 Biblioteca de Fichas de Repaso PDF
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Fichas maquetadas listas para imprimir o exportar a PDF con las cajas de alerta «¡OJO AL BOE!», esquemas mnemotécnicos de plazos y competencias, con enlace directo para sincronizar con Google Drive.
              </p>
            </div>
            
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-emerald-400">
              <span>8 fichas normativas clave</span>
              <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Abrir Biblioteca <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Desglose de los 4 Módulos Oficiales */}
      <div>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-white tracking-tight">Estructura del Temario Oficial (50 Temas)</h2>
          <p className="text-xs text-slate-400">Haz clic en cualquier módulo para acceder directamente a sus tests y artículos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map((mod) => (
            <div
              key={mod.id}
              onClick={() => {
                onSelectModule(mod.id);
                onSelectOption('test-selector');
              }}
              className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                mod.id === 3
                  ? 'bg-amber-950/20 border-amber-500/40 hover:border-amber-400 hover:bg-amber-950/30'
                  : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-mono text-slate-400">{mod.romano}</span>
                  {mod.id === 3 ? (
                    <span className="text-[10px] font-bold tracking-wider text-amber-300 bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 rounded">
                      MÁXIMA PRIORIDAD
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-mono">{mod.temasRango}</span>
                  )}
                </div>

                <h4 className="text-sm font-bold text-white mb-1.5 leading-snug">
                  {mod.nombre}
                </h4>

                <p className="text-[11px] text-slate-400 line-clamp-3 mb-3 leading-relaxed">
                  {mod.descripcion}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-500 font-mono">{mod.temasRango}</span>
                <span className="text-amber-400 font-medium group-hover:underline flex items-center gap-1">
                  Acceder &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
