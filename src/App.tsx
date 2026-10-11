import React, { useState, useEffect } from 'react';
import { ViewMode, Question, StudySheet, FailedQuestionItem } from './types/opovision';
import { Navbar } from './components/Navbar';
import { MainMenu } from './components/MainMenu';
import { TestSelector } from './components/TestSelector';
import { TestEngine } from './components/TestEngine';
import { PracticalCaseViewer } from './components/PracticalCaseViewer';
import { ModuFallosView } from './components/ModuFallosView';
import { StudySheetsLibrary } from './components/StudySheetsLibrary';
import { PdfSheetModal } from './components/PdfSheetModal';
import { DriveConfigModal } from './components/DriveConfigModal';
import { storageService } from './services/storageService';
import { QUESTIONS } from './data/questionsData';
import { STUDY_SHEETS } from './data/studySheetsData';
import { Scale, Search, Sparkles, ShieldCheck, Home } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('menu');
  const [activeModuleId, setActiveModuleId] = useState<number>(3);
  const [activeSheet, setActiveSheet] = useState<StudySheet | null>(null);
  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
  const [driveUrl, setDriveUrl] = useState(storageService.getGlobalDriveUrl());

  // Test Runner parameters
  const [activeTestQuestions, setActiveTestQuestions] = useState<Question[]>([]);
  const [testTitle, setTestTitle] = useState('Test Penitenciario');
  const [testSubtitle, setTestSubtitle] = useState('Módulo III · LOGP y RP');
  const [isModuFallosMode, setIsModuFallosMode] = useState(false);

  // Stats & Failed items
  const [failedList, setFailedList] = useState<FailedQuestionItem[]>([]);
  const [stats, setStats] = useState({
    totalAnswered: 0,
    totalCorrect: 0,
    accuracyPct: 0,
    activeFailedCount: 0
  });

  // Quick navigation prompt input ("inicio" or "menú" recognition)
  const [commandInput, setCommandInput] = useState('');

  const refreshState = () => {
    const list = storageService.getFailedQuestions();
    setFailedList(list);
    setStats(storageService.getUserStats());
  };

  useEffect(() => {
    refreshState();
  }, []);

  const handleOpenStudySheetById = (sheetId: string) => {
    const found = STUDY_SHEETS.find(s => s.id === sheetId);
    if (found) {
      setActiveSheet(found);
    }
  };

  const handleSaveFailure = (question: Question) => {
    storageService.addFailedQuestion(question);
    storageService.saveAnswerRecord({
      questionId: question.id,
      selectedOption: -1,
      isCorrect: false,
      timestamp: Date.now(),
      concept_id: question.concept_id,
      topicId: question.topicId,
      moduleId: question.moduleId
    });
    refreshState();
  };

  const handleRemoveFailure = (questionId: string) => {
    storageService.removeFailedQuestion(questionId);
    refreshState();
  };

  const handleClearAllFailures = () => {
    storageService.clearAllFailedQuestions();
    refreshState();
  };

  const handleStartTest = (questions: Question[], title: string, subtitle: string) => {
    setActiveTestQuestions(questions);
    setTestTitle(title);
    setTestSubtitle(subtitle);
    setIsModuFallosMode(false);
    setCurrentView('test-runner');
  };

  const handleStartRetestFromFallos = (questions: Question[]) => {
    setActiveTestQuestions(questions);
    setTestTitle('🔄 Modu-Fallos: Test de Refuerzo Intensivo');
    setTestSubtitle(`Preguntas previamente falladas (${questions.length} preguntas)`);
    setIsModuFallosMode(true);
    setCurrentView('test-runner');
  };

  const handleStartOfficialMockExam = () => {
    // Official mock exam: prioritizes Module III, plus Module II and I
    const all = [...QUESTIONS];
    // shuffle questions
    const shuffled = all.sort(() => 0.5 - Math.random());
    setActiveTestQuestions(shuffled);
    setTestTitle('🛡️ Simulacro de Examen Oficial IIPP (C1)');
    setTestSubtitle('Batería multidisciplinar con trampas reales de la convocatoria');
    setIsModuFallosMode(false);
    setCurrentView('test-runner');
  };

  // Quick command handler
  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = commandInput.trim().toLowerCase();
    if (clean === 'inicio' || clean === 'menu' || clean === 'menú' || clean === 'home') {
      setCurrentView('menu');
      setCommandInput('');
    } else if (clean.includes('fallo') || clean === '3') {
      setCurrentView('modu-fallos');
      setCommandInput('');
    } else if (clean.includes('supuesto') || clean === '2') {
      setCurrentView('practical-cases');
      setCommandInput('');
    } else if (clean.includes('ficha') || clean.includes('pdf') || clean === '4') {
      setCurrentView('library');
      setCommandInput('');
    } else if (clean.includes('test') || clean === '1') {
      setCurrentView('test-selector');
      setCommandInput('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500/20 selection:text-amber-200">
      {/* Institutional Topbar */}
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        failedCount={failedList.length}
        onOpenDriveConfig={() => setIsDriveModalOpen(true)}
      />

      {/* Quick Navigation / Terminal bar */}
      <div className="bg-slate-900/40 border-b border-slate-800/80 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span className="font-mono text-[11px]">Sistema Penitenciario Español · Convocatoria C1</span>
          </div>

          <form onSubmit={handleCommandSubmit} className="flex items-center gap-2">
            <span className="text-slate-500 font-mono text-[11px] hidden sm:inline">Escribe "inicio" o "menú":</span>
            <div className="relative">
              <input
                type="text"
                value={commandInput}
                onChange={e => setCommandInput(e.target.value)}
                placeholder="Comando rápido (ej: inicio)..."
                className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400 w-44"
              />
            </div>
            <button
              type="submit"
              className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs transition-colors"
            >
              Ir
            </button>
          </form>
        </div>
      </div>

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {currentView === 'menu' && (
          <MainMenu
            onSelectOption={setCurrentView}
            onSelectModule={modId => {
              setActiveModuleId(modId);
              setCurrentView('test-selector');
            }}
            failedCount={failedList.length}
            stats={stats}
            onOpenDriveConfig={() => setIsDriveModalOpen(true)}
          />
        )}

        {currentView === 'test-selector' && (
          <TestSelector
            initialModuleId={activeModuleId as any}
            onStartTest={handleStartTest}
            onBack={() => setCurrentView('menu')}
          />
        )}

        {currentView === 'test-runner' && (
          <TestEngine
            questions={activeTestQuestions}
            title={testTitle}
            subtitle={testSubtitle}
            onOpenStudySheet={handleOpenStudySheetById}
            onSaveFailure={handleSaveFailure}
            onRemoveFailure={handleRemoveFailure}
            isModuFallosMode={isModuFallosMode}
            onExit={() => {
              refreshState();
              setCurrentView(isModuFallosMode ? 'modu-fallos' : 'test-selector');
            }}
          />
        )}

        {currentView === 'practical-cases' && (
          <PracticalCaseViewer
            onBack={() => setCurrentView('menu')}
            onOpenStudySheet={handleOpenStudySheetById}
            onSaveFailure={handleSaveFailure}
          />
        )}

        {currentView === 'modu-fallos' && (
          <ModuFallosView
            failedList={failedList}
            onStartRetest={handleStartRetestFromFallos}
            onRemoveQuestion={handleRemoveFailure}
            onClearAll={handleClearAllFailures}
            onOpenStudySheet={handleOpenStudySheetById}
            onBack={() => setCurrentView('menu')}
          />
        )}

        {currentView === 'library' && (
          <StudySheetsLibrary
            onOpenSheet={sheet => setActiveSheet(sheet)}
            onOpenDriveConfig={() => setIsDriveModalOpen(true)}
            globalDriveUrl={driveUrl}
            onBack={() => setCurrentView('menu')}
          />
        )}

        {currentView === 'exam-mode' && (
          <div className="max-w-4xl mx-auto py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">Simulacro Oficial de Examen C1</h2>
            <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
              El primer ejercicio de la oposición consta de preguntas con 4 respuestas alternativas. Las respuestas erróneas penalizan un tercio del valor de un acierto (-0,33). Las no contestadas no puntúan.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <button
                onClick={() => setCurrentView('menu')}
                className="px-4 py-2 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold"
              >
                Volver al Menú
              </button>
              <button
                onClick={handleStartOfficialMockExam}
                className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all"
              >
                Comenzar Simulacro
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Printable / Downloadable PDF Sheet Modal */}
      <PdfSheetModal
        sheet={activeSheet}
        onClose={() => setActiveSheet(null)}
        globalDriveUrl={driveUrl}
      />

      {/* Google Drive Configuration Modal */}
      <DriveConfigModal
        isOpen={isDriveModalOpen}
        onClose={() => setIsDriveModalOpen(false)}
        currentDriveUrl={driveUrl}
        onSaveDriveUrl={newUrl => {
          storageService.setGlobalDriveUrl(newUrl);
          setDriveUrl(newUrl);
        }}
      />

      {/* Institutional Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 text-slate-500 text-xs py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-amber-500/70" />
            <span className="font-medium text-slate-400">Opovisión Inteligente IIPP</span>
            <span>·</span>
            <span>Cuerpo de Ayudantes de Instituciones Penitenciarias (C1)</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500">
            <span>LOGP 1/1979</span>
            <span>·</span>
            <span>RD 190/1996</span>
            <span>·</span>
            <span>Código Penal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
