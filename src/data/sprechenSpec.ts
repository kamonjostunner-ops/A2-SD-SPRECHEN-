import { SprechenTeil } from '../types/exam';

export interface SprechenFolieSpec {
  folieNumber: number;
  title: string;
  cue: string;
}

export interface SprechenOverviewRow {
  part: string;
  taskFormat: string;
  focus: string;
  duration: string;
  maxPoints: string;
}

export interface AnswerSheetTipGroup {
  heading: string;
  items: { label: string; detail: string }[];
}

export const A2_SPRECHEN_TIMING = {
  versionCode: 'A2-Spr-2025',
  osdCode: '16360-SprA2',
  board: 'ÖSD Zertifikat A2',
  examName: 'ÖSD Zertifikat A2',
  prepMinutes: 10,
  examMinutes: 10,
  totalPoints: 20,
  passingPoints: 12,
  prepTimeLabel: 'Vorbereitung: 10 Min. · Prüfungsgespräch: ca. 10 Min.',
  examDurationLabel: 'ca. 10 Min.',
  candidateMode: 'Paarprüfung (oder Einzelprüfung mit Prüfer/in)',
};

export const A2_SPRECHEN_OVERVIEW_ROWS: SprechenOverviewRow[] = [
  {
    part: 'Aufgabe 1',
    taskFormat: 'Sich vorstellen (Gespräch über persönliche Themen)',
    focus: '5 aus 6 Themenblasen wählen, zusammenhängend sprechen & Nachfragen beantworten',
    duration: 'ca. 4–5 Min.',
    maxPoints: '10 Punkte',
  },
  {
    part: 'Aufgabe 2',
    taskFormat: 'Gemeinsam eine Aufgabe lösen (Aushandlungsgespräch)',
    focus: 'Mit 10 Min. Vorbereitungszeit anhand des Planungsrasters gemeinsam etwas planen',
    duration: 'ca. 5 Min.',
    maxPoints: '10 Punkte',
  },
];

export const A2_SPRECHEN_REGLEMENT_ITEMS: string[] = [
  'Aufgabe 1 (Sich vorstellen): Wählen Sie 5 der 6 Themenblasen und sprechen Sie zusammenhängend in ganzen A2-Sätzen. Beantworten Sie anschließend die Rückfragen (Mögliche Fragen).',
  'Aufgabe 2 (Gemeinsam eine Aufgabe lösen): Sie haben 10 Minuten Vorbereitungszeit. Planen Sie gemeinsam alle 4 Leitfragen der Tabelle.',
  'Begründen Sie Ihre Ideen mit Nebensätzen („weil“, „dass“, „wenn“) und verbinden Sie Sätze („deshalb“, „und“, „aber“).',
  'Bestehensgrenze: Mindestens 12 von 20 Punkten (60 %) für das Modul Sprechen auf Niveau CEFR A2.',
];

export const A2_SPRECHEN_RUBRIC_ROWS = [
  {
    part: 'Aufgabe 1 (Sich vorstellen)',
    criteria: 'Inhaltliche Angemessenheit, Flüssigkeit, Ausdruck & Korrektheit',
    maxPts: 10,
    total: '10 Punkte',
  },
  {
    part: 'Aufgabe 2 (Gemeinsam eine Aufgabe lösen)',
    criteria: 'Interaktion, Aushandlung, Vorschläge & sprachliche Mittel',
    maxPts: 10,
    total: '10 Punkte',
  },
];

export const A2_SPRECHEN_TEIL1_TEMPLATE_TEXT =
  'Ihre Gesprächspartnerin / Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 5 der 6 Themen aus und sprechen Sie darüber. Ihre Gesprächspartnerin / Ihr Gesprächspartner stellt Ihnen dazu auch Fragen.';

