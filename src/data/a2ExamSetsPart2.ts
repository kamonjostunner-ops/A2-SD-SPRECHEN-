import { ExamSet } from '../types/exam';
import {
  renderAufgabe1BubblesPngDataUrl,
  renderA2PlanningGridPngDataUrl,
} from '../services/osdVisualEngine';

const A2_TEIL1_INSTRUCTION_DE =
  'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 5 der 6 Themen aus und sprechen Sie darüber. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen dazu auch Fragen stellen.';

const A2_TEIL1_INSTRUCTION_EN =
  'Situation: Your conversation partner would like to get to know you. Choose 5 of the 6 topics and talk about them in connected sentences. Your conversation partner may also ask you follow-up questions.';

export const OSD_A2_EXAM_SETS_PART2: ExamSet[] = [
  // ============================================================================
  // A2 SET 7: Wohnungseinweihung feiern
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-07',
    level: 'A2',
    title: 'A2 Satz 7: Sich vorstellen & Wohnungseinweihung',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Wohnen, Nachbarn, Einkaufen, Kochen, Freizeit & Wohnungseinweihung feiern',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Vor zwei Monaten bin ich in eine neue Wohnung umgezogen.',
          'Am besten gefällt mir das helle Wohnzimmer mit dem Balkon.',
          'Unsere Nachbarn sind sehr hilfsbereit und freundlich.',
          'Für die neue Wohnung kaufe ich gern Pflanzen und Lampen.',
          'Abends koche ich am liebsten etwas Schnelles mit frischem Gemüse.',
          'Am Wochenende lade ich oft Freunde zum Essen ein.',
        ],
        usefulPhrasesEn: [
          'Two months ago I moved into a new apartment.',
          'What I like best is the bright living room with the balcony.',
          'Our neighbors are very helpful and friendly.',
          'For the new apartment I like buying plants and lamps.',
          'In the evening I prefer cooking something quick with fresh vegetables.',
          'On the weekend I often invite friends over for dinner.',
        ],
        images: [
          {
            id: 'a2_set7_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Neue Wohnung?',
              'Nachbarn?',
              'Kochen?',
              '... kaufe gern ...',
              'Freunde?',
              'Wochenende?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Neue Wohnung?:
Ich wohne seit zwei Monaten in einer Zweizimmerwohnung im dritten Stock. Sie liegt ruhig und in der Nähe einer Straßenbahnhaltestelle. Besonders schön finde ich den kleinen Balkon zum Innenhof.

• Nachbarn?:
Im Haus wohnen viele junge Familien und ältere Leute. Gleich am ersten Tag haben mir die Nachbarn geholfen, schwere Kartons zu tragen. Wir grüßen uns immer freundlich auf der Treppe.

• Kochen?:
Seit ich eine größere Küche habe, koche ich fast jeden Tag selbst. Am liebsten bereite ich Pasta, Gemüsesuppe oder Ofenkartoffeln zu. Am Sonntag backe ich manchmal einen Apfelkuchen.

• ... kaufe gern ...:
Ich kaufe gern kleine Dekorationen, Grünpflanzen und bunte Kissen für mein Wohnzimmer ein. Dadurch wird die Wohnung gleich viel gemütlicher.

• Wochenende?:
Am Wochenende schlafe ich aus, frühstücke gemütlich auf dem Balkon und räume ein wenig auf. Am Nachmittag treffe ich Freunde im Café oder gehe spazieren.

• Mögliche Frage 1 — Wie lange brauchen Sie von Ihrer Wohnung zur Arbeit?:
Mit der Straßenbahn brauche ich genau fünfzehn Minuten bis ins Büro.

• Mögliche Frage 2 — Welches Möbelstück möchten Sie noch kaufen?:
Ich brauche noch ein großes Bücherregal für das Wohnzimmer und einen Schreibtischstuhl.

• Mögliche Frage 3 — Haben Sie schon Gäste in Ihre neue Wohnung eingeladen?:
Ja, letzte Woche waren meine Eltern zum Kaffee und Kuchen da.`,
        sampleDialogueOrSpeechEn: `• New Apartment?:
I have been living in a two-room apartment on the third floor for two months. It is quiet and near a tram stop. I find the small balcony facing the courtyard especially nice.

• Neighbors?:
Many young families and older people live in the building. Right on the first day the neighbors helped me carry heavy boxes. We always greet each other warmly on the stairs.

• Cooking?:
Since having a bigger kitchen, I cook almost every day myself. I most like preparing pasta, vegetable soup, or baked potatoes. On Sundays I sometimes bake an apple cake.

• ... like buying ...:
I like buying small decorations, green plants, and colorful cushions for my living room. That makes the apartment feel much cozier right away.

• Weekend?:
On the weekend I sleep in, have a relaxed breakfast on the balcony, and tidy up a bit. In the afternoon I meet friends at a café or go for a walk.

• Follow-Up Question 1 — How long does it take from your apartment to work?:
By tram it takes me exactly fifteen minutes to get to the office.

• Follow-Up Question 2 — Which piece of furniture would you still like to buy?:
I still need a large bookshelf for the living room and a desk chair.

• Follow-Up Question 3 — Have you already invited guests to your new apartment?:
Yes, last week my parents came over for coffee and cake.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie sind vor Kurzem umgezogen und planen mit Ihrer Mitbewohnerin / Ihrem Mitbewohner eine kleine Wohnungseinweihung für Freunde und Nachbarn. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You recently moved and are planning a small housewarming party for friends and neighbors with your roommate. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Freitagabend / Samstagabend / Sonntagnachmittag)',
          'Wen einladen? (nur enge Freunde / auch Nachbarn / Kurskollegen)',
          'Essen & Trinken? (Fingerfood & Salate / Pizza / Getränke)',
          'Was noch organisieren? (Musik / Dekoration / ?)',
        ],
        usefulPhrases: [
          'Wollen wir am nächsten Samstagabend unsere Wohnungseinweihung feiern?',
          'Es wäre höflich, wenn wir auch die Nachbarn von nebenan einladen.',
          'Statt zu kochen können wir Fingerfood und frische Salate vorbereiten.',
          'Wir sollten vorher in der Küche genug Gläser und Teller bereitstellen.',
          'Ich kann eine ruhige Playlist für den Abend zusammenstellen.',
          'Dann informieren wir die Nachbarn im Haus kurz mit einem Zettel.',
        ],
        usefulPhrasesEn: [
          'Shall we celebrate our housewarming next Saturday evening?',
          'It would be polite if we also invited the neighbors next door.',
          'Instead of cooking, we can prepare finger food and fresh salads.',
          'Beforehand we should set out enough glasses and plates in the kitchen.',
          'I can put together a relaxed playlist for the evening.',
          'Then we will briefly inform the neighbors in the building with a note.',
        ],
        images: [
          {
            id: 'a2_set7_aufgabe2_einweihung',
            number: 1,
            label: 'Wohnungseinweihung feiern — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Wohnungseinweihung feiern', [
              { question: 'Wann?', options: ['Freitagabend', 'Samstagabend', 'Sonntagnachmittag'] },
              { question: 'Wen einladen?', options: ['nur Freunde', 'auch Nachbarn', 'mit Kursgruppe'] },
              { question: 'Essen & Trinken?', options: ['Salate & Fingerfood', 'Pizza bestellen', 'Saft & Getränke'] },
              { question: 'Was organisieren?', options: ['Musik & Spiele', 'Kerzen & Blumen', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Unsere Wohnung ist endlich fast fertig eingerichtet! Sollen wir bald eine kleine Einweihungsparty machen?
B: Ja, sehr gern! Wann hast du Zeit? Vielleicht nächsten Samstagabend ab 19 Uhr?
A: Samstagabend passt perfekt, weil am Sonntag niemand arbeiten muss.
B: Wen sollen wir alles einladen? Nur unsere engen Freunde oder auch die neuen Nachbarn?
A: Ich finde, wir sollten sechs Freunde und die zwei netten Nachbarn von nebenan einladen. Dann lernen wir uns besser kennen.
B: Gute Idee! Und wenn wir acht bis zehn Leute sind, passt auch noch jeder ins Wohnzimmer.
A: Genau. Was wollen wir für Essen und Trinken vorbereiten?
B: Am einfachsten wäre es, drei große Pizzen zu bestellen. Dazu kann ich einen bunten Salat machen.
A: Klasse, und ich backe noch kleine Käsespieße und kaufe Mineralwasser, Saft und Limonade ein.
B: Vergiss nicht, ein paar Servietten und Kerzen zu besorgen, dann sieht der Tisch gleich festlich aus!
A: Stimmt, ich kaufe Blumen und Teelichter für den Esstisch. Kümmerst du dich um die Musik?
B: Klar! Ich bringe meine Lautsprecher mit und spiele leise Hintergrundmusik, damit wir uns gut unterhalten können.
A: Perfekt. Soll ich am Donnerstag schon einen freundlichen Zettel an die Haustür hängen, falls es etwas lauter wird?
B: Ja, das ist sehr rücksichtsvoll. Dann verschicke ich heute Abend die Einladungen!`,
        sampleDialogueOrSpeechEn: `A: Our apartment is finally almost finished! Should we have a small housewarming party soon?
B: Yes, gladly! When do you have time? Maybe next Saturday evening starting at 7 p.m.?
A: Saturday evening fits perfectly because nobody has to work on Sunday.
B: Whom should we invite? Only our close friends or also the new neighbors?
A: I think we should invite six friends and the two nice neighbors from next door. Then we get to know each other better.
B: Good idea! And with eight to ten people, everyone will still fit in the living room.
A: Exactly. What do we want to prepare for food and drinks?
B: The easiest thing would be to order three large pizzas. With that I can make a colorful salad.
A: Great, and I'll bake little cheese skewers and buy mineral water, juice, and lemonade.
B: Don't forget to get some napkins and candles, then the table looks festive right away!
A: True, I'll buy flowers and tea lights for the dining table. Will you take care of the music?
B: Sure! I'll bring my speakers and play soft background music so we can chat comfortably.
A: Perfect. Should I hang a friendly note on the building door on Thursday in case it gets a little louder?
B: Yes, that is very considerate. Then I will send out the invitations tonight!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 8: Fahrradtour am Wochenende
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-08',
    level: 'A2',
    title: 'A2 Satz 8: Sich vorstellen & Fahrradtour planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Verkehrsmittel, Natur, Sport, Wetter, Urlaub & Fahrradtour am Wochenende',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'In der Stadt fahre ich fast jeden Tag mit dem Fahrrad.',
          'Bei sonnigem Wetter bin ich am liebsten draußen in der Natur.',
          'Sport an der frischen Luft macht den Kopf wieder frei.',
          'Wenn es stark regnet, nehme ich lieber die Straßenbahn.',
          'Letzten Sommer habe ich eine zweitägige Radtour gemacht.',
          'Für unterwegs nehme ich immer Wasser und eine Regenjacke mit.',
        ],
        usefulPhrasesEn: [
          'In the city I ride my bicycle almost every day.',
          'When the weather is sunny, I love being outside in nature best.',
          'Sports in the fresh air clears my head again.',
          'When it rains heavily, I prefer taking the tram.',
          'Last summer I went on a two-day bicycle tour.',
          'For the road I always take water and a rain jacket with me.',
        ],
        images: [
          {
            id: 'a2_set8_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Verkehrsmittel?',
              'Sport?',
              'Natur?',
              'Wetter?',
              '... fahre gern ...',
              'Reisen?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Verkehrsmittel?:
Ich habe kein eigenes Auto, weil die Parkplätze in der Stadt teuer sind. Zur Arbeit und zum Sprachkurs fahre ich meistens mit dem Fahrrad oder der S-Bahn. Das geht schnell und schont die Umwelt.

• Sport?:
Dreimal pro Woche mache ich Sport. Im Sommer fahre ich abends dreißig Kilometer Rad am Fluss entlang, und im Winter gehe ich einmal in der Woche schwimmen.

• Natur?:
Ich verbringe sehr gerne Zeit im Wald und in den Bergen. Wenn ich am Wochenende viel in der Natur bin, schlafe ich danach besonders gut und habe neue Energie.

• Wetter?:
Mein Lieblingswetter ist ein warmer Frühlingstag mit zwanzig Grad und leichtem Wind. Bei extremer Hitze bleibe ich mittags lieber im Schatten.

• ... fahre gern ...:
Ich fahre gern mit Freunden am Wochenende aus der Stadt heraus. Unterwegs machen wir oft Pausen in kleinen Dörfern und trinken dort Kaffee.

• Mögliche Frage 1 — Wie lange fahren Sie schon regelmäßig Fahrrad?:
Seit vier Jahren fahre ich fast das ganze Jahr über zur Arbeit.

• Mögliche Frage 2 — Was machen Sie, wenn Ihr Fahrrad kaputt ist?:
Kleine Reparaturen wie einen Platten mache ich selbst, ansonsten gehe ich in die Fahrradwerkstatt um die Ecke.

• Mögliche Frage 3 — Wohin möchten Sie bald einmal eine Radtour machen?:
Ich möchte gerne entlang der Donau von Passau bis Wien fahren.`,
        sampleDialogueOrSpeechEn: `• Transport?:
I don't own a car because parking in the city is expensive. To work and to my language course I usually go by bicycle or S-Bahn. That is fast and protects the environment.

• Sports?:
Three times a week I do sports. In summer I cycle thirty kilometers along the river in the evening, and in winter I go swimming once a week.

• Nature?:
I love spending time in the forest and in the mountains. When I spend a lot of time outdoors on the weekend, I sleep especially well afterward and have fresh energy.

• Weather?:
My favorite weather is a warm spring day with twenty degrees and a light breeze. In extreme heat I prefer staying in the shade at noon.

• ... like traveling/riding ...:
I like riding out of the city with friends on the weekend. Along the way we often take breaks in small villages and drink coffee there.

• Follow-Up Question 1 — How long have you been cycling regularly?:
For four years I have been riding to work almost all year round.

• Follow-Up Question 2 — What do you do when your bicycle breaks down?:
Small repairs like a flat tire I do myself; otherwise I go to the bike shop around the corner.

• Follow-Up Question 3 — Where would you like to take a bike tour soon?:
I would like to ride along the Danube from Passau to Vienna.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten am Wochenende zusammen eine Fahrrad-Tour machen. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to go on a bicycle tour together on the weekend. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann und wie lange? (Tag? / Uhrzeit? / wie lange?)',
          'Wohin fahren? (in die Berge? / zum Meer? / wohin sonst?)',
          'Was brauchen wir? (Sonnenbrille? / Sportkleidung? / Wasserflasche?)',
          'Und danach? (schwimmen? / etwas essen? / ausruhen?)',
        ],
        usefulPhrases: [
          'Wollen wir am Samstag eine gemeinsame Fahrrad-Tour machen?',
          'Um 9 Uhr morgens ist es noch kühl und die Straßen sind frei.',
          'Wir können ungefähr drei Stunden lang in die Berge fahren.',
          'Vergiss bitte deine Sonnenbrille, Sportkleidung und eine Wasserflasche nicht.',
          'Danach können wir im See schwimmen oder zusammen etwas essen.',
          'Zum Schluss ruhen wir uns eine Stunde im Schatten aus.',
        ],
        usefulPhrasesEn: [
          'Shall we go on a bicycle tour together on Saturday?',
          'At 9 a.m. in the morning it is still cool and the roads are clear.',
          'We can ride into the mountains for about three hours.',
          'Please do not forget your sunglasses, sportswear, and a water bottle.',
          'Afterward we can swim in the lake or eat something together.',
          'Finally we can rest for an hour in the shade.',
        ],
        images: [
          {
            id: 'a2_set8_aufgabe2_radtour',
            number: 1,
            label: 'Eine Fahrrad-Tour machen — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Eine Fahrrad-Tour machen', [
              { question: 'Wann und wie lange?', options: ['Tag?', 'Uhrzeit?', 'wie lange?'] },
              { question: 'Wohin fahren?', options: ['in die Berge?', 'zum Meer?', 'wohin sonst?'] },
              { question: 'Was brauchen wir?', options: ['Sonnenbrille?', 'Sportkleidung?', 'Wasserflasche?'] },
              { question: 'Und danach?', options: ['schwimmen?', 'etwas essen?', 'ausruhen?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Am Wochenende soll das Wetter richtig schön werden. Wollen wir zusammen eine Fahrrad-Tour machen?
B: Ja, sehr gern! An welchem Tag und um wie viel Uhr wollen wir losfahren?
A: Ich finde Samstag um 9 Uhr morgens am besten. Wie lange wollen wir denn fahren?
B: Ungefähr drei oder vier Stunden – bis zum Mittagessen wäre ideal. Wohin sollen wir fahren? In die Berge oder lieber zum Meer?
A: Zum Meer ist es von hier zu weit. Ich schlage vor, dass wir in die Berge fahren – dort gibt es einen schönen Radweg durch den Wald, oder an den kleinen See.
B: Ja, der Weg in die Berge gefällt mir sehr! Was brauchen wir für die Tour?
A: Wenn die Sonne stark scheint, brauchen wir unbedingt eine Sonnenbrille und bequeme Sportkleidung.
B: Genau! Außerdem sollte jeder eine große Wasserflasche und einen Fahrradhelm mitnehmen.
A: Was wollen wir danach machen, wenn wir angekommen sind?
B: Ich hätte große Lust, erst eine Runde im kühlen Wasser zu schwimmen und danach in einem Gasthof etwas Warmes zu essen!
A: Gute Idee! Und nach dem Essen können wir uns auf der Wiese noch ein bisschen ausruhen, bevor wir zurückfahren.
B: Perfekt! Dann treffen wir uns am Samstag um 9 Uhr vor dem Bahnhof.`,
        sampleDialogueOrSpeechEn: `A: Hello! The weather is supposed to be really nice on the weekend. Shall we go on a bicycle tour together?
B: Yes, gladly! On which day and at what time do we want to set off?
A: I think Saturday at 9 a.m. in the morning is best. How long do we want to ride?
B: About three or four hours—until lunch would be ideal. Where should we ride? To the mountains or rather to the sea?
A: To the sea is too far from here. I suggest that we ride into the mountains—there is a nice bike path through the forest, or to the small lake.
B: Yes, I really like the route into the mountains! What do we need for the tour?
A: When the sun shines brightly, we definitely need sunglasses and comfortable sportswear.
B: Exactly! In addition, everyone should bring a large water bottle and a bike helmet.
A: What do we want to do afterward once we arrive?
B: I would really love to swim a lap in the cool water first and then eat something warm at an inn!
A: Good idea! And after eating we can rest a bit on the meadow before riding back.
B: Perfect! Then we'll meet on Saturday at 9 a.m. in front of the train station.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 9: Zusammen einen Kurs besuchen
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-09',
    level: 'A2',
    title: 'A2 Satz 9: Sich vorstellen & Zusammen einen Kurs besuchen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Sprachenlernen, Medien, Beruf, Kurse & Zusammen einen Kurs besuchen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich lerne Deutsch, weil ich hier arbeiten und Freunde finden möchte.',
          'Am meisten helfen mir kurze Gespräche im Alltag und Hörtexte.',
          'Jeden Morgen höre ich zehn Minuten deutsche Nachrichten.',
          'Wenn ich ein Wort nicht verstehe, schlage ich es im Wörterbuch nach.',
          'Mein Ziel ist es, bald fließend über Alltagsthemen zu sprechen.',
          'In einer Lerngruppe macht das Üben viel mehr Spaß als allein.',
        ],
        usefulPhrasesEn: [
          'I am learning German because I want to work and make friends here.',
          'Short everyday conversations and listening texts help me the most.',
          'Every morning I listen to German news for ten minutes.',
          'When I do not understand a word, I look it up in the dictionary.',
          'My goal is to soon speak fluently about everyday topics.',
          'Practicing in a study group is much more fun than alone.',
        ],
        images: [
          {
            id: 'a2_set9_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Sprachen lernen?',
              'Medien & Internet?',
              'Beruf & Zukunft?',
              '... übe gern ...',
              'Tagesablauf?',
              'Bücher?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Sprachen lernen?:
Ich spreche Englisch, Spanisch und lerne seit eineinhalb Jahren Deutsch. Am Anfang fand ich die Artikel schwer, aber jetzt klappt es schon viel besser. Wichtig ist für mich, jeden Tag laut zu sprechen.

• Medien & Internet?:
Auf meinem Handy benutze ich Lern-Apps für neue Vokabeln. Abends schaue ich oft kurze Videos oder Kochsendungen mit deutschen Untertiteln, weil man dabei sehr natürliche Sätze hört.

• Beruf & Zukunft?:
In meinem Heimatland habe ich als Bürokaufmann gearbeitet. Sobald ich die A2-Prüfung bestanden habe, möchte ich einen B1-Berufssprachkurs machen und mich bei einer Firma bewerben.

• ... übe gern ...:
Ich übe gern Dialoge mit anderen Kursteilnehmern. Wenn man gemeinsam Rollenspiele spricht, verliert man die Angst vor Fehlern.

• Bücher?:
Letzte Woche habe ich mir ein kleines Lesebuch für das Niveau A2 aus der Stadtbibliothek ausgeliehen. Jeden Abend vor dem Schlafen lese ich ein Kapitel.

• Mögliche Frage 1 — Was fällt Ihnen im Deutschen besonders leicht oder schwer?:
Das Lesen fällt mir ziemlich leicht, aber bei schnellen Telefongesprächen muss ich manchmal noch nachfragen.

• Mögliche Frage 2 — Wie viele Stunden lernen Sie pro Woche zu Hause?:
Neben dem Kurs lerne ich ungefähr vier bis fünf Stunden pro Woche zu Hause.

• Mögliche Frage 3 — Haben Sie schon einmal mit einem Sprachtandem geübt?:
Noch nicht, aber ich möchte das diesen Monat unbedingt ausprobieren.`,
        sampleDialogueOrSpeechEn: `• Learning Languages?:
I speak English, Spanish, and have been learning German for one and a half years. At the beginning I found the articles difficult, but now it works much better. For me it is important to speak out loud every day.

• Media & Internet?:
On my phone I use learning apps for new vocabulary. In the evening I often watch short videos or cooking shows with German subtitles because you hear very natural sentences that way.

• Career & Future?:
In my home country I worked as an office clerk. As soon as I pass the A2 exam, I would like to take a B1 vocational language course and apply to a company.

• ... like practicing ...:
I like practicing dialogues with other course participants. When you speak roleplays together, you lose the fear of making mistakes.

• Books?:
Last week I borrowed a small reading book for level A2 from the city library. Every evening before sleeping I read one chapter.

• Follow-Up Question 1 — What do you find especially easy or hard in German?:
Reading feels quite easy for me, but on fast phone calls I sometimes still need to ask again.

• Follow-Up Question 2 — How many hours a week do you study at home?:
Besides the course I study about four to five hours per week at home.

• Follow-Up Question 3 — Have you ever practiced with a language tandem?:
Not yet, but I definitely want to try that this month.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten nach dem Deutschkurs zusammen einen neuen Kurs besuchen. Besprechen Sie alle Fragen in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to attend a new course together after the German course. Discuss all questions in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Was? (Computerkurs? / Sprachkurs: Englisch? / Kochkurs?)',
          'Wann? (vormittags oder nachmittags? / abends? / Wochenende?)',
          'Wo informieren? (Internet? / Arbeitsamt? / Zeitung?)',
          'Wie fahren? (Bus? / Auto? / Straßenbahn?)',
        ],
        usefulPhrases: [
          'Welchen Kurs möchtest du gern zusammen mit mir besuchen?',
          'Ein Computerkurs oder ein Englischkurs ist sehr nützlich für die Arbeit.',
          'Abends nach 18 Uhr haben wir beide nach der Arbeit Zeit.',
          'Wir können im Internet oder beim Arbeitsamt nach guten Kursen schauen.',
          'Die Zeitung hat oft auch Anzeigen von der Volkshochschule.',
          'Zur Schule fahren wir am schnellsten direkt mit der Straßenbahn.',
        ],
        usefulPhrasesEn: [
          'Which course would you like to attend together with me?',
          'A computer course or an English course is very useful for work.',
          'In the evening after 6 p.m. we both have time after work.',
          'We can look on the internet or at the employment office for good courses.',
          'The newspaper often also has ads from the adult education center.',
          'To the school we travel fastest directly by tram.',
        ],
        images: [
          {
            id: 'a2_set9_aufgabe2_kurs',
            number: 1,
            label: 'Zusammen einen Kurs besuchen — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Zusammen einen Kurs besuchen', [
              { question: 'Was?', options: ['Computerkurs?', 'Sprachkurs: Englisch?', 'Kochkurs?'] },
              { question: 'Wann?', options: ['vormittags oder nachmittags?', 'abends?', 'Wochenende?'] },
              { question: 'Wo informieren?', options: ['Internet?', 'Arbeitsamt?', 'Zeitung?'] },
              { question: 'Wie fahren?', options: ['Bus?', 'Auto?', 'Straßenbahn?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Unser Deutschkurs endet bald. Sollen wir zusammen einen anderen Kurs besuchen?
B: Oh ja, tolle Idee! Was möchtest du denn lernen – einen Computerkurs, einen Englischkurs oder einen Kochkurs?
A: Kochen macht Spaß, aber für meinen Beruf wäre ein Computerkurs oder ein Sprachkurs Englisch viel wichtiger. Was meinst du?
B: Ein Computerkurs hilft uns beiden wirklich weiter, weil man heute in fast jedem Büro gute Computerkenntnisse braucht!
A: Einverstanden, dann nehmen wir einen Computerkurs! Wann passt es dir zeitlich am besten: vormittags, nachmittags, abends oder am Wochenende?
B: Vormittags und nachmittags muss ich leider arbeiten. Wie wäre es zweimal pro Woche abends um 18 Uhr?
A: Abends um 18 Uhr passt mir auch perfekt! Dann haben wir das Wochenende noch frei. Wo können wir uns über freie Plätze informieren?
B: Am schnellsten finden wir Angebote im Internet auf der Seite der Volkshochschule. Ich kann aber morgen auch beim Arbeitsamt nachfragen.
A: Super, und ich schaue zusätzlich in die Samstagszeitung, dort stehen oft neue Kurstermine.
B: Und wie fahren wir abends zum Kursgebäude? Mit dem Bus, dem Auto oder der Straßenbahn?
A: Mit dem Auto findet man im Zentrum schwer einen Parkplatz. Die Straßenbahn fährt alle fünf Minuten und hält direkt vor der Schule!
B: Klasse! Dann fahren wir zusammen mit der Straßenbahn, und heute Abend suche ich schon im Internet passende Kurse heraus.`,
        sampleDialogueOrSpeechEn: `A: Hello! Our German course is ending soon. Should we attend another course together?
B: Oh yes, great idea! What would you like to learn—a computer course, an English course, or a cooking class?
A: Cooking is fun, but for my job a computer course or an English language course would be much more important. What do you think?
B: A computer course really helps both of us because nowadays you need good computer skills in almost every office!
A: Agreed, then let's take a computer course! When does it suit your schedule best: in the morning, afternoon, evening, or on the weekend?
B: Unfortunately I have to work in the morning and afternoon. How about twice a week in the evening at 6 p.m.?
A: Evenings at 6 p.m. works perfectly for me too! Then we still have the weekend free. Where can we find information about available spots?
B: Fastest is finding offers on the internet on the adult education center website. However, I can also ask at the employment office tomorrow.
A: Great, and I'll also check Saturday's newspaper; new course dates are often listed there.
B: And how shall we commute to the school building in the evening? By bus, car, or tram?
A: By car it is hard to find parking in the center. The tram runs every five minutes and stops right in front of the school!
B: Awesome! Then we'll take the tram together, and tonight I'll already look up suitable courses online.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 10: Kinobesuch mit Freunden
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-10',
    level: 'A2',
    title: 'A2 Satz 10: Sich vorstellen & Kinobesuch planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Filme, Musik, Freizeit, Freunde, Essen & Kinobesuch mit Freunden',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Am liebsten schaue ich Komödien und interessante Dokumentarfilme.',
          'Wenn ein guter Film läuft, gehe ich gern ins Kino.',
          'Am Wochenende treffe ich mich am Abend oft mit Freunden.',
          'Nach dem Kino gehen wir meistens noch etwas Kleines essen.',
          'Unter der Woche arbeite ich viel und habe abends weniger Zeit.',
          'Filme auf Deutsch helfen mir, die Aussprache besser zu verstehen.',
        ],
        usefulPhrasesEn: [
          'I like watching comedies and interesting documentaries best.',
          'When a good movie is playing, I like going to the cinema.',
          'On the weekend I often meet up with friends in the evening.',
          'After the cinema we usually go eat something small.',
          'During the week I work a lot and have less time in the evening.',
          'Movies in German help me understand pronunciation better.',
        ],
        images: [
          {
            id: 'a2_set10_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Filme & Kino?',
              'Freizeit?',
              'Freunde?',
              'Essen?',
              '... schaue gern ...',
              'Abend?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Filme & Kino?:
Ich sehe sehr gern Filme, besonders Familienkomödien und spannende Abenteuerfilme. Ungefähr einmal im Monat gehe ich ins Kino, weil dort die große Leinwand und der Ton einfach besser sind als zu Hause.

• Freizeit?:
In meiner Freizeit lese ich Zeitschriften, gehe spazieren oder koche mit Freunden. Am wichtigsten ist mir, am Wochenende ein wenig abzuschalten und nichts für die Arbeit zu tun.

• Freunde?:
Meine drei besten Freunde kenne ich schon seit mehreren Jahren. Auch wenn alle viel arbeiten, schreiben wir uns fast täglich und treffen uns mindestens zweimal im Monat.

• Essen?:
Abends esse ich gern warm, zum Beispiel eine Suppe oder gegrillten Fisch mit Reis. Wenn ich unterwegs bin, mag ich aber auch eine gute Pizza.

• ... schaue gern ...:
Ich schaue gern kurze Dokumentationen über Natur, Tiere und andere Länder. Dabei lerne ich oft neue deutsche Wörter.

• Mögliche Frage 1 — Schauen Sie Filme lieber allein zu Hause oder im Kino?:
Bei Blockbustern gehe ich lieber mit Freunden ins Kino, weil man danach gleich über den Film sprechen kann.

• Mögliche Frage 2 — Welchen Film haben Sie zuletzt gesehen?:
Vor zwei Wochen habe ich eine österreichische Komödie gesehen und musste viel lachen.

• Mögliche Frage 3 — Essen Sie im Kino Popcorn oder Nachos?:
Ich kaufe meistens eine kleine Tüte salziges Popcorn und eine Flasche Wasser.`,
        sampleDialogueOrSpeechEn: `• Movies & Cinema?:
I really like watching movies, especially family comedies and exciting adventure films. About once a month I go to the cinema because the big screen and sound there are simply better than at home.

• Free Time?:
In my free time I read magazines, go for walks, or cook with friends. What matters most to me is unwinding a bit on the weekend and doing nothing for work.

• Friends?:
I have known my three best friends for several years already. Even though everyone works a lot, we text each other almost daily and meet at least twice a month.

• Food?:
In the evening I like eating something warm, for example soup or grilled fish with rice. When I am out and about, though, I also enjoy a good pizza.

• ... like watching ...:
I like watching short documentaries about nature, animals, and other countries. In doing so I often learn new German words.

• Follow-Up Question 1 — Do you prefer watching movies alone at home or in the cinema?:
For blockbusters I prefer going to the cinema with friends because afterward you can talk about the movie right away.

• Follow-Up Question 2 — What movie did you watch most recently?:
Two weeks ago I watched an Austrian comedy and had to laugh a lot.

• Follow-Up Question 3 — Do you eat popcorn or nachos at the cinema?:
I usually buy a small bag of salted popcorn and a bottle of water.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten nächste Woche mit einer Gruppe von Freunden ins Kino gehen. Besprechen Sie gemeinsam alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner want to go to the cinema next week with a group of friends. Discuss all points in the table together.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Freitagabend / Samstag 20 Uhr / Kinotag)',
          'Welcher Film? (Komödie / Abenteuerfilm / Dokumentarfilm)',
          'Welches Kino? (im Zentrum / Multiplex-Kino / altes Kino)',
          'Danach? (noch Pizza essen / ins Café gehen / ?)',
        ],
        usefulPhrases: [
          'Am Kinotag sind die Eintrittskarten meistens viel günstiger.',
          'Eine Komödie gefällt fast allen in unserer Gruppe.',
          'Das Kino im Zentrum erreicht man ganz einfach mit der U-Bahn.',
          'Sollen wir die Tickets schon heute Abend online reservieren?',
          'Nach dem Film können wir noch zusammen eine Pizza essen gehen.',
          'Ich schicke euch gleich den Link zum Kinoprogramm.',
        ],
        usefulPhrasesEn: [
          'On discount cinema day the tickets are usually much cheaper.',
          'Almost everyone in our group enjoys a comedy.',
          'The cinema in the center is very easy to reach by subway.',
          'Should we reserve the tickets online tonight already?',
          'After the movie we can still go eat a pizza together.',
          'I will send you the link to the cinema schedule right away.',
        ],
        images: [
          {
            id: 'a2_set10_aufgabe2_kino',
            number: 1,
            label: 'Kinobesuch mit Freunden — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Kinobesuch mit Freunden', [
              { question: 'Wann?', options: ['Freitagabend', 'Samstag 20 Uhr', 'Kinotag Montag'] },
              { question: 'Welcher Film?', options: ['Komödie', 'Abenteuerfilm', 'Dokumentarfilm'] },
              { question: 'Welches Kino?', options: ['Kino im Zentrum', 'Multiplex-Kino', 'am Bahnhof'] },
              { question: 'Danach?', options: ['Pizza essen', 'ins Café gehen', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir wollen nächste Woche mit fünf Freunden ins Kino gehen. Welcher Abend passt dir am besten?
B: Ich würde sagen, Samstag um 20 Uhr ist am besten. Unter der Woche sind alle nach der Arbeit müde.
A: Stimmt, am Samstag haben wir danach auch keinen Stress. Welchen Film sollen wir anschauen?
B: Es läuft gerade eine neue deutsche Komödie. Die Kritiken sind sehr gut, und das versteht auch jeder gut.
A: Klasse, Komödien mag ich auch viel lieber als traurige Filme! Und in welches Kino gehen wir?
B: Ich schlage das kleine Kino im Zentrum vor. Es liegt direkt bei der U-Bahn-Station, und die Sitze sind super bequem.
A: Einverstanden! Sollen wir die Karten vorher im Internet kaufen, damit wir zusammensitzen können?
B: Unbedingt! Am Samstagabend sind gute Plätze schnell ausverkauft. Wenn du willst, buche ich heute für alle sechs Karten.
A: Das ist sehr nett von dir! Ich überweise dir mein Geld sofort. Was machen wir nach dem Film?
B: Der Film endet um 22 Uhr. Wollen wir danach noch um die Ecke eine Pizza essen gehen oder in ein Café?
A: Eine warme Pizza wäre super, da haben viele von uns bestimmt Hunger!
B: Gut, dann reserviere ich gleich auch einen Tisch für sechs Personen in der Pizzeria.
A: Vergessen wir nicht: Wir treffen uns eine halbe Stunde früher vor dem Kino, damit wir noch Popcorn kaufen können.
B: Abgemacht! Bis nächsten Samstag um 19:30 Uhr vor dem Kino!`,
        sampleDialogueOrSpeechEn: `A: Hello! We want to go to the cinema next week with five friends. Which evening suits you best?
B: I would say Saturday at 8 p.m. is best. During the week everyone is tired after work.
A: True, on Saturday we also have no stress afterward. Which movie should we watch?
B: A new German comedy is playing right now. The reviews are very good, and everyone can understand it well too.
A: Great, I also like comedies much better than sad movies! And which cinema shall we go to?
B: I suggest the small cinema in the city center. It is right by the subway station, and the seats are super comfortable.
A: Agreed! Should we buy the tickets online beforehand so we can sit together?
B: Definitely! On Saturday evening good seats sell out quickly. If you want, I'll book six tickets for everyone today.
A: That is very kind of you! I'll transfer my money to you right away. What shall we do after the movie?
B: The movie ends at 10 p.m. Do we want to go eat a pizza around the corner afterward or go to a café?
A: A warm pizza would be great, many of us will surely be hungry then!
B: Good, then I'll reserve a table for six people at the pizzeria as well.
A: Let's not forget: we'll meet half an hour earlier in front of the cinema so we can still buy popcorn.
B: Deal! See you next Saturday at 7:30 p.m. in front of the cinema!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 11: Geschenk für die Deutschlehrerin
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-11',
    level: 'A2',
    title: 'A2 Satz 11: Sich vorstellen & Geschenk kaufen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Feste, Einkaufen, Schule & Kurs, Freunde, Lesen & Abschiedsgeschenk kaufen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich schenke anderen Menschen sehr gerne etwas Persönliches.',
          'Mein Deutschkurs hat mir von Anfang an viel Freude gemacht.',
          'Unsere Lehrerin erklärt die Grammatik immer geduldig und klar.',
          'Wenn ich ein Geschenk suche, gehe ich oft in kleine Geschäfte.',
          'Zu Geburtstagen schreibe ich immer eine persönliche Glückwunschkarte.',
          'Gemeinsam mit dem ganzen Kurs sammeln wir eine kleine Summe Geld.',
        ],
        usefulPhrasesEn: [
          'I really enjoy giving other people something personal as a gift.',
          'My German course has brought me a lot of joy right from the start.',
          'Our teacher always explains grammar patiently and clearly.',
          'When I look for a gift, I often go to small independent shops.',
          'For birthdays I always write a personal greeting card.',
          'Together with the whole class we collect a small amount of money.',
        ],
        images: [
          {
            id: 'a2_set11_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Feste & Geschenke?',
              'Deutschkurs?',
              'Einkaufen?',
              'Lehrer / Lernen?',
              '... schenke gern ...',
              'Lesen?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Feste & Geschenke?:
In meiner Familie feiern wir Geburtstage und Feiertage immer mit einem großen Essen. Ich finde, das Schönste an Festen ist nicht der Preis der Geschenke, sondern dass man aneinander denkt.

• Deutschkurs?:
Mein A2-Kurs dauert insgesamt drei Monate. Wir sind vierzehn Teilnehmer aus acht verschiedenen Ländern und verstehen uns alle sehr gut. Jeden Tag lernen wir etwas Praktisches für das Leben hier.

• Einkaufen?:
Kleidung und Geschenke kaufe ich lieber direkt im Geschäft als im Internet. Dort kann ich die Sachen anfassen, die Qualität prüfen und mich beraten lassen.

• ... schenke gern ...:
Ich schenke gern Bücher, schöne Tassen oder besondere Teesorten. Wenn ich weiß, was jemand mag, fällt mir die Auswahl viel leichter.

• Lesen?:
In meiner Freizeit lese ich kurze Romane und Kulturzeitschriften. An verregneten Sonntagen sitze ich am liebsten mit einem Buch und heißem Tee auf dem Sofa.

• Mögliche Frage 1 — Was war das schönste Geschenk, das Sie bekommen haben?:
Letztes Jahr hat mir meine Schwester ein Fotoalbum mit Erinnerungen an unsere Kindheit geschenkt.

• Mögliche Frage 2 — Was gefällt Ihnen an Ihrem Deutschkurs besonders?:
Mir gefällt besonders, dass wir viele Partnerübungen machen und viel lachen.

• Mögliche Frage 3 — Geben Sie für Geschenke viel Geld aus?:
Nein, ein kleines Geschenk zwischen zehn und zwanzig Euro reicht völlig aus, wenn eine liebe Karte dabei ist.`,
        sampleDialogueOrSpeechEn: `• Celebrations & Gifts?:
In my family we always celebrate birthdays and holidays with a big meal. I think the nicest thing about celebrations is not the price of gifts, but that people think of each other.

• German Course?:
My A2 course lasts three months in total. We are fourteen participants from eight different countries and all get along very well. Every day we learn something practical for life here.

• Shopping?:
I prefer buying clothes and gifts directly in a store rather than on the internet. There I can touch the items, check the quality, and get advice.

• ... like giving gifts ...:
I like giving books, nice mugs, or special kinds of tea. When I know what someone likes, the choice becomes much easier for me.

• Reading?:
In my free time I read short novels and culture magazines. On rainy Sundays I most like sitting on the sofa with a book and hot tea.

• Follow-Up Question 1 — What was the nicest gift you have received?:
Last year my sister gave me a photo album with memories from our childhood.

• Follow-Up Question 2 — What do you especially like about your German course?:
I especially like that we do many partner exercises and laugh a lot.

• Follow-Up Question 3 — Do you spend a lot of money on gifts?:
No, a small gift between ten and twenty euros is completely enough when there is a thoughtful card with it.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Ihr Deutschkurs geht bald zu Ende. Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten im Namen der Klasse ein Abschiedsgeschenk für Ihre Lehrerin kaufen. Besprechen Sie alle Punkte.',
        instructionEn:
          'Situation: Your German course is coming to an end soon. You and your conversation partner want to buy a farewell gift for your teacher on behalf of the class. Discuss all points.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Was schenken? (Blumen & Karte / Buch & Gutschein / Korb mit Pralinen)',
          'Wie viel Geld? (5 Euro pro Person / 10 Euro / jeder wie er möchte)',
          'Wann & wo kaufen? (Freitagnachmittag / Buchhandlung / Markt)',
          'Wann überreichen? (am letzten Kurstag / nach der Prüfung / ?)',
        ],
        usefulPhrases: [
          'Unsere Lehrerin hat sich so viel Mühe gegeben, wir sollten ihr danken.',
          'Ein Gutschein für eine Buchhandlung und ein Blumenstrauß passen sehr gut.',
          'Wenn jeder fünf Euro bezahlt, haben wir genug Geld für alles.',
          'Auf einer großen Karte können alle Kursteilnehmer unterschreiben.',
          'Wir gehen nach dem Unterricht zusammen in die Buchhandlung im Zentrum.',
          'Am besten geben wir ihr das Geschenk am letzten Kurstag vor allen.',
        ],
        usefulPhrasesEn: [
          'Our teacher put in so much effort; we should thank her.',
          'A voucher for a bookstore and a bouquet of flowers fit very well.',
          'If everyone pays five euros, we will have enough money for everything.',
          'All course participants can sign on a large card.',
          'We will go together to the bookstore in the center after class.',
          'Best of all, we give her the gift on the last day of class in front of everyone.',
        ],
        images: [
          {
            id: 'a2_set11_aufgabe2_geschenk',
            number: 1,
            label: 'Geschenk für die Deutschlehrerin — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Geschenk für die Lehrerin', [
              { question: 'Was schenken?', options: ['Blumen & Karte', 'Buch & Gutschein', 'Pralinen & Tee'] },
              { question: 'Wie viel Geld?', options: ['5 € pro Person', '10 € pro Person', 'freiwillig sammeln'] },
              { question: 'Wo kaufen?', options: ['Buchhandlung', 'Blumenmarkt', 'Einkaufszentrum'] },
              { question: 'Wann geben?', options: ['letzter Kurstag', 'nach Prüfung', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Übernächste Woche ist schon unser letzter Kurstag. Sollen wir ein kleines Geschenk für unsere Lehrerin Frau Berger besorgen?
B: Unbedingt! Sie hat uns so gut geholfen. Was könnten wir ihr schenken?
A: Ich weiß, dass sie sehr gern liest und Kaffee trinkt. Wie wäre ein Gutschein für eine schöne Buchhandlung und dazu ein frischer Blumenstrauß?
B: Das ist eine wunderbare Idee! Vielleicht können wir auch noch eine kleine Packung Pralinen dazulegen.
A: Ja, gern! Wie viel Geld soll jede Teilnehmerin und jeder Teilnehmer beitragen?
B: Wir sind fünfzehn Personen im Kurs. Wenn jeder fünf Euro gibt, haben wir fünfundsiebzig Euro. Das reicht locker für einen Fünfzig-Euro-Gutschein, Blumen und Pralinen.
A: Genau, fünf Euro kann sich jeder leisten. Wer sammelt das Geld ein?
B: Das kann ich in der morgigen Pause machen. Wann und wo gehen wir zusammen einkaufen?
A: Wir könnten am Donnerstag nach dem Unterricht um 13 Uhr gemeinsam in die Buchhandlung am Rathausplatz und auf den Blumenmarkt gehen.
B: Donnerstag um 13 Uhr passt mir super. Ich kaufe außerdem eine schöne große Glückwunschkarte.
A: Sehr gut! Auf der Karte kann am Freitag vor dem Unterricht jeder etwas Nettes auf Deutsch schreiben und unterschreiben.
B: Wann überreichen wir das Geschenk? Direkt nach der Prüfung oder am letzten Kurstag?
A: Am besten ganz zum Schluss am letzten Kurstag, wenn alle zusammen sind und wir noch ein Gruppenfoto machen!
B: Einverstanden! Dann bringe ich morgen einen Briefumschlag für das Geld mit.`,
        sampleDialogueOrSpeechEn: `A: Hello! The week after next is already our last day of class. Should we get a small gift for our teacher, Ms. Berger?
B: Definitely! She helped us so well. What could we give her?
A: I know she really likes reading and drinking coffee. How about a voucher for a nice bookstore plus a fresh bouquet of flowers?
B: That is a wonderful idea! Maybe we can also add a small box of chocolates.
A: Yes, gladly! How much money should each participant contribute?
B: We are fifteen people in the course. If everyone gives five euros, we have seventy-five euros. That is easily enough for a fifty-euro voucher, flowers, and chocolates.
A: Exactly, everyone can afford five euros. Who will collect the money?
B: I can do that during tomorrow's break. When and where shall we go shopping together?
A: We could go together on Thursday after class at 1 p.m. to the bookstore at Rathausplatz and the flower market.
B: Thursday at 1 p.m. works great for me. I'll also buy a nice large greeting card.
A: Very good! On Friday before class everyone can write something nice in German on the card and sign it.
B: When do we present the gift? Right after the exam or on the last day of class?
A: Best right at the very end on the last day of class when everyone is together and we also take a group photo!
B: Agreed! Then I'll bring an envelope for the money tomorrow.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 12: Sommerpicknick am See
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-12',
    level: 'A2',
    title: 'A2 Satz 12: Sich vorstellen & Sommerpicknick am See',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Sommer, Schwimmen, Essen, Musik, Familie & Sommerpicknick am See',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Der Sommer ist meine Lieblingsjahreszeit, weil die Tage so lang sind.',
          'Am Wochenende fahre ich bei schönem Wetter oft an einen Badesee.',
          'Ich schwimme sehr gern, weil es gesund ist und abkühlt.',
          'Für ein Picknick im Freien nehme ich immer frisches Obst und Salate mit.',
          'Abends sitzen wir gern zusammen draußen und hören leise Musik.',
          'Mit meiner Familie mache ich im Juli immer ein paar Tage frei.',
        ],
        usefulPhrasesEn: [
          'Summer is my favorite season because the days are so long.',
          'On the weekend in nice weather I often go to a swimming lake.',
          'I really like swimming because it is healthy and cools you down.',
          'For an outdoor picnic I always bring fresh fruit and salads.',
          'In the evening we like sitting outside together and listening to soft music.',
          'With my family I always take a few days off in July.',
        ],
        images: [
          {
            id: 'a2_set12_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Lieblingsjahreszeit?',
              'Schwimmen & Meer?',
              'Picknick & Essen?',
              'Familie?',
              '... bin gern ...',
              'Urlaub?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Lieblingsjahreszeit?:
Meine Lieblingsjahreszeit ist der Sommer, besonders die Monate Juni und Juli. Es bleibt bis spät abends hell, man braucht keinen schweren Mantel und kann viel Zeit draußen im Park verbringen.

• Schwimmen & Meer?:
Ich kann schon seit meiner Kindheit schwimmen und liebe das Wasser. Im Sommer gehe ich fast jedes Wochenende ins Schwimmbad oder an einen See in der Nähe der Stadt.

• Picknick & Essen?:
Wenn es warm ist, esse ich viel lieber leichtes Essen als schwere Gerichte. Am liebsten mag ich Wassermelone, Tomatensalat mit Käse und kühles Wasser mit Zitrone.

• Familie?:
Meine Familie ist mir sehr wichtig. Meine Eltern wohnen in einer anderen Stadt, aber im Sommer besuchen sie mich oft für ein langes Wochenende.

• ... bin gern ...:
Ich bin gern draußen in der Sonne und spiele mit Freunden im Park Badminton oder Karten.

• Mögliche Frage 1 — Was machen Sie, wenn es im Sommer zu heiß ist?:
Wenn es über dreißig Grad hat, gehe ich morgens früh einkaufen und bleibe am Nachmittag im Schatten oder im Schwimmbad.

• Mögliche Frage 2 — Können Sie gut grillen?:
Ja, mein Bruder und ich grillen oft Gemüse, Mais und Fisch für unsere Freunde.

• Mögliche Frage 3 — Wohin fahren Sie im Sommer am liebsten?:
Am liebsten fahre ich an einen sauberen Bergsee mit Bergen im Hintergrund.`,
        sampleDialogueOrSpeechEn: `• Favorite Season?:
My favorite season is summer, especially the months of June and July. It stays bright until late evening, you don't need a heavy coat, and you can spend lots of time outside in the park.

• Swimming & Sea?:
I have known how to swim since childhood and love the water. In summer I go to the swimming pool or to a lake near the city almost every weekend.

• Picnic & Food?:
When it is warm, I prefer eating light food rather than heavy dishes. Most of all I like watermelon, tomato salad with cheese, and cool water with lemon.

• Family?:
My family is very important to me. My parents live in another city, but in summer they often visit me for a long weekend.

• ... like being ...:
I like being outside in the sun and playing badminton or cards with friends in the park.

• Follow-Up Question 1 — What do you do when it is too hot in summer?:
When it is over thirty degrees, I go shopping early in the morning and stay in the shade or at the pool in the afternoon.

• Follow-Up Question 2 — Are you good at barbecuing?:
Yes, my brother and I often grill vegetables, corn, and fish for our friends.

• Follow-Up Question 3 — Where do you prefer going in summer?:
I most prefer going to a clean mountain lake with mountains in the background.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen für Sonntag ein Sommerpicknick am See mit Freundinnen und Freunden. Besprechen Sie alle Punkte der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner are planning a summer picnic at the lake with friends for Sunday. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann & wie hinfahren? (Sonntag 11 Uhr / mit dem Bus / mit dem Fahrrad)',
          'Essen mitbringen? (Salat & Obst / belegte Brote / Grillen)',
          'Getränke? (Wasser & Eistee / Apfelsaft / Kühltasche)',
          'Aktivitäten & Sachen? (Schwimmsachen / Ball & Musik / ?)',
        ],
        usefulPhrases: [
          'Am Sonntagvormittag fährt alle dreißig Minuten ein Bus direkt zum See.',
          'Wenn wir jeder eine Speise mitbringen, haben wir ein tolles Picknick.',
          'Eine große Decke für die Wiese und Sonnencreme sind ganz wichtig.',
          'Nach dem Essen können wir schwimmen gehen oder Volleyball spielen.',
          'Wer bringt eine Kühltasche für die kalten Getränke mit?',
          'Falls ein Gewitter kommt, fahren wir einfach rechtzeitig wieder zurück.',
        ],
        usefulPhrasesEn: [
          'On Sunday morning a bus goes straight to the lake every thirty minutes.',
          'If each of us brings one dish, we will have a great picnic.',
          'A large blanket for the grass and sunscreen are very important.',
          'After eating we can go swimming or play volleyball.',
          'Who is bringing a cooler bag for the cold drinks?',
          'In case a thunderstorm arrives, we simply head back in good time.',
        ],
        images: [
          {
            id: 'a2_set12_aufgabe2_picknick',
            number: 1,
            label: 'Sommerpicknick am See — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Sommerpicknick am See', [
              { question: 'Wie hinfahren?', options: ['mit dem Bus', 'mit dem Fahrrad', 'mit der S-Bahn'] },
              { question: 'Essen?', options: ['Obst & Salat', 'Picknickbrote', 'Kuchen'] },
              { question: 'Getränke?', options: ['Wasser & Saft', 'Kaffee im Café', 'Limonade'] },
              { question: 'Aktivitäten?', options: ['Schwimmsachen', 'Volleyball', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Am Sonntag wird es richtig schön warm. Wollen wir ein Sommerpicknick am See machen?
B: Ja, das klingt fantastisch! Wie fahren wir dorthin? Mit dem Fahrrad oder mit dem Bus?
A: Wenn wir schwere Taschen mit Essen dabeihaben, ist der Bus bequemer. Der Bus Nummer 15 hält direkt am Strand.
B: Gute Idee! Um wie viel Uhr treffen wir uns an der Haltestelle? Vielleicht um 11 Uhr?
A: 11 Uhr ist ideal, dann finden wir noch einen schönen Platz unter den Bäumen. Was nehmen wir zu essen mit?
B: Ich kann einen großen Nudelsalat und frische Erdbeeren vorbereiten. Und du?
A: Ich kaufe knuspriges Brot, Käse und mache ein paar belegte Brote. Vielleicht backt Julia noch einen kleinen Kuchen.
B: Toll! Vergessen wir die Getränke nicht: Bei Wärme braucht man viel zu trinken.
A: Ich habe eine große Kühltasche zu Hause. Dort packe ich kaltes Wasser und Apfelsaftschorle ein.
B: Super! Und was machen wir dort außer Essen?
A: Natürlich nehmen wir alle unsere Schwimmsachen und Handtücher mit, denn das Wasser ist schon schön warm.
B: Ich bringe außerdem einen Volleyball und eine große Picknickdecke mit. Sonnencreme habe ich auch im Rucksack.
A: Perfekt! Dann sagen wir allen Bescheid, dass sie um 11 Uhr an der Haltestelle sein sollen.`,
        sampleDialogueOrSpeechEn: `A: Hello! On Sunday it is going to be really nice and warm. Should we have a summer picnic at the lake?
B: Yes, that sounds fantastic! How are we getting there? By bicycle or by bus?
A: When we have heavy bags with food along, the bus is more comfortable. Bus number 15 stops right at the beach.
B: Good idea! What time do we meet at the stop? Maybe at 11 a.m.?
A: 11 a.m. is ideal, then we'll still find a nice spot under the trees. What are we bringing to eat?
B: I can prepare a large pasta salad and fresh strawberries. And you?
A: I'll buy crusty bread, cheese, and make a few sandwiches. Maybe Julia will also bake a small cake.
B: Great! Let's not forget the drinks: in warm weather you need plenty to drink.
A: I have a large cooler bag at home. I'll pack cold water and apple juice spritzer in there.
B: Awesome! And what will we do there besides eating?
A: Of course we will all bring our swimwear and towels, because the water is already nicely warm.
B: I'll also bring a volleyball and a large picnic blanket. I have sunscreen in my backpack too.
A: Perfect! Then we'll let everyone know they should be at the bus stop at 11 a.m.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 13: Zusammen Fotos machen
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-13',
    level: 'A2',
    title: 'A2 Satz 13: Sich vorstellen & Zusammen Fotos machen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Fotografieren, Stadt, Natur & Tiere, Freunde & Zusammen Fotos machen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich interessiere mich sehr für Geschichte und alte Gebäude.',
          'In meiner Stadt gibt es viele interessante Museen und Parks.',
          'Wenn ich eine neue Stadt besuche, mache ich gern viele Fotos.',
          'Am Wochenende schaue ich mir manchmal eine Ausstellung an.',
          'Nach einem Spaziergang trinke ich gern in einem Café einen Kaffee.',
          'Besonders gut gefallen mir Führungen mit einfachen Erklärungen.',
        ],
        usefulPhrasesEn: [
          'I am very interested in history and old buildings.',
          'In my city there are many interesting museums and parks.',
          'When I visit a new city, I like taking lots of photos.',
          'On the weekend I sometimes look at an exhibition.',
          'After a walk I like having a coffee in a café.',
          'I especially enjoy guided tours with simple explanations.',
        ],
        images: [
          {
            id: 'a2_set13_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Kultur & Museum?',
              'Meine Stadt?',
              'Fotografieren?',
              '... besuche gern ...',
              'Beruf?',
              'Wochenende?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Kultur & Museum?:
Ich gehe ungefähr zwei- bis dreimal im Jahr ins Museum. Am liebsten sehe ich Ausstellungen über das Leben vor hundert Jahren oder über Fotografie. In vielen Museen gibt es sogar kostenlose Tage im Monat.

• Meine Stadt?:
Ich lebe in einer mittelgroßen Stadt mit einer schönen Altstadt. Besonders gut gefällt mir der zentrale Marktplatz, wo samstags viele Menschen Obst, Blumen und Brot verkaufen.

• Fotografieren?:
Ich fotografiere sehr gerne alte Brücken, Häuser und Naturlandschaften mit meinem Handy. Die schönsten Fotos drucke ich später aus und hänge sie in meiner Wohnung auf.

• ... besuche gern ...:
Ich besuche gern historische Sehenswürdigkeiten und Stadtparks. Wenn Freunde aus meiner Heimat zu Besuch kommen, zeige ich ihnen immer das Rathaus und den Fluss.

• Beruf?:
Ich arbeite von Montag bis Freitag in einem Hotel an der Rezeption. Dort spreche ich jeden Tag mit internationalen Gästen über Sehenswürdigkeiten in der Stadt.

• Mögliche Frage 1 — Welches Museum in der Nähe kennen Sie?:
Ich war vor einem Monat im Stadtmuseum und fand die alten Fotos von unserer Straße sehr spannend.

• Mögliche Frage 2 — Mögen Sie eher Kunstmuseen oder Technikmuseen?:
Ehrlich gesagt mag ich Technikmuseen ein bisschen lieber, weil man dort viel ausprobieren kann.

• Mögliche Frage 3 — Was empfehlen Sie Touristen in Ihrer Stadt?:
Ich empfehle immer eine Fahrt mit der Straßenbahn durch das Zentrum und einen Kaffee auf dem Hauptplatz.`,
        sampleDialogueOrSpeechEn: `• Culture & Museums?:
I go to a museum about two or three times a year. Most of all I like seeing exhibitions about life a hundred years ago or about photography. In many museums there are even free days each month.

• My City?:
I live in a medium-sized city with a beautiful old town. I especially like the central market square, where on Saturdays many people sell fruit, flowers, and bread.

• Photography?:
I really like photographing old bridges, buildings, and nature landscapes with my phone. Later I print out the nicest photos and hang them up in my apartment.

• ... like visiting ...:
I like visiting historical sights and city parks. When friends from my home country come to visit, I always show them the city hall and the river.

• Profession?:
From Monday to Friday I work at a hotel reception desk. There I speak with international guests every day about sights in the city.

• Follow-Up Question 1 — Which nearby museum do you know?:
A month ago I went to the city museum and found the old photos of our street very exciting.

• Follow-Up Question 2 — Do you prefer art museums or technology museums?:
Honestly, I like technology museums a bit better because you can try out a lot there.

• Follow-Up Question 3 — What do you recommend to tourists in your city?:
I always recommend a ride on the tram through the center and a coffee on the main square.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner fotografieren sehr gern und möchten am Wochenende zusammen Fotos machen. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner love taking photos and want to go take photos together on the weekend. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Was fotografieren? (Sehenswürdigkeiten? / Natur / Tiere? / etwas anderes?)',
          'Wo fotografieren? (in der Stadt? / am Land? / zu Hause?)',
          'Wann und wo treffen? (Wochentag? / Tageszeit? / wo treffen?)',
          'Was brauchen wir? (Fotoapparat? / Handy? / Essen / Getränke?)',
        ],
        usefulPhrases: [
          'Was wollen wir am liebsten fotografieren: Sehenswürdigkeiten oder Natur und Tiere?',
          'In der Altstadt gibt es wunderschöne alte Gebäude und bunte Märkte.',
          'Am Vormittag ist das Sonnenlicht zum Fotografieren am schönsten.',
          'Wir können uns am Sonntag um 10 Uhr vor dem Rathaus treffen.',
          'Ich nehme meinen Fotoapparat mit und du dein Handy für schnelle Schnappschüsse.',
          'Für die Pause packen wir Wasser und kleine Snacks in den Rucksack.',
        ],
        usefulPhrasesEn: [
          'What would we like to photograph most: sights or nature and animals?',
          'In the old town there are gorgeous old buildings and colorful markets.',
          'In the morning the sunlight is nicest for taking photos.',
          'We can meet on Sunday at 10 a.m. in front of city hall.',
          'I will bring my camera and you can bring your phone for quick snapshots.',
          'For our break we will pack water and small snacks in the backpack.',
        ],
        images: [
          {
            id: 'a2_set13_aufgabe2_fotos',
            number: 1,
            label: 'Zusammen Fotos machen — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Zusammen Fotos machen', [
              { question: 'Was fotografieren?', options: ['Sehenswürdigkeiten?', 'Natur / Tiere?', 'etwas anderes?'] },
              { question: 'Wo fotografieren?', options: ['in der Stadt?', 'am Land?', 'zu Hause?'] },
              { question: 'Wann und wo treffen?', options: ['Wochentag?', 'Tageszeit?', 'wo treffen?'] },
              { question: 'Was brauchen wir?', options: ['Fotoapparat?', 'Handy?', 'Essen / Getränke?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir haben doch das gleiche Hobby: Fotografieren! Wollen wir bald zusammen eine Fototour machen?
B: Oh ja, unbedingt! Was sollen wir fotografieren – Sehenswürdigkeiten, Natur und Tiere oder vielleicht Menschen auf der Straße?
A: Ich fotografiere besonders gern Sehenswürdigkeiten und alte Häuser, aber im Stadtpark gibt es auch schöne Blumen und Vögel!
B: Stimmt! Dann gehen wir zuerst in die Stadt und später noch ein Stück hinaus am Fluss entlang. Oder möchtest du lieber ganz aufs Land fahren?
A: In der Stadt haben wir beides ganz nah beieinander: das alte Rathaus und gleich dahinter den großen Park.
B: Perfekt! Welcher Wochentag und welche Tageszeit passen dir zum Treffen?
A: Am Sonntagmorgen um 9:30 Uhr! Da scheint das Licht weich und es sind noch nicht so viele Autos auf den Straßen.
B: Super, treffen wir uns direkt vor dem Hauptbahnhof unter der großen Uhr?
A: Einverstanden! Was brauchen wir für unseren Fotoausflug?
B: Ich bringe meinen digitalen Fotoapparat und ein Ersatz-Akku mit. Hast du auch eine Kamera oder fotografierst du mit dem Handy?
A: Mein neues Handy macht ganz scharfe Fotos, deshalb nehme ich mein Handy und eine Powerbank mit.
B: Vergessen wir nicht etwas zu essen und zu trinken! Ich packe zwei belegte Brote und Äpfel ein, und du bringst Wasserflaschen mit.
A: Abgemacht! Ich freue mich schon auf Sonntag um 9:30 Uhr am Bahnhof.`,
        sampleDialogueOrSpeechEn: `A: Hello! We share the same hobby: photography! Shall we go on a photo tour together soon?
B: Oh yes, definitely! What should we photograph—sights, nature and animals, or maybe people in the street?
A: I especially enjoy photographing sights and old buildings, though in the city park there are also pretty flowers and birds!
B: True! Then let's first go into the city and later walk a bit along the river. Or would you rather drive all the way to the countryside?
A: In the city we have both right next to each other: the old city hall and the large park directly behind it.
B: Perfect! Which day of the week and time of day suit you to meet?
A: Sunday morning at 9:30 a.m.! The light is soft then and there aren't so many cars in the streets yet.
B: Great, shall we meet right in front of the main train station under the big clock?
A: Agreed! What do we need for our photo excursion?
B: I'll bring my digital camera and a spare battery. Do you have a camera too or do you take pictures with your phone?
A: My new mobile phone takes very sharp photos, so I'll bring my phone and a power bank.
B: Let's not forget something to eat and drink! I'll pack two sandwiches and apples, and you bring water bottles.
A: Deal! I am already looking forward to Sunday at 9:30 a.m. at the train station.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 14: Abends zusammen ausgehen
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-14',
    level: 'A2',
    title: 'A2 Satz 14: Sich vorstellen & Abends zusammen ausgehen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Abendprogramm, Restaurant, Musik & Tanz, Freunde & Abends zusammen ausgehen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Am Freitag- oder Samstagabend gehe ich gerne mit Freunden aus.',
          'Abends esse ich am liebsten in einem gemütlichen Restaurant.',
          'Gute Musik und Tanzen machen mir am Wochenende viel Spaß.',
          'Unter der Woche bleibe ich nach der Arbeit meistens zu Hause.',
          'Meine Kollegen und Freunde treffe ich oft nach dem Sprachkurs.',
          'Für den Heimweg am Abend nehme ich lieber die Straßenbahn oder ein Taxi.',
        ],
        usefulPhrasesEn: [
          'On Friday or Saturday evening I like going out with friends.',
          'In the evening I prefer eating at a cozy restaurant.',
          'Good music and dancing are a lot of fun for me on the weekend.',
          'During the week I mostly stay home after work.',
          'I often meet my colleagues and friends after the language class.',
          'For the way home at night I prefer taking the tram or a taxi.',
        ],
        images: [
          {
            id: 'a2_set14_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Abends & Freizeit?',
              'Essen & Restaurant?',
              'Musik & Tanzen?',
              'Freunde?',
              '... gehe gern ...',
              'Wochenende?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Abends & Freizeit?:
Unter der Woche arbeite ich bis 17 Uhr und bin abends oft müde. Dann koche ich schnell etwas und lese ein Buch. Aber am Freitagabend gehe ich sehr gerne aus und treffe andere Leute.

• Essen & Restaurant?:
Ich probiere gerne verschiedene Restaurants in meiner Stadt aus. Am liebsten esse ich italienische oder orientalische Gerichte, weil sie so viele frische Gewürze und Gemüse haben.

• Musik & Tanzen?:
Ich liebe rhythmische Musik und tanze sehr gerne auf Partys oder in einem schönen Tanzlokal. Beim Tanzen vergisst man den ganzen Stress der Arbeitswoche.

• Freunde?:
Ich habe zwei sehr gute Freunde aus meinem Kurs und auch nette Kollegen in der Firma. Am Wochenende unternehmen wir fast immer etwas zusammen.

• ... gehe gern ...:
Ich gehe gern am Samstagabend mit Freunden ins Café oder abends durch die beleuchtete Altstadt spazieren.

• Mögliche Frage 1 — Wie oft gehen Sie abends aus?:
Normalerweise einmal pro Woche, meistens am Freitag- oder Samstagabend.

• Mögliche Frage 2 — Wie kommen Sie spät am Abend nach Hause?:
In meiner Stadt fahren die Straßenbahnen bis Mitternacht, und wenn es später wird, teile ich mir mit Freunden ein Taxi.

• Mögliche Frage 3 — Gehen Sie lieber ins Restaurant oder ins Kino?:
Ins Restaurant gehe ich etwas lieber, weil man dort beim Essen gut miteinander sprechen kann.`,
        sampleDialogueOrSpeechEn: `• Evenings & Free Time?:
During the week I work until 5 p.m. and am often tired in the evening. Then I quickly cook something and read a book. But on Friday evening I really like going out and meeting other people.

• Food & Restaurants?:
I enjoy trying different restaurants in my city. Most of all I like eating Italian or Middle Eastern dishes because they have so many fresh spices and vegetables.

• Music & Dancing?:
I love rhythmic music and really enjoy dancing at parties or in a nice dance venue. While dancing you forget all the stress of the workweek.

• Friends?:
I have two very good friends from my course and also nice colleagues at the company. On the weekend we almost always do something together.

• ... like going ...:
I like going to a café on Saturday evening with friends or walking through the lit-up old town at night.

• Follow-Up Question 1 — How often do you go out in the evening?:
Normally once a week, mostly on Friday or Saturday evening.

• Follow-Up Question 2 — How do you get home late at night?:
In my city the trams run until midnight, and if it gets later, I share a taxi with friends.

• Follow-Up Question 3 — Do you prefer going to a restaurant or to the cinema?:
I prefer going to a restaurant a little more because there you can chat nicely while eating.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten am Wochenende abends zusammen ausgehen. Besprechen Sie alle Fragen in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to go out together in the evening on the weekend. Discuss all questions in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann und wo treffen? (Tag? / Uhrzeit? / Ort?)',
          'Wohin gehen? (in ein Restaurant? / in ein Tanzlokal? / wohin sonst?)',
          'Wie hinkommen? (Straßenbahn? / Fahrrad? / Taxi?)',
          'Wen mitnehmen? (Freunde? / Verwandte? / Kollegen?)',
        ],
        usefulPhrases: [
          'Hättest du am Samstagabend Zeit, zusammen auszugehen?',
          'Wir können uns um 19 Uhr direkt vor dem Rathaus auf dem Hauptplatz treffen.',
          'Zuerst gehen wir in ein schönes Restaurant etwas essen.',
          'Danach hätten viele bestimmt Lust, noch in ein Tanzlokal zu gehen!',
          'Hin fahren wir mit der Straßenbahn und nachts nehmen wir ein Taxi zurück.',
          'Sollen wir auch noch zwei Freunde oder nette Kollegen einladen?',
        ],
        usefulPhrasesEn: [
          'Would you have time on Saturday evening to go out together?',
          'We can meet at 7 p.m. directly in front of city hall on the main square.',
          'First we can go to a nice restaurant to eat something.',
          'Afterward many people would surely feel like going to a dance club!',
          'There we go by tram, and at night we can take a taxi back.',
          'Should we also invite two friends or nice colleagues?',
        ],
        images: [
          {
            id: 'a2_set14_aufgabe2_ausgehen',
            number: 1,
            label: 'Abends zusammen ausgehen — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Abends zusammen ausgehen', [
              { question: 'Wann und wo treffen?', options: ['Tag?', 'Uhrzeit?', 'Ort?'] },
              { question: 'Wohin gehen?', options: ['in ein Restaurant?', 'in ein Tanzlokal?', 'wohin sonst?'] },
              { question: 'Wie hinkommen?', options: ['Straßenbahn?', 'Fahrrad?', 'Taxi?'] },
              { question: 'Wen mitnehmen?', options: ['Freunde?', 'Verwandte?', 'Kollegen?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir haben uns schon lange nicht mehr am Abend gesehen. Wollen wir dieses Wochenende zusammen ausgehen?
B: Ja, sehr gern! Welcher Tag und welche Uhrzeit passen dir am besten?
A: Am Samstagabend um 19 Uhr, dann muss am Sonntagmorgen niemand früh aufstehen. Wo treffen wir uns?
B: Treffen wir uns am Hauptplatz direkt vor dem Kino, das findet jeder leicht!
A: Super. Und wohin sollen wir gehen? Zuerst in ein Restaurant, später in ein Tanzlokal oder vielleicht in ein Café?
B: Ich habe um 19 Uhr bestimmt Hunger! Gehen wir zuerst in das neue italienische Restaurant essen, und danach gegen 21:30 Uhr in ein Tanzlokal mit guter Musik!
A: Klingt fantastisch! Wie kommen wir am besten ins Zentrum und wieder heim?
B: Für den Hinweg um 19 Uhr fährt die Straßenbahn alle zehn Minuten. Fahrrad ist im Dunkeln nicht so praktisch, wenn wir spät zurückkommen.
A: Genau, und wenn um Mitternacht keine Straßenbahn mehr fährt, teilen wir uns für den Rückweg einfach ein Taxi!
B: Sehr gute Idee! Wen wollen wir noch mitnehmen? Freunde, Verwandte oder Kollegen aus der Firma?
A: Ich frage drei enge Freunde aus unserem Deutschkurs, und du kannst gern deine netten Kollegen einladen – dann wird es ein richtig lustiger Abend!
B: Abgemacht! Ich reserviere heute Abend schon einen Tisch im Restaurant.`,
        sampleDialogueOrSpeechEn: `A: Hello! We haven't seen each other in the evening for a long time. Should we go out together this weekend?
B: Yes, gladly! Which day and time suit you best?
A: On Saturday evening at 7 p.m., then nobody has to get up early on Sunday morning. Where shall we meet?
B: Let's meet on the main square right in front of the cinema; everyone can find that easily!
A: Great. And where should we go? First to a restaurant, later to a dance club, or maybe to a café?
B: At 7 p.m. I will definitely be hungry! Let's first go eat at the new Italian restaurant, and afterward around 9:30 p.m. go to a dance club with good music!
A: Sounds fantastic! How is best to get downtown and back home?
B: On the way there at 7 p.m., the tram runs every ten minutes. By bike isn't very practical in the dark if we come back late.
A: Exactly, and if no tram runs at midnight anymore, we can simply share a taxi on the way back!
B: Very good idea! Who else do we want to bring along? Friends, relatives, or colleagues from work?
A: I'll ask three close friends from our German course, and you can gladly invite your nice colleagues—then it will be a really fun evening!
B: Deal! I will reserve a table at the restaurant tonight already.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 15: Umzugshilfe für einen Freund
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-15',
    level: 'A2',
    title: 'A2 Satz 15: Sich vorstellen & Umzugshilfe planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Wohnung & Möbel, Freunde, Alltag, Transport & Umzugshilfe für einen Freund',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich bin in den letzten Jahren schon zweimal umgezogen.',
          'Echten Freunden hilft man natürlich, wenn es viel Arbeit gibt.',
          'Mein Zimmer ist schlicht, aber sehr praktisch eingerichtet.',
          'Wenn ich schwere Möbel transportiere, leihe ich einen Lieferwagen.',
          'Nach harter Arbeit schmeckt eine gemeinsame Pizza besonders gut.',
          'In meiner Freizeit repariere ich gern kleine Dinge in der Wohnung.',
        ],
        usefulPhrasesEn: [
          'Over the past few years I have already moved twice.',
          'Of course you help true friends when there is a lot of work.',
          'My room is simple, yet furnished very practically.',
          'When I transport heavy furniture, I rent a delivery van.',
          'After hard work a shared pizza tastes especially delicious.',
          'In my free time I like fixing small things around the apartment.',
        ],
        images: [
          {
            id: 'a2_set15_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Wohnung & Zimmer?',
              'Freunde helfen?',
              'Verkehr & Auto?',
              'Arbeit?',
              '... mache gern ...',
              'Essen?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Wohnung & Zimmer?:
Ich wohne in einer ruhigen Wohnung mit einem hellen Wohnzimmer und einer modernen Küche. Am liebsten sitze ich am großen Holztisch, dort arbeite und esse ich jeden Tag.

• Freunde helfen?:
Wenn meine Freunde umziehen oder Hilfe im Alltag brauchen, bin ich immer da. Letztes Jahr habe ich meinem Kollegen geholfen, sein ganzes Wohnzimmer neu zu streichen.

• Verkehr & Auto?:
Ich habe seit fünf Jahren einen Führerschein, aber in der Stadt fahre ich selten Auto. Nur wenn ich große Einkäufe mache oder jemandem beim Umzug helfe, miete ich für einen Tag ein Auto.

• Arbeit?:
Ich arbeite als Techniker in einem großen Betrieb. Meine Arbeitszeiten beginnen früh um 7 Uhr, deshalb habe ich ab halb vier am Nachmittag noch viel Zeit.

• ... mache gern ...:
Ich mache gern Heimwerken und baue einfache Regale zusammen. Es macht mir Spaß, mit meinen Händen etwas Nützliches zu bauen.

• Mögliche Frage 1 — Wie oft sind Sie schon umgezogen?:
Insgesamt bin ich dreimal umgezogen, zuletzt vor zwei Jahren in meine jetzige Wohnung.

• Mögliche Frage 2 — Was ist für Sie beim Wohnen am wichtigsten?:
Mir sind viel Tageslicht, nette Nachbarn und wenig Straßenlärm am wichtigsten.

• Mögliche Frage 3 — Haben Sie ein großes oder ein kleines Zimmer?:
Mein Schlafzimmer ist eher klein, aber das Wohnzimmer hat über zwanzig Quadratmeter.`,
        sampleDialogueOrSpeechEn: `• Apartment & Rooms?:
I live in a quiet apartment with a bright living room and a modern kitchen. Most of all I sit at the large wooden table—there I work and eat every day.

• Helping Friends?:
Whenever my friends move or need help in daily life, I am always there. Last year I helped my colleague repaint his entire living room.

• Traffic & Car?:
I have had a driver's license for five years, but in the city I rarely drive a car. Only when I do big shopping trips or help someone move do I rent a car for a day.

• Work?:
I work as a technician at a large company. My working hours start early at 7 a.m., so from 3:30 in the afternoon I still have plenty of time.

• ... like doing ...:
I like doing DIY projects and assembling simple shelves. I enjoy building something useful with my hands.

• Follow-Up Question 1 — How many times have you already moved?:
In total I have moved three times, most recently two years ago into my current apartment.

• Follow-Up Question 2 — What matters most to you about housing?:
Lots of daylight, nice neighbors, and low street noise matter most to me.

• Follow-Up Question 3 — Do you have a big or a small room?:
My bedroom is rather small, but the living room is over twenty square meters.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Ihr gemeinsamer Freund Lukas zieht nächste Woche in eine neue Wohnung um. Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner organisieren die Umzugshilfe.',
        instructionEn:
          'Situation: Your mutual friend Lukas is moving into a new apartment next week. You and your conversation partner are organizing the moving help.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann helfen? (Samstag 9 Uhr / Sonntag / Freitagabend)',
          'Wie transportieren? (Lieferwagen / Auto / Anhänger)',
          'Wer macht was? (Kartons tragen / Möbel aufbauen / putzen)',
          'Essen & Pause? (Pizza bestellen / Kaffee & Brötchen / ?)',
        ],
        usefulPhrases: [
          'Wenn wir um 9 Uhr anfangen, sind wir am Nachmittag fertig.',
          'Für das Sofa und den Schrank brauchen wir unbedingt einen Lieferwagen.',
          'Ich habe einen Führerschein und kann den Wagen fahren.',
          'Zuerst tragen wir alle kleinen Kartons nach unten vor die Tür.',
          'Am Mittag machen wir eine Stunde Pause und bestellen für alle Pizza.',
          'Ich nehme Werkzeug und Arbeitshandschuhe von zu Hause mit.',
        ],
        usefulPhrasesEn: [
          'If we start at 9 a.m., we will be finished in the afternoon.',
          'For the sofa and the wardrobe we definitely need a delivery van.',
          'I have a driver’s license and can drive the van.',
          'First we carry all the small boxes downstairs to the front door.',
          'At noon we take a one-hour break and order pizza for everyone.',
          'I will take tools and work gloves along from home.',
        ],
        images: [
          {
            id: 'a2_set15_aufgabe2_umzug',
            number: 1,
            label: 'Umzugshilfe für einen Freund — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Umzugshilfe für Lukas', [
              { question: 'Wann helfen?', options: ['Samstag 9 Uhr', 'Freitagabend', 'Sonntag'] },
              { question: 'Transport?', options: ['großes Auto', 'Lieferwagen', 'mit Freunden'] },
              { question: 'Aufgaben?', options: ['Kartons packen', 'Möbel tragen', 'Wohnung putzen'] },
              { question: 'Pause & Essen?', options: ['Kaffee & Brote', 'Pizza bestellen', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Lukas zieht ja am nächsten Wochenende um und hat uns um Hilfe gebeten. Hast du am Samstag Zeit?
B: Ja, am Samstag den ganzen Tag! Wann wollen wir bei ihm sein?
A: Ich finde 9 Uhr morgens super, dann haben wir genug Kraft und sind nicht erst abends fertig.
B: Genau! Aber wie transportieren wir das große Sofa und die vielen Bücherkartons? Mit einem normalen Auto dauert das ewig.
A: Mein Cousin hat einen kleinen Lieferwagen, oder wir mieten einen Transporter für einen Tag. Ich kann ihn fahren, weil ich einen Führerschein habe.
B: Das ist perfekt! Fragen wir auch noch Tom und Sara, damit wir zu viert tragen können?
A: Ja, Tom hilft bei den schweren Möbeln und Sara kann in der neuen Wohnung gleich die Schränke aufbauen.
B: Und wir beide tragen zuerst die Kartons nach unten in den Wagen. Ich bringe auch einen Werkzeugkasten mit!
A: Vergessen wir nicht eine kleine Pause! Bei so viel Arbeit bekommen alle schnell Hunger und Durst.
B: Stimmt! Morgens mache ich eine große Kanne Kaffee und bringe frische Brötchen mit.
A: Und wenn alles in der neuen Wohnung steht, bestellen wir um 14 Uhr für alle zusammen große Pizzen und kalte Getränke.
B: Super Plan! Dann rufe ich heute noch Lukas an und sage ihm, dass alles organisiert ist.`,
        sampleDialogueOrSpeechEn: `A: Hello! Lukas is moving next weekend and asked us for help. Do you have time on Saturday?
B: Yes, all day Saturday! When should we be at his place?
A: I think 9 a.m. in the morning is great, then we have plenty of energy and won't finish only in the evening.
B: Exactly! But how do we transport the big sofa and the many boxes of books? With a normal car that takes forever.
A: My cousin has a small delivery van, or we rent a transporter for a day. I can drive it because I have a driver's license.
B: That's perfect! Shall we also ask Tom and Sara so four of us can carry things?
A: Yes, Tom will help with the heavy furniture and Sara can assemble the cupboards right away in the new apartment.
B: And the two of us will carry the boxes downstairs into the van first. I'll also bring a toolbox!
A: Let's not forget a short break! With so much work everyone quickly gets hungry and thirsty.
B: True! In the morning I'll make a big pot of coffee and bring fresh bread rolls.
A: And once everything is inside the new apartment, we'll order large pizzas and cold drinks together for everyone at 2 p.m.
B: Great plan! Then I'll call Lukas later today and tell him everything is organized.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 16: Schlechter-Wetter-Ausflug (Regentag)
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-16',
    level: 'A2',
    title: 'A2 Satz 16: Sich vorstellen & Programm am Regentag',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Wetter & Kleidung, Freizeit drinnen, Sport, Einkaufen & Programm bei Regen',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Wenn es den ganzen Tag regnet, bleibe ich gern gemütlich drinnen.',
          'Für kaltes Regenwetter trage ich immer eine wasserdichte Jacke.',
          'Auch bei schlechtem Wetter kann man in der Stadt viel unternehmen.',
          'Am Nachmittag gehe ich dann gern ins Hallenbad oder ins Einkaufszentrum.',
          'Zu Hause spiele ich bei Regen manchmal Brettspiele oder koche Suppe.',
          'Nach dem Regen riecht die Luft im Park immer besonders frisch.',
        ],
        usefulPhrasesEn: [
          'When it rains all day, I like staying cozy indoors.',
          'For cold rainy weather I always wear a waterproof jacket.',
          'Even in bad weather there is a lot you can do in the city.',
          'In the afternoon I then like going to the indoor pool or shopping center.',
          'At home on rainy days I sometimes play board games or cook soup.',
          'After the rain the air in the park always smells especially fresh.',
        ],
        images: [
          {
            id: 'a2_set16_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Wetter & Jahreszeiten?',
              'Kleidung?',
              'Freizeit drinnen?',
              'Einkaufen?',
              '... trinke gern ...',
              'Sport?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Wetter & Jahreszeiten?:
In meinem Heimatland scheint fast immer die Sonne, deshalb war das graue Regenwetter hier am Anfang neu für mich. Mittlerweile mag ich auch den Herbst mit den bunten Blättern, solange ich passende Kleidung habe.

• Kleidung?:
Im Alltag kleide ich mich am liebsten bequem in Jeans, Pullover und Sportschuhen. Für den Regen habe ich eine gute Jacke mit Kapuze und feste Schuhe gekauft.

• Freizeit drinnen?:
An Regentagen treffe ich Freunde oft im Café, gehe ins Kino oder besuche eine Ausstellung. Zu Hause räume ich dann in Ruhe meinen Schreibtisch auf und höre ein Hörbuch.

• Einkaufen?:
Wenn ich am Wochenende durch ein großes Einkaufszentrum bummle, kaufe ich nicht immer etwas. Manchmal schaue ich einfach nur die neuen Bücher oder Haushaltssachen an.

• ... trinke gern ...:
Wenn es draußen kalt und nass ist, trinke ich am liebsten heißen Ingwertee mit Zitrone und etwas Honig.

• Mögliche Frage 1 — Wie informieren Sie sich über das Wetter?:
Ich schaue jeden Morgen vor dem Aufstehen kurz in die Wetter-App auf meinem Handy.

• Mögliche Frage 2 — Welche Sportarten kann man gut drinnen machen?:
Man kann im Fitnessstudio trainieren, schwimmen gehen oder in einer Halle Badminton spielen.

• Mögliche Frage 3 — Haben Sie immer einen Regenschirm in der Tasche?:
Ja, im Frühling und Herbst habe ich fast immer einen kleinen Regenschirm im Rucksack.`,
        sampleDialogueOrSpeechEn: `• Weather & Seasons?:
In my home country the sun shines almost all the time, so the gray rainy weather here was new for me at first. By now I also like autumn with the colorful leaves as long as I have suitable clothes.

• Clothing?:
In daily life I prefer dressing comfortably in jeans, a sweater, and sneakers. For the rain I bought a good jacket with a hood and sturdy shoes.

• Indoor Free Time?:
On rainy days I often meet friends at a café, go to the cinema, or visit an exhibition. At home I then tidy up my desk in peace and listen to an audiobook.

• Shopping?:
When I stroll through a big shopping mall on the weekend, I don't always buy something. Sometimes I just look at the new books or household items.

• ... like drinking ...:
When it is cold and wet outside, I most like drinking hot ginger tea with lemon and a bit of honey.

• Follow-Up Question 1 — How do you check the weather?:
Every morning before getting up I quickly check the weather app on my phone.

• Follow-Up Question 2 — Which sports can you easily do indoors?:
You can work out at the gym, go swimming, or play badminton in an indoor hall.

• Follow-Up Question 3 — Do you always carry an umbrella in your bag?:
Yes, in spring and autumn I almost always have a small umbrella in my backpack.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie hatten für das Wochenende eine Wanderung geplant, aber laut Wetterbericht regnet es stark. Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner suchen ein Ersatzprogramm für die Gruppe.',
        instructionEn:
          'Situation: You had planned a hike for the weekend, but according to the weather forecast it is raining heavily. You and your conversation partner are looking for an alternative plan for the group.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wohin stattdessen? (Schwimmbad / Museum / Einkaufszentrum & Kino)',
          'Wann treffen? (Samstag 13 Uhr / Sonntag 11 Uhr / Nachmittag)',
          'Essen & Trinken? (im Café aufwärmen / Pizza essen / Kuchen)',
          'Mitnehmen & Info? (Regenschirm / Schwimmsachen / Gruppe informieren)',
        ],
        usefulPhrases: [
          'Bei starkem Regen können wir leider nicht in die Berge wandern gehen.',
          'Als Alternative können wir zuerst ins Museum und danach ins Café gehen.',
          'Oder hätten alle Lust auf das warme Hallenbad?',
          'Mit der U-Bahn bleiben wir auf dem Hinweg fast ganz trocken.',
          'Wir sollten heute noch allen eine Nachricht über die Planänderung schicken.',
          'Jeder soll bitte einen Regenschirm und warme Kleidung mitnehmen.',
        ],
        usefulPhrasesEn: [
          'In heavy rain we unfortunately cannot go hiking in the mountains.',
          'As an alternative we can first go to the museum and afterward to the café.',
          'Or would everyone feel like going to the warm indoor swimming pool?',
          'By subway we stay almost completely dry on the way there.',
          'Today we should still send everyone a message about the change of plan.',
          'Everyone should please bring an umbrella and warm clothes.',
        ],
        images: [
          {
            id: 'a2_set16_aufgabe2_regen',
            number: 1,
            label: 'Ausflug bei Regenwetter — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Programm am Regentag', [
              { question: 'Wohin stattdessen?', options: ['Kunstmuseum', 'Hallenbad / Pool', 'Kino & Zentrum'] },
              { question: 'Wann treffen?', options: ['Samstag 14 Uhr', 'Sonntag 11 Uhr', 'Nachmittag'] },
              { question: 'Essen & Trinken?', options: ['Kaffee & Kuchen', 'Pizza essen', 'Tee trinken'] },
              { question: 'Mitnehmen?', options: ['Schwimmsachen', 'Bahn-Fahrkarte', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hast du schon den Wetterbericht für morgen gesehen? Es soll den ganzen Samstag stark regnen!
B: Oh nein, dann müssen wir unsere Wanderung leider absagen. Was können wir stattdessen mit der Gruppe machen?
A: Wir brauchen auf jeden Fall etwas drinnen. Sollen wir ins Hallenbad gehen oder lieber ins Museum und ins Kino?
B: Einige Leute haben vielleicht keine Schwimmsachen eingepackt. Ich glaube, zuerst ins Museum und am Nachmittag ins Kino oder Café passt für alle.
A: Stimmt! Das große Einkaufszentrum beim Bahnhof hat auch ein schönes Kino, und wir fahren direkt mit der U-Bahn dorthin.
B: Gute Idee, da werden wir nicht nass! Wann sollen wir uns dort treffen?
A: Wenn wir uns um 14 Uhr am Nachmittag vor der U-Bahn-Station treffen, kann jeder morgens noch ausschlafen.
B: Super. Und was machen wir vor dem Film?
A: Zuerst setzen wir uns für eine Stunde in ein warmes Café, trinken Tee oder Kaffee und essen ein Stück Kuchen. Danach schauen wir um 16 Uhr den Film.
B: Klingt herrlich! Und abends können wir noch schnell Pizza essen gehen, bevor wir heimfahren.
A: Ja, absolut! Sollen wir alle bitten, eine feste Regenjacke und einen Regenschirm einzupacken, falls es bis zur U-Bahn regnet?
B: Klar! Ich schreibe jetzt sofort in unsere Chatgruppe, dass wir das Programm ändern, damit niemand umsonst mit Wanderschuhen zum Bahnhof fährt.`,
        sampleDialogueOrSpeechEn: `A: Have you seen the weather forecast for tomorrow? It is supposed to rain heavily all Saturday!
B: Oh no, then we unfortunately have to cancel our hike. What can we do with the group instead?
A: We definitely need something indoors. Should we go to the indoor pool or rather to the museum and the cinema?
B: Some people might not have packed swimwear. I think going to the museum first and to the cinema or café in the afternoon suits everyone.
A: True! The big shopping center near the train station also has a nice cinema, and we can ride the subway straight there.
B: Good idea, we won't get wet! When should we meet there?
A: If we meet at 2 p.m. in the afternoon in front of the subway station, everyone can still sleep in during the morning.
B: Great. And what do we do before the movie?
A: First we'll sit in a warm café for an hour, drink tea or coffee, and eat a slice of cake. Afterward we'll watch the movie at 4 p.m.
B: Sounds lovely! And in the evening we can still quickly go eat pizza before heading home.
A: Yes, absolutely! Should we ask everyone to pack a sturdy rain jacket and an umbrella in case it rains on the way to the subway?
B: Sure! I'll write in our chat group right now that we are changing the program, so nobody goes to the train station in hiking boots for nothing.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 17: Flohmarkt im Viertel organisieren
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-17',
    level: 'A2',
    title: 'A2 Satz 17: Sich vorstellen & Flohmarkt planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Geld & Einkaufen, Kleidung, Umwelt, Wohnung, Nachbarn & Flohmarkt organisieren',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich kaufe manchmal gebrauchte Bücher oder Möbel auf dem Flohmarkt.',
          'Sachen weiterzugeben ist gut für den Geldbeutel und die Umwelt.',
          'Einmal im Jahr räume ich meinen Kleiderschrank gründlich auf.',
          'Alte Sachen, die mir nicht mehr passen, verschenke oder verkaufe ich.',
          'Auf dem Markt unterhalte ich mich immer gern mit den Verkäufern.',
          'Mir macht es Freude, schöne alte Dinge zu entdecken.',
        ],
        usefulPhrasesEn: [
          'I sometimes buy used books or furniture at the flea market.',
          'Passing things on is good for your wallet and the environment.',
          'Once a year I thoroughly clean out my wardrobe.',
          'Old items that no longer fit me I give away or sell.',
          'At the market I always enjoy chatting with the sellers.',
          'I enjoy discovering lovely old things.',
        ],
        images: [
          {
            id: 'a2_set17_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Einkaufen & Geld?',
              'Kleidung?',
              'Umwelt?',
              '... sammle gern ...',
              'Nachbarschaft?',
              'Wochenende?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Einkaufen & Geld?:
Beim Einkaufen achte ich auf gute Preise, besonders bei Lebensmitteln und Haushaltssachen. Zweimal im Monat gehe ich auch gern auf einen Flohmarkt, weil man dort oft tolle Tassen, Lampen oder Bücher sehr günstig findet.

• Kleidung?:
In meinem Schrank habe ich meistens klassische und bequeme Kleidung. Wenn ich ein Kleidungsstück ein ganzes Jahr lang nicht getragen habe, sortiere ich es aus und gebe es weiter.

• Umwelt?:
Umweltschutz im Alltag beginnt mit kleinen Dingen: Ich nehme zum Einkaufen immer eine Stofftasche mit, trenne zu Hause den Müll und kaufe regionale Produkte.

• ... sammle gern ...:
Ich sammle gern Postkarten aus Städten, die ich besucht habe, und auch ältere Kochbücher mit schönen Bildern.

• Wochenende?:
Am Sonntagmorgen gehe ich manchmal früh über den Marktplatz spazieren, wenn noch nicht so viele Leute unterwegs sind. Danach trinke ich dort einen Cappuccino.

• Mögliche Frage 1 — Was haben Sie zuletzt auf einem Flohmarkt gekauft?:
Letzten Monat habe ich für nur fünf Euro eine schöne Schreibtischlampe gefunden, die perfekt funktioniert.

• Mögliche Frage 2 — Verkaufen Sie manchmal auch selbst etwas?:
Ja, zusammen mit meiner Mitbewohnerin habe ich letzten Sommer im Hof Bücher und Jacken verkauft.

• Mögliche Frage 3 — Geben Sie viel Geld für Kleidung aus?:
Nein, ich kaufe lieber wenige gute Stücke, die man lange tragen kann.`,
        sampleDialogueOrSpeechEn: `• Shopping & Money?:
When shopping I pay attention to good prices, especially for groceries and household items. Twice a month I also like going to a flea market because you often find great mugs, lamps, or books very cheaply there.

• Clothing?:
In my closet I mostly have classic and comfortable clothes. When I haven't worn an item of clothing for a whole year, I sort it out and pass it on.

• Environment?:
Protecting the environment in daily life starts with small things: I always bring a cloth bag for shopping, sort trash at home, and buy regional products.

• ... like collecting ...:
I like collecting postcards from cities I have visited, as well as older cookbooks with nice pictures.

• Weekend?:
On Sunday morning I sometimes walk early across the market square when not too many people are out yet. Afterward I drink a cappuccino there.

• Follow-Up Question 1 — What did you buy most recently at a flea market?:
Last month I found a nice desk lamp for only five euros that works perfectly.

• Follow-Up Question 2 — Do you sometimes sell things yourself too?:
Yes, together with my roommate I sold books and jackets in the courtyard last summer.

• Follow-Up Question 3 — Do you spend a lot of money on clothes?:
No, I prefer buying a few good pieces that you can wear for a long time.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten mit Ihren Nachbarinnen und Nachbarn einen Flohmarkt im Viertel organisieren. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner want to organize a neighborhood flea market with your neighbors. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann & wo? (Sonntag 9–14 Uhr / auf dem Marktplatz / im Hof)',
          'Was verkaufen? (Kleidung & Schuhe / Bücher / Spielzeug & Geschirr)',
          'Essen & Trinken? (Kaffee & Kuchen verkaufen / Wasser / Picknick)',
          'Werbung & Material? (Plakate im Viertel / Tische & Kleingeld / ?)',
        ],
        usefulPhrases: [
          'Ein Sonntag von 9 bis 14 Uhr ist die beste Zeit für einen Flohmarkt.',
          'Auf dem Marktplatz oder im großen Hof sehen viele Spaziergänger die Stände.',
          'Jeder kann alte Kleidung, Bücher, Geschirr oder Kinderspielzeug mitbringen.',
          'Wenn wir Kaffee und selbstgemachten Kuchen anbieten, bleiben die Leute länger.',
          'Wir brauchen auf jeden Fall genügend Tische und Kleingeld zum Wechseln.',
          'Ein paar Tage vorher hängen wir bunte Plakate in den Bäckereien auf.',
        ],
        usefulPhrasesEn: [
          'A Sunday from 9 a.m. to 2 p.m. is the best time for a flea market.',
          'On the market square or in the big courtyard, many passersby see the stalls.',
          'Everyone can bring old clothes, books, dishes, or children’s toys.',
          'If we offer coffee and homemade cake, people stay longer.',
          'We definitely need enough tables and small change for making change.',
          'A few days beforehand we will hang colorful posters in the bakeries.',
        ],
        images: [
          {
            id: 'a2_set17_aufgabe2_flohmarkt',
            number: 1,
            label: 'Flohmarkt im Viertel — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Flohmarkt im Viertel', [
              { question: 'Wann & wo?', options: ['Sonntagvormittag', 'auf dem Marktplatz', 'im Hof'] },
              { question: 'Was verkaufen?', options: ['Bücher & Spiele', 'Geschirr & Lampen', 'Spielzeug'] },
              { question: 'Essen & Trinken?', options: ['Kaffee & Tee', 'Kuchen verkaufen', 'Wasser & Saft'] },
              { question: 'Was brauchen wir?', options: ['Tische & Geld', 'Plakate / Info', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir haben doch so viele gute Sachen im Keller, die wir nicht mehr brauchen. Sollen wir im Viertel einen Flohmarkt organisieren?
B: Oh, das ist eine tolle Idee! Wann und wo sollen wir den Flohmarkt machen?
A: Ich denke, Sonntagvormittag von 9 bis 14 Uhr im großen Hof oder direkt auf dem Marktplatz wäre super.
B: Im großen Hof haben wir Schatten und keinen Verkehr, außerdem können wir dort leicht Tische aufstellen.
A: Genau, und wenn wir das Tor weit aufmachen, kommen auch viele Nachbarn aus der Straße vorbei. Was wollen wir alles verkaufen?
B: Ich habe zwei Kisten mit alten Büchern, ein paar Tassen und viel Kinderspielzeug von meinem Neffen.
A: Und ich verkaufe warme Winterjacken, eine alte Gitarre und zwei Schreibtischlampen. Vielleicht machen noch vier Nachbarn mit einem eigenen Tisch mit!
B: Sehr schön! Wollen wir für die Besucher auch Kaffee und Kuchen anbieten?
A: Auf jeden Fall! Wenn es frischen Kaffee und Kuchen für ein kleines Geld gibt, fühlen sich alle wohl und schauen länger an den Ständen.
B: Ich backe zwei Bleche Schokoladenkuchen und bringe Pappbecher mit. Kümmerst du dich um die Werbung?
A: Ja, ich drucke zwanzig bunte Plakate und frage in der Bäckerei und im Supermarkt, ob ich sie ins Fenster hängen darf.
B: Super! Vergessen wir nicht, am Morgen viel Kleingeld zum Wechseln und Tragetaschen einzupacken!
A: Richtig, daran denke ich! Dann treffen wir uns am Samstagabend schon kurz zum Tische aufbauen.`,
        sampleDialogueOrSpeechEn: `A: Hello! We have so many good things in the basement that we don't need anymore. Should we organize a flea market in the neighborhood?
B: Oh, that is a great idea! When and where should we hold the flea market?
A: I think Sunday morning from 9 a.m. to 2 p.m. in the big courtyard or directly on the market square would be super.
B: In the big courtyard we have shade and no traffic, plus we can easily set up tables there.
A: Exactly, and if we leave the gate wide open, lots of neighbors from the street will drop by too. What do we want to sell?
B: I have two boxes of old books, a few mugs, and lots of children's toys from my nephew.
A: And I will sell warm winter jackets, an old guitar, and two desk lamps. Maybe four more neighbors will join with their own table!
B: Very nice! Do we also want to offer coffee and cake for the visitors?
A: Definitely! When there is fresh coffee and cake for a small price, everyone feels comfortable and looks at the stalls longer.
B: I'll bake two trays of chocolate cake and bring paper cups. Will you take care of the advertising?
A: Yes, I'll print twenty colorful posters and ask at the bakery and supermarket if I may hang them in the window.
B: Super! Let's not forget to pack plenty of small change and carrying bags in the morning!
A: Right, I'll remember that! Then we'll meet briefly on Saturday evening already to set up the tables.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 18: Internationaler Musikabend
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-18',
    level: 'A2',
    title: 'A2 Satz 18: Sich vorstellen & Musikabend planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Musik, Instrumente, Tanzen, Kultur, Freunde & Internationaler Musikabend',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ohne Musik kann ich mir meinen Alltag kaum vorstellen.',
          'Ich höre beim Kochen oder Aufräumen immer meine Lieblingslieder.',
          'In meinem Heimatland spielt traditionelle Musik bei jedem Fest eine Rolle.',
          'Als Kind habe ich ein paar Jahre lang gelernt, Gitarre zu spielen.',
          'Manchmal gehe ich im Sommer auf kostenlose Konzerte im Park.',
          'Über Musik kann man andere Kulturen sehr schnell kennenlernen.',
        ],
        usefulPhrasesEn: [
          'Without music I can hardly imagine my daily life.',
          'While cooking or tidying up I always listen to my favorite songs.',
          'In my home country traditional music plays a role at every celebration.',
          'As a child I learned to play the guitar for a few years.',
          'Sometimes in summer I go to free concerts in the park.',
          'Through music you can get to know other cultures very quickly.',
        ],
        images: [
          {
            id: 'a2_set18_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Musik?',
              'Instrumente?',
              'Konzerte & Feste?',
              'Heimatkultur?',
              '... höre gern ...',
              'Freunde?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Musik?:
Ich höre jeden Tag mindestens eine Stunde Musik, meistens auf dem Weg zur Arbeit im Zug. Ich mag ruhige Popmusik, aber beim Sport höre ich lieber schnelle Lieder, die gute Laune machen.

• Instrumente?:
Mit zehn Jahren habe ich angefangen, Gitarre zu spielen. Heute spiele ich nicht mehr so oft, aber wenn Freunde kommen, singen wir manchmal abends zwei oder drei bekannte Lieder zusammen.

• Konzerte & Feste?:
Große Konzerte sind manchmal teuer, deshalb gehe ich sehr gern zu kleinen Straßenfesten oder Konzerten im Stadtpark. Dort ist die Stimmung immer herzlich und entspannt.

• Heimatkultur?:
In meiner Heimat gibt es viele Volkslieder und traditionelle Tänze. Bei Hochzeiten tanzt die ganze Familie stundenlang im Kreis.

• ... höre gern ...:
Ich höre gern deutsche Lieder mit klaren Texten, weil man beim Mitsingen viele neue Ausdrücke lernt.

• Mögliche Frage 1 — Welches Musikinstrument gefällt Ihnen vom Klang am besten?:
Am besten gefällt mir der Klang vom Klavier und von der akustischen Gitarre.

• Mögliche Frage 2 — Tanzen Sie gern auf Partys?:
Ja, wenn gute rhythmische Musik läuft, tanze ich sehr gern mit Freunden.

• Mögliche Frage 3 — Waren Sie schon einmal in der Oper oder im Konzertsaal?:
Letztes Jahr war ich zum ersten Mal in einem klassischen Konzert und fand es sehr beeindruckend.`,
        sampleDialogueOrSpeechEn: `• Music?:
Every day I listen to music for at least an hour, usually on the train on the way to work. I like calm pop music, though while exercising I prefer fast songs that put me in a good mood.

• Instruments?:
At age ten I started playing the guitar. Today I don't play as often anymore, but when friends come over, we sometimes sing two or three well-known songs together in the evening.

• Concerts & Festivals?:
Big concerts are sometimes expensive, so I really like going to small street festivals or concerts in the city park. The atmosphere there is always warm and relaxed.

• Home Culture?:
In my homeland there are many folk songs and traditional dances. At weddings the whole family dances in a circle for hours.

• ... like listening to ...:
I like listening to German songs with clear lyrics because when you sing along you learn many new expressions.

• Follow-Up Question 1 — Which musical instrument do you like the sound of best?:
I like the sound of the piano and the acoustic guitar best.

• Follow-Up Question 2 — Do you like dancing at parties?:
Yes, when good rhythmic music is playing, I really enjoy dancing with friends.

• Follow-Up Question 3 — Have you ever been to the opera or a concert hall?:
Last year I went to a classical concert for the first time and found it very impressive.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Ihr Kulturverein oder Sprachkurs plant einen internationalen Musikabend. Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner übernehmen die Planung. Besprechen Sie alle Fragen.',
        instructionEn:
          'Situation: Your cultural club or language course is planning an international music evening. You and your conversation partner take charge of the planning. Discuss all questions.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann & wo? (Freitag 19 Uhr / Jugendzentrum / Musiksaal)',
          'Programm? (Lieder aus der Heimat / Gitarre & Tanzen / Karaoke)',
          'Essen & Getränke? (Snacks & Saft / Tee / jeder bringt etwas)',
          'Technik & Vorbereitung? (Lautsprecher & Mikrofon / Playlist / ?)',
        ],
        usefulPhrases: [
          'Im Jugendzentrum haben wir einen großen Saal und eine kleine Bühne.',
          'Jeder Teilnehmer kann ein bekanntes Lied aus seinem Land vorstellen.',
          'Wenn jemand Gitarre oder Klavier spielt, ist Live-Musik besonders schön.',
          'Nach den Liedern können wir zusammen tanzen oder Karaoke singen.',
          'Für die Technik brauchen wir ein Mikrofon und zwei gute Lautsprecher.',
          'Wir erstellen schon vorher eine gemeinsame Playlist für die Pausen.',
        ],
        usefulPhrasesEn: [
          'At the youth center we have a large hall and a small stage.',
          'Each participant can introduce a famous song from their country.',
          'If someone plays guitar or piano, live music is especially lovely.',
          'After the songs we can dance together or sing karaoke.',
          'For the sound setup we need a microphone and two good speakers.',
          'We will create a shared playlist beforehand for the breaks.',
        ],
        images: [
          {
            id: 'a2_set18_aufgabe2_musikabend',
            number: 1,
            label: 'Internationaler Musikabend — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Internationaler Musikabend', [
              { question: 'Wann & wo?', options: ['Freitag 19 Uhr', 'im Jugendzentrum', 'im Musiksaal'] },
              { question: 'Programm?', options: ['Gitarre & Lieder', 'Tanzen', 'Musik-Playlist'] },
              { question: 'Essen & Trinken?', options: ['Tee & Kaffee', 'Snacks & Salat', 'Saft & Wasser'] },
              { question: 'Technik?', options: ['Lautsprecher', 'Kamera & Fotos', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir sollen doch den internationalen Musikabend für unseren Sprachkurs planen. Wann passt es allen am besten?
B: Freitagabend um 19 Uhr fände ich ideal, weil am nächsten Tag Wochenende ist und wir nicht früh ins Bett müssen.
A: Stimmt! Wo können wir den Abend machen? Haben wir einen Raum im Jugendzentrum oder im Kursraum?
B: Im Jugendzentrum gibt es einen schönen Musiksaal mit Stühlen und sogar einem Klavier! Ich kann den Leiter dort fragen, ob wir den Saal kostenlos bekommen.
A: Klasse! Wie gestalten wir das musikalische Programm?
B: Ich schlage vor, dass zuerst jeder aus der Gruppe sein Lieblingslied aus der Heimat spielt oder kurz erklärt, worum es im Text geht.
A: Und mein Bruder kann Gitarre spielen, wir könnten zwei bekannte Lieder zusammen singen! Danach machen wir offene Tanzmusik für alle.
B: Super! Aber dafür brauchen wir gute Technik: Lautsprecher, ein Mikrofon und ein Kabel für das Handy.
A: Die Lautsprecher hat das Jugendzentrum meistens schon dort, ich bringe ein langes Kabel mit und sammle vorher alle Lieder in einer Playlist.
B: Vergessen wir die Verpflegung nicht! Bei Musik bekommt man Durst.
A: Jeder kann ein bisschen Fingerfood oder Snacks mitbringen, und wir beide kaufen Wasser, Apfelsaft und Tee ein.
B: Perfekt! Und ich nehme meine Kamera mit, damit wir schöne Fotos vom Abend machen können.`,
        sampleDialogueOrSpeechEn: `A: Hello! We are supposed to plan the international music evening for our language course. When does it suit everyone best?
B: I would find Friday evening at 7 p.m. ideal because the next day is the weekend and we don't have to go to bed early.
A: True! Where can we hold the evening? Do we have a room at the youth center or in the classroom?
B: At the youth center there is a nice music hall with chairs and even a piano! I can ask the manager there if we can get the hall for free.
A: Great! How do we design the musical program?
B: I suggest that first everyone from the group plays their favorite song from home or briefly explains what the lyrics are about.
A: And my brother can play the guitar—we could sing two well-known songs together! Afterward we put on open dance music for everyone.
B: Awesome! For that we need good equipment: speakers, a microphone, and a cable for the phone.
A: The youth center usually already has speakers there; I'll bring a long cable and collect all the songs in a playlist beforehand.
B: Let's not forget refreshments! With music people get thirsty.
A: Everyone can bring a bit of finger food or snacks, and the two of us will buy water, apple juice, and tea.
B: Perfect! And I'll take my camera along so we can take nice photos of the evening.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 19: Wochenendreise nach Wien / Salzburg
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-19',
    level: 'A2',
    title: 'A2 Satz 19: Sich vorstellen & Wochenendreise planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Reisen & Urlaub, Hotel & Bahn, Sehenswürdigkeiten, Essen & Wochenendreise',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Ich reise am liebsten mit dem Zug, weil man bequem die Landschaft sieht.',
          'Vor jeder Reise plane ich gern die wichtigsten Sehenswürdigkeiten.',
          'Bei Städtereisen übernachte ich oft in einer günstigen Jugendherberge.',
          'Im Urlaub probiere ich besonders gern regionale Spezialitäten.',
          'Mit einem kleinen Rucksack kann man zwei Tage lang leicht reisen.',
          'Letztes Jahr war ich zum ersten Mal für ein Wochenende in Salzburg.',
        ],
        usefulPhrasesEn: [
          'I prefer traveling by train because you can comfortably watch the landscape.',
          'Before every trip I like planning the most important sights.',
          'On city trips I often stay overnight in an affordable youth hostel.',
          'On vacation I especially like trying regional specialties.',
          'With a small backpack you can easily travel for two days.',
          'Last year I was in Salzburg for the first time for a weekend.',
        ],
        images: [
          {
            id: 'a2_set19_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Reisen & Urlaub?',
              'Verkehrsmittel?',
              'Übernachten?',
              'Essen im Urlaub?',
              '... reise gern ...',
              'Sprachen?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Reisen & Urlaub?:
Ich mache jedes Jahr zwei kleinere Reisen statt eines langen Urlaubs. Besonders gern fahre ich über ein verlängertes Wochenende in eine historische Stadt in Österreich oder Deutschland, um neue Orte kennenzulernen.

• Verkehrsmittel?:
Für Strecken von drei bis fünf Stunden nehme ich fast immer den Schnellzug. Im Zug kann man gemütlich lesen, Musik hören oder im Bordbistro einen Kaffee trinken, ohne im Stau zu stehen.

• Übernachten?:
Wenn ich allein oder mit Freunden reise, brauche ich kein teures Luxushotel. Eine saubere Pension oder eine Jugendherberge in der Nähe vom Bahnhof reicht mir völlig aus.

• Essen im Urlaub?:
Im Urlaub koche ich nie selbst, sondern gehe gern in traditionelle Gasthäuser oder kleine Bäckereien. In Österreich schmecken mir Wiener Schnitzel, Apfelstrudel und Melange besonders gut.

• ... reise gern ...:
Ich reise gern mit ein oder zwei guten Freunden, weil man gemeinsam mehr Spaß hat und sich die Kosten teilen kann.

• Mögliche Frage 1 — Wohin möchten Sie dieses Jahr noch reisen?:
Im Herbst möchte ich gern für drei Tage nach Wien fahren und das Schloss Schönbrunn sehen.

• Mögliche Frage 2 — Was darf in Ihrem Reisegepäck nie fehlen?:
Meine bequemen Schuhe zum Gehen, mein Ladegerät und ein kleiner Reiseführer dürfen nie fehlen.

• Mögliche Frage 3 — Buchen Sie Ihre Reisen selbst oder im Reisebüro?:
Zugtickets und Hotels buche ich immer selbst im Internet, weil ich dort die Preise gut vergleichen kann.`,
        sampleDialogueOrSpeechEn: `• Travel & Vacation?:
Every year I take two smaller trips instead of one long vacation. I especially like going over a long weekend to a historic city in Austria or Germany to get to know new places.

• Means of Transport?:
For routes of three to five hours I almost always take the express train. On the train you can comfortably read, listen to music, or drink coffee in the bistro without sitting in traffic.

• Accommodation?:
When I travel alone or with friends, I don't need an expensive luxury hotel. A clean guesthouse or a youth hostel near the train station is completely enough for me.

• Food on Vacation?:
On vacation I never cook myself, but like going to traditional inns or small bakeries. In Austria I especially enjoy Wiener Schnitzel, apple strudel, and Melange coffee.

• ... like traveling ...:
I like traveling with one or two good friends because together you have more fun and can share the costs.

• Follow-Up Question 1 — Where would you still like to travel this year?:
In autumn I would like to go to Vienna for three days and see Schönbrunn Palace.

• Follow-Up Question 2 — What must never be missing from your luggage?:
My comfortable walking shoes, my charger, and a small travel guide must never be missing.

• Follow-Up Question 3 — Do you book your trips yourself or at a travel agency?:
I always book train tickets and hotels myself online because I can easily compare prices there.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen eine gemeinsame Wochenendreise (Samstag bis Sonntag) nach Wien oder Salzburg. Besprechen Sie alle Punkte.',
        instructionEn:
          'Situation: You and your conversation partner are planning a weekend trip (Saturday to Sunday) together to Vienna or Salzburg. Discuss all points.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wohin & wie fahren? (Wien oder Salzburg / mit dem Zug / Fernbus)',
          'Wo übernachten? (Jugendherberge / kleines Hotel / bei Bekannten)',
          'Was besichtigen? (Altstadt & Schloss / Museum / Kaffeehaus)',
          'Was mitnehmen? (Reiseführer & Stadtplan / Kamera / ?)',
        ],
        usefulPhrases: [
          'Nach Salzburg fährt am Samstagmorgen um 8 Uhr ein direkter Zug.',
          'Wenn wir früh buchen, bekommen wir günstige Zugtickets.',
          'Eine Jugendherberge im Zentrum kostet viel weniger als ein Hotel.',
          'Am Samstag besichtigen wir zuerst die Altstadt und gehen dann ins Kaffeehaus.',
          'Ein gedruckter Stadtplan und eine Powerbank für das Handy sind praktisch.',
          'Am Sonntagabend um 19 Uhr fahren wir entspannt wieder zurück.',
        ],
        usefulPhrasesEn: [
          'A direct train leaves for Salzburg on Saturday morning at 8 a.m.',
          'If we book early, we get affordable train tickets.',
          'A youth hostel in the center costs much less than a hotel.',
          'On Saturday we first visit the old town and then go to a coffeehouse.',
          'A printed city map and a power bank for the phone are practical.',
          'On Sunday evening at 7 p.m. we travel back relaxed.',
        ],
        images: [
          {
            id: 'a2_set19_aufgabe2_reise',
            number: 1,
            label: 'Wochenendreise Wien / Salzburg — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Wochenendreise planen', [
              { question: 'Wohin & wie?', options: ['nach Wien (Zug)', 'nach Salzburg', 'mit dem Bus'] },
              { question: 'Übernachten?', options: ['Jugendherberge', 'Hotel im Zentrum', 'bei Bekannten'] },
              { question: 'Programm?', options: ['Altstadt & Schloss', 'Museum besuchen', 'Kaffeehaus'] },
              { question: 'Was mitnehmen?', options: ['Stadtplan / Buch', 'Kamera', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir wollten doch im Mai zusammen eine kleine Wochenendreise machen. Wohin fahren wir lieber: nach Wien oder nach Salzburg?
B: Ich war noch nie in Salzburg und habe gehört, dass die Altstadt wunderschön ist. Außerdem liegt sie in den Bergen!
A: Salzburg klingt super! Wie fahren wir am besten dorthin? Mit dem Zug oder mit dem Fernbus?
B: Mit dem Zug ist es viel bequemer und schneller. Wenn wir am Samstagmorgen um 8 Uhr abfahren, sind wir schon zum Mittagessen dort.
A: Gute Idee! Und wo übernachten wir von Samstag auf Sonntag?
B: Ein Hotel im Zentrum ist am Wochenende teuer. Ich habe eine saubere Jugendherberge in der Nähe vom Bahnhof gesehen, die nur dreißig Euro pro Nacht kostet.
A: Das ist ein super Preis! Was wollen wir in Salzburg besichtigen?
B: Am Samstag machen wir zuerst einen Spaziergang durch die Altstadt und besuchen die Festung. Am Nachmittag setzen wir uns in ein berühmtes Kaffeehaus.
A: Klasse! Und am Sonntagvormittag können wir noch ein Museum anschauen und ein paar Souvenirs für unsere Familien kaufen.
B: Was nehmen wir für die Reise mit?
A: Jeder nimmt nur einen Rucksack mit, und ich kaufe noch einen kleinen Reiseführer mit Stadtplan.
B: Super, dann bringe ich meine Kamera mit und schaue heute Abend gleich nach den günstigen Zugtickets!`,
        sampleDialogueOrSpeechEn: `A: Hello! We did want to take a little weekend trip together in May. Where would we rather go: to Vienna or to Salzburg?
B: I have never been to Salzburg and heard that the old town is gorgeous. Plus it sits right in the mountains!
A: Salzburg sounds great! How is best to travel there? By train or by long-distance bus?
B: By train it is much more comfortable and faster. If we depart on Saturday morning at 8 a.m., we'll already be there for lunch.
A: Good idea! And where do we stay overnight from Saturday to Sunday?
B: A hotel in the center is expensive on the weekend. I saw a clean youth hostel near the train station that costs only thirty euros per night.
A: That is a great price! What do we want to see in Salzburg?
B: On Saturday we first take a walk through the old town and visit the fortress. In the afternoon we sit down in a famous coffeehouse.
A: Great! And on Sunday morning we can still check out a museum and buy a few souvenirs for our families.
B: What are we taking for the trip?
A: Everyone takes only a backpack, and I'll buy a small travel guide with a city map.
B: Awesome, then I'll bring my camera and look right away tonight for the cheap train tickets!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 20: Winterausflug & Weihnachtsmarkt
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-20',
    level: 'A2',
    title: 'A2 Satz 20: Sich vorstellen & Weihnachtsmarkt besuchen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Winter, Feste & Traditionen, Essen & Trinken, Kleidung, Freizeit & Weihnachtsmarkt',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Aufgabe 1 | Über etwas sprechen (sich vorstellen)',
        instruction: A2_TEIL1_INSTRUCTION_DE,
        instructionEn: A2_TEIL1_INSTRUCTION_EN,
        promptContent:
          'insgesamt 10 Punkte · Wählen Sie 5 der 6 Themen aus und sprechen Sie zu jedem Thema ein paar zusammenhängende Sätze.',
        bulletPoints: [],
        usefulPhrases: [
          'Im Winter liebe ich die vielen Lichter in den Straßen am Abend.',
          'Wenn es schneit, ziehe ich einen warmen Schal und Handschuhe an.',
          'Auf dem Weihnachtsmarkt trinke ich gern heißen Kinderpunsch oder Tee.',
          'In der kalten Jahreszeit treffe ich mich am liebsten in gemütlichen Cafés.',
          'Am Jahresende habe ich meistens eine Woche Urlaub mit meiner Familie.',
          'Neue Traditionen kennenzulernen finde ich immer sehr spannend.',
        ],
        usefulPhrasesEn: [
          'In winter I love the many lights in the streets in the evening.',
          'When it snows, I put on a warm scarf and gloves.',
          'At the Christmas market I enjoy drinking hot non-alcoholic punch or tea.',
          'During the cold season I prefer meeting in cozy cafés.',
          'At the end of the year I usually have one week of vacation with my family.',
          'Getting to know new traditions is always very exciting to me.',
        ],
        images: [
          {
            id: 'a2_set20_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Winter & Schnee?',
              'Feste & Traditionen?',
              'Essen & Trinken?',
              'Kleidung?',
              '... besuche gern ...',
              'Jahresende & Urlaub?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Winter & Schnee?:
Den Winter mag ich sehr, besonders wenn im Dezember zum ersten Mal Schnee fällt und alles weiß aussieht. Wenn es sehr kalt ist, gehe ich kurz spazieren und wärme mich danach zu Hause mit Tee wieder auf.

• Feste & Traditionen?:
In meiner Kultur gibt es im Winter und Frühling auch viele Familienfeste. Seit ich hier lebe, besuche ich außerdem sehr gerne im Dezember die schönen Weihnachtsmärkte auf dem Rathausplatz.

• Essen & Trinken?:
In der kalten Jahreszeit esse ich gern heiße Suppen, gebratene Kastanien und frische Lebkuchen. Dazu trinke ich einen heißen Apfelsaft mit Zimt.

• Kleidung?:
Im Winter ist gute Kleidung besonders wichtig. Ich trage immer eine gefütterte Winterjacke, feste Stiefel, eine warme Mütze und Handschuhe, damit ich mich nicht erkälte.

• Jahresende & Urlaub?:
Zwischen Weihnachten und Neujahr habe ich frei. Diese Zeit nutze ich, um auszuruhen, viele alte Freunde anzurufen und Pläne für das neue Jahr zu machen.

• Mögliche Frage 1 — Mögen Sie lieber den Winter oder den Sommer?:
Beide Jahreszeiten haben etwas Schönes, aber im Sommer kann man leichter ohne viel Gepäck reisen.

• Mögliche Frage 2 — Machen Sie im Winter Sport, zum Beispiel Eislaufen?:
Ja, letztes Jahr war ich zweimal mit Freunden auf der Eisbahn und es war sehr lustig.

• Mögliche Frage 3 — Was kaufen Sie manchmal auf einem Weihnachtsmarkt?:
Ich kaufe dort gern kleine handgemachte Geschenke wie Kerzen oder Holzfiguren für meine Familie.`,
        sampleDialogueOrSpeechEn: `• Winter & Snow?:
I really like winter, especially when snow falls for the first time in December and everything looks white. When it is very cold, I go for a short walk and warm back up at home with tea afterward.

• Celebrations & Traditions?:
In my culture there are also many family celebrations in winter and spring. Since living here, I also really enjoy visiting the lovely Christmas markets on City Hall Square in December.

• Food & Drink?:
In the cold season I enjoy eating hot soups, roasted chestnuts, and fresh gingerbread. With that I drink hot apple juice with cinnamon.

• Clothing?:
In winter good clothing is especially important. I always wear a lined winter jacket, sturdy boots, a warm hat, and gloves so I don't catch a cold.

• Year End & Vacation?:
Between Christmas and New Year's I have time off. I use this time to rest, call many old friends, and make plans for the new year.

• Follow-Up Question 1 — Do you prefer winter or summer?:
Both seasons have something nice, though in summer it is easier to travel without much luggage.

• Follow-Up Question 2 — Do you do winter sports, such as ice skating?:
Yes, last year I went to the ice rink twice with friends and it was a lot of fun.

• Follow-Up Question 3 — What do you sometimes buy at a Christmas market?:
I like buying small handmade gifts there like candles or wooden figurines for my family.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Im Dezember möchten Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner mit Ihrem Deutschkurs gemeinsam einen Weihnachtsmarkt besuchen. Besprechen Sie alle Punkte.',
        instructionEn:
          'Situation: In December you and your conversation partner would like to visit a Christmas market together with your German course. Discuss all points.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Freitag 17 Uhr / Samstagnachmittag / nach dem Kurs)',
          'Welcher Markt? (am Rathaus / in der Altstadt / beim Schloss)',
          'Was essen & trinken? (Punsch & Tee / Gebäck / warme Suppe)',
          'Programm & Kleidung? (Eislaufen / Geschenke kaufen / warm anziehen)',
        ],
        usefulPhrases: [
          'Am Freitag ab 17 Uhr leuchten schon alle Lichter auf dem Markt.',
          'Der Weihnachtsmarkt vor dem Rathaus ist mit der U-Bahn schnell erreichbar.',
          'Dort können wir gemeinsam einen heißen Punsch trinken und Gebäck probieren.',
          'Direkt neben dem Markt gibt es eine schöne Eisbahn zum Eislaufen.',
          'Alle Teilnehmer sollen sich warm anziehen und feste Schuhe tragen.',
          'Ich schlage vor, dass wir uns um 17 Uhr am Haupteingang treffen.',
        ],
        usefulPhrasesEn: [
          'On Friday from 5 p.m. all the lights on the market are already shining.',
          'The Christmas market in front of City Hall is quickly reachable by subway.',
          'There we can drink a hot punch together and try pastries.',
          'Right next to the market there is a lovely ice rink for ice skating.',
          'All participants should dress warmly and wear sturdy shoes.',
          'I suggest that we meet at 5 p.m. at the main entrance.',
        ],
        images: [
          {
            id: 'a2_set20_aufgabe2_wintermarkt',
            number: 1,
            label: 'Winterausflug & Weihnachtsmarkt — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Ausflug zum Weihnachtsmarkt', [
              { question: 'Wann?', options: ['Freitag 17 Uhr', 'Samstagnachmittag', 'nach dem Kurs'] },
              { question: 'Welcher Markt?', options: ['am Rathaus', 'in der Altstadt', 'beim Bergdorf'] },
              { question: 'Essen & Trinken?', options: ['Punsch & Tee', 'Gebäck & Kuchen', 'warme Suppe'] },
              { question: 'Was noch?', options: ['Eislaufen', 'Geschenke kaufen', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Bald ist Dezember und unsere Kursgruppe möchte zusammen einen Weihnachtsmarkt besuchen. Welcher Tag wäre gut?
B: Ich glaube, Freitag um 17 Uhr gleich am späten Nachmittag ist perfekt! Wenn es schon dunkel ist, sieht man die vielen schönen Lichter.
A: Genau, um 17 Uhr ist die Stimmung am schönsten. Auf welchen Markt sollen wir gehen?
B: Es gibt den großen Weihnachtsmarkt am Rathausplatz und den kleineren in der Altstadt. Am Rathausplatz ist viel Platz für unsere ganze Gruppe und eine U-Bahn-Station direkt davor.
A: Einverstanden! Dort finden wir bestimmt auch leicht zusammen. Was möchten wir dort essen und trinken?
B: Zum Aufwärmen trinken wir auf jeden Fall einen heißen Orangenpunsch oder Tee! Und zum Essen gibt es dort frische Brezeln, Kartoffelsuppe und süßes Gebäck.
A: Lecker! Und wollen wir außer Essen und Schauen noch etwas machen?
B: Direkt neben dem Rathausplatz ist eine große Eisbahn. Wer möchte, kann dort eine Stunde Eislaufen, und die anderen können in Ruhe kleine Geschenke oder Kerzen kaufen.
A: Tolle Idee! Ich schreibe in unsere Einladung, dass sich alle sehr warm anziehen sollen – mit Mütze, Handschuhen und dicker Jacke.
B: Ja, und sie sollen etwas Bargeld mitnehmen, weil nicht alle kleinen Stände Kartenzahlung akzeptieren.
A: Sehr guter Tipp! Dann treffen wir uns am Freitag um 17 Uhr direkt vor dem großen Tor am Rathausplatz.`,
        sampleDialogueOrSpeechEn: `A: Hello! Soon it will be December and our course group would like to visit a Christmas market together. Which day would be good?
B: I think Friday at 5 p.m. right in the late afternoon is perfect! When it is already dark, you see all the lovely lights.
A: Exactly, at 5 p.m. the atmosphere is nicest. Which market should we go to?
B: There is the big Christmas market on City Hall Square and the smaller one in the old town. On City Hall Square there is plenty of space for our whole group and a subway station right in front of it.
A: Agreed! There we will definitely also find each other easily. What do we want to eat and drink there?
B: To warm up we'll definitely drink hot orange punch or tea! And for food there are fresh pretzels, potato soup, and sweet pastries there.
A: Delicious! And do we want to do anything else besides eating and browsing?
B: Right next to City Hall Square there is a big ice rink. Whoever wants can go ice skating there for an hour, and the others can peacefully buy small gifts or candles.
A: Great idea! I'll write in our invitation that everyone should dress very warmly—with a hat, gloves, and thick jacket.
B: Yes, and they should bring some cash because not all small stalls accept card payment.
A: Very good tip! Then we'll meet on Friday at 5 p.m. right in front of the big gate on City Hall Square.`,
        durationMinutes: 5,
      },
    ],
  },
];
