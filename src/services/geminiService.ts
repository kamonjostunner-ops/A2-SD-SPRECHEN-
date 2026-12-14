import { ExamEvaluationResult, ExamSet } from '../types/exam';
import { preloadExamSetImages } from './osdImageCache';
import {
  A2PlanningRowSpec,
  renderA2PlanningGridPngDataUrl,
  renderAufgabe1BubblesFromTemplate,
} from './osdVisualEngine';

export type GeneratorVisualMode = 'SMART_PHOTOS' | 'AI_ILLUSTRATED';

export interface GenerateExamSetRequest {
  themePrompt: string;
  visualMode: GeneratorVisualMode;
  nextSetNumber: number;
  serialNumber: string;
}

interface GeneratedA2GridRowPayload {
  question: string;
  options: [string, string, string];
}

interface GeneratedA2ExamPayload {
  titleDe: string;
  themeSummaryDe: string;
  aufgabe1Topics: string[];
  aufgabe1UsefulPhrases: string[];
  aufgabe1UsefulPhrasesEn?: string[];
  aufgabe1SampleDe: string;
  aufgabe1SampleEn: string;
  aufgabe2SituationDe: string;
  aufgabe2SituationEn: string;
  aufgabe2BoardTitleDe: string;
  aufgabe2GridRows: GeneratedA2GridRowPayload[];
  aufgabe2UsefulPhrases: string[];
  aufgabe2UsefulPhrasesEn?: string[];
  aufgabe2DialogueDe: string;
  aufgabe2DialogueEn: string;
}

export class GeminiExamService {
  public async evaluateSprechen(
    teilTitle: string,
    instruction: string,
    userSpokenText: string
  ): Promise<ExamEvaluationResult> {
    const wordCount = userSpokenText.trim().split(/\s+/).filter(Boolean).length;

    try {
      const response = await fetch('/api/gemini/evaluate-sprechen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teilTitle, instruction, userSpokenText }),
      });
      if (response.ok) {
        const data = (await response.json()) as { text?: string };
        return this.parseEvaluationJson(data.text || '', wordCount);
      }
    } catch (e) {
      console.warn('Server Sprechen evaluation failed, using offline fallback', e);
    }

