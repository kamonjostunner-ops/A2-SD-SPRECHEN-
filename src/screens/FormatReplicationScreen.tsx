import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  FileEdit,
  Image as ImageIcon,
  Loader2,
  Play,
  Printer,
  RefreshCw,
  Save,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  OsdAnswerSectionCard,
  OsdQuestionPaperHeader,
  OsdQuestionTaskBody,
} from '../components/OsdExamPaperView';
import { TopNavBar } from '../components/TopNavBar';
import { useExam } from '../context/ExamContext';
import { getSprechenSpec } from '../data/sprechenSpec';
import { GeneratorVisualMode } from '../services/geminiService';
import { preloadSingleOsdImage } from '../services/osdImageCache';
import { compressUploadedPhotoTo4x3 } from '../services/osdVisualEngine';
import { ExamSet } from '../types/exam';

interface ExamPreset {
  id: string;
  labelEn: string;
  labelDe: string;
  prompt: string;
}

const A2_EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'weekend_trip',
    labelEn: 'Wochenendausflug planen',
    labelDe: 'Wochenendausflug planen',
    prompt:
      'Gemeinsam einen Wochenendausflug an den See oder in die Berge planen: Treffpunkt, Verkehrsmittel, Essen und Getränke sowie Aktivitäten abstimmen.',
  },
  {
    id: 'housewarming',
    labelEn: 'Wohnungseinweihung',
    labelDe: 'Wohnungseinweihung',
    prompt:
      'Eine Einweihungsparty für die neue Wohnung organisieren: Datum, Uhrzeit, Einkaufsliste, Musik und Aufgabenverteilung besprechen.',
  },
  {
    id: 'study_group',
    labelEn: 'Deutsch-Lerngruppe',
    labelDe: 'Deutsch-Lerngruppe',
    prompt:
      'Gemeinsam eine Deutsch-Lerngruppe für die A2-Prüfung organisieren: Lernort, Uhrzeit, Materialien und Übungsmethoden vereinbaren.',
  },
  {
    id: 'cinema_evening',
    labelEn: 'Kinobesuch & Abendessen',
    labelDe: 'Kinobesuch & Abendessen',
    prompt:
      'Einen gemeinsamen Freitagabend mit Kinobesuch und Restaurantbesuch planen: Filmauswahl, Tickets, Treffpunkt und Heimweg abklären.',
  },
  {
    id: 'summer_picnic',
    labelEn: 'Sommerpicknick im Park',
    labelDe: 'Sommerpicknick im Park',
    prompt:
      'Ein Picknick im Stadtpark mit Freunden vorbereiten: Tag, Platz im Park, Speisen, Getränke und Spiele oder Sport mitbringen.',
  },
  {
    id: 'neighborhood_festival',
    labelEn: 'Nachbarschaftsfest',
    labelDe: 'Nachbarschaftsfest',
    prompt:
      'Ein kleines Straßen- und Nachbarschaftsfest am Samstag vorbereiten: Einladungen, Tische, internationales Essen und Aufräumen organisieren.',
  },
];

