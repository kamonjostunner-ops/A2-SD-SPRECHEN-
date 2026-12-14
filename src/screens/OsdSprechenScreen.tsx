import React, { useState } from 'react';
import {
  AlertCircle,
  Archive,
  BookOpen,
  CheckCircle2,
  Download,
  Loader2,
  MessageSquare,
  Play,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { ExamActionToolbar } from '../components/ExamActionToolbar';
import { A2PlanningBoardVisual } from '../components/A2PlanningBoardVisual';
import {
  OsdAnswerSectionCard,
  OsdAnswerSheetTipsCard,
  OsdQuestionPaperHeader,
  OsdQuestionTaskBody,
} from '../components/OsdExamPaperView';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { OSD_A2_EXAM_SETS } from '../data/a2ExamSets';
import { getSprechenSpec } from '../data/sprechenSpec';
import { ExamModuleType, ExamSet, ExportScope } from '../types/exam';

export const OsdSprechenScreen: React.FC = () => {
  const {
    osdA2ExamSets,
    selectedExam,
    selectExam,
    deleteExamSet,
    startExam,
    setAnswerKeySerial,
    setAnswerKeyModule,
    navigateTo,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    downloadDirectPdf,
    downloadSolutionPdf,
    downloadResult,
    dismissDownloadResult,
    settings,
  } = useExam();

  const lang = settings.appLanguage;
  const activeMod: ExamModuleType = 'OSD_A2_SPRECHEN';
  const activeModuleSets = osdA2ExamSets;
  const spec = getSprechenSpec(true);

  const activeOsdExam: ExamSet =
    activeModuleSets.find((e) => e.serialNumber === selectedExam.serialNumber) ||
    activeModuleSets[0];

  const [showEnglishMap, setShowEnglishMap] = useState<Record<number, boolean>>({ 1: true, 2: true });
  const [showPromptEnMap, setShowPromptEnMap] = useState<Record<number, boolean>>({});
  const [downloadModalExam, setDownloadModalExam] = useState<ExamSet | null>(null);
  const [dialogScope, setDialogScope] = useState<ExportScope>(activeMod);
  const [dialogTab, setDialogTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [activeViewTab, setActiveViewTab] = useState<'QUESTIONS' | 'ANSWERS'>('QUESTIONS');
  const [toolbarBusy, setToolbarBusy] = useState<string | null>(null);
  const [toolbarError, setToolbarError] = useState<string | null>(null);

  const handleExamExport = async (exam: ExamSet, kind: 'PDF' | 'KEY' | 'BOTH') => {
    const busyId = `${exam.serialNumber}_${kind}`;
    if (toolbarBusy !== null) return;
    setToolbarError(null);
    setToolbarBusy(busyId);
    selectExam(exam);
    try {
      if (kind === 'PDF') {
        await downloadDirectPdf(exam, activeMod, false);
      } else if (kind === 'KEY') {
        await downloadSolutionPdf(exam, activeMod);
      } else {
        await downloadDirectPdf(exam, activeMod, false);
        await new Promise((resolve) => setTimeout(resolve, 260));
        await downloadSolutionPdf(exam, activeMod);
      }
    } catch (err) {
      console.error('Exam export failed', err);
      setToolbarError(
        lang === 'en'
          ? 'Export failed. Please try again.'
          : 'Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setToolbarBusy(null);
    }
  };

  const handleOpenDownload = (
    exam: ExamSet,
    scope: ExportScope = activeMod,
    tab: 'OPTIONS' | 'PREVIEW' = 'OPTIONS'
  ) => {
    setDialogScope(scope);
    setDialogTab(tab);
    setDownloadModalExam(exam);
  };

  if (!activeOsdExam) {
    return (
      <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
        <TopNavBar title="A2 ÖSD SPRECHEN EXAMS" showBack />
        <main className="mx-auto max-w-4xl p-6 text-center text-sm text-slate-500">
          {AppStrings.noResultsTitle(lang)}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title="A2 ÖSD SPRECHEN EXAMS"
        subtitle={
          lang === 'en'
            ? `${spec.timing.examName} • ${activeModuleSets.length} Complete Oral Exam Sets`
            : `${spec.timing.examName} • ${activeModuleSets.length} vollständige Sprechen-Prüfungssätze`
        }
        showBack
      />

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 space-y-5 print:max-w-none print:p-0 print:space-y-0">
        {/* Header Hero Banner */}
        <section className="print:hidden rounded-2xl border border-blue-900/50 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-5 text-white shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-cyan-400 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
                  ÖSD ZERTIFIKAT A2
                </span>
                <span className="rounded-md bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-200 tabular-nums">
                  {activeModuleSets.length}{' '}
                  {activeModuleSets.length === 1
                    ? lang === 'en'
                      ? 'Exam Set'
                      : 'Prüfungssatz'
                    : lang === 'en'
                    ? 'Exam Sets'
                    : 'Prüfungssätze'}
                </span>
                <span className="rounded-md bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300 tabular-nums">
                  ca. 10 Min. + 10 Min. Vorb. &bull; 2 Aufgaben (je 10 P.)
                </span>
              </div>
              <h2 className="mt-2 text-lg font-extrabold tracking-tight sm:text-2xl">
                A2 ÖSD SPRECHEN EXAMS
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {lang === 'en'
                  ? 'Authentic ÖSD Zertifikat A2 Sprechen sets: Aufgabe 1 (Über etwas sprechen — 5 of 6 personal topic bubbles + Mögliche Fragen) and Aufgabe 2 (Gemeinsam eine Aufgabe lösen — illustrated 4×3 planning board with A/B dialogue).'
                  : 'Authentische ÖSD Zertifikat A2 Sprechen-Sätze: Aufgabe 1 (Über etwas sprechen / Sich vorstellen — 5 von 6 Themenblasen + Mögliche Fragen) und Aufgabe 2 (Gemeinsam eine Aufgabe lösen — illustrierte 4×3 Planungstafel).'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('FORMAT_REPLICATION')}
                className="flex items-center gap-1.5 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-3.5 py-2.5 text-xs font-bold text-emerald-200 shadow-md transition hover:bg-emerald-500/30"
              >
                <Sparkles className="h-4 w-4 text-emerald-300" />
                <span>{lang === 'en' ? 'AI A2 Generator' : 'KI-A2-Generator'}</span>
              </button>
              <button
                type="button"
                onClick={() => startExam(activeOsdExam, activeMod)}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-black text-slate-950 shadow-md transition hover:bg-amber-400"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{AppStrings.startExamBtn(lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowBatchModal(true)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-slate-700"
              >
                <Archive className="h-4 w-4 text-amber-400" />
                <span>
                  {lang === 'en'
                    ? `Batch Export (${activeModuleSets.length} Sets)`
                    : `Stapel-Export (${activeModuleSets.length} Sätze)`}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Exam Set Selector Cards with High-DPI Picture Previews */}
        <section
          className={`print:hidden grid grid-cols-1 gap-4 ${
            activeModuleSets.length >= 2 ? 'md:grid-cols-2 xl:grid-cols-3' : ''
          }`}
        >
          {activeModuleSets.map((exam, idx) => {
            const isSelected = exam.serialNumber === activeOsdExam.serialNumber;
            const isBuiltin = OSD_A2_EXAM_SETS.some(
              (d) => d.serialNumber === exam.serialNumber
            );
            const t1Img = exam.sprechenTeile[0]?.images?.[0]?.imageUrl;
            const t2Img = exam.sprechenTeile[1]?.images?.[0]?.imageUrl;

            return (
              <div
                key={exam.serialNumber}
                onClick={() => selectExam(exam)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectExam(exam);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-4 transition flex flex-col justify-between ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/70 ring-2 ring-amber-400 shadow-md dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-blue-950 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300">
                      {exam.serialNumber}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                        <ShieldCheck className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
                        <span>
                          {lang === 'en' ? `Set ${idx + 1}` : `Satz ${idx + 1}`}
                        </span>
                      </span>
                      {!isBuiltin && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteExamSet(exam.serialNumber);
                          }}
                          className="flex items-center justify-center rounded-md border border-red-200 bg-red-50 p-1 text-red-600 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400"
                          title={lang === 'en' ? 'Remove generated exam set' : 'Generierten Satz entfernen'}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                    {exam.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 min-h-[2rem]">
                    {exam.theme}
                  </p>

                  {/* Visual Previews for Aufgabe 1 & Aufgabe 2 */}
                  {(t1Img || t2Img) && (
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {t1Img && (
                        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700">
                          <img
                            src={t1Img}
                            alt={`${exam.serialNumber} Aufgabe 1`}
                            className="h-20 w-full object-contain"
                          />
                        </div>
                      )}
                      {t2Img && (
                        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700">
                          <div className="h-20 w-full overflow-hidden">
                            <A2PlanningBoardVisual
                              imageUrl={t2Img}
                              alt={`${exam.serialNumber} Aufgabe 2`}
                              compact
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <ExamActionToolbar
                  exam={exam}
                  lang={lang}
                  busyKey={toolbarBusy}
                  onStartExam={(e) => {
                    e.stopPropagation();
                    startExam(exam, activeMod);
                  }}
                  onViewSolutions={(e) => {
                    e.stopPropagation();
                    setAnswerKeySerial(exam.serialNumber);
                    setAnswerKeyModule(activeMod);
                    navigateTo('ANSWER_KEY');
                  }}
                  onOpenEditor={(e) => {
                    e.stopPropagation();
                    selectExam(exam);
                    navigateTo('EXAM_EDITOR');
                  }}
                  onDownloadPdf={(e) => {
                    e.stopPropagation();
                    handleExamExport(exam, 'PDF');
                  }}
                  onDownloadAnswersPdf={(e) => {
                    e.stopPropagation();
                    handleExamExport(exam, 'KEY');
                  }}
                  onOpenPreview={(e) => {
                    e.stopPropagation();
                    selectExam(exam);
                    handleOpenDownload(exam, activeMod, 'PREVIEW');
                  }}
                  onOpenBooklet={(e) => {
                    e.stopPropagation();
                    selectExam(exam);
                    handleOpenDownload(exam, 'FULL_BOOKLET', 'OPTIONS');
                  }}
                />
              </div>
            );
          })}
        </section>

        {/* Active Exam Toolbar */}
        <section className="print:hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  {activeOsdExam.title}
                </h3>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {activeOsdExam.serialNumber} &bull; {activeOsdExam.examBoard} &bull; {activeOsdExam.theme}
              </p>
            </div>

            <button
              type="button"
              disabled={toolbarBusy !== null}
              onClick={() => handleExamExport(activeOsdExam, 'BOTH')}
              className="flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-100 disabled:opacity-60 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200"
              title={
                lang === 'en'
                  ? 'Download Exam PDF and Answers PDF as two separate files'
                  : 'Aufgaben-PDF und Lösungs-PDF als zwei getrennte Dateien laden'
              }
            >
              {toolbarBusy === `${activeOsdExam.serialNumber}_BOTH` ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>{lang === 'en' ? 'Both PDFs (2 Files)' : 'Beide PDFs (2 Dateien)'}</span>
            </button>
          </div>

          <ExamActionToolbar
            exam={activeOsdExam}
            lang={lang}
            busyKey={toolbarBusy}
            onStartExam={() => startExam(activeOsdExam, activeMod)}
            onViewSolutions={() => {
              setAnswerKeySerial(activeOsdExam.serialNumber);
              setAnswerKeyModule(activeMod);
              navigateTo('ANSWER_KEY');
            }}
            onOpenEditor={() => {
              selectExam(activeOsdExam);
              navigateTo('EXAM_EDITOR');
            }}
            onDownloadPdf={() => handleExamExport(activeOsdExam, 'PDF')}
            onDownloadAnswersPdf={() => handleExamExport(activeOsdExam, 'KEY')}
            onOpenPreview={() => handleOpenDownload(activeOsdExam, activeMod, 'PREVIEW')}
            onOpenBooklet={() => handleOpenDownload(activeOsdExam, 'FULL_BOOKLET', 'OPTIONS')}
            className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-2"
          />
        </section>

        {toolbarError && (
          <section
            role="alert"
            className="print:hidden flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
              <span>{toolbarError}</span>
            </div>
            <button
              type="button"
              onClick={() => setToolbarError(null)}
              className="rounded p-1 hover:bg-red-100 dark:hover:bg-red-900/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </section>
        )}

        {downloadResult && downloadResult.success && !downloadModalExam && !showBatchModal && (
          <section
            aria-live="polite"
            className="print:hidden flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50/90 px-4 py-2.5 text-xs dark:border-emerald-800 dark:bg-emerald-950/40"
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
          </section>
        )}

        {/* Strict Separation Switcher: Question Sheet vs Model Answers */}
        <section className="print:hidden flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white p-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveViewTab('QUESTIONS')}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                activeViewTab === 'QUESTIONS'
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-700'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'Exam Questions (No Answers)'
                  : 'Aufgabenbogen (Ohne Antworten)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveViewTab('ANSWERS')}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                activeViewTab === 'ANSWERS'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'Model Answers & Audio (Separate)'
                  : 'Musterlösungen & Audio (Getrennt)'}
              </span>
            </button>
          </div>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {spec.timing.osdCode}
          </span>
        </section>

        {/* TAB 1: PURE PDF-STYLE QUESTION SHEETS IN A4 PORTRAIT (NO ANSWERS SHOWN) */}
        {activeViewTab === 'QUESTIONS' && (
          <section className="space-y-6 print:space-y-0">
            {activeOsdExam.sprechenTeile.map((teil) => (
              <article
                key={teil.teilNumber}
                className="a4-sheet mx-auto w-full max-w-[210mm] sm:min-h-[297mm] rounded-xl border border-slate-300 bg-white p-5 sm:p-[14mm] shadow-md dark:border-slate-700 dark:bg-slate-900 flex flex-col justify-between"
              >
                <div>
                  <OsdQuestionPaperHeader
                    rightTopLabel={
                      teil.teilNumber === 1
                        ? 'ca. 10 Min. • Aufgabe 1: 10 Punkte (insg. 20 P.)'
                        : 'ca. 10 Min. • Aufgabe 2: 10 Punkte'
                    }
                  />
                  <OsdQuestionTaskBody
                    teil={teil}
                    lang={lang}
                    isA2={true}
                    showEnglish={Boolean(showPromptEnMap[teil.teilNumber])}
                    onToggleEnglish={() =>
                      setShowPromptEnMap((prev) => ({
                        ...prev,
                        [teil.teilNumber]: !prev[teil.teilNumber],
                      }))
                    }
                  />
                </div>
                <div className="mt-6 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{spec.timing.versionCode} &middot; {activeOsdExam.serialNumber}</span>
                  <span>Aufgabe {teil.teilNumber} &middot; A4 Aufgabenbogen</span>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* TAB 2: SEPARATED MODEL ANSWERS, PHRASES & AUDIO */}
        {activeViewTab === 'ANSWERS' && (
          <section className="space-y-5">
            {activeOsdExam.sprechenTeile.map((teil) => {
              const trackId = `osd_${activeOsdExam.serialNumber}_t${teil.teilNumber}`;
              const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
              const showEn = showEnglishMap[teil.teilNumber] ?? true;

              return (
                <OsdAnswerSectionCard
                  key={teil.teilNumber}
                  teil={teil}
                  lang={lang}
                  isA2={true}
                  showEnglish={showEn}
                  onToggleEnglish={() =>
                    setShowEnglishMap((prev) => ({
                      ...prev,
                      [teil.teilNumber]: !(prev[teil.teilNumber] ?? true),
                    }))
                  }
                  isPlaying={isPlayingThis}
                  onToggleAudio={() => {
                    if (isPlayingThis) {
                      stopAudio();
                    } else {
                      playAudio(trackId, teil.sampleDialogueOrSpeech);
                    }
                  }}
                />
              );
            })}
            <OsdAnswerSheetTipsCard isA2={true} />
          </section>
        )}
      </main>

      {downloadModalExam && (
        <DownloadExamDialog
          examSet={downloadModalExam}
          initialScope={dialogScope}
          initialTab={dialogTab}
          isOpen={!!downloadModalExam}
          onClose={() => setDownloadModalExam(null)}
        />
      )}

      {showBatchModal && (
        <BatchModuleDownloadDialog
          initialModule={activeMod}
          isOpen={showBatchModal}
          onClose={() => setShowBatchModal(false)}
        />
      )}
    </div>
  );
};