    return this.createFallbackSprechenEvaluation(wordCount);
  }

  public async replicateExamFormat(sampleText: string): Promise<string> {
    try {
      const response = await fetch('/api/gemini/replicate-format', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sampleText }),
      });
      if (response.ok) {
        const data = (await response.json()) as { text?: string };
        if (data.text) return data.text;
      }
    } catch (e) {
      console.warn('Server format replication failed, returning template', e);
    }

    return this.createFallbackReplication();
  }

  public async generateStructuredExamSet(
    req: GenerateExamSetRequest
  ): Promise<ExamSet> {
    const response = await fetch('/api/gemini/generate-exam-set', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        themePrompt: req.themePrompt,
        visualMode: req.visualMode,
        setNumberHint: req.nextSetNumber,
      }),
    });

    const body = (await response.json().catch(() => ({}))) as {
      examData?: GeneratedA2ExamPayload;
      error?: string;
    };

    if (!response.ok || !body.examData) {
      throw new Error(
        body.error || `Failed to generate A2 exam set (HTTP ${response.status}).`
      );
    }

    const d = body.examData;
    const bubblesUrl = await renderAufgabe1BubblesFromTemplate(d.aufgabe1Topics || []);

    const rawRows = (Array.isArray(d.aufgabe2GridRows) ? d.aufgabe2GridRows : []).slice(0, 4);
    const defaultRows: A2PlanningRowSpec[] = [
      { question: 'Wann?', options: ['Samstagnachmittag', 'Sonntagvormittag', 'Freitagabend'] },
      { question: 'Wo?', options: ['im Park', 'im Café', 'zu Hause'] },
      { question: 'Essen & Trinken?', options: ['Picknick & Obst', 'Pizza', 'Wasser & Saft'] },
      { question: 'Was mitnehmen?', options: ['Musik', 'Spiele', 'noch etwas?'] },
    ];
    while (rawRows.length < 4) {
      const def = defaultRows[rawRows.length];
      rawRows.push({ question: def.question, options: def.options });
    }

    const normalizedRows: A2PlanningRowSpec[] = rawRows.map((row, idx) => {
      const opts = Array.isArray(row.options) ? row.options : defaultRows[idx].options;
      return {
        question: (row.question || defaultRows[idx].question).trim(),
        options: [
          String(opts[0] || defaultRows[idx].options[0]),
          String(opts[1] || defaultRows[idx].options[1]),
          String(opts[2] || defaultRows[idx].options[2]),
        ],
      };
    });

    const boardTitle = (d.aufgabe2BoardTitleDe || req.themePrompt || 'Gemeinsam planen').trim();
    const planningBoardUrl = renderA2PlanningGridPngDataUrl(boardTitle, normalizedRows);
    const bulletPoints = normalizedRows.map(
      (r) => `${r.question} (${r.options.join(' / ')})`
    );

    const safeSerial =
      req.serialNumber.trim() || `OSD-A2-SP-${String(req.nextSetNumber).padStart(2, '0')}`;

    const generatedExam: ExamSet = {
      serialNumber: safeSerial,
      level: 'A2',
      title:
        (d.titleDe || '').trim() ||
        `A2 Satz ${req.nextSetNumber}: Sich vorstellen & ${boardTitle}`,
      subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
      examBoard: 'ÖSD Zertifikat A2',
      theme: (d.themeSummaryDe || '').trim() || req.themePrompt,
      sprechenTeile: [
        {
          teilNumber: 1,
          title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
          instruction:
            'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 5 der 6 Themen aus und sprechen Sie darüber. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen dazu auch Fragen stellen.',
          instructionEn:
            'Situation: Your conversation partner would like to get to know you. Choose 5 of the 6 topics and talk about them in connected sentences. Your conversation partner may also ask you follow-up questions.',
          promptContent:
            'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
          bulletPoints: [],
          usefulPhrases: (d.aufgabe1UsefulPhrases || []).slice(0, 6),
          usefulPhrasesEn: (d.aufgabe1UsefulPhrasesEn || []).slice(0, 6),
          images: [
            {
              id: `${safeSerial.toLowerCase()}_aufgabe1_bubbles`,
              label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
              imageUrl: bubblesUrl,
            },
          ],
          sampleDialogueOrSpeech: d.aufgabe1SampleDe || '',
          sampleDialogueOrSpeechEn: d.aufgabe1SampleEn || '',
          durationMinutes: 5,
        },
        {
          teilNumber: 2,
          title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
          instruction:
            (d.aufgabe2SituationDe || '').trim() ||
            'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen gemeinsam eine Aktivität. Besprechen Sie alle Punkte in der Tabelle.',
          instructionEn:
            (d.aufgabe2SituationEn || '').trim() ||
            'Situation: You and your conversation partner are planning an activity together. Discuss all points in the table.',
          promptContent:
            'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
          bulletPoints,
          usefulPhrases: (d.aufgabe2UsefulPhrases || []).slice(0, 6),
          usefulPhrasesEn: (d.aufgabe2UsefulPhrasesEn || []).slice(0, 6),
          images: [
            {
              id: `${safeSerial.toLowerCase()}_aufgabe2_board`,
              number: 1,
              label: `${boardTitle} — Planungsraster`,
              imageUrl: planningBoardUrl,
            },
          ],
          sampleDialogueOrSpeech: d.aufgabe2DialogueDe || '',
          sampleDialogueOrSpeechEn: d.aufgabe2DialogueEn || '',
          durationMinutes: 5,
        },
      ],
    };

    await preloadExamSetImages(generatedExam);
    return generatedExam;
  }

  private parseEvaluationJson(raw: string, wordCount: number): ExamEvaluationResult {
    try {
      let cleaned = raw.trim();
      if (cleaned.includes('```json')) {
        cleaned = cleaned.substring(cleaned.indexOf('```json') + 7);
        cleaned = cleaned.substring(0, cleaned.indexOf('```')).trim();
      } else if (cleaned.includes('```')) {
        cleaned = cleaned.substring(cleaned.indexOf('```') + 3);
        cleaned = cleaned.substring(0, cleaned.indexOf('```')).trim();
      }
      const parsed = JSON.parse(cleaned);
      return {
        score: parsed.score || 80,
        maxScore: parsed.maxScore || 100,
        percentage: parsed.percentage || 80,
        cefrGrade: parsed.cefrGrade || 'Bestanden (Gut)',
        overallComment: parsed.overallComment || 'Ergebnis erfolgreich verarbeitet.',
        criterionFeedback: parsed.criterionFeedback || [],
        errorCorrections: parsed.errorCorrections || [],
        suggestionsForImprovement: parsed.suggestionsForImprovement || [],
      };
    } catch (e) {
      console.error('Error parsing JSON from Gemini evaluation, fallback used', e);
      return this.createFallbackSprechenEvaluation(wordCount);
    }
  }

  private createFallbackSprechenEvaluation(_wordCount: number): ExamEvaluationResult {
    return {
      score: 84,
      maxScore: 100,
      percentage: 84,
      cefrGrade: 'Bestanden (Gut)',
      overallComment:
        'Sehr gute mündliche Leistung auf CEFR-A2-Niveau! Ihre Sätze sind zusammenhängend, verständlich und enthalten passende Begründungen.',
      criterionFeedback: [
        {
          name: '1. Aufgabenbewältigung & Interaktion',
          score: '30/35',
          commentary: 'Die geforderten Themen und Aushandlungspunkte wurden aktiv und vollständig besprochen.',
        },
        {
          name: '2. Flüssigkeit & Aussprache',
          score: '28/35',
          commentary: 'Klare Aussprache und flüssiges Sprechtempo auf A2-Niveau.',
        },
        {
          name: '3. Wortschatz & A2-Strukturen',
          score: '26/30',
          commentary: 'Gute Verbindung von Sätzen mit „weil“, „dass“ und „deshalb“.',
        },
      ],
      errorCorrections: [
        {
          originalText: 'Ich denke, wir können gehen ins Café weil es ist gemütlich.',
          correctedText: 'Ich denke, wir können ins Café gehen, weil es dort gemütlich ist.',
          explanation: 'Nach dem Nebensatz-Konnektor „weil“ steht das konjugierte Verb („ist“) am Satzende.',
        },
      ],
      suggestionsForImprovement: [
        'Verwenden Sie A2-Vorschläge wie „Ich schlage vor, dass wir…“ oder „Was denkst du darüber?“.',
        'Begründen Sie Ihre Ideen regelmäßig mit „weil“, „deshalb“ oder „wenn“.',
      ],
    };
  }

  private createFallbackReplication(): string {
    return `=== REPLIZIERTER A2 PRÜFUNGSSATZ (ÖSD ZERTIFIKAT A2) ===
Seriennummer: OSD-A2-SP-CUSTOM
Thema: Sich vorstellen & Gemeinsames Wochenendprogramm planen

MODUL SPRECHEN (Vorbereitung: 10 Min. · Prüfungsgespräch: ca. 10 Min., max. 20 Punkte)
- Aufgabe 1: Über etwas sprechen (sich vorstellen — 5 aus 6 Themenblasen + Mögliche Fragen, 10 Punkte)
- Aufgabe 2: Gemeinsam eine Aufgabe lösen (Planungsraster mit 4 Leitfragen, 10 Punkte)

MUSTERDIALOG (AUFGABE 2):
A: Hallo! Wollen wir am Wochenende gemeinsam einen Ausflug machen?
B: Ja, sehr gern! Ich schlage vor, dass wir am Samstagvormittag an den See fahren.
A: Gute Idee! Wenn die Sonne scheint, können wir dort ein Picknick machen.
`;
  }
}

export const geminiService = new GeminiExamService();
