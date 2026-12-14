import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  Archive,
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  FileDown,
  LayoutGrid,
  List,
  Loader2,
  MessageSquare,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { ExamActionToolbar } from '../components/ExamActionToolbar';
import { A2PlanningBoardVisual } from '../components/A2PlanningBoardVisual';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { EXAM_MODULES, ExamModuleType, ExamSet, ExportScope } from '../types/exam';

export const HomeScreen: React.FC = () => {
  const {
    osdA2ExamSets,
    selectedModule,
    startExam,
    selectExam,
    setAnswerKeySerial,
    setAnswerKeyModule,
    navigateTo,
    attempts,
    settings,
    downloadDirectPdf,
    downloadSolutionPdf,
    downloadOmnibusPdf,
    downloadBatchZip,
    downloadResult,
    dismissDownloadResult,
  } = useExam();
  const lang = settings.appLanguage;
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadModalExam, setDownloadModalExam] = useState<ExamSet | null>(null);
  const [batchModalModule, setBatchModalModule] = useState<ExamModuleType | 'FULL_BOOKLET' | null>(null);
  const [dialogInitialScope, setDialogInitialScope] = useState<ExportScope>('OSD_A2_SPRECHEN');
  const [dialogInitialTab, setDialogInitialTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [batchBusy, setBatchBusy] = useState<null | 'OMNIBUS_EXAM' | 'OMNIBUS_KEY' | 'ZIP'>(null);
  const [batchProgressText, setBatchProgressText] = useState<string>('');
  const [batchError, setBatchError] = useState<string | null>(null);
  const [cardBusyKey, setCardBusyKey] = useState<string | null>(null);

  const activeSets = osdA2ExamSets;
  const modInfo = EXAM_MODULES.OSD_A2_SPRECHEN;

  const handleHomeBatch = async (kind: 'OMNIBUS_EXAM' | 'OMNIBUS_KEY' | 'ZIP') => {
    if (activeSets.length === 0 || batchBusy !== null) return;
    setBatchError(null);
    setBatchProgressText('');
    setBatchBusy(kind);
    try {
      if (kind === 'OMNIBUS_EXAM') {
        await downloadOmnibusPdf('OSD_A2_SPRECHEN', activeSets, false);
      } else if (kind === 'OMNIBUS_KEY') {
        await downloadOmnibusPdf('ANSWER_KEY', activeSets, false);
      } else {
        await downloadBatchZip('OSD_A2_SPRECHEN', activeSets, true, (status) => {
          setBatchProgressText(status);
        });
      }
    } catch (err) {
      console.error('Home batch export failed', err);
      setBatchError(
        lang === 'en'
          ? 'Batch export failed while building the files. Please try again.'
          : 'Stapel-Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setBatchBusy(null);
      setBatchProgressText('');
    }
  };

  const handleQuickCardExport = async (exam: ExamSet, kind: 'PDF' | 'KEY') => {
    const busyKey = `${exam.serialNumber}_${kind}`;
    if (cardBusyKey !== null) return;
    setBatchError(null);
    setCardBusyKey(busyKey);
    try {
      if (kind === 'PDF') {
        await downloadDirectPdf(exam, 'OSD_A2_SPRECHEN', false);
      } else {
        await downloadSolutionPdf(exam, 'OSD_A2_SPRECHEN');
      }
    } catch (err) {
      console.error('Quick export failed', err);
      setBatchError(
        lang === 'en'
          ? `Failed to export ${exam.serialNumber}. Please try again.`
          : `Export von ${exam.serialNumber} fehlgeschlagen. Bitte erneut versuchen.`
      );
    } finally {
      setCardBusyKey(null);
    }
  };

  const filteredSets = useMemo(() => {
    if (!searchQuery.trim()) return activeSets;
    const q = searchQuery.toLowerCase();
    return activeSets.filter(
      (set) =>
        set.title.toLowerCase().includes(q) ||
        set.serialNumber.toLowerCase().includes(q) ||
        set.theme.toLowerCase().includes(q)
    );
  }, [activeSets, searchQuery]);

  const completedCount = attempts.length;
  const avgScore =
    completedCount > 0
      ? Math.round(
          attempts.reduce((acc, curr) => acc + curr.percentage, 0) / completedCount
        )
      : 0;

  const handleOpenDownload = (
    exam: ExamSet,
    scope: ExportScope = 'OSD_A2_SPRECHEN',
    tab: 'OPTIONS' | 'PREVIEW' = 'OPTIONS'
  ) => {
    setDialogInitialScope(scope);
    setDialogInitialTab(tab);
    setDownloadModalExam(exam);
  };

  const activeCount = activeSets.length;

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar />
      <main className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        {/* Official ÖSD A2 Hero Header */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 sm:p-7 text-white shadow-xl border border-blue-900/50">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                ÖSD Zertifikat A2 &middot; Modul Sprechen &middot; {activeCount} {lang === 'en' ? 'Practice Sets' : 'Prüfungssätze'}
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl text-white">
                {AppStrings.heroTitle(lang)}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {AppStrings.heroDescription(lang)}
              </p>

              {/* Quick action bar */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => navigateTo('OSD_SPRECHEN')}
                  className="flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 shadow-md transition hover:bg-amber-300"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>
                    {lang === 'en'
                      ? `Browse All ${activeCount} A2 Sets`
                      : `Alle ${activeCount} A2-Sätze ansehen`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => navigateTo('FORMAT_REPLICATION')}
                  className="flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-3.5 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/30"
                >
                  <Sparkles className="h-4 w-4 text-emerald-300" />
                  <span>{lang === 'en' ? 'AI Exam Generator' : 'KI-Prüfungsgenerator'}</span>
                </button>
                <button
                  onClick={() => setBatchModalModule(selectedModule)}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-bold text-slate-100 transition hover:bg-slate-700"
                >
                  <Archive className="h-4 w-4 text-amber-400" />
                  <span>{lang === 'en' ? 'Batch Export' : 'Stapel-Export'}</span>
                </button>
                {activeSets[0] && (
                  <button
                    onClick={() => handleOpenDownload(activeSets[0], 'OSD_A2_SPRECHEN', 'PREVIEW')}
                    className="flex items-center gap-2 rounded-xl border border-blue-700/70 bg-blue-900/70 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
                  >
                    <Eye className="h-4 w-4 text-amber-300" />
                    <span>{lang === 'en' ? 'A4 Layout Preview' : 'A4-Layout-Vorschau'}</span>
                  </button>
                )}
                <button
                  onClick={() => navigateTo('ANSWER_KEY')}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>{AppStrings.officialSolutionsTitle(lang)}</span>
                </button>
              </div>
            </div>

            {/* Clean Typographic Exam Spec Summary */}
            <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-center backdrop-blur-xs shrink-0">
              <div>
                <span className="block text-xl font-black text-amber-400 tabular-nums">{activeCount}</span>
                <span className="text-[11px] font-medium text-slate-300">
                  {lang === 'en' ? 'A2 Sets' : 'A2-Sätze'}
                </span>
              </div>
              <div className="border-x border-white/10 px-3">
                <span className="block text-xl font-black text-white tabular-nums">10+10m</span>
                <span className="text-[11px] font-medium text-slate-300">
                  {lang === 'en' ? 'Prep + Exam' : 'Vorber. + Prüfg.'}
                </span>
              </div>
              <div>
                <span className="block text-xl font-black text-emerald-400 tabular-nums">20 P.</span>
                <span className="text-[11px] font-medium text-slate-300">
                  {lang === 'en' ? 'Pass ≥ 12' : 'Ab 12 Pkt.'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Batch Download Banner */}
        <section className="mt-4 rounded-2xl border border-amber-300/80 bg-gradient-to-r from-amber-50 via-white to-blue-50/70 p-4 sm:p-5 shadow-xs dark:border-amber-500/40 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                {lang === 'en' ? 'COMPLETE BOOKLET EXPORT' : 'GESAMTAUSGABE ALLER SÄTZE'}
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-slate-950 dark:text-white sm:text-base">
                {lang === 'en'
                  ? `Export All ${activeCount} A2 ÖSD Sprechen Sets & Illustrated Boards`
                  : `Alle ${activeCount} ÖSD-A2-Sprechen-Sätze & Planungsraster exportieren`}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 max-w-2xl">
                {lang === 'en'
                  ? 'Exam question sheets and bilingual model solutions are exported in two separate PDF files (or bundled separately in ZIP).'
                  : 'Aufgabenbögen und zweisprachige Musterlösungen werden in zwei getrennten PDF-Dateien exportiert (oder separat im ZIP-Archiv gebündelt).'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeSets.length === 0 || batchBusy !== null}
                onClick={() => handleHomeBatch('OMNIBUS_EXAM')}
                className="flex items-center gap-1.5 rounded-xl bg-red-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-red-800 disabled:opacity-50 transition"
              >
                {batchBusy === 'OMNIBUS_EXAM' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <FileDown className="h-3.5 w-3.5" />
                )}
                <span>{lang === 'en' ? `Exam PDF (${activeCount})` : `Aufgaben PDF (${activeCount})`}</span>
              </button>

              <button
                type="button"
                disabled={activeSets.length === 0 || batchBusy !== null}
                onClick={() => handleHomeBatch('OMNIBUS_KEY')}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800 disabled:opacity-50 transition"
              >
                {batchBusy === 'OMNIBUS_KEY' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                <span>{lang === 'en' ? `Answers PDF (${activeCount})` : `Lösungen PDF (${activeCount})`}</span>
              </button>

              <button
                type="button"
                disabled={activeSets.length === 0 || batchBusy !== null}
                onClick={() => handleHomeBatch('ZIP')}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-slate-950 shadow-xs hover:bg-amber-400 disabled:opacity-50 transition"
              >
                {batchBusy === 'ZIP' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Archive className="h-3.5 w-3.5" />
                )}
                <span>{lang === 'en' ? 'ZIP (2 PDF Sets)' : 'ZIP (PDF-Paket)'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('DOWNLOAD')}
                className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
              >
                <Download className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span>{lang === 'en' ? 'Download Center' : 'Export-Zentrum'}</span>
              </button>
            </div>
          </div>

          {batchBusy === 'ZIP' && batchProgressText && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50/90 px-3 py-2 text-xs font-semibold text-amber-950 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200">
              <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0 text-amber-600" />
              <span>{batchProgressText}</span>
            </div>
          )}

          {batchError && (
            <div
              role="alert"
              className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{batchError}</span>
              </div>
              <button
                type="button"
                onClick={() => setBatchError(null)}
                className="rounded p-1 hover:bg-red-100 dark:hover:bg-red-900/50"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {downloadResult && downloadResult.success && !downloadModalExam && !batchModalModule && (
            <div
              aria-live="polite"
              className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50/90 px-3.5 py-2.5 text-xs dark:border-emerald-800 dark:bg-emerald-950/40"
            >
              <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="font-bold">{downloadResult.fileName}</span>
                <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  ({downloadResult.fileSizeFormatted})
                </span>
              </div>
              <div className="flex items-center gap-2">
                {!downloadResult.isPrintAction && downloadResult.blobUrl && (
                  <a
                    href={downloadResult.blobUrl}
                    download={downloadResult.fileName}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Save File' : 'Datei speichern'}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={dismissDownloadResult}
                  className="rounded p-1 text-slate-500 hover:bg-emerald-100 dark:text-slate-300 dark:hover:bg-emerald-900/40"
                  aria-label={AppStrings.close(lang)}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Quick Stats Bar */}
        <section className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-center">
            <span className="block text-lg font-black text-blue-900 dark:text-blue-400 tabular-nums">
              {activeCount}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Available A2 Sets' : 'Verfügbare A2-Sätze'}
            </span>
          </div>
          <div className="border-x border-slate-200 text-center dark:border-slate-800">
            <span className="block text-lg font-black text-amber-600 dark:text-amber-400 tabular-nums">
              {completedCount}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Completed' : 'Abgeschlossen'}
            </span>
          </div>
          <div className="text-center">
            <span className="block text-lg font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
              {completedCount > 0 ? `${avgScore}%` : '—'}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Average Score' : 'Durchschnitt'}
            </span>
          </div>
        </section>

        {/* Search Bar & View Mode Toggle */}
        <section className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={AppStrings.searchPlaceholder(lang)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs shadow-xs focus:border-blue-500 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <span className="whitespace-nowrap text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {AppStrings.dashboardCountLabel(filteredSets.length, lang)}
            </span>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  viewMode === 'grid'
                    ? 'bg-white text-blue-950 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{lang === 'en' ? 'Grid' : 'Raster'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  viewMode === 'list'
                    ? 'bg-white text-blue-950 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{lang === 'en' ? 'List' : 'Liste'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* All 20 A2 Exam Sets with Visual Task Artwork Previews */}
        <section
          className={`mt-4 ${
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
              : 'space-y-4'
          }`}
        >
          {filteredSets.map((exam) => {
            const bubblesImg = exam.sprechenTeile[0]?.images?.[0]?.imageUrl;
            const boardImg = exam.sprechenTeile[1]?.images?.[0]?.imageUrl;

            return (
              <div
                key={exam.serialNumber}
                className={`group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 overflow-hidden flex flex-col justify-between ${
                  viewMode === 'grid' ? 'h-full' : ''
                }`}
              >
                <div>
                  {/* Clean Editorial Header Strip */}
                  <div className="flex items-center justify-between border-b border-blue-900/20 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 px-4 py-2.5 text-white -mx-5 -mt-5 mb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
                        ÖSD A2
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-100 tabular-nums">
                        {exam.serialNumber}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-300 tabular-nums">
                      {modInfo.defaultDurationMinutes} Min. &middot; {modInfo.maxPoints} Pkt.
                    </span>
                  </div>

                  {/* Dual Visual Picture Previews (Aufgabe 1 Bubbles + Aufgabe 2 Planning Board) */}
                  {(bubblesImg || boardImg) && (
                    <div
                      onClick={() => {
                        selectExam(exam);
                        navigateTo('OSD_SPRECHEN');
                      }}
                      className="mb-3.5 grid grid-cols-2 gap-2 cursor-pointer"
                      title={lang === 'en' ? 'Open illustrated A2 exam paper' : 'Illustriertes A2-Aufgabenblatt öffnen'}
                    >
                      {bubblesImg && (
                        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1 transition group-hover:border-blue-300 dark:border-slate-700 dark:bg-slate-950">
                          <img
                            src={bubblesImg}
                            alt={`${exam.serialNumber} Aufgabe 1`}
                            className="h-24 w-full rounded-lg object-contain bg-white"
                            loading="lazy"
                          />
                          <p className="mt-1 text-center text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            Aufgabe 1 · Themen
                          </p>
                        </div>
                      )}
                      {boardImg && (
                        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1 transition group-hover:border-blue-300 dark:border-slate-700 dark:bg-slate-950">
                          <div className="h-24 w-full overflow-hidden rounded-lg bg-white">
                            <A2PlanningBoardVisual
                              imageUrl={boardImg}
                              alt={`${exam.serialNumber} Aufgabe 2`}
                              compact
                            />
                          </div>
                          <p className="mt-1 text-center text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            Aufgabe 2 · Planen
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Title & Theme */}
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white transition group-hover:text-blue-700 dark:group-hover:text-blue-400 line-clamp-1">
                      {exam.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 min-h-[2.2rem]">
                      <span className="font-semibold text-blue-900 dark:text-blue-400">
                        {lang === 'en' ? 'Focus: ' : 'Thema: '}
                      </span>
                      {exam.theme}
                    </p>
                    <p className="mt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      {exam.examBoard} &middot; {exam.sprechenTeile.length} {lang === 'en' ? 'Tasks' : 'Aufgaben'} (CEFR A2)
                    </p>
                  </div>
                </div>

                {/* Action Buttons Toolbar */}
                <ExamActionToolbar
                  exam={exam}
                  lang={lang}
                  busyKey={cardBusyKey}
                  onStartExam={() => startExam(exam, 'OSD_A2_SPRECHEN')}
                  onViewSolutions={() => {
                    setAnswerKeySerial(exam.serialNumber);
                    setAnswerKeyModule('OSD_A2_SPRECHEN');
                    navigateTo('ANSWER_KEY');
                  }}
                  onOpenEditor={() => {
                    selectExam(exam);
                    navigateTo('EXAM_EDITOR');
                  }}
                  onDownloadPdf={() => handleQuickCardExport(exam, 'PDF')}
                  onDownloadAnswersPdf={() => handleQuickCardExport(exam, 'KEY')}
                  onOpenPreview={() => handleOpenDownload(exam, 'OSD_A2_SPRECHEN', 'PREVIEW')}
                  onOpenBooklet={() => handleOpenDownload(exam, 'FULL_BOOKLET', 'OPTIONS')}
                />
              </div>
            );
          })}
        </section>
      </main>

      {/* Download Dialog Modal */}
      {downloadModalExam && (
        <DownloadExamDialog
          examSet={downloadModalExam}
          initialScope={dialogInitialScope}
          initialTab={dialogInitialTab}
          isOpen={!!downloadModalExam}
          onClose={() => setDownloadModalExam(null)}
        />
      )}

      {/* Batch Module Download Dialog Modal */}
      {batchModalModule && (
        <BatchModuleDownloadDialog
          initialModule={batchModalModule}
          isOpen={!!batchModalModule}
          onClose={() => setBatchModalModule(null)}
        />
      )}
    </div>
  );
};
