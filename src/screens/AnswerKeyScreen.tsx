import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  Archive,
  CheckCircle2,
  Download,
  X,
} from 'lucide-react';
import { BatchModuleDownloadDialog } from '../components/BatchModuleDownloadDialog';
import { DownloadExamDialog } from '../components/DownloadExamDialog';
import { ExamActionToolbar } from '../components/ExamActionToolbar';
import {
  OsdAnswerSectionCard,
  OsdAnswerSheetTipsCard,
} from '../components/OsdExamPaperView';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { AppStrings } from '../data/appStrings';
import { getSprechenSpec } from '../data/sprechenSpec';
import { ExamModuleType, ExportScope } from '../types/exam';

export const AnswerKeyScreen: React.FC = () => {
  const {
    osdA2ExamSets,
    answerKeySelectedSerial,
    setAnswerKeySerial,
    startExam,
    selectExam,
    navigateTo,
    downloadDirectPdf,
    downloadSolutionPdf,
    downloadResult,
    dismissDownloadResult,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    settings,
  } = useExam();
  const lang = settings.appLanguage;
  const activeMod: ExamModuleType = 'OSD_A2_SPRECHEN';
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [dialogScope, setDialogScope] = useState<ExportScope>(activeMod);
  const [dialogTab, setDialogTab] = useState<'OPTIONS' | 'PREVIEW'>('OPTIONS');
  const [showEnMap, setShowEnMap] = useState<Record<number, boolean>>({ 1: true, 2: true });
  const [busyFormat, setBusyFormat] = useState<null | 'PDF' | 'KEY'>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleExamOnlyExport = async () => {
    if (!currentExam || busyFormat !== null) return;
    setExportError(null);
    setBusyFormat('PDF');
    try {
      await downloadDirectPdf(currentExam, activeMod, false);
    } catch (err) {
      console.error('Exam PDF export failed', err);
      setExportError(
        lang === 'en'
          ? 'Failed to export exam paper PDF. Please try again.'
          : 'Prüfungs-Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setBusyFormat(null);
    }
  };

  const handleSolutionExport = async () => {
    if (!currentExam || busyFormat !== null) return;
    setExportError(null);
    setBusyFormat('KEY');
    try {
      await downloadSolutionPdf(currentExam, activeMod);
    } catch (err) {
      console.error('Answer key export failed', err);
      setExportError(
        lang === 'en'
          ? 'Failed to export solution sheet. Please try again.'
          : 'Lösungs-Export fehlgeschlagen. Bitte erneut versuchen.'
      );
    } finally {
      setBusyFormat(null);
    }
  };

  const activeBankSets = osdA2ExamSets;

  const currentExam = useMemo(() => {
    return (
      activeBankSets.find((e) => e.serialNumber === answerKeySelectedSerial) ||
      activeBankSets[0]
    );
  }, [activeBankSets, answerKeySelectedSerial]);

  const spec = getSprechenSpec(true);

  if (!currentExam) {
    return (
      <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
        <TopNavBar title={AppStrings.officialSolutionsTitle(lang)} showBack />
        <main className="mx-auto max-w-4xl p-6 text-center text-sm text-slate-500">
          {AppStrings.noResultsTitle(lang)}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={AppStrings.officialSolutionsTitle(lang)}
        subtitle={`${currentExam.serialNumber} • ${currentExam.title}`}
        showBack
      />
      <main className="mx-auto max-w-4xl px-4 pt-5 sm:px-6">
        {/* Title Banner */}
        <div className="mb-4 overflow-hidden rounded-xl border border-blue-900/40 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-3.5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-800/60 pb-2">
            <div className="flex items-center gap-2">
              <span className="rounded bg-cyan-400 px-2 py-0.5 text-xs font-black uppercase tracking-widest text-slate-950 shadow-xs">
                A2 ZERTIFIKAT PRÜFUNG
              </span>
              <span className="font-mono text-xs font-bold text-amber-400">
                {currentExam.serialNumber}
              </span>
            </div>
            <span className="text-xs font-medium text-slate-300">
              Offizielle Modell-Lösungen (Getrennt vom Aufgabenbogen) &bull; {currentExam.title}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-300">
            <strong>Themenschwerpunkt:</strong> {currentExam.theme}
          </p>
        </div>

        {/* Serial Number Selector Chips */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? `Select Exam Set (${activeBankSets.length} A2 Sets):`
                : `Prüfungssatz wählen (${activeBankSets.length} A2-Sätze):`}
            </label>
            <span className="rounded bg-cyan-50 px-2 py-0.5 text-[11px] font-bold text-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-300">
              ÖSD A2 Sprechen &bull; 20 P.
            </span>
          </div>
          <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
            {activeBankSets.map((exam, idx) => {
              const isSelected = exam.serialNumber === currentExam.serialNumber;
              return (
                <button
                  key={exam.serialNumber}
                  onClick={() => setAnswerKeySerial(exam.serialNumber)}
                  className={`flex flex-col items-center rounded-lg px-3 py-1.5 text-center transition shrink-0 ${
                    isSelected
                      ? 'bg-blue-800 text-white shadow-xs font-bold'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-mono text-xs">{exam.serialNumber}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      isSelected ? 'text-amber-300' : 'text-slate-400'
                    }`}
                  >
                    {lang === 'en' ? `Set ${idx + 1}` : `Satz ${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Export Banner Card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300">
                {lang === 'en' ? 'Official A4 Solution Sheet' : 'Amtliche A4 Druckversion'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? 'Model dialogues, speaking rubrics & English translations'
                  : 'Musterdialoge, Bewertungsbogen & englische Übersetzungen'}
              </p>
            </div>
            <button
              onClick={() => setShowBatchModal(true)}
              className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 transition hover:bg-amber-400 shadow-xs"
              title={`Alle ${activeBankSets.length} A2-Prüfungen & Musterlösungen im Stapel`}
            >
              <Archive className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? `Batch: All ${activeBankSets.length} Sets`
                  : `Stapel: Alle ${activeBankSets.length} Sätze`}
              </span>
            </button>
          </div>

          <ExamActionToolbar
            exam={currentExam}
            lang={lang}
            busyKey={busyFormat ? `${currentExam.serialNumber}_${busyFormat}` : null}
            solutionsLabel={lang === 'en' ? 'Answers PDF' : 'Lösung PDF'}
            onStartExam={() => startExam(currentExam, activeMod)}
            onViewSolutions={() => handleSolutionExport()}
            onOpenEditor={() => {
              selectExam(currentExam);
              navigateTo('EXAM_EDITOR');
            }}
            onDownloadPdf={() => handleExamOnlyExport()}
            onDownloadAnswersPdf={() => handleSolutionExport()}
            onOpenPreview={() => {
              setDialogScope('ANSWER_KEY');
              setDialogTab('PREVIEW');
              setShowDownloadModal(true);
            }}
            onOpenBooklet={() => {
              setDialogScope('FULL_BOOKLET');
              setDialogTab('OPTIONS');
              setShowDownloadModal(true);
            }}
            className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-2"
          />
        </div>

        {downloadResult && downloadResult.success && !showDownloadModal && !showBatchModal && (
          <div
            aria-live="polite"
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50/90 px-4 py-2.5 text-xs dark:border-emerald-800 dark:bg-emerald-950/40"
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

        {exportError && (
          <div
            role="alert"
            className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
              <span>{exportError}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="rounded p-1 hover:bg-red-100 dark:hover:bg-red-900/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* ÖSD Sprechen Model Dialogues & Keys */}
        <div className="mt-5 space-y-5">
          {currentExam.sprechenTeile.map((teil) => {
            const trackId = `key_${currentExam.serialNumber}_t${teil.teilNumber}`;
            const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
            return (
              <OsdAnswerSectionCard
                key={teil.teilNumber}
                teil={teil}
                lang={lang}
                isA2={true}
                showEnglish={showEnMap[teil.teilNumber] ?? true}
                onToggleEnglish={() =>
                  setShowEnMap((prev) => ({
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

          {/* Official Examiner Scoring Rubric */}
          <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 bg-slate-100 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
              BEWERTUNG SPRECHEN &middot; {spec.timing.examName.toUpperCase()} ({spec.timing.totalPoints} PUNKTE)
            </div>
            <div className="p-5 space-y-2 text-xs text-slate-800 dark:text-slate-200">
              {spec.rubricRows.map((row) => (
                <div
                  key={row.part}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-b-0 dark:border-slate-800"
                >
                  <div>
                    <strong className="font-bold text-slate-950 dark:text-white">
                      {row.part}:
                    </strong>{' '}
                    <span className="text-slate-600 dark:text-slate-300">{row.criteria}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 dark:text-amber-400 tabular-nums">
                    = {row.total}
                  </span>
                </div>
              ))}
              <div className="pt-2 font-mono text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                GESAMTERGEBNIS: [ &nbsp; / {spec.timing.totalPoints} Punkte ] &bull; BESTANDEN ab {spec.timing.passingPoints} Punkten
              </div>
            </div>
          </div>

          <OsdAnswerSheetTipsCard isA2={true} />
        </div>
      </main>

      {showDownloadModal && (
        <DownloadExamDialog
          examSet={currentExam}
          initialScope={dialogScope}
          initialTab={dialogTab}
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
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
