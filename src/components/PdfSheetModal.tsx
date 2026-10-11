import React, { useState } from 'react';
import { StudySheet } from '../types/opovision';
import { 
  X, 
  Printer, 
  Download, 
  FolderGit2, 
  Copy, 
  Check, 
  AlertTriangle, 
  Scale, 
  ExternalLink,
  BookOpen
} from 'lucide-react';

interface PdfSheetModalProps {
  sheet: StudySheet | null;
  onClose: () => void;
  globalDriveUrl: string;
}

export const PdfSheetModal: React.FC<PdfSheetModalProps> = ({
  sheet,
  onClose,
  globalDriveUrl
}) => {
  const [copied, setCopied] = useState(false);

  if (!sheet) return null;

  const targetDriveUrl = sheet.googleDriveUrl || globalDriveUrl;

  const handlePrintPdf = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    let md = `# ${sheet.titulo}\n## ${sheet.subtitulo}\n\n**Normativa**: ${sheet.normativa}\n\n`;
    md += `### RESUMEN LEGISLATIVO\n${sheet.resumenLegislativo}\n\n`;
    md += `### ¡OJO AL BOE! (TRAMPAS DEL TRIBUNAL)\n`;
    sheet.ojoAlBoe.forEach(ojo => {
      md += `#### ${ojo.titulo}\n- Artículos afectados: ${ojo.articulosAfectados}\n- Trampa: ${ojo.trampaTipica}\n\n`;
    });
    md += `### ESQUEMA RÁPIDO DE MEMORIZACIÓN\n`;
    sheet.esquemaMemorizacion.forEach(e => {
      md += `- **${e.concepto}**: ${e.regla} [${e.organoOPlazo}]\n`;
    });
    if (sheet.tablaComparativa) {
      md += `\n### TABLA COMPARATIVA\n| ${sheet.tablaComparativa.headers.join(' | ')} |\n`;
      md += `| ${sheet.tablaComparativa.headers.map(() => '---').join(' | ')} |\n`;
      sheet.tablaComparativa.rows.forEach(r => {
        md += `| ${r.join(' | ')} |\n`;
      });
    }

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:border-none print:shadow-none print:rounded-none print:bg-white print:text-black">
        
        {/* Modal Top Bar (Hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/90 print:hidden">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded">
              DOCUMENTO OFICIAL DE REPASO
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Formato Maquetado para Imprimir / PDF
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Botón explícito [📥 Descargar Ficha Resumen PDF] */}
            <button
              onClick={handlePrintPdf}
              className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
              title="Descargar o Imprimir en formato PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>📥 Descargar Ficha Resumen PDF</span>
            </button>

            {/* Enlace externo para vincular a Google Drive */}
            <a
              href={targetDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5"
              title="Abrir en carpeta de Google Drive"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Google Drive</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={handleCopyMarkdown}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors"
              title="Copiar contenido en Markdown"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Printable Document Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 print:p-4 print:text-black print:overflow-visible">
          
          {/* Document Header */}
          <div className="border-b-2 border-amber-500/40 pb-6 print:border-black">
            <div className="flex items-center justify-between text-xs text-slate-400 print:text-slate-600 mb-2 font-mono">
              <span>MINISTERIO DEL INTERIOR · SGIP</span>
              <span>AYUDANTES INSTITUCIONES PENITENCIARIAS (C1)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white print:text-black mb-2">
              {sheet.titulo}
            </h1>
            <p className="text-sm font-medium text-amber-400 print:text-slate-800 mb-2">
              {sheet.subtitulo}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 print:text-slate-700 font-mono">
              <span className="bg-slate-800 print:bg-slate-200 px-2.5 py-0.5 rounded">
                {sheet.temaRelacionado}
              </span>
              <span>·</span>
              <span>Normativa: {sheet.normativa}</span>
            </div>
          </div>

          {/* Resumen Legislativo */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300 print:text-black uppercase tracking-wider">
              <Scale className="w-4 h-4 text-amber-400 print:text-black" />
              <span>1. RESUMEN LEGISLATIVO Y PLAZOS CLAVE</span>
            </div>
            <div className="bg-slate-950/60 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-5 text-xs sm:text-sm text-slate-200 print:text-slate-900 leading-relaxed font-sans whitespace-pre-line">
              {sheet.resumenLegislativo}
            </div>
          </div>

          {/* Cajas de Alerta: ¡OJO AL BOE! */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 print:text-amber-800 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-400 print:text-amber-800" />
              <span>2. CAJAS DE ALERTA: ¡OJO AL BOE! (TRAMPAS HABITUALES DEL TRIBUNAL)</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {sheet.ojoAlBoe.map((alerta, idx) => (
                <div
                  key={idx}
                  className="bg-amber-950/20 print:bg-amber-50/80 border-2 border-amber-500/50 print:border-amber-600 rounded-xl p-4 sm:p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-sm text-amber-300 print:text-amber-900 flex items-center gap-2">
                      <span>⚠️</span> {alerta.titulo}
                    </h4>
                    <span className="text-[11px] font-mono font-bold bg-amber-500/20 print:bg-amber-200 text-amber-300 print:text-amber-900 px-2 py-0.5 rounded">
                      {alerta.articulosAfectados}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 print:text-slate-800 leading-relaxed">
                    {alerta.contenido}
                  </p>

                  <div className="bg-slate-950/80 print:bg-white border border-amber-500/30 print:border-amber-400 rounded-lg p-3 text-xs text-amber-100 print:text-amber-950 leading-relaxed font-mono whitespace-pre-line">
                    {alerta.trampaTipica}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Esquema Rápido de Memorización */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300 print:text-black uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-emerald-400 print:text-black" />
              <span>3. ESQUEMA RÁPIDO DE MEMORIZACIÓN (PLAZOS Y COMPETENCIAS)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sheet.esquemaMemorizacion.map((esq, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/70 print:bg-slate-100 border border-slate-800 print:border-slate-300 rounded-xl p-4 space-y-1.5"
                >
                  <div className="text-xs font-bold text-white print:text-black">
                    {esq.concepto}
                  </div>
                  <div className="text-xs text-slate-300 print:text-slate-800 leading-relaxed">
                    {esq.regla}
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-amber-400 print:text-amber-800 pt-1">
                    🎯 {esq.organoOPlazo}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabla Comparativa si existe */}
          {sheet.tablaComparativa && (
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-slate-300 print:text-black uppercase tracking-wider">
                4. CUADRO COMPARATIVO OFICIAL
              </div>
              <div className="overflow-x-auto border border-slate-800 print:border-slate-300 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 print:bg-slate-200 border-b border-slate-800 print:border-slate-300 text-slate-300 print:text-black font-mono">
                    <tr>
                      {sheet.tablaComparativa.headers.map((h, i) => (
                        <th key={i} className="p-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 print:divide-slate-200 text-slate-300 print:text-slate-800">
                    {sheet.tablaComparativa.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-950/40 print:hover:bg-transparent">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3 font-sans">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Footer note in document */}
          <div className="pt-6 border-t border-slate-800 print:border-slate-400 text-center text-xs text-slate-500 print:text-slate-700 font-mono">
            Documento pedagógico sintetizado para opositores a Instituciones Penitenciarias de España · C1.
          </div>
        </div>

        {/* Modal Bottom Actions (Hidden when printing) */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <a
            href={targetDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1.5"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Vincular con carpeta Google Drive del opositor</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-colors"
            >
              Cerrar
            </button>
            <button
              onClick={handlePrintPdf}
              className="px-5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>📥 Descargar Ficha Resumen PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
