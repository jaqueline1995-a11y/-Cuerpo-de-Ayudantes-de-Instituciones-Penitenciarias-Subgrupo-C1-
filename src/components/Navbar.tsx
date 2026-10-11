import React from 'react';
import { ViewMode } from '../types/opovision';
import { FolderGit2, ShieldCheck, Flame } from 'lucide-react';
import emblemImg from '../assets/images/iipp_emblem_badge_1791740287424.jpg';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  failedCount: number;
  onOpenDriveConfig: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  failedCount,
  onOpenDriveConfig
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => onNavigate('menu')}
          className="flex items-center gap-3 text-left focus:outline-none group shrink-0"
        >
          <img
            src={emblemImg}
            alt="Emblema Instituciones Penitenciarias"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full border border-amber-500/40 object-cover shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors whitespace-nowrap">
              Opovisión IIPP
            </span>
            <span className="text-[10px] text-amber-500/90 tracking-wider uppercase font-semibold">
              Ayudantes Penitenciarios · C1
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links (1-2 word labels, single-line) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button
            onClick={() => onNavigate('menu')}
            className={`whitespace-nowrap transition-colors hover:text-white ${
              currentView === 'menu' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Inicio
          </button>
          <button
            onClick={() => onNavigate('test-selector')}
            className={`whitespace-nowrap transition-colors hover:text-white ${
              currentView === 'test-selector' || currentView === 'test-runner' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Tests por Módulo
          </button>
          <button
            onClick={() => onNavigate('practical-cases')}
            className={`whitespace-nowrap transition-colors hover:text-white ${
              currentView === 'practical-cases' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Supuestos Prácticos
          </button>
          <button
            onClick={() => onNavigate('modu-fallos')}
            className={`relative whitespace-nowrap transition-colors hover:text-white flex items-center gap-1.5 ${
              currentView === 'modu-fallos' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            <span>Modu-Fallos</span>
            {failedCount > 0 && (
              <span className="text-[11px] font-mono font-bold bg-rose-950 text-rose-300 border border-rose-800/80 px-1.5 py-0.2 rounded">
                {failedCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onNavigate('library')}
            className={`whitespace-nowrap transition-colors hover:text-white ${
              currentView === 'library' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Biblioteca Fichas
          </button>
        </nav>

        {/* Zone 3: Primary Action & Google Drive sync */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenDriveConfig}
            title="Vincular o consultar carpeta Google Drive"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Google Drive</span>
          </button>

          <button
            onClick={() => onNavigate('exam-mode')}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 rounded-lg transition-colors shadow-sm whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4 text-slate-950" />
            <span>Simulacro Oficial</span>
          </button>
        </div>
      </div>
    </header>
  );
};
