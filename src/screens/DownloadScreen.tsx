import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Archive,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileCode2,
  FileDown,
  Loader2,
  Printer,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { ExamActionToolbar } from '../components/ExamActionToolbar';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { getSprechenSpec } from '../data/sprechenSpec';
import { ExamExportManager } from '../services/exportManager';
import { EXAM_MODULES, ExamModuleType, ExamSet, ExportScope, isA2ExamSet } from '../types/exam';

export const DownloadScreen: React.FC = () => {
  const {
    osdExamSets,
    osdA2ExamSets,
    allExamSets,
    selectedExam,
    selectExam,
    startExam,
    setAnswerKeySerial,
    setAnswerKeyModule,
    navigateTo,
    settings,
    updateSettings,
    candidateDetails,
    downloadResult,
    dismissDownloadResult,
    downloadDirectPdf,
    downloadSolutionPdf,
    downloadPdf,
    downloadHtml,
    downloadOmnibusPdf,
    downloadBatchPdf,
    downloadBatchHtml,
    downloadBatchZip,
  } = useExam();

  const lang = settings.appLanguage;
  const previewSectionRef = useRef<HTMLDivElement | null>(null);
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);

  const selectedIsA2 = isA2ExamSet(selectedExam);
  const selectedSpec = getSprechenSpec(selectedIsA2);
  const selectedModType: ExportScope = 'OSD_A2_SPRECHEN';

  // Single Exam Studio State
  const [singleScope, setSingleScope] = useState<ExportScope>(selectedModType);
  const [showLivePreview, setShowLivePreview] = useState<boolean>(false);
  const [previewZoom, setPreviewZoom] = useState<number>(1.0);
  const [copiedHtml, setCopiedHtml] = useState<boolean>(false);
  const [singleBusy, setSingleBusy] = useState<string | null>(null);
  const [catalogBusyKey, setCatalogBusyKey] = useState<string | null>(null);
  const [catalogDialogExam, setCatalogDialogExam] = useState<ExamSet | null>(null);
  const [batchProgressText, setBatchProgressText] = useState<string>('');
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    setSingleScope((prev) => (prev === 'OSD_A2_SPRECHEN' ? prev : 'OSD_A2_SPRECHEN'));
  }, [selectedIsA2]);

  // Batch Export Studio State
  const [batchScope, setBatchScope] = useState<ExportScope>('OSD_A2_SPRECHEN');
  const [batchIncludeAnswers, setBatchIncludeAnswers] = useState<boolean>(true);

  const availableBatchSets = useMemo(() => {
    if (batchScope === 'OSD_A2_SPRECHEN') return osdA2ExamSets;
    return allExamSets;
  }, [batchScope, osdA2ExamSets, allExamSets]);

  const [selectedSetSerials, setSelectedSetSerials] = useState<string[]>(() =>
    availableBatchSets.map((s) => s.serialNumber)
  );
  const [batchBusyFormat, setBatchBusyFormat] = useState<
    null | 'ZIP' | 'OMNIBUS_EXAM' | 'OMNIBUS_KEY' | 'PRINT' | 'HTML'
  >(null);

  useEffect(() => {
    setSelectedSetSerials(availableBatchSets.map((s) => s.serialNumber));
  }, [availableBatchSets]);

  // Quick Download Catalog State
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [catalogScope, setCatalogScope] = useState<ExportScope>('FULL_BOOKLET');

  const currentExamIndex = useMemo(() => {
    const idx = allExamSets.findIndex((e) => e.serialNumber === selectedExam.serialNumber);
    return idx >= 0 ? idx : 0;
  }, [allExamSets, selectedExam.serialNumber]);

  const targetBatchSets = useMemo(
    () => availableBatchSets.filter((e) => selectedSetSerials.includes(e.serialNumber)),
    [availableBatchSets, selectedSetSerials]
  );

  const filteredCatalog = useMemo(() => {
    const baseSets = catalogScope === 'OSD_A2_SPRECHEN' ? osdA2ExamSets : allExamSets;
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return baseSets;
    return baseSets.filter(
      (e) =>
        e.serialNumber.toLowerCase().includes(q) ||
        e.title.toLowerCase().includes(q) ||
        e.theme.toLowerCase().includes(q)
    );
  }, [catalogScope, osdA2ExamSets, allExamSets, catalogSearch]);

  const previewHtml = useMemo(() => {
    if (!showLivePreview) return '';
    return ExamExportManager.generateHtmlExport(
      selectedExam,
      singleScope,
      settings,
      candidateDetails,
      singleScope === 'ANSWER_KEY'
    );
  }, [showLivePreview, selectedExam, singleScope, settings, candidateDetails]);

  const applyIframeZoom = () => {
    const doc = previewIframeRef.current?.contentDocument;
    if (doc?.documentElement) {
      doc.documentElement.style.zoom = String(previewZoom);
    }
  };

  useEffect(() => {
    applyIframeZoom();
  }, [previewZoom, showLivePreview]);

  const handleStepExam = (delta: number) => {
    if (allExamSets.length === 0) return;
    const nextIdx = (currentExamIndex + delta + allExamSets.length) % allExamSets.length;
    selectExam(allExamSets[nextIdx]);
  };

  const handleOpenPreviewFor = (exam: ExamSet, scope: ExportScope) => {
    selectExam(exam);
    setSingleScope(scope);
    setShowLivePreview(true);
    setTimeout(() => {
      previewSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleCopyPreviewHtml = () => {
    if (!previewHtml) return;
    navigator.clipboard.writeText(previewHtml);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const toggleBatchSerial = (serial: string) => {
    setSelectedSetSerials((prev) =>
      prev.includes(serial) ? prev.filter((s) => s !== serial) : [...prev, serial]
    );
  };

  const runSingleExport = async (key: string, action: () => Promise<unknown>) => {
    if (singleBusy !== null) return;
    setExportError(null);
    setSingleBusy(key);
    try {
      await action();
    } catch (err) {
      console.error('Single exam export failed', err);
      setExportError(
        lang === 'en'
          ? 'Failed to generate the exam export. Please try again.'
          : 'Fehler beim Erstellen der Prüfungsdatei. Bitte erneut versuchen.'
      );
    } finally {
      setSingleBusy(null);
    }
  };

  const runCatalogExport = async (
    exam: ExamSet,
    kind: 'PDF' | 'KEY',
    action: () => Promise<unknown>
  ) => {
    const busyKey = `${exam.serialNumber}_${kind}`;
    if (catalogBusyKey !== null) return;
    selectExam(exam);
    setExportError(null);
    setCatalogBusyKey(busyKey);
    try {
      await action();
    } catch (err) {
      console.error('Catalog exam export failed', err);
      setExportError(
        lang === 'en'
          ? `Failed to export ${exam.serialNumber}. Please try again.`
          : `Export von ${exam.serialNumber} fehlgeschlagen. Bitte erneut versuchen.`
      );
    } finally {
      setCatalogBusyKey(null);
    }
  };

  const handleBatchExport = async (
    format: 'ZIP' | 'OMNIBUS_EXAM' | 'OMNIBUS_KEY' | 'PRINT' | 'HTML'
  ) => {
    if (targetBatchSets.length === 0 || batchBusyFormat !== null) return;
    setExportError(null);
    setBatchProgressText('');
    setBatchBusyFormat(format);
    try {
      if (format === 'ZIP') {
        await downloadBatchZip(batchScope, targetBatchSets, batchIncludeAnswers, (status) => {
          setBatchProgressText(status);
        });
      } else if (format === 'OMNIBUS_EXAM') {
        const examScope: ExportScope =
          batchScope === 'ANSWER_KEY' ? 'OSD_A2_SPRECHEN' : batchScope;
        await downloadOmnibusPdf(examScope, targetBatchSets, false);
      } else if (format === 'OMNIBUS_KEY') {
        await downloadOmnibusPdf('ANSWER_KEY', targetBatchSets, false);
      } else if (format === 'PRINT') {
        await downloadBatchPdf(batchScope, targetBatchSets, batchScope === 'ANSWER_KEY');
      } else {
        await downloadBatchHtml(batchScope, targetBatchSets, batchIncludeAnswers);
      }
    } catch (err) {
      console.error('Batch export failed', err);
      setBatchErrorOrAlert(err);
    } finally {
      setBatchBusyFormat(null);
      setBatchProgressText('');
    }
  };

  const setBatchErrorOrAlert = (_err: unknown) => {
    setExportError(
      lang === 'en'
        ? 'Batch export failed while generating files. Please try again.'
        : 'Stapel-Export fehlgeschlagen. Bitte erneut versuchen.'
    );
  };

  const scopeLabelText = (scope: ExportScope) => {
    if (scope === 'OSD_A2_SPRECHEN') return 'A2 ÖSD SPRECHEN EXAMS';
    if (scope === 'ANSWER_KEY')
      return lang === 'en' ? 'Answers & Evaluation' : 'Antworten & Bewertung';
    return lang === 'en' ? 'Complete Booklet' : 'Komplettheft';
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={AppStrings.downloadTitle(lang)}
        subtitle={AppStrings.downloadSubtitle(lang)}
      />

      <main className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 space-y-6">
        {/* Page Header Summary Strip */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400 dark:bg-blue-950">
                <Download className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                    {lang === 'en'
                      ? 'Official A2 Exam & Solution Downloads'
                      : 'Amtlicher A2 Prüfungs- & Lösungs-Download'}
                  </h2>
                  <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                    DIN A4
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
                  {lang === 'en'
                    ? `Direct vector PDF files, PDF-only batch ZIP archives, A4 print sheets, and standalone HTML sheets for ÖSD A2 Sprechen.`
                    : `Direkte PDF-Dateien, reine PDF-ZIP-Archive, A4-Druckbögen und Offline-HTML-Bögen für ÖSD A2 Sprechen.`}
                </p>
              </div>
            </div>

            {/* Compact Numeric Metrics */}
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2.5 text-center dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/60 shrink-0">
              <div className="px-3">
                <span className="block font-mono text-base font-black tabular-nums text-slate-900 dark:text-white">
                  {allExamSets.length}
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Exam Sets' : 'Sätze'}
                </span>
              </div>
              <div className="px-3">
                <span className="block font-mono text-base font-black tabular-nums text-blue-900 dark:text-blue-400">
                  3
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Formats' : 'Formate'}
                </span>
              </div>
              <div className="px-3">
                <span className="block font-mono text-base font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                  {settings.a4MarginMm}mm
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Margin' : 'Rand'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Error Banner */}
        {exportError && (
          <section
            role="alert"
            className="flex items-center justify-between gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
              <span>{exportError}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="rounded-lg p-1 hover:bg-red-100 dark:hover:bg-red-900/40"
              aria-label={AppStrings.close(lang)}
            >
              <X className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* Active Download Feedback Banner */}
        {downloadResult && downloadResult.success && (
          <section
            aria-live="polite"
            className="flex flex-col gap-3 rounded-2xl border border-emerald-300 bg-emerald-50/80 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  {lang === 'en' ? 'Export Ready' : 'Export bereitgestellt'}
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 dark:text-white break-all">
                  {downloadResult.fileName}
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {downloadResult.savedPathDescription} &bull;{' '}
                  <span className="font-mono tabular-nums">{downloadResult.fileSizeFormatted}</span>{' '}
                  &bull; {downloadResult.mimeType}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {!downloadResult.isPrintAction && downloadResult.blobUrl && (
                <a
                  href={downloadResult.blobUrl}
                  download={downloadResult.fileName}
                  className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Save File' : 'Datei speichern'}</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => handleOpenPreviewFor(selectedExam, singleScope)}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-blue-700 dark:hover:bg-blue-600"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'A4 Preview' : 'A4 Vorschau'}</span>
              </button>
              <button
                type="button"
                onClick={dismissDownloadResult}
                className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                aria-label={AppStrings.close(lang)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* Primary 2-Column Export Studio */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Single Exam & Document Studio */}
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === 'en' ? 'Single Exam Export Studio' : 'Einzelprüfung Export-Studio'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Choose an exam set, module scope, and output format'
                      : 'Prüfungssatz, Modulumfang und Dateiformat wählen'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLivePreview((prev) => !prev)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    showLivePreview
                      ? 'border-blue-700 bg-blue-900 text-white dark:bg-blue-700'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {showLivePreview ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {showLivePreview
                      ? lang === 'en'
                        ? 'Hide Preview'
                        : 'Vorschau ausblenden'
                      : lang === 'en'
                      ? 'A4 Preview'
                      : 'A4 Vorschau'}
                  </span>
                </button>
              </div>

              {/* Exam Set Dropdown + Stepper */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Selected Exam Set' : 'Ausgewählter Prüfungssatz'}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStepExam(-1)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    aria-label="Previous exam set"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <select
                    value={selectedExam.serialNumber}
                    onChange={(e) => {
                      const found = allExamSets.find((item) => item.serialNumber === e.target.value);
                      if (found) selectExam(found);
                    }}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:outline-hidden dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <optgroup label={`A2 ÖSD Sprechen (${osdA2ExamSets.length})`}>
                      {osdA2ExamSets.map((exam, idx) => (
                        <option key={exam.serialNumber} value={exam.serialNumber}>
                          {`${idx + 1}. ${exam.serialNumber} — ${exam.title}`}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleStepExam(1)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    aria-label="Next exam set"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'en' ? 'Topic: ' : 'Thema: '}
                  </span>
                  {selectedExam.theme}
                </p>
              </div>

              {/* Scope Selector */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Document Scope' : 'Prüfungsumfang'}
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(['FULL_BOOKLET', selectedModType] as ExportScope[]).map((scopeOption) => {
                    const isActive = singleScope === scopeOption;
                    const title =
                      scopeOption === 'FULL_BOOKLET'
                        ? lang === 'en'
                          ? 'Full Booklet'
                          : 'Komplettheft'
                        : 'A2 ÖSD SPRECHEN EXAMS';
                    const modKey: ExamModuleType = 'OSD_A2_SPRECHEN';
                    const meta =
                      scopeOption === 'FULL_BOOKLET'
                        ? `ca. 10 Min. • Aufgabe 1–${selectedExam.sprechenTeile.length}`
                        : `${EXAM_MODULES[modKey].defaultDurationMinutes} Min. • ${EXAM_MODULES[modKey].maxPoints} P.`;
                    return (
                      <button
                        key={scopeOption}
                        type="button"
                        onClick={() => setSingleScope(scopeOption)}
                        className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition ${
                          isActive
                            ? 'border-blue-900 bg-blue-900 text-white shadow-xs dark:border-blue-500 dark:bg-blue-800'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                        }`}
                      >
                        <span className="text-xs font-bold">{title}</span>
                        <span
                          className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                            isActive ? 'text-amber-300' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {meta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Two Separate PDFs Notice + A4 Margin */}
              <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-900/60 dark:bg-blue-950/20 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <span className="block text-xs font-bold text-slate-900 dark:text-white">
                    {lang === 'en'
                      ? 'Separate PDF Files: Exam Paper & Official Answers'
                      : 'Getrennte PDF-Dateien: Aufgabenbogen & Musterlösungen'}
                  </span>
                  <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? `Exam PDF stays student-only (no answers); solutions & ${selectedSpec.timing.totalPoints}-pt rubric download separately below.`
                      : `Das Prüfungs-PDF bleibt ohne Antworten; Lösungen & ${selectedSpec.timing.totalPoints}-P.-Schema unten separat laden.`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={singleBusy !== null}
                    onClick={() =>
                      runSingleExport('SINGLE_BOTH', async () => {
                        const examOnlyScope =
                          singleScope === 'ANSWER_KEY' ? 'OSD_A2_SPRECHEN' : singleScope;
                        await downloadDirectPdf(selectedExam, examOnlyScope, false);
                        await new Promise((resolve) => setTimeout(resolve, 260));
                        await downloadSolutionPdf(selectedExam, examOnlyScope);
                      })
                    }
                    className="flex items-center gap-1.5 rounded-lg bg-blue-900 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
                  >
                    {singleBusy === 'SINGLE_BOTH' ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Download className="h-3 w-3" />
                    )}
                    <span>{lang === 'en' ? 'Both PDFs (2 Files)' : 'Beide PDFs (2 Dateien)'}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                      {lang === 'en' ? 'Margin:' : 'Rand:'}
                    </span>
                    {[10, 15, 20].map((mm) => (
                      <button
                        key={mm}
                        type="button"
                        onClick={() => updateSettings({ a4MarginMm: mm })}
                        className={`rounded-lg px-2 py-1 font-mono text-[11px] font-bold tabular-nums transition ${
                          settings.a4MarginMm === mm
                            ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                            : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {mm}mm
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct One-Click Exam Paper Export Buttons (Questions Only) */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  disabled={singleBusy !== null}
                  onClick={() => {
                    const examOnlyScope =
                      singleScope === 'ANSWER_KEY' ? 'OSD_A2_SPRECHEN' : singleScope;
                    runSingleExport('SINGLE_PDF', () =>
                      downloadDirectPdf(selectedExam, examOnlyScope, false)
                    );
                  }}
                  className="flex items-center justify-between rounded-xl bg-red-700 px-4 py-3 text-left text-white shadow-xs transition hover:bg-red-800 disabled:opacity-60"
                >
                  <div className="flex items-center gap-3">
                    {singleBusy === 'SINGLE_PDF' ? (
                      <Loader2 className="h-5 w-5 animate-spin shrink-0" />
                    ) : (
                      <FileDown className="h-5 w-5 shrink-0" />
                    )}
                    <div>
                      <span className="block text-xs font-extrabold">
                        {lang === 'en' ? '1. Exam PDF (Questions)' : '1. Prüfungsbogen PDF'}
                      </span>
                      <span className="block text-[11px] text-red-100">
                        {lang === 'en'
                          ? 'Clean exam booklet (no answers)'
                          : 'Reiner Aufgabenbogen (ohne Lösungen)'}
                      </span>
                    </div>
                  </div>
                  <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                    .PDF
                  </span>
                </button>

                <button
                  type="button"
                  disabled={singleBusy !== null}
                  onClick={() => {
                    const examOnlyScope =
                      singleScope === 'ANSWER_KEY' ? 'OSD_A2_SPRECHEN' : singleScope;
                    runSingleExport('SINGLE_PRINT', () =>
                      downloadPdf(selectedExam, examOnlyScope, false)
                    );
                  }}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-slate-900 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700/80"
                >
                  <div className="flex items-center gap-3">
                    {singleBusy === 'SINGLE_PRINT' ? (
                      <Loader2 className="h-5 w-5 animate-spin shrink-0 text-slate-700 dark:text-slate-300" />
                    ) : (
                      <Printer className="h-5 w-5 shrink-0 text-slate-700 dark:text-slate-300" />
                    )}
                    <div>
                      <span className="block text-xs font-extrabold">
                        {lang === 'en' ? 'Print / Save A4 Sheet' : 'A4 Aufgabenbogen drucken'}
                      </span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'en' ? 'Browser A4 exam layout' : 'Amtliches A4-Drucklayout'}
                      </span>
                    </div>
                  </div>
                  <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                    PRINT
                  </span>
                </button>

                <button
                  type="button"
                  disabled={singleBusy !== null}
                  onClick={() => {
                    const examOnlyScope =
                      singleScope === 'ANSWER_KEY' ? 'OSD_A2_SPRECHEN' : singleScope;
                    runSingleExport('SINGLE_HTML', () =>
                      downloadHtml(selectedExam, examOnlyScope, false)
                    );
                  }}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-slate-900 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700/80"
                >
                  <div className="flex items-center gap-3">
                    {singleBusy === 'SINGLE_HTML' ? (
                      <Loader2 className="h-5 w-5 animate-spin shrink-0 text-emerald-700 dark:text-emerald-400" />
                    ) : (
                      <FileCode2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    )}
                    <div>
                      <span className="block text-xs font-extrabold">
                        {lang === 'en' ? 'Offline HTML Exam' : 'Offline HTML-Aufgaben'}
                      </span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'en' ? 'Standalone exam file' : 'Eigenständige HTML-Kopie'}
                      </span>
                    </div>
                  </div>
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    .HTML
                  </span>
                </button>
              </div>

              {/* Dedicated Document Download Section: Answers & Official Evaluation Rubrics (Separate PDF File) */}
              <div className="rounded-2xl border-2 border-emerald-600/30 bg-emerald-50/50 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/20 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white shrink-0">
                      <FileCheck2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-950 dark:text-emerald-200">
                        {lang === 'en'
                          ? '2. Answers & Evaluation PDF (Separate File)'
                          : '2. Antworten, Lösungsschlüssel & Bewertung (Getrennte Datei)'}
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {lang === 'en'
                          ? `Separate PDF file with model dialogues, English translations & BEWERTUNG SPRECHEN (${selectedSpec.timing.totalPoints} pt)`
                          : `Eigenständige PDF-Datei mit Musterdialogen, Übersetzungen & BEWERTUNG SPRECHEN (${selectedSpec.timing.totalPoints} P.)`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenPreviewFor(selectedExam, 'ANSWER_KEY')}
                    className="flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                  >
                    <Eye className="h-3 w-3" />
                    <span>{lang === 'en' ? 'Preview Answers' : 'Vorschau'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <button
                    type="button"
                    disabled={singleBusy !== null}
                    onClick={() =>
                      runSingleExport('SOL_PDF', () => downloadSolutionPdf(selectedExam, singleScope))
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800 disabled:opacity-60"
                  >
                    {singleBusy === 'SOL_PDF' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                    ) : (
                      <FileDown className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{lang === 'en' ? 'Answers PDF' : 'Lösung PDF'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={singleBusy !== null}
                    onClick={() =>
                      runSingleExport('SOL_PRINT', () => downloadPdf(selectedExam, 'ANSWER_KEY', false))
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
                  >
                    {singleBusy === 'SOL_PRINT' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                    ) : (
                      <Printer className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{lang === 'en' ? 'Print' : 'Drucken'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={singleBusy !== null}
                    onClick={() =>
                      runSingleExport('SOL_HTML', () => downloadHtml(selectedExam, 'ANSWER_KEY', false))
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
                  >
                    {singleBusy === 'SOL_HTML' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                    ) : (
                      <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>HTML</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT: Batch Export Studio */}
          <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
                    <Archive className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {lang === 'en' ? 'A2 Batch Packages' : 'Stapel-Export (A2)'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'en'
                        ? `${targetBatchSets.length} of ${availableBatchSets.length} sets selected`
                        : `${targetBatchSets.length} von ${availableBatchSets.length} Sätzen gewählt`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Batch Module Scope */}
              <div className="grid grid-cols-3 gap-1.5">
                {(['OSD_A2_SPRECHEN', 'FULL_BOOKLET', 'ANSWER_KEY'] as ExportScope[]).map((mod) => {
                  const active = batchScope === mod;
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => setBatchScope(mod)}
                      className={`rounded-lg py-2 px-1 text-xs font-bold transition ${
                        active
                          ? 'bg-slate-900 text-amber-400 dark:bg-blue-800 dark:text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {mod === 'FULL_BOOKLET'
                        ? lang === 'en'
                          ? `All (${allExamSets.length})`
                          : `Alle (${allExamSets.length})`
                        : mod === 'OSD_A2_SPRECHEN'
                        ? `A2 (${osdA2ExamSets.length})`
                        : lang === 'en'
                        ? 'Answers'
                        : 'Antworten'}
                    </button>
                  );
                })}
              </div>

              {/* Include Separate Teacher Solutions Toggle */}
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/40">
                <input
                  type="checkbox"
                  checked={batchIncludeAnswers}
                  onChange={(e) => setBatchIncludeAnswers(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-900 focus:ring-blue-600"
                />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'en'
                    ? 'Bundle separate Teacher Answer Keys & Rubric Appendix (question sheets stay answer-free)'
                    : 'Separate Lösungs-PDFs / Lehrkräftebogen beifügen (Aufgabenbögen bleiben ohne Lösungen)'}
                </span>
              </label>

              {/* Set Selector Shortcuts & Compact Grid */}
              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Sets Selection' : 'Satzauswahl'}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setSelectedSetSerials(availableBatchSets.map((s) => s.serialNumber))}
                      className="text-blue-700 hover:underline dark:text-blue-400"
                    >
                      {lang === 'en' ? `All ${availableBatchSets.length}` : `Alle ${availableBatchSets.length}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedSetSerials([])}
                      className="text-slate-400 hover:underline"
                    >
                      {lang === 'en' ? 'Clear' : 'Keine'}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 max-h-32 overflow-y-auto">
                  {availableBatchSets.map((exam) => {
                    const checked = selectedSetSerials.includes(exam.serialNumber);
                    return (
                      <button
                        key={exam.serialNumber}
                        type="button"
                        onClick={() => toggleBatchSerial(exam.serialNumber)}
                        title={exam.title}
                        className={`flex items-center justify-center gap-1 rounded-md border py-1.5 px-1 font-mono text-[11px] font-bold tabular-nums transition ${
                          checked
                            ? 'border-blue-600 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                            : 'border-slate-200 bg-white text-slate-400 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 text-blue-700 dark:text-blue-400" />}
                        <span className="truncate">
                          {exam.serialNumber.replace('OSD-A2-', 'A2-')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Batch Action Buttons */}
              <div className="space-y-2">
                <button
                  type="button"
                  disabled={targetBatchSets.length === 0 || batchBusyFormat !== null}
                  onClick={() => handleBatchExport('ZIP')}
                  className="flex w-full items-center justify-between rounded-xl bg-amber-500 px-4 py-3 text-slate-950 shadow-xs transition hover:bg-amber-400 disabled:opacity-50"
                >
                  <div className="flex items-center gap-2.5 text-left">
                    {batchBusyFormat === 'ZIP' ? (
                      <Loader2 className="h-5 w-5 animate-spin shrink-0" />
                    ) : (
                      <Archive className="h-5 w-5 shrink-0" />
                    )}
                    <div>
                      <span className="block text-xs font-black">
                        {lang === 'en'
                          ? `Download PDF-Only ZIP (${targetBatchSets.length} Sets)`
                          : `ZIP-Archiv (Nur PDF, ${targetBatchSets.length} Sätze)`}
                      </span>
                      <span className="block text-[11px] font-medium text-slate-900/80">
                        {batchBusyFormat === 'ZIP' && batchProgressText
                          ? batchProgressText
                          : lang === 'en'
                          ? 'Master Omnibus + Individual Exam & Solution PDFs'
                          : 'Gesamtausgabe + Einzel-PDFs & Lösungs-PDFs'}
                      </span>
                    </div>
                  </div>
                  <span className="rounded bg-slate-950/15 px-1.5 py-0.5 font-mono text-[10px] font-black">
                    .ZIP
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={targetBatchSets.length === 0 || batchBusyFormat !== null}
                    onClick={() => handleBatchExport('OMNIBUS_EXAM')}
                    className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-red-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-red-800 disabled:opacity-50"
                  >
                    {batchBusyFormat === 'OMNIBUS_EXAM' ? (
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                    ) : (
                      <FileDown className="h-4 w-4 shrink-0" />
                    )}
                    <span>{lang === 'en' ? 'Exam PDF (All)' : 'Aufgaben PDF'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={targetBatchSets.length === 0 || batchBusyFormat !== null}
                    onClick={() => handleBatchExport('OMNIBUS_KEY')}
                    className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                  >
                    {batchBusyFormat === 'OMNIBUS_KEY' ? (
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                    ) : (
                      <FileCheck2 className="h-4 w-4 shrink-0" />
                    )}
                    <span>{lang === 'en' ? 'Answers PDF (All)' : 'Lösungen PDF'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={targetBatchSets.length === 0 || batchBusyFormat !== null}
                    onClick={() => handleBatchExport('PRINT')}
                    className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {batchBusyFormat === 'PRINT' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                    ) : (
                      <Printer className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{lang === 'en' ? 'A4 Print Batch' : 'A4 Stapeldruck'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={targetBatchSets.length === 0 || batchBusyFormat !== null}
                    onClick={() => handleBatchExport('HTML')}
                    className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {batchBusyFormat === 'HTML' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                    ) : (
                      <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{lang === 'en' ? 'Batch HTML' : 'Gesamt-HTML'}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Embedded A4 Live Preview Section */}
        {showLivePreview && (
          <section
            ref={previewSectionRef}
            className="rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Authentic DIN A4 Preview' : 'Amtliche DIN A4 Vorschau'} —{' '}
                  <span className="font-mono">{selectedExam.serialNumber}</span> (
                  {scopeLabelText(singleScope)})
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {selectedExam.title}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {/* Zoom Controls */}
                <div className="flex items-center gap-0.5 rounded-lg border border-slate-300 bg-white px-1.5 py-0.5 dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
                    disabled={previewZoom <= 0.6}
                    className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
                    title={lang === 'en' ? 'Zoom out' : 'Verkleinern'}
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[42px] text-center font-mono text-[11px] font-bold text-slate-800 tabular-nums dark:text-amber-300">
                    {Math.round(previewZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
                    disabled={previewZoom >= 1.4}
                    className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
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
                  type="button"
                  onClick={handleCopyPreviewHtml}
                  className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copiedHtml ? (lang === 'en' ? 'Copied' : 'Kopiert') : 'HTML'}</span>
                </button>
                <button
                  type="button"
                  disabled={singleBusy !== null}
                  onClick={() =>
                    runSingleExport('PREVIEW_PDF', () =>
                      singleScope === 'ANSWER_KEY'
                        ? downloadSolutionPdf(selectedExam, 'OSD_A2_SPRECHEN')
                        : downloadDirectPdf(selectedExam, singleScope, false)
                    )
                  }
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60 ${
                    singleScope === 'ANSWER_KEY'
                      ? 'bg-emerald-700 hover:bg-emerald-800'
                      : 'bg-red-700 hover:bg-red-800'
                  }`}
                >
                  {singleBusy === 'PREVIEW_PDF' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileDown className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {singleScope === 'ANSWER_KEY'
                      ? lang === 'en'
                        ? 'Answers PDF'
                        : 'Lösung PDF'
                      : lang === 'en'
                      ? 'Exam PDF'
                      : 'Aufgaben PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowLivePreview(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                  aria-label={AppStrings.close(lang)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="h-[640px] w-full bg-slate-200 p-3 sm:p-5 dark:bg-slate-950">
              <iframe
                ref={previewIframeRef}
                onLoad={applyIframeZoom}
                title="Authentic A4 Document Preview"
                srcDoc={previewHtml}
                className="mx-auto h-full w-full max-w-[850px] rounded border border-slate-300 bg-white shadow-lg"
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </section>
        )}

        {/* Quick Download Catalog for All Exam Sets */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {lang === 'en'
                  ? `All ${allExamSets.length} A2 Exam Sets & Solutions — Quick Direct Downloads`
                  : `Alle ${allExamSets.length} A2 Prüfungssätze & Lösungen — Direkt-Downloads`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? 'Every set provides two separate PDF downloads: Exam PDF (questions only) and Answers PDF (solutions & rubric).'
                  : 'Jeder Satz bietet zwei getrennte PDF-Downloads: Aufgaben-PDF (ohne Antworten) und Lösungs-PDF.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Catalog Scope Filter */}
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800">
                {(['FULL_BOOKLET', 'OSD_A2_SPRECHEN', 'ANSWER_KEY'] as ExportScope[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setCatalogScope(sc)}
                    className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      catalogScope === sc
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-900 dark:text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {sc === 'FULL_BOOKLET'
                      ? lang === 'en'
                        ? `All (${allExamSets.length})`
                        : `Alle (${allExamSets.length})`
                      : sc === 'OSD_A2_SPRECHEN'
                      ? `A2 (${osdA2ExamSets.length})`
                      : lang === 'en'
                      ? 'Answers'
                      : 'Antworten'}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative min-w-[210px]">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder={AppStrings.searchPlaceholder(lang)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredCatalog.map((exam) => {
              const isSelected = selectedExam.serialNumber === exam.serialNumber;
              const examIsA2 = isA2ExamSet(exam);
              return (
                <div
                  key={exam.serialNumber}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/40 dark:border-blue-600 dark:bg-blue-950/20'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-blue-900 dark:text-amber-400">
                        {exam.serialNumber}
                      </span>
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                        {catalogScope === 'ANSWER_KEY'
                          ? 'Lösungen & Bewertung'
                          : 'A2 ÖSD Sprechen'}
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                      {exam.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 min-h-[2rem]">
                      {exam.theme}
                    </p>
                  </div>

                  <ExamActionToolbar
                    exam={exam}
                    lang={lang}
                    busyKey={catalogBusyKey}
                    onStartExam={() => {
                      const mod: ExamModuleType = 'OSD_A2_SPRECHEN';
                      startExam(exam, mod);
                    }}
                    onViewSolutions={() => {
                      const mod: ExamModuleType = 'OSD_A2_SPRECHEN';
                      setAnswerKeySerial(exam.serialNumber);
                      setAnswerKeyModule(mod);
                      navigateTo('ANSWER_KEY');
                    }}
                    onOpenEditor={() => {
                      selectExam(exam);
                      navigateTo('EXAM_EDITOR');
                    }}
                    onDownloadPdf={() =>
                      runCatalogExport(exam, 'PDF', () =>
                        downloadDirectPdf(exam, 'OSD_A2_SPRECHEN', false)
                      )
                    }
                    onDownloadAnswersPdf={() =>
                      runCatalogExport(exam, 'KEY', () =>
                        downloadSolutionPdf(exam, 'OSD_A2_SPRECHEN')
                      )
                    }
                    onOpenPreview={() => {
                      const targetScope: ExportScope =
                        catalogScope === 'ANSWER_KEY' ? 'ANSWER_KEY' : 'OSD_A2_SPRECHEN';
                      handleOpenPreviewFor(exam, targetScope);
                    }}
                    onOpenBooklet={() => {
                      selectExam(exam);
                      setCatalogDialogExam(exam);
                    }}
                  />
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {catalogDialogExam && (
        <DownloadExamDialog
          examSet={catalogDialogExam}
          initialScope="FULL_BOOKLET"
          initialTab="OPTIONS"
          isOpen={!!catalogDialogExam}
          onClose={() => setCatalogDialogExam(null)}
        />
      )}
    </div>
  );
};
