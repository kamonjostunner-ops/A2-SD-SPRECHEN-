import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Archive,
  BookOpen,
  Check,
  CheckCircle,
  Copy,
  Download,
  Eye,
  FileDown,
  Layers,
  Loader2,
  Maximize2,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { ExamExportManager } from '../services/exportManager';
import { EXAM_MODULES, ExamModuleType, ExamSet, ExportScope } from '../types/exam';

interface BatchModuleDownloadDialogProps {
  initialModule?: ExportScope;
  isOpen: boolean;
  onClose: () => void;
}

export const BatchModuleDownloadDialog: React.FC<BatchModuleDownloadDialogProps> = ({
  initialModule = 'OSD_A2_SPRECHEN',
  isOpen,
  onClose,
}) => {
  const {
    osdA2ExamSets,
    allExamSets,
    settings,
    candidateDetails,
    downloadBatchPdf,
    downloadOmnibusPdf,
    downloadBatchZip,
    downloadBatchHtml,
    downloadResult,
    dismissDownloadResult,
  } = useExam();

  const lang = settings.appLanguage;
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);
  const [selectedScope, setSelectedScope] = useState<ExportScope>(initialModule);
  const [activeTab, setActiveTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [previewZoom, setPreviewZoom] = useState<number>(1.0);
  const [includeAnswers, setIncludeAnswers] = useState<boolean>(true);

  const availableSets = useMemo(() => {
    if (selectedScope === 'OSD_A2_SPRECHEN') return osdA2ExamSets;
    return allExamSets;
  }, [selectedScope, osdA2ExamSets, allExamSets]);

  const [selectedSetSerials, setSelectedSetSerials] = useState<string[]>(() =>
    availableSets.map((e) => e.serialNumber)
  );
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [actionStatus, setActionStatus] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const [actionMessage, setActionMessage] = useState<string>('');
  const [copiedHtml, setCopiedHtml] = useState<boolean>(false);

  useEffect(() => {
    setSelectedSetSerials(availableSets.map((e) => e.serialNumber));
  }, [availableSets]);

  // Selected exam sets subset based on user checklist
  const targetExamSets = useMemo(() => {
    return availableSets.filter((e) => selectedSetSerials.includes(e.serialNumber));
  }, [availableSets, selectedSetSerials]);

  // Generate authentic preview HTML of all selected batch sets
  const previewHtml = useMemo(() => {
    if (activeTab !== 'PREVIEW') return '';
    return ExamExportManager.generateBatchModuleHtml(
      targetExamSets,
      selectedScope,
      settings,
      includeAnswers,
      candidateDetails
    );
  }, [activeTab, targetExamSets, selectedScope, settings, includeAnswers, candidateDetails]);

  const applyIframeZoom = () => {
    const doc = previewIframeRef.current?.contentDocument;
    if (doc?.documentElement) {
      doc.documentElement.style.zoom = String(previewZoom);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setSelectedScope(initialModule);
      setActiveTab('OPTIONS');
    }
  }, [isOpen, initialModule]);

  useEffect(() => {
    applyIframeZoom();
  }, [previewZoom, activeTab]);

  if (!isOpen) return null;

  const handleClose = () => {
    dismissDownloadResult();
    setActionStatus('idle');
    setActionMessage('');
    onClose();
  };

  const handleSelectAllSets = () => {
    setSelectedSetSerials(availableSets.map((e) => e.serialNumber));
  };

  const handleDeselectAllSets = () => {
    setSelectedSetSerials([]);
  };

  const toggleSetSelection = (serial: string) => {
    setSelectedSetSerials((prev) =>
      prev.includes(serial) ? prev.filter((s) => s !== serial) : [...prev, serial]
    );
  };

  const handleDownloadPdf = async () => {
    setIsProcessing(true);
    setActionStatus('busy');
    setActionMessage(
      lang === 'en'
        ? `Preparing printable A4 PDF for ${targetExamSets.length} sets...`
        : `Druckfertiges A4 PDF für ${targetExamSets.length} Sätze wird vorbereitet...`
    );
    try {
      await downloadBatchPdf(selectedScope, targetExamSets, selectedScope === 'ANSWER_KEY');
      setActionStatus('done');
      setActionMessage(
        lang === 'en'
          ? 'A4 PDF print dialogue opened!'
          : 'A4 Druckdialog & PDF-Bereitstellung geöffnet!'
      );
    } catch (e) {
      console.error(e);
      setActionStatus('error');
      setActionMessage(
        lang === 'en'
          ? 'Failed to prepare A4 print layout. Please try again.'
          : 'Fehler bei der A4-Druckvorbereitung. Bitte erneut versuchen.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadOmnibusPdf = async (kind: 'EXAM' | 'KEY') => {
    setIsProcessing(true);
    setActionStatus('busy');
    setActionMessage(
      kind === 'EXAM'
        ? lang === 'en'
          ? `Building Exam Questions PDF for ${targetExamSets.length} sets...`
          : `Erstelle Aufgaben-Gesamt-PDF für ${targetExamSets.length} Sätze...`
        : lang === 'en'
        ? `Building Official Answers PDF for ${targetExamSets.length} sets...`
        : `Erstelle Musterlösungs-Gesamt-PDF für ${targetExamSets.length} Sätze...`
    );
    try {
      if (kind === 'EXAM') {
        const examScope: ExportScope =
          selectedScope === 'ANSWER_KEY' ? 'OSD_A2_SPRECHEN' : selectedScope;
        await downloadOmnibusPdf(examScope, targetExamSets, false);
        setActionStatus('done');
        setActionMessage(
          lang === 'en'
            ? 'Exam Questions PDF downloaded (answers excluded)!'
            : 'Aufgaben-PDF erfolgreich heruntergeladen (ohne Lösungen)!'
        );
      } else {
        await downloadOmnibusPdf('ANSWER_KEY', targetExamSets, false);
        setActionStatus('done');
        setActionMessage(
          lang === 'en'
            ? 'Official Answers & Rubric PDF downloaded (separate file)!'
            : 'Musterlösungs- & Bewertungs-PDF erfolgreich heruntergeladen (getrennte Datei)!'
        );
      }
    } catch (e) {
      console.error(e);
      setActionStatus('error');
      setActionMessage(
        lang === 'en'
          ? 'Failed to build consolidated PDF. Please try again.'
          : 'Fehler bei der Gesamt-PDF-Erstellung. Bitte erneut versuchen.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadZip = async () => {
    setIsProcessing(true);
    setActionStatus('busy');
    setActionMessage(
      lang === 'en'
        ? `Generating and compressing ${targetExamSets.length} exams & solutions exclusively as PDF documents...`
        : `Generiere und komprimiere ${targetExamSets.length} Prüfungen & Musterlösungen ausschließlich als PDF-Dateien in ZIP-Archiv...`
    );
    try {
      await downloadBatchZip(selectedScope, targetExamSets, includeAnswers, (status) => {
        setActionMessage(status);
      });
      setActionStatus('done');
      setActionMessage(
        lang === 'en'
          ? 'PDF-only ZIP archive downloaded successfully!'
          : 'PDF-ZIP-Archiv erfolgreich heruntergeladen (ausschließlich PDF-Dateien)!'
      );
    } catch (e) {
      console.error(e);
      setActionStatus('error');
      setActionMessage(
        lang === 'en'
          ? 'Failed to build ZIP archive. Please try again.'
          : 'Fehler bei der ZIP-Erstellung. Bitte erneut versuchen.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadHtml = async () => {
    setIsProcessing(true);
    setActionStatus('busy');
    setActionMessage(
      lang === 'en'
        ? `Generating offline HTML omnibus for ${targetExamSets.length} sets...`
        : `Erstelle Offline-HTML für ${targetExamSets.length} Sätze...`
    );
    try {
      await downloadBatchHtml(selectedScope, targetExamSets, includeAnswers);
      setActionStatus('done');
      setActionMessage(
        lang === 'en'
          ? 'Standalone HTML omnibus downloaded!'
          : 'Offline-HTML Gesamtausgabe heruntergeladen!'
      );
    } catch (e) {
      console.error(e);
      setActionStatus('error');
      setActionMessage(
        lang === 'en'
          ? 'Failed to generate HTML omnibus. Please try again.'
          : 'Fehler bei der HTML-Erstellung. Bitte erneut versuchen.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyHtml = () => {
    const html =
      previewHtml ||
      ExamExportManager.generateBatchModuleHtml(
        targetExamSets,
        selectedScope,
        settings,
        includeAnswers,
        candidateDetails
      );
    navigator.clipboard.writeText(html);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2500);
  };

  const scopeTitle =
    selectedScope === 'OSD_A2_SPRECHEN'
      ? 'A2 ÖSD SPRECHEN EXAMS'
      : selectedScope === 'ANSWER_KEY'
      ? lang === 'en'
        ? 'Answers & Evaluation (A2)'
        : 'Antworten & Bewertung (A2)'
      : lang === 'en'
      ? `ÖSD A2 Speaking (${osdA2ExamSets.length} Sets)`
      : `Komplettheft (ÖSD A2 · ${osdA2ExamSets.length} Sätze)`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-xs overflow-y-auto">
      <div
        className={`my-auto w-full transition-all duration-200 rounded-2xl bg-white shadow-2xl dark:bg-slate-900 dark:text-white flex flex-col ${
          activeTab === 'PREVIEW'
            ? 'max-w-5xl h-[92vh]'
            : 'max-w-2xl max-h-[92vh] overflow-y-auto'
        }`}
      >
        {/* German Flag Tricolor Stripe */}
        <div className="flex h-1.5 w-full shrink-0">
          <div className="w-1/3 bg-black" />
          <div className="w-1/3 bg-red-600" />
          <div className="w-1/3 bg-amber-500" />
        </div>

        {/* Dialog Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-4 sm:p-5 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950 font-black shadow-sm">
              <Archive className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-black text-slate-950 uppercase tracking-widest">
                  STAPEL-EXPORT / BATCH
                </span>
                <h3 className="text-sm font-bold sm:text-base">
                  {lang === 'en'
                    ? `Batch Download: ${scopeTitle} Exams`
                    : `Stapel-Download: ${scopeTitle}-Prüfungen`}
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? `Download all ${targetExamSets.length} practice exam sets & official answer keys as PDF or ZIP`
                  : `Alle ${targetExamSets.length} Prüfungssätze inklusive Musterlösungen als PDF oder ZIP`}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs (Options vs Layout Preview) */}
        <div className="flex border-b border-slate-200 px-5 pt-3 dark:border-slate-800 shrink-0 bg-slate-50/50 dark:bg-slate-900/50">
          <button
            onClick={() => setActiveTab('OPTIONS')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              activeTab === 'OPTIONS'
                ? 'border-blue-900 text-blue-900 dark:border-amber-400 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'en' ? 'Download Formats & Options' : 'Download-Formate & Optionen'}</span>
          </button>
          <button
            onClick={() => setActiveTab('PREVIEW')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              activeTab === 'PREVIEW'
                ? 'border-blue-900 text-blue-900 dark:border-amber-400 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>{lang === 'en' ? 'Authentic A4 Layout Preview' : 'Amtliche A4 Vorschau'}</span>
          </button>
        </div>

        {/* Content Body */}
        {activeTab === 'OPTIONS' ? (
          <div className="p-5 space-y-5 overflow-y-auto">
            {/* 1. Module Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {lang === 'en' ? 'Select Module to Download' : 'Prüfungsmodul für Stapel-Download auswählen'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(['OSD_A2_SPRECHEN', 'FULL_BOOKLET', 'ANSWER_KEY'] as ExportScope[]).map(
                  (mod) => {
                    const isSelected = selectedScope === mod;
                    const label =
                      mod === 'OSD_A2_SPRECHEN'
                        ? `A2 ÖSD (${osdA2ExamSets.length})`
                        : mod === 'ANSWER_KEY'
                        ? lang === 'en'
                          ? 'Answers & Rubric'
                          : 'Antworten & Bewertung'
                        : lang === 'en'
                        ? `All A2 (${allExamSets.length})`
                        : `Alle A2 (${allExamSets.length})`;
                    return (
                      <button
                        key={mod}
                        onClick={() => setSelectedScope(mod)}
                        className={`rounded-xl p-2.5 text-xs font-bold text-center transition border ${
                          isSelected
                            ? 'bg-blue-900 text-white border-blue-900 shadow-md ring-2 ring-amber-400 dark:bg-blue-800'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Notification / Action Status Banner */}
            {actionMessage && (
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-xs font-semibold ${
                  actionStatus === 'error'
                    ? 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200'
                    : actionStatus === 'done'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isProcessing ? (
                    <Loader2 className="h-4 w-4 animate-spin text-amber-600 shrink-0" />
                  ) : actionStatus === 'error' ? (
                    <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                  ) : (
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                  )}
                  <span>{actionMessage}</span>
                </div>
                {!isProcessing &&
                  actionStatus === 'done' &&
                  downloadResult?.success &&
                  !downloadResult.isPrintAction &&
                  downloadResult.blobUrl && (
                    <a
                      href={downloadResult.blobUrl}
                      download={downloadResult.fileName}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800 shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'en' ? 'Save File' : 'Datei speichern'} ({downloadResult.fileSizeFormatted})
                      </span>
                    </a>
                  )}
              </div>
            )}

            {/* 2. Format Action Cards */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                {lang === 'en' ? 'Choose Export Format' : 'Export-Format wählen (PDF oder ZIP)'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* A. Two Separate DIN A4 Master PDFs (Exam Only vs Answers Only) */}
                <div className="flex flex-col justify-between rounded-xl border border-red-200 bg-red-50/50 p-4 dark:border-red-900/60 dark:bg-red-950/20">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-white">
                        <Printer className="h-4 w-4" />
                      </div>
                      <span className="font-bold text-sm text-red-950 dark:text-red-200">
                        {lang === 'en' ? '2 Separate Master PDFs' : '2 Getrennte Gesamt-PDFs'}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'en'
                        ? `Download Exam Questions and Official Answers as two completely separate DIN A4 PDF files.`
                        : `Prüfungsaufgaben und Musterlösungen werden als zwei vollständig getrennte DIN-A4-PDFs geladen.`}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-1.5">
                    <button
                      onClick={() => handleDownloadOmnibusPdf('EXAM')}
                      disabled={isProcessing || targetExamSets.length === 0}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-700 px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-red-800 disabled:opacity-50 transition"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'en'
                          ? `1. Exam PDF (${targetExamSets.length} Sets)`
                          : `1. Aufgaben PDF (${targetExamSets.length} Sätze)`}
                      </span>
                    </button>
                    <button
                      onClick={() => handleDownloadOmnibusPdf('KEY')}
                      disabled={isProcessing || targetExamSets.length === 0}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800 disabled:opacity-50 transition"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'en'
                          ? `2. Answers PDF (${targetExamSets.length} Sets)`
                          : `2. Lösungen PDF (${targetExamSets.length} Sätze)`}
                      </span>
                    </button>
                    <button
                      onClick={handleDownloadPdf}
                      disabled={isProcessing || targetExamSets.length === 0}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-[11px] font-bold text-red-800 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:bg-slate-900 dark:text-red-300 transition"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Print A4 Batch' : 'A4 Druckdialog'}</span>
                    </button>
                  </div>
                </div>

                {/* C. Complete ZIP Archive (Exclusively PDF) */}
                <div className="flex flex-col justify-between rounded-xl border border-amber-300 bg-amber-50/50 p-4 dark:border-amber-700/60 dark:bg-amber-950/20">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
                        <Archive className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-amber-950 dark:text-amber-200">
                          ZIP-Paket
                        </span>
                        <span className="text-[10px] font-black uppercase text-red-600 dark:text-red-400">
                          {lang === 'en' ? 'Exclusively PDF files' : 'Nur PDF-Dateien'}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'en'
                        ? `Contains strictly separated PDF files: 00a Exam Master PDF, 00b Answers Master PDF, plus separate folders for all ${targetExamSets.length} exam PDFs and answer PDFs.`
                        : `Enthält strikt getrennte PDF-Dateien: 00a Aufgaben-Gesamt-PDF, 00b Lösungs-Gesamt-PDF sowie getrennte Ordner für alle ${targetExamSets.length} Aufgaben- & Lösungs-PDFs.`}
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadZip}
                    disabled={isProcessing || targetExamSets.length === 0}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-black text-slate-950 shadow-xs hover:bg-amber-400 disabled:opacity-50 transition"
                  >
                    <Archive className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Download PDF ZIP' : 'ZIP (Nur PDF) laden'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Bundle Separate Teacher Solutions Toggle (for ZIP / HTML) */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAnswers}
                  onChange={(e) => setIncludeAnswers(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-900 focus:ring-blue-500"
                />
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'en'
                      ? 'Include Separate Teacher Answers PDFs inside ZIP Archive & HTML'
                      : 'Separate Lösungs-PDFs im ZIP-Archiv & HTML beifügen'}
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Exam PDFs are always answer-free; answers are always stored in separate PDF files.'
                      : 'Aufgaben-PDFs bleiben immer ohne Lösungen; Musterlösungen befinden sich stets in separaten PDF-Dateien.'}
                  </p>
                </div>
              </label>
            </div>

            {/* 4. Exam Sets Selection Checklist */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Exam Sets to Include' : 'Einzubeziehende Prüfungssätze'} (
                  {targetExamSets.length} / {availableSets.length})
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={handleSelectAllSets}
                    className="text-[11px] font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    {lang === 'en' ? 'Select All' : 'Alle auswählen'}
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">&bull;</span>
                  <button
                    onClick={handleDeselectAllSets}
                    className="text-[11px] font-semibold text-slate-500 hover:underline"
                  >
                    {lang === 'en' ? 'Clear' : 'Zurücksetzen'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto p-1">
                {availableSets.map((exam, idx) => {
                  const isChecked = selectedSetSerials.includes(exam.serialNumber);
                  return (
                    <button
                      key={exam.serialNumber}
                      onClick={() => toggleSetSelection(exam.serialNumber)}
                      className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[11px] transition border ${
                        isChecked
                          ? 'border-blue-400 bg-blue-50 font-semibold text-blue-950 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-200'
                          : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800'
                      }`}
                    >
                      <div
                        className={`h-3 w-3 rounded flex items-center justify-center shrink-0 text-[9px] ${
                          isChecked ? 'bg-blue-700 text-white' : 'border border-slate-400'
                        }`}
                      >
                        {isChecked && <Check className="h-2.5 w-2.5" />}
                      </div>
                      <span className="truncate">
                        {idx + 1}. {exam.serialNumber.replace('OSD-A2-', 'A2 ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Offline HTML Fallback */}
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span>{lang === 'en' ? 'Need an offline copy?' : 'Offline-Kopie benötigt?'}</span>
              <button
                type="button"
                onClick={handleDownloadHtml}
                disabled={isProcessing || targetExamSets.length === 0}
                className="flex items-center gap-1 font-semibold text-blue-700 hover:underline disabled:opacity-50 dark:text-blue-400"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Download Standalone HTML' : 'Gesamtausgabe als HTML'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Live A4 Preview Tab */
          <div className="flex-1 flex flex-col min-h-0 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-500">
                {lang === 'en'
                  ? `Showing high-fidelity DIN A4 rendering (${targetExamSets.length} sets):`
                  : `Amtliche DIN A4 Druckansicht (${targetExamSets.length} Sätze):`}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-0.5 rounded-lg border border-slate-300 bg-slate-50 px-1.5 py-0.5 dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
                    disabled={previewZoom <= 0.6}
                    className="rounded p-1 text-slate-600 hover:bg-slate-200 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
                    title={lang === 'en' ? 'Zoom out' : 'Verkleinern'}
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[40px] text-center font-mono text-[11px] font-bold text-slate-800 tabular-nums dark:text-amber-300">
                    {Math.round(previewZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
                    disabled={previewZoom >= 1.4}
                    className="rounded p-1 text-slate-600 hover:bg-slate-200 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
                    title={lang === 'en' ? 'Zoom in' : 'Vergrößern'}
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  {previewZoom !== 1.0 && (
                    <button
                      type="button"
                      onClick={() => setPreviewZoom(1.0)}
                      className="ml-0.5 border-l border-slate-200 pl-1.5 pr-1 text-[10px] font-bold text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                      title={lang === 'en' ? 'Reset zoom' : 'Zurücksetzen'}
                      aria-label="Reset zoom"
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  )}
                </div>

                <button
                  onClick={handleCopyHtml}
                  className="flex items-center gap-1 rounded bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 whitespace-nowrap"
                >
                  <Copy className="h-3 w-3" />
                  <span>{copiedHtml ? 'Kopiert!' : 'HTML kopieren'}</span>
                </button>
                <button
                  onClick={handleDownloadPdf}
                  className="flex items-center gap-1 rounded bg-red-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-red-800 whitespace-nowrap"
                >
                  <Printer className="h-3 w-3" />
                  <span>PDF Drucken</span>
                </button>
              </div>
            </div>

            <div className="flex-1 rounded-xl border border-slate-200 bg-slate-100 p-2 dark:border-slate-800 dark:bg-slate-950 overflow-hidden flex">
              <iframe
                ref={previewIframeRef}
                onLoad={applyIframeZoom}
                title="Batch Exam Preview"
                srcDoc={previewHtml}
                className="w-full h-full rounded border-0 bg-white shadow-inner"
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
