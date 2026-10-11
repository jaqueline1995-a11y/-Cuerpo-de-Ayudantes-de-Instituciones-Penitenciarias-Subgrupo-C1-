import React, { useState } from 'react';
import { StudySheet, ModuleId } from '../types/opovision';
import { STUDY_SHEETS } from '../data/studySheetsData';
import { 
  BookOpen, 
  Download, 
  FolderGit2, 
  ExternalLink, 
  AlertTriangle, 
  Scale, 
  Search, 
  ArrowLeft,
  FileText,
  Filter
} from 'lucide-react';

interface StudySheetsLibraryProps {
  onOpenSheet: (sheet: StudySheet) => void;
  onOpenDriveConfig: () => void;
  globalDriveUrl: string;
  onBack: () => void;
}

export const StudySheetsLibrary: React.FC<StudySheetsLibraryProps> = ({
  onOpenSheet,
  onOpenDriveConfig,
  globalDriveUrl,
  onBack
}) => {
  const [selectedModule, setSelectedModule] = useState<ModuleId | 'all'>('all');
  const [search, setSearch] = useState('');

  const filteredSheets = STUDY_SHEETS.filter(sheet => {
    const matchesModule = selectedModule === 'all' || sheet.modulo === selectedModule;
    const matchesSearch = search === '' || 
      sheet.titulo.toLowerCase().includes(search.toLowerCase()) ||
      sheet.normativa.toLowerCase().includes(search.toLowerCase());
    return matchesModule && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={onBack}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 mb-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Menú Principal</span>
          </button>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Biblioteca de Fichas de Repaso PDF
          </h2>
          <p className="text-xs text-slate-400">
            Esquemas normativos rigurosos maquetados para descargar, imprimir en PDF o sincronizar con Google Drive.
          </p>
        </div>

        {/* Google Drive Global Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDriveConfig}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-sky-400 border border-slate-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-2"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Configurar Carpeta Google Drive</span>
          </button>

          <a
            href={globalDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2"
          >
            <span>Abrir Repositorio en Drive</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Filter Bar & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-amber-400" />
            <span>Módulo:</span>
          </span>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setSelectedModule('all')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                selectedModule === 'all' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Todos ({STUDY_SHEETS.length})
            </button>
            <button
              onClick={() => setSelectedModule(3)}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                selectedModule === 3 ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Módulo III (Penitenciario)
            </button>
            <button
              onClick={() => setSelectedModule(2)}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                selectedModule === 2 ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Módulo II (Penal)
            </button>
            <button
              onClick={() => setSelectedModule(1)}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                selectedModule === 1 ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Módulo I (Administrativo)
            </button>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar ficha por título o ley..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Sheets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSheets.map(sheet => {
          const targetDriveUrl = sheet.googleDriveUrl || globalDriveUrl;

          return (
            <div
              key={sheet.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col justify-between group space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">
                    {sheet.temaRelacionado}
                  </span>
                  <span className="text-slate-400 font-mono text-[11px] truncate max-w-[200px]">
                    {sheet.normativa}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {sheet.titulo}
                </h3>

                <p className="text-xs text-slate-300 font-mono">
                  {sheet.subtitulo}
                </p>

                {/* Preview of ¡OJO AL BOE! */}
                {sheet.ojoAlBoe.length > 0 && (
                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-3.5 text-xs text-amber-200 space-y-1">
                    <div className="font-bold text-amber-300 flex items-center gap-1.5 text-[11px]">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>¡OJO AL BOE! {sheet.ojoAlBoe[0].titulo}</span>
                    </div>
                    <p className="text-slate-300 text-[11px] line-clamp-2 leading-relaxed">
                      {sheet.ojoAlBoe[0].trampaTipica}
                    </p>
                  </div>
                )}
              </div>

              {/* Botones Explícitos para Descargar PDF y Vincular a Google Drive */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => onOpenSheet(sheet)}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ver Ficha</span>
                </button>

                <div className="flex items-center gap-2">
                  {/* Botón explícito [📥 Descargar Ficha Resumen PDF] */}
                  <button
                    onClick={() => onOpenSheet(sheet)}
                    className="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                    title="Abrir y descargar en PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>📥 Descargar PDF</span>
                  </button>

                  {/* Enlace externo para vincular a Google Drive */}
                  <a
                    href={targetDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 rounded-lg text-xs transition-colors"
                    title="Abrir en carpeta de Google Drive"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