export const FormatReplicationScreen: React.FC = () => {
  const {
    osdA2ExamSets,
    generateAiExamSet,
    addExamSet,
    updateExamSet,
    selectExam,
    startExam,
    navigateTo,
    downloadDirectPdf,
    playAudio,
    stopAudio,
    isAudioPlaying,
    currentPlayingAudioId,
    settings,
  } = useExam();

  const lang = settings.appLanguage;
  const spec = getSprechenSpec(true);

  const [themePrompt, setThemePrompt] = useState(
    'Gemeinsam einen Wochenendausflug planen: Wohin fahren wir, womit fahren wir, was nehmen wir mit und was machen wir vor Ort?'
  );
  const [visualMode, setVisualMode] = useState<GeneratorVisualMode>('AI_ILLUSTRATED');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [draftExam, setDraftExam] = useState<ExamSet | null>(null);
  const [isSavedToLibrary, setIsSavedToLibrary] = useState(false);
  const [previewTab, setPreviewTab] = useState<'QUESTIONS' | 'ANSWERS'>('QUESTIONS');
  const [showEnPrompts, setShowEnPrompts] = useState<Record<number, boolean>>({});
  const [showEnAnswers, setShowEnAnswers] = useState<Record<number, boolean>>({});
  const [swappingSlot, setSwappingSlot] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!themePrompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setGenError(null);
    setIsSavedToLibrary(false);
    try {
      const generated = await generateAiExamSet(themePrompt.trim(), visualMode);
      setDraftExam(generated);
      setPreviewTab('QUESTIONS');
    } catch (err: any) {
      setGenError(
        err?.message ||
          (lang === 'en'
            ? 'Exam generation failed. Please try again.'
            : 'Prüfungserstellung fehlgeschlagen. Bitte erneut versuchen.')
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const applyDraftMutation = (updated: ExamSet) => {
    setDraftExam(updated);
    if (isSavedToLibrary) {
      updateExamSet(updated);
    }
  };

  const handleUploadCustomBoard = async (
    teilIndex: number,
    file?: File
  ) => {
    if (!file || !draftExam) return;
    const slotKey = `${teilIndex}-0`;
    setSwappingSlot(slotKey);
    try {
      const dataUrl = await compressUploadedPhotoTo4x3(file);
      await preloadSingleOsdImage(dataUrl);
      const copy: ExamSet = JSON.parse(JSON.stringify(draftExam));
      const teil = copy.sprechenTeile[teilIndex];
      if (teil?.images?.[0]) {
        teil.images[0].imageUrl = dataUrl;
        applyDraftMutation(copy);
      }
    } catch (e: any) {
      setGenError(e?.message || 'Could not process uploaded image.');
    } finally {
      setSwappingSlot(null);
    }
  };

  const handleSaveToSets = () => {
    if (!draftExam) return;
    addExamSet(draftExam, true);
    setIsSavedToLibrary(true);
  };

  const handleOpenInEditor = () => {
    if (!draftExam) return;
    addExamSet(draftExam, true);
    setIsSavedToLibrary(true);
    selectExam(draftExam);
    navigateTo('EXAM_EDITOR');
  };

  const handleStartSpeaking = () => {
    if (!draftExam) return;
    addExamSet(draftExam, true);
    setIsSavedToLibrary(true);
    startExam(draftExam, 'OSD_A2_SPRECHEN');
  };

  const nextSetNum = osdA2ExamSets.length + 1;

  return (
    <div className="min-h-screen bg-slate-50 pb-28 dark:bg-slate-950 dark:text-slate-100">
      <TopNavBar
        title={lang === 'en' ? 'AI A2 Exam Generator Engine' : 'KI-Prüfungsgenerator (A2)'}
        subtitle={
          lang === 'en'
            ? 'Create New ÖSD A2 Sprechen Sets with Illustrated Boards'
            : 'Neue ÖSD A2 Sprechen-Sätze mit illustrierten Tafeln erstellen'
        }
        showBack
      />

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 space-y-5">
        {/* Hero Banner */}
        <section className="rounded-2xl border border-blue-900/50 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-5 text-white shadow-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-cyan-400 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-slate-950">
              AI A2 EXAM ENGINE
            </span>
            <span className="rounded-md bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-200 tabular-nums">
              {lang === 'en'
                ? `Matches ÖSD A2 A4 Format • Next: Set ${nextSetNum}`
                : `ÖSD A2 A4-Format • Nächster: Satz ${nextSetNum}`}
            </span>
          </div>
          <h2 className="mt-2 flex items-center gap-2 text-lg font-extrabold sm:text-2xl">
            <Sparkles className="h-5 w-5 text-amber-400 shrink-0" />
            <span>
              {lang === 'en'
                ? 'AI ÖSD A2 Sprechen & Planning Board Generator'
                : 'KI-Generator für ÖSD A2 Prüfungen & Planungstafeln'}
            </span>
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            {lang === 'en'
              ? 'Generate complete ÖSD Zertifikat A2 Sprechen exams: Aufgabe 1 (6 illustrated topic bubbles + Mögliche Fragen) and Aufgabe 2 (illustrated 4×3 collaborative planning board, separated A4 question sheets, and bilingual A/B model dialogue).'
              : 'Erstellen Sie komplette ÖSD Zertifikat A2 Sprechen-Sätze: Aufgabe 1 (6 Themenblasen + Mögliche Fragen) und Aufgabe 2 (illustriertes 4×3 Planungsraster, getrennte A4-Aufgabenbögen & zweisprachiger A/B-Musterdialog).'}
          </p>
        </section>

        {/* Generator Control Panel */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Quick A2 Planning Scenarios' : 'Schnellvorlagen für A2-Planungsthemen'}
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {A2_EXAM_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setThemePrompt(preset.prompt)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {lang === 'en' ? preset.labelEn : preset.labelDe}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div>
            <label
              htmlFor="exam-theme-prompt"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              {lang === 'en'
                ? 'Exam Theme & Collaborative Task (German or English)'
                : 'Prüfungsthema & Planungsaufgabe'}
            </label>
            <textarea
              id="exam-theme-prompt"
              value={themePrompt}
              onChange={(e) => setThemePrompt(e.target.value)}
              rows={3}
              placeholder={
                lang === 'en'
                  ? 'Describe the A2 topic and collaborative planning activity you want in this exam set...'
                  : 'Beschreiben Sie das A2-Thema und die gemeinsame Planungsaufgabe für diesen Prüfungssatz...'
              }
              className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {/* Visual Generation Engine Mode */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? 'Visual Board Style (Aufgabe 1 & Aufgabe 2)'
                : 'Grafik-Stil für Aufgabe 1 & Aufgabe 2'}
            </label>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setVisualMode('AI_ILLUSTRATED')}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  visualMode === 'AI_ILLUSTRATED'
                    ? 'border-blue-700 bg-blue-50/80 ring-2 ring-amber-400 dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === 'en'
                      ? 'High-DPI Illustrated A2 Boards'
                      : 'Illustrierte A2-Planungstafeln (Vector-SVG)'}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Draws crisp Aufgabe 1 topic bubbles and a tailored 4×3 illustrated planning board with custom mini-scenes.'
                      : 'Erstellt scharfe Aufgabe-1-Themenblasen sowie ein maßgeschneidertes 4×3-Planungsraster mit Minigrafiken.'}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setVisualMode('SMART_PHOTOS')}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  visualMode === 'SMART_PHOTOS'
                    ? 'border-blue-700 bg-blue-50/80 ring-2 ring-amber-400 dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                <ImageIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === 'en'
                      ? 'Classic Exam Sheet Contrast'
                      : 'Klassischer Prüfungsbogen-Kontrast'}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Generates clean editorial A2 tables and bubbles optimized for crisp A4 printing and high legibility.'
                      : 'Generiert kontrastreiche A2-Tafeln, optimiert für gestochen scharfen A4-Druck.'}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {genError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
              <div className="flex-1 leading-relaxed">{genError}</div>
            </div>
          )}

          <button
            type="button"
            onClick={handleGenerate}
            disabled={!themePrompt.trim() || isGenerating}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 text-sm font-black text-slate-950 shadow-md transition hover:bg-amber-400 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>
                  {lang === 'en'
                    ? 'Generating Complete A2 Exam Set & Boards...'
                    : 'A2-Prüfungssatz & Tafeln werden erstellt...'}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>
                  {draftExam
                    ? lang === 'en'
                      ? 'Regenerate A2 Exam Set & Visuals'
                      : 'A2-Prüfungssatz & Tafeln neu generieren'
                    : lang === 'en'
                    ? `Generate ÖSD A2 Exam Set ${nextSetNum}`
                    : `ÖSD A2 Prüfungssatz ${nextSetNum} generieren`}
                </span>
              </>
            )}
          </button>
        </section>

        {/* Generated Exam Preview & Studio */}
        {draftExam && (
          <section className="space-y-5">
            {/* Action Toolbar for Generated Set */}
            <div className="rounded-2xl border-2 border-amber-400 bg-white p-4 shadow-md dark:border-amber-500/70 dark:bg-slate-900">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-blue-950 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300">
                      {draftExam.serialNumber}
                    </span>
                    <span
                      className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold ${
                        isSavedToLibrary
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {isSavedToLibrary
                        ? lang === 'en'
                          ? 'Saved to Exam Library'
                          : 'In Prüfungssätzen gespeichert'
                        : lang === 'en'
                        ? 'Generated Draft — Ready to Save'
                        : 'Entwurf bereit zum Speichern'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
                    {draftExam.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{draftExam.theme}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSaveToSets}
                    disabled={isSavedToLibrary}
                    className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-xs transition ${
                      isSavedToLibrary
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {isSavedToLibrary ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{lang === 'en' ? 'Saved' : 'Gespeichert'}</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'en' ? 'Save to Exam Sets' : 'Zu Prüfungssätzen speichern'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenInEditor}
                    className="flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                    <span>A4 Editor</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartSpeaking}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-900 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{lang === 'en' ? 'Practice' : 'Starten'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadDirectPdf(draftExam, 'OSD_A2_SPRECHEN')}
                    className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Generated ÖSD A2 Visual Boards Studio */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <ImageIcon className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                    <span>
                      {lang === 'en'
                        ? 'ÖSD A2 Visual Boards Studio (Aufgabe 1 & 2)'
                        : 'ÖSD A2 Bildtafeln-Studio (Aufgabe 1 & 2)'}
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === 'en'
                      ? 'High-resolution topic bubbles and 4×3 collaborative planning board ready for A4 PDF export.'
                      : 'Hochauflösende Themenblasen und 4×3-Planungsraster, bereit für A4-PDF-Export.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Regenerate All' : 'Alle neu generieren'}</span>
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                {[0, 1].map((teilIdx) => {
                  const teil = draftExam.sprechenTeile[teilIdx];
                  if (!teil) return null;
                  const imageUrl = teil.images?.[0]?.imageUrl || '';
                  const slotKey = `${teilIdx}-0`;
                  const isBusy = swappingSlot === slotKey;

                  return (
                    <div
                      key={slotKey}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div>
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {teilIdx === 0
                            ? 'Aufgabe 1 · Themenblasen (5 von 6)'
                            : 'Aufgabe 2 · 4×3 Planungsraster'}
                        </span>
                        <div className="mt-2 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700">
                          {isBusy ? (
                            <div className="flex h-full w-full items-center justify-center">
                              <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                            </div>
                          ) : imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={teil.title}
                              className="h-full w-full object-contain"
                            />
                          ) : null}
                        </div>
                      </div>

                      <label className="mt-3 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                        <Upload className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'en'
                            ? `Upload Custom Image (Task ${teilIdx + 1})`
                            : `Eigenes Bild hochladen (Aufgabe ${teilIdx + 1})`}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            void handleUploadCustomBoard(teilIdx, file);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Strict Question vs Answers Preview Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white p-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewTab('QUESTIONS')}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    previewTab === 'QUESTIONS'
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'en'
                      ? 'A4 Question Sheets (No Answers)'
                      : 'A4 Aufgabenbogen (Ohne Antworten)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('ANSWERS')}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    previewTab === 'ANSWERS'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'en'
                      ? 'Model Solutions & Dialogues (Separate)'
                      : 'Musterlösungen & Dialoge (Getrennt)'}
                  </span>
                </button>
              </div>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {spec.timing.osdCode}
              </span>
            </div>

            {previewTab === 'QUESTIONS' ? (
              <div className="space-y-6">
                {draftExam.sprechenTeile.map((teil) => (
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
                        showEnglish={Boolean(showEnPrompts[teil.teilNumber])}
                        onToggleEnglish={() =>
                          setShowEnPrompts((prev) => ({
                            ...prev,
                            [teil.teilNumber]: !prev[teil.teilNumber],
                          }))
                        }
                      />
                    </div>
                    <div className="mt-6 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        {spec.timing.versionCode} &middot; {draftExam.serialNumber}
                      </span>
                      <span>Aufgabe {teil.teilNumber} &middot; A4 Aufgabenbogen</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {draftExam.sprechenTeile.map((teil) => {
                  const trackId = `draft_${draftExam.serialNumber}_t${teil.teilNumber}`;
                  const isPlayingThis = isAudioPlaying && currentPlayingAudioId === trackId;
                  return (
                    <OsdAnswerSectionCard
                      key={teil.teilNumber}
                      teil={teil}
                      lang={lang}
                      isA2={true}
                      showEnglish={Boolean(showEnAnswers[teil.teilNumber])}
                      onToggleEnglish={() =>
                        setShowEnAnswers((prev) => ({
                          ...prev,
                          [teil.teilNumber]: !prev[teil.teilNumber],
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
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};
