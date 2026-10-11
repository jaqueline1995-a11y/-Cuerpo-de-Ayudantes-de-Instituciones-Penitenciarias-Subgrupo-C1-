import React, { useState } from 'react';
import { X, FolderGit2, Save, ExternalLink, RefreshCw } from 'lucide-react';

interface DriveConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDriveUrl: string;
  onSaveDriveUrl: (newUrl: string) => void;
}

export const DriveConfigModal: React.FC<DriveConfigModalProps> = ({
  isOpen,
  onClose,
  currentDriveUrl,
  onSaveDriveUrl
}) => {
  const [urlInput, setUrlInput] = useState(currentDriveUrl);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveDriveUrl(urlInput);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 1200);
  };

  const handleResetDefault = () => {
    const defaultUrl = 'https://drive.google.com/drive/folders/1Opovision-IIPP-Biblioteca-Oficial-C1';
    setUrlInput(defaultUrl);
    onSaveDriveUrl(defaultUrl);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 sm:p-7 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 flex items-center justify-center">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Vincular con Google Drive</h3>
              <p className="text-xs text-slate-400">Sincroniza tus apuntes y fichas en PDF</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Info */}
        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
          Puedes configurar tu propia carpeta personal de Google Drive donde guardas los resúmenes, esquemas y exámenes de la oposición de Ayudantes de Instituciones Penitenciarias (C1). Al hacer clic en los botones de Drive en cada ficha, se abrirá tu repositorio vinculado.
        </p>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              URL de la carpeta en Google Drive:
            </label>
            <input
              type="url"
              required
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              placeholder="https://drive.google.com/drive/folders/..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 font-mono"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleResetDefault}
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restablecer repo oficial</span>
            </button>

            <div className="flex items-center gap-2">
              <a
                href={urlInput}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-xs text-sky-400 hover:text-sky-300 bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5"
              >
                <span>Probar</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="submit"
                className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 shadow-md"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savedNotice ? '¡Guardado!' : 'Guardar Enlace'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