export const OSD_A2_ANSWER_KEY_TIPS_EN: {
  title: string;
  subtitle: string;
  groups: AnswerSheetTipGroup[];
} = {
  title: 'ÖSD & CEFR A2 Exam Guide: How to Score High Marks',
  subtitle:
    'Essential A2 scoring strategies, connected sentence patterns, and negotiation grammar (Passing: 12 / 20 points · 60%)',
  groups: [
    {
      heading: '1. How to Score High Marks (ÖSD & CEFR A2 Criteria)',
      items: [
        {
          label: 'Cover 5 Out of 6 Topics in Connected Speech (Aufgabe 1)',
          detail:
            'Speak 3–4 connected sentences per bubble (not isolated facts). Link ideas with time, frequency, and personal reasons (e.g., "Seit zwei Jahren lerne ich Deutsch, weil es mir Spaß macht.").',
        },
        {
          label: 'Handle Follow-Up Questions Confidently (Mögliche Fragen)',
          detail:
            'Examiners always ask follow-up questions on your chosen topics ("Seit wann...?", "Wie oft...?", "Wohin...?"). Give full-sentence answers adding one extra detail.',
        },
        {
          label: 'Use the 10-Minute Prep & Discuss All 4 Rows (Aufgabe 2)',
          detail:
            'Do not rush through options. Make a suggestion for each row ("Wann?", "Wo?", "Wie?", "Was mitnehmen?"), ask your partner what they think ("Was denkst du / meinst du?"), react positively or offer an alternative, and summarize your plan at the end.',
        },
        {
          label: 'Balanced Turn-Taking',
          detail:
            'Neither dominate nor stay passive. Acknowledge your partner ("Ja, das finde ich eine gute Idee", "Das klingt super!") before adding your own idea.',
        },
      ],
    },
    {
      heading: '2. High-Scoring CEFR A2 Language Patterns',
      items: [
        {
          label: 'Expressing Preferences & Reasons (Aufgabe 1)',
          detail:
            '"Am liebsten... / Es macht mir Spaß, ... zu [Infinitiv] / Zweimal pro Woche... / Wichtig für meine Gesundheit ist... / Wir verstehen uns sehr gut."',
        },
        {
          label: 'Making Proposals (Aufgabe 2)',
          detail:
            '"Sollen wir zusammen...? / Ich denke, wir können... / Ich schlage vor, dass wir... / Ich würde lieber am Nachmittag... / Vielleicht können wir..."',
        },
        {
          label: 'Agreeing, Checking & Summarizing (Aufgabe 2)',
          detail:
            '"Ja, das passt gut! / Das hört sich gut an! / Wann hast du Zeit? / Was denkst du? / Hast du einen Vorschlag? / Dann haben wir alles geplant!"',
        },
      ],
    },
    {
      heading: '3. Notable A2 Grammar Points to Use',
      items: [
        {
          label: 'Subordinate Clauses (Verb at the End)',
          detail:
            'After "weil", "dass", and "wenn", send the conjugated verb to the end: "Ich schlage vor, dass wir Saft mitnehmen." / "Wenn das Wetter schlecht ist, feiern wir im Haus."',
        },
        {
          label: 'Infinitive Constructions ("es macht Spaß, ... zu ...")',
          detail:
            'Earn bonus A2 fluency points with "zu + infinitive": "Ich liebe es, neue Städte zu besichtigen." / "Es macht mir Spaß, neue Sprachen zu lernen."',
        },
        {
          label: 'Prepositions & Cases (auf / in / an / bei / mit + Dativ or Akkusativ)',
          detail:
            'Direction takes Akkusativ ("aufs Land fahren", "in eine Stadt", "an einen See"), while location takes Dativ ("im Park", "auf einem Spielplatz", "bei meiner Familie", "mit dem Bus").',
        },
      ],
    },
  ],
};

export function getSprechenSpec(_isA2: boolean = true) {
  return {
    level: 'A2' as const,
    timing: A2_SPRECHEN_TIMING,
    overviewRows: A2_SPRECHEN_OVERVIEW_ROWS,
    reglementItems: A2_SPRECHEN_REGLEMENT_ITEMS,
    rubricRows: A2_SPRECHEN_RUBRIC_ROWS,
    teil1TemplateText: A2_SPRECHEN_TEIL1_TEMPLATE_TEXT,
    answerKeyTipsEn: OSD_A2_ANSWER_KEY_TIPS_EN,
    perTaskMaxPoints: 10,
  };
}


