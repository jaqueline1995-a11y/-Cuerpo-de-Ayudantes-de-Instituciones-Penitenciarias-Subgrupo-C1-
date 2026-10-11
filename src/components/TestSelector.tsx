import React, { useState } from 'react';
import { ModuleId, Question } from '../types/opovision';
import { MODULES, TOPICS } from '../data/modulesData';
import { QUESTIONS } from '../data/questionsData';
import { Search, BookOpen, Play, CheckCircle2, ArrowLeft, Filter } from 'lucide-react';

interface TestSelectorProps {
  initialModuleId?: ModuleId;
  onStartTest: (filteredQuestions: Question[], title: string, subtitle: string) => void;
  onBack: () => void;
}

export const TestSelector: React.FC<TestSelectorProps> = ({
  initialModuleId = 3,
  onStartTest,
  onBack
}) => {
  const [selectedModule, setSelectedModule] = useState<ModuleId>(initialModuleId);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<number | 'all'>('all');

  const currentModule = MODULES.find(m => m.id === selectedModule) || MODULES[2];

  // Filter topics based on module and search query
  const filteredTopics = TOPICS.filter(t => {
    const matchesModule = t.moduleId === selectedModule;
    const matchesSearch = searchQuery === '' || 
      t.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.numero.toString() === searchQuery.trim();
    return matchesModule && matchesSearch;
  });

  const handleLaunchTopicTest = (topicId: number) => {
    const topic = TOPICS.find(t => t.id === topicId);
    let matched = QUESTIONS.filter(q => q.topicId === topicId);
    
    // If not many direct questions for this specific topic in mock set, bundle with matching module
    if (matched.length === 0) {
      matched = QUESTIONS.filter(q => q.moduleId === selectedModule);
    }

    onStartTest(
      matched,
      `Test: Tema ${topic ? topic.numero : ''} · ${topic ? topic.titulo : ''}`,
      `${currentModule.romano}: ${currentModule.nombre}`
    );
  };

  const handleLaunchModuleTest = () => {
    const matched = QUESTIONS.filter(q => q.moduleId === selectedModule);
    onStartTest(
      matched.length > 0 ? matched : QUESTIONS,
      `Simulación Integral: ${currentModule.romano}`,
      `${currentModule.nombre} (${matched.length} preguntas disponibles)`
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Breadcrumb & Action */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Menú Principal</span>
        </button>

        <span className="text-xs font-mono text-slate-500">
          50 Temas Oficiales · C1 Prisiones
        </span>
      </div>

      {/* Module Selector Segmented Controls */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {MODULES.map(m => {
          const isSelected = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => {
                setSelectedModule(m.id);
                setSelectedTopicId('all');
              }}
              className={`p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-amber-950/30 border-amber-400 text-white shadow-sm'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-mono font-bold text-amber-400">{m.romano}</span>
                {m.id === 3 && (
                  <span className="text-[9px] font-bold bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded">
                    MAX PRIORIDAD
                  </span>
                )}
              </div>
              <div className="text-xs font-semibold line-clamp-1">{m.nombre}</div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">{m.temasRango}</div>
            </button>
          );
        })}
      </div>

      {/* Active Module Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1">
            <span>{currentModule.romano}</span>
            <span>·</span>
            <span>{currentModule.temasRango}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
            {currentModule.nombre}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {currentModule.descripcion}
          </p>
        </div>

        <button
          onClick={handleLaunchModuleTest}
          className="px-5 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Iniciar Test Completo del Módulo</span>
        </button>
      </div>

      {/* Search & Topic list */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Temas del {currentModule.romano} ({filteredTopics.length})</span>
          </h3>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar tema por número o palabra clave..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTopics.map(topic => {
            const hasDedicatedQuestions = QUESTIONS.some(q => q.topicId === topic.numero);

            return (
              <div
                key={topic.id}
                onClick={() => handleLaunchTopicTest(topic.numero)}
                className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-4 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                    <span className="font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                      Tema {topic.numero}
                    </span>
                    {hasDedicatedQuestions && (
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        Preguntas con trampa listas
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors mb-1">
                    {topic.titulo}
                  </h4>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
                    {topic.resumen}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
                    {topic.articulosClave.slice(0, 2).join(' · ')}
                  </div>
                  <span className="text-amber-400 font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Generar Test &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
