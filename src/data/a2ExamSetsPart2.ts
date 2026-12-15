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
Seit zwei Monaten wohne ich in einer hellen Zweizimmerwohnung im dritten Stock, weil meine alte Wohnung zu weit von der Arbeit entfernt war. Die neue Wohnung liegt in einer ruhigen Straße, aber die Straßenbahnhaltestelle ist nur drei Minuten zu Fuß entfernt. Besonders gefällt mir der kleine Balkon zum Innenhof, denn dort kann ich morgens meinen Kaffee trinken.

• Nachbarn?:
In unserem Haus wohnen viele junge Familien und auch ein paar freundliche ältere Leute. Gleich an meinem ersten Tag haben mir zwei Nachbarn geholfen, meine schweren Bücherkartons in den dritten Stock zu tragen. Wir grüßen uns immer herzlich auf der Treppe und nehmen manchmal Pakete füreinander an, wenn jemand nicht zu Hause ist.

• Kochen?:
Seit ich eine größere Küche mit einem modernen Herd habe, koche ich fast jeden Abend selbst. Am liebsten bereite ich Pasta mit Gemüse, eine warme Linsensuppe oder Ofenkartoffeln zu, weil frisches Essen einfach besser schmeckt und gesünder ist. Am Sonntag backe ich manchmal einen einfachen Apfelkuchen für den Nachmittag.

• ... kaufe gern ...:
Für meine neue Wohnung kaufe ich gern Grünpflanzen, bunte Kissen und kleine Lampen ein, damit die Zimmer gemütlicher aussehen. Letzten Samstag war ich auf dem Wochenmarkt und habe zwei schöne Blumentöpfe für den Balkon gefunden. Beim Einkaufen vergleiche ich immer die Preise, weil ein Umzug schon teuer genug ist.

• Freunde?:
Meine Freunde wohnen leider nicht alle im selben Viertel, deshalb müssen wir unsere Treffen oft ein paar Tage vorher planen. Trotzdem kommen sie mich fast jedes zweite Wochenende besuchen, und wir spielen zusammen Brettspiele oder kochen gemeinsam. Es ist sehr schön, wenn man echte Freunde in der Nähe hat, mit denen man über alles reden kann.

• Wochenende?:
Am Samstagmorgen schlafe ich gern bis neun Uhr aus und frühstücke ganz in Ruhe auf dem Balkon. Danach räume ich eine Stunde lang die Wohnung auf und mache meinen Wocheneinkauf im Supermarkt. Am Nachmittag treffe ich mich oft mit Freunden im Café oder wir gehen im Park spazieren, wenn das Wetter schön ist.

• Mögliche Frage 1 — Wie lange brauchen Sie von Ihrer Wohnung zur Arbeit?:
Mit der Straßenbahn brauche ich genau fünfzehn Minuten bis ins Büro, weil die Linie direkt vor meiner Firma hält. Bei gutem Wetter fahre ich manchmal auch mit dem Fahrrad, das dauert ungefähr zwanzig Minuten.

• Mögliche Frage 2 — Welches Möbelstück möchten Sie noch kaufen?:
Ich möchte mir nächsten Monat noch ein großes Bücherregal für das Wohnzimmer und einen bequemen Schreibtischstuhl kaufen. Im Moment stehen viele meiner Bücher leider noch in einem Umzugskarton.

• Mögliche Frage 3 — Haben Sie schon Gäste in Ihre neue Wohnung eingeladen?:
Ja, letzte Woche waren meine Eltern zum Kaffee und Kuchen bei mir und haben sich alles angeschaut. Die Wohnung hat ihnen sehr gut gefallen, besonders die helle Küche.

• Mögliche Frage 4 — Wohnen Sie lieber in der Stadt oder auf dem Land?:
Momentan wohne ich lieber in der Stadt, weil ich ohne Auto schnell zur Arbeit und zum Deutschkurs komme. Später möchte ich vielleicht einmal in einem kleinen Dorf wohnen, wo es noch ruhiger ist.

• Mögliche Frage 5 — Was vermissen Sie an Ihrer alten Wohnung?:
In meiner alten Wohnung hatte ich ein etwas größeres Bad, das vermisse ich manchmal. Trotzdem fühle ich mich in der neuen Wohnung viel wohler, weil sie deutlich mehr Sonnenlicht hat.`,
        sampleDialogueOrSpeechEn: `• New Apartment?:
For two months I have been living in a bright two-room apartment on the third floor because my old apartment was too far away from work. The new apartment is on a quiet street, yet the tram stop is only three minutes away on foot. I especially like the small balcony facing the courtyard, because there I can drink my coffee in the morning.

• Neighbors?:
Many young families and also a few friendly older people live in our building. Right on my first day two neighbors helped me carry my heavy boxes of books up to the third floor. We always greet each other warmly on the stairs and sometimes accept parcels for one another when someone is not at home.

• Cooking?:
Since I have a bigger kitchen with a modern stove, I cook myself almost every evening. Most of all I like preparing pasta with vegetables, a warm lentil soup, or baked potatoes, because fresh food simply tastes better and is healthier. On Sunday I sometimes bake a simple apple cake for the afternoon.

• ... like buying ...:
For my new apartment I like buying green plants, colorful cushions, and small lamps so that the rooms look cozier. Last Saturday I went to the weekly market and found two nice flowerpots for the balcony. When shopping I always compare prices, because moving is already expensive enough.

• Friends?:
Unfortunately my friends do not all live in the same neighborhood, so we often have to plan our meetups a few days in advance. Nevertheless they come visit me almost every second weekend, and we play board games or cook together. It is very nice when you have true friends nearby with whom you can talk about everything.

• Weekend?:
On Saturday morning I like sleeping in until nine o'clock and having breakfast peacefully on the balcony. Afterward I tidy up the apartment for an hour and do my weekly grocery shopping at the supermarket. In the afternoon I often meet friends at a café or we go for a walk in the park when the weather is nice.

• Follow-Up Question 1 — How long does it take from your apartment to work?:
By tram it takes me exactly fifteen minutes to get to the office because the line stops right in front of my company. In good weather I sometimes also go by bicycle, which takes about twenty minutes.

• Follow-Up Question 2 — Which piece of furniture would you still like to buy?:
Next month I would still like to buy a large bookshelf for the living room and a comfortable desk chair. At the moment many of my books are unfortunately still sitting in a moving box.

• Follow-Up Question 3 — Have you already invited guests to your new apartment?:
Yes, last week my parents came over for coffee and cake and looked at everything. They liked the apartment very much, especially the bright kitchen.

• Follow-Up Question 4 — Do you prefer living in the city or in the countryside?:
At the moment I prefer living in the city because without a car I can get quickly to work and to my German course. Later I might like to live in a small village where it is even quieter.

• Follow-Up Question 5 — What do you miss about your old apartment?:
In my old apartment I had a somewhat larger bathroom, which I miss sometimes. Nevertheless I feel much more comfortable in the new apartment because it has significantly more sunlight.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Unsere Wohnung ist endlich fast fertig eingerichtet! Sollen wir bald eine kleine Einweihungsparty feiern?
B: Ja, sehr gern! Wann wollen wir die Party machen? Am Freitagabend, am Samstagabend oder lieber am Sonntagnachmittag?
A: Freitagabend sind viele nach der Arbeit müde, und am Sonntagnachmittag muss man sich auf den Montag vorbereiten. Deshalb passt Samstagabend ab 19 Uhr perfekt.
B: Einverstanden, Samstagabend ist ideal! Wen sollen wir denn alles einladen? Nur unsere engen Freunde, auch die Nachbarn oder unsere Kursgruppe?
A: Ich finde, die ganze Kursgruppe wäre zu groß für unser Wohnzimmer. Aber es wäre sehr höflich, wenn wir unsere sechs besten Freunde und die zwei netten Nachbarn von nebenan einladen.
B: Das ist eine sehr gute Idee! So lernen wir unsere Nachbarn besser kennen, und mit acht bis zehn Personen haben alle genug Platz.
A: Genau. Was wollen wir für Essen und Trinken organisieren? Kochen wir selbst Salate und Fingerfood, oder bestellen wir einfach Pizza?
B: Wenn wir für zehn Leute warm kochen, stehen wir den ganzen Tag in der Küche. Am einfachsten wäre es, drei große Pizzen zu bestellen und dazu zwei bunte Salate zu machen.
A: Prima! Ich kann zusätzlich noch kleine Käsespieße als Fingerfood vorbereiten und verschiedene Säfte, Mineralwasser und Limonade einkaufen.
B: Sollen wir auch Bier oder Wein für die Erwachsenen besorgen?
A: Ja, eine Kiste Bier und zwei Flaschen Wein sind gut, falls jemand möchte.
B: Was müssen wir sonst noch organisieren? Brauchen wir Spiele, Dekoration oder Musik?
A: Wir sollten ein paar frische Blumen und Kerzen für den Tisch kaufen, damit die Wohnung festlich aussieht. Kümmerst du dich um die Musik und vielleicht ein kleines Partyspiel?
B: Klar! Ich stelle eine ruhige Playlist zusammen, damit wir uns noch gut unterhalten können, und bringe ein lustiges Kartenspiel mit.
A: Vergessen wir nicht, noch ein paar Servietten und genügend Gläser in der Küche bereitzustellen!
B: Richtig, ich prüfe heute Abend, ob wir genug Teller und Gläser für zehn Gäste haben.
A: Soll ich am Donnerstag schon einen freundlichen Zettel unten an die Haustür hängen, falls es am Samstag etwas lauter wird?
B: Ja, das ist sehr rücksichtsvoll! Dann schreiben wir heute Abend zusammen die Einladungen.
A: Perfekt! Ich freue mich schon sehr auf Samstagabend.
B: Ich mich auch! Bis später.`,
        sampleDialogueOrSpeechEn: `A: Hello! Our apartment is finally almost completely furnished! Should we have a small housewarming party soon?
B: Yes, gladly! When do we want to have the party? On Friday evening, Saturday evening, or rather Sunday afternoon?
A: On Friday evening many people are tired after work, and on Sunday afternoon you have to prepare for Monday. Therefore Saturday evening starting at 7 p.m. fits perfectly.
B: Agreed, Saturday evening is ideal! Whom should we invite? Only our close friends, also the neighbors, or our course group?
A: I think the whole course group would be too big for our living room. However, it would be very polite if we invite our six best friends and the two nice neighbors next door.
B: That is a very good idea! That way we get to know our neighbors better, and with eight to ten people everyone has enough space.
A: Exactly. What do we want to organize for food and drinks? Do we cook salads and finger food ourselves, or simply order pizza?
B: If we cook a hot meal for ten people, we'll be standing in the kitchen all day. The easiest thing would be to order three large pizzas and make two colorful salads with them.
A: Great! I can additionally prepare little cheese skewers as finger food and buy various juices, mineral water, and lemonade.
B: Should we also get beer or wine for the adults?
A: Yes, a crate of beer and two bottles of wine are good in case someone would like some.
B: What else do we need to organize? Do we need games, decoration, or music?
A: We should buy some fresh flowers and candles for the table so that the apartment looks festive. Will you take care of the music and maybe a small party game?
B: Sure! I'll put together a relaxed playlist so we can still chat comfortably, and I'll bring a fun card game.
A: Let's not forget to set out some napkins and enough glasses in the kitchen!
B: Right, tonight I'll check whether we have enough plates and glasses for ten guests.
A: Should I hang a friendly note downstairs on the building door on Thursday in case it gets a little louder on Saturday?
B: Yes, that is very considerate! Then we'll write the invitations together tonight.
A: Perfect! I am really looking forward to Saturday evening already.
B: Me too! See you later.`,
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
Ich habe hier kein eigenes Auto, weil die Parkplätze in der Stadt sehr teuer sind und es morgens oft Stau gibt. Zur Arbeit und zum Sprachkurs fahre ich deshalb fast jeden Tag mit dem Fahrrad oder mit der S-Bahn. Das geht nicht nur schnell, sondern spart auch Geld und schont die Umwelt.

• Sport?:
Sport ist mir sehr wichtig, weil ich bei meiner Arbeit viel am Schreibtisch sitze. Im Sommer fahre ich zweimal pro Woche abends dreißig Kilometer Rad am Fluss entlang, damit ich fit bleibe. Im Winter gehe ich stattdessen einmal in der Woche ins Hallenbad schwimmen oder jogge kurz im Park.

• Natur?:
Ich verbringe sehr gerne Zeit draußen im Wald, an Seen und in den Bergen. Wenn ich am Wochenende mehrere Stunden in der Natur bin, schlafe ich danach besonders gut und bekomme neue Energie für die Woche. Außerdem fotografiere ich dort gern schöne Landschaften und Tiere.

• Wetter?:
Mein Lieblingswetter ist ein warmer Frühlingstag mit ungefähr zwanzig Grad, leichtem Wind und viel Sonnenschein. Bei extremer Hitze im Juli bleibe ich mittags lieber im Schatten, weil man dann schnell müde wird. Wenn es im Herbst stark regnet, nehme ich lieber einen Schirm und fahre mit dem Bus.

• ... fahre gern ...:
Ich fahre gern am Wochenende mit Freunden auf ruhigen Radwegen aus der Stadt heraus. Unterwegs machen wir oft Pausen in kleinen Dörfern, trinken dort Kaffee und essen ein Stück Kuchen. Manchmal nehme ich mein Fahrrad auch im Zug mit, damit wir eine neue Gegend entdecken können.

• Reisen?:
Ich reise sehr gerne, weil man dabei neue Städte, Menschen und andere Kulturen kennenlernt. Letztes Jahr habe ich im Sommer eine zweitägige Fahrradtour gemacht und in einer kleinen Pension übernachtet. Für das nächste Jahr plane ich eine Reise nach Italien oder an die Ostsee, wenn ich im August Urlaub habe.

• Mögliche Frage 1 — Wie lange fahren Sie schon regelmäßig Fahrrad?:
Seit vier Jahren fahre ich fast das ganze Jahr über zur Arbeit, außer wenn im Winter Eis auf der Straße liegt. Mit dem Fahrrad bin ich genauso schnell wie mit der U-Bahn.

• Mögliche Frage 2 — Was machen Sie, wenn Ihr Fahrrad kaputt ist?:
Kleine Reparaturen wie einen platten Reifen oder eine lockere Kette mache ich selbst zu Hause. Bei größeren Problemen mit den Bremsen gehe ich aber in die Fahrradwerkstatt um die Ecke.

• Mögliche Frage 3 — Wohin möchten Sie bald einmal eine Radtour machen?:
Ich möchte gerne im Sommer entlang der Donau von Passau bis Wien fahren. Freunde haben mir erzählt, dass der Radweg dort flach und wunderschön ist.

• Mögliche Frage 4 — Benutzen Sie oft öffentliche Verkehrsmittel?:
Ja, vor allem wenn es kalt ist oder wenn ich spät abends nach Hause fahre. Ich habe ein Monatsticket für Bus und Bahn, weil das viel günstiger als Einzelfahrkarten ist.

• Mögliche Frage 5 — Was nehmen Sie bei einer langen Radtour immer mit?:
Ich packe immer eine große Wasserflasche, ein bisschen Obst und eine dünne Regenjacke in meinen Rucksack. Außerdem ist ein Fahrradhelm für mich auf langen Strecken sehr wichtig.`,
        sampleDialogueOrSpeechEn: `• Transport?:
I don't own a car here because parking spaces in the city are very expensive and there is often traffic in the morning. Therefore I go to work and to my language course almost every day by bicycle or S-Bahn. That is not only fast, but also saves money and protects the environment.

• Sports?:
Sports are very important to me because I sit at a desk a lot at work. In summer I cycle thirty kilometers along the river twice a week in the evening so that I stay fit. In winter I go swimming at the indoor pool once a week instead or jog briefly in the park.

• Nature?:
I love spending time outside in the forest, by lakes, and in the mountains. When I spend several hours in nature on the weekend, I sleep especially well afterward and gain fresh energy for the week. In addition, I like photographing beautiful landscapes and animals there.

• Weather?:
My favorite weather is a warm spring day with about twenty degrees, a light breeze, and plenty of sunshine. In extreme heat in July I prefer staying in the shade at noon because you get tired quickly then. When it rains heavily in autumn, I prefer taking an umbrella and riding the bus.

• ... like riding/traveling ...:
I like riding out of the city with friends on quiet bike paths on the weekend. Along the way we often take breaks in small villages, drink coffee there, and eat a slice of cake. Sometimes I also take my bike on the train so that we can explore a new area.

• Travel?:
I really enjoy traveling because you get to know new cities, people, and different cultures. Last year in summer I went on a two-day bicycle tour and stayed overnight in a small guesthouse. For next year I am planning a trip to Italy or the Baltic Sea when I have vacation in August.

• Follow-Up Question 1 — How long have you been cycling regularly?:
For four years I have been riding to work almost all year round, except when there is ice on the road in winter. By bicycle I am just as fast as by subway.

• Follow-Up Question 2 — What do you do when your bicycle breaks down?:
Small repairs like a flat tire or a loose chain I do myself at home. However, for bigger problems with the brakes I go to the bike shop around the corner.

• Follow-Up Question 3 — Where would you like to take a bike tour soon?:
I would like to ride along the Danube from Passau to Vienna in summer. Friends told me that the bike path there is flat and gorgeous.

• Follow-Up Question 4 — Do you often use public transportation?:
Yes, especially when it is cold or when I go home late at night. I have a monthly ticket for bus and train because that is much cheaper than single tickets.

• Follow-Up Question 5 — What do you always take along on a long bike tour?:
I always pack a large water bottle, a bit of fruit, and a thin rain jacket in my backpack. In addition, a bike helmet is very important for me on long routes.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Am Wochenende soll das Wetter richtig schön und sonnig werden. Wollen wir zusammen eine Fahrrad-Tour machen?
B: Ja, sehr gern! An welchem Tag hast du Zeit und um wie viel Uhr wollen wir losfahren?
A: Am Sonntag muss ich meine Eltern besuchen, deshalb passt mir der Samstag am besten. Wie wäre es um 9 Uhr morgens?
B: Samstag um 9 Uhr ist ideal, weil es dann noch kühl ist und die Straßen frei sind. Wie lange wollen wir denn fahren?
A: Ich denke, drei bis vier Stunden sind genau richtig, damit wir nicht zu müde werden. Und wohin sollen wir fahren?
B: In der Tabelle stehen die Berge, das Meer oder ein anderer Ort. Zum Meer ist es von hier leider viel zu weit für einen Tag.
A: Stimmt! Was hältst du von einer Tour durch das Tal zu den Bergen oder entlang des Flusses bis zum großen Badesee?
B: Der Weg zum See in der Nähe der Berge gefällt mir am besten, weil die Strecke schön flach und grün ist!
A: Super! Was brauchen wir alles für die Fahrt, damit wir nichts vergessen?
B: Da die Sonne stark scheinen soll, brauchen wir unbedingt eine Sonnenbrille und leichte, bequeme Sportkleidung.
A: Genau, und für jeden eine große Wasserflasche, weil man beim Radfahren viel trinken muss.
B: Vergessen wir auch nicht unseren Fahrradhelm und ein bisschen Sonnencreme! Ich nehme außerdem eine kleine Luftpumpe mit, falls ein Reifen Luft verliert.
A: Sehr klug! Und was wollen wir machen, wenn wir am See angekommen sind?
B: Nach drei Stunden Radfahren bin ich bestimmt warm und durstig! Ich hätte große Lust, erst eine halbe Stunde im See zu schwimmen.
A: Gute Idee! Danach können wir im kleinen Restaurant direkt am See etwas Leckeres essen und ein kaltes Getränk bestellen.
B: Ja, und nach dem Mittagessen ruhen wir uns eine Stunde auf der Wiese im Schatten aus, bevor wir langsam zurückfahren.
A: Sollen wir noch eine kleine Decke einpacken, damit wir gemütlich auf der Wiese liegen können?
B: Ja, die lege ich hinten auf meinen Gepäckträger. Haben wir dann an alles gedacht?
A: Ich glaube ja! Dann treffen wir uns am Samstag pünktlich um 9 Uhr vor dem Hauptbahnhof.
B: Abgemacht! Ich freue mich schon sehr auf unsere Tour. Bis Samstag!`,
        sampleDialogueOrSpeechEn: `A: Hello! The weather is supposed to be really nice and sunny on the weekend. Shall we go on a bicycle tour together?
B: Yes, gladly! On which day do you have time and at what time do we want to set off?
A: On Sunday I have to visit my parents, so Saturday suits me best. How about 9 a.m. in the morning?
B: Saturday at 9 a.m. is ideal because it is still cool then and the roads are clear. How long do we want to ride?
A: I think three to four hours is just right so that we don't get too tired. And where should we ride?
B: The table lists the mountains, the sea, or somewhere else. Unfortunately, the sea is much too far from here for one day.
A: True! What do you think of a tour through the valley toward the mountains or along the river to the big swimming lake?
B: I like the route to the lake near the mountains best because the path is nice and flat and green!
A: Great! What do we need for the ride so we don't forget anything?
B: Since the sun is supposed to shine brightly, we definitely need sunglasses and light, comfortable sportswear.
A: Exactly, and a large water bottle for each of us because you have to drink a lot while cycling.
B: Let's also not forget our bike helmets and some sunscreen! I'll also bring a small air pump in case a tire loses air.
A: Very smart! And what do we want to do once we arrive at the lake?
B: After three hours of cycling I'll definitely be warm and thirsty! I would really love to swim in the lake for half an hour first.
A: Good idea! Afterward we can eat something delicious at the small restaurant right by the lake and order a cold drink.
B: Yes, and after lunch we can rest for an hour on the meadow in the shade before slowly riding back.
A: Should we also pack a small blanket so we can lie comfortably on the meadow?
B: Yes, I'll put that on the back of my luggage rack. Have we thought of everything then?
A: I think so! Then we'll meet punctually on Saturday at 9 a.m. in front of the main train station.
B: Deal! I am really looking forward to our tour. See you Saturday!`,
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
Ich spreche meine Muttersprache, gut Englisch und lerne seit eineinhalb Jahren Deutsch. Am Anfang fand ich die deutschen Artikel und die Wortstellung ziemlich schwer, aber jetzt klappt das Sprechen schon viel besser. Wichtig ist für mich, dass ich jeden Tag ein paar Sätze laut übe und keine Angst vor kleinen Fehlern habe.

• Medien & Internet?:
Auf meinem Handy benutze ich jeden Morgen zehn Minuten lang eine Lern-App, um neue Vokabeln zu wiederholen. Abends schaue ich im Internet oft kurze Videos oder einfache Kochsendungen mit deutschen Untertiteln, weil man dabei ganz natürliche Sätze hört. Außerdem lese ich manchmal kurze Nachrichten auf Deutsch.

• Beruf & Zukunft?:
In meinem Heimatland habe ich fünf Jahre lang als Bürokaufmann in einer kleinen Firma gearbeitet. Sobald ich diese A2-Prüfung bestanden habe, möchte ich im Herbst einen B1-Berufssprachkurs besuchen. Mein großes Ziel ist es, hier wieder in einem Büro zu arbeiten und meine Sprachkenntnisse jeden Tag zu nutzen.

• ... übe gern ...:
Ich übe gern kurze Dialoge und Rollenspiele mit anderen Teilnehmern aus meinem Deutschkurs. Wenn man zu zweit spricht, verliert man die Unsicherheit und lernt viele praktische Ausdrücke für den Alltag. Manchmal schreibe ich auch kleine Einkaufslisten oder Nachrichten auf Deutsch, damit ich die Wörter nicht vergesse.

• Tagesablauf?:
Mein Tag beginnt unter der Woche schon um sieben Uhr, weil mein Deutschkurs um halb neun anfängt. Nach dem Mittagessen lerne ich noch eine Stunde in der Bibliothek oder erledige Einkäufe im Supermarkt. Am späten Nachmittag gehe ich gern eine Runde spazieren, bevor ich zu Hause koche und um elf Uhr schlafen gehe.

• Bücher?:
Letzte Woche habe ich mir ein kleines Lesebuch für das Niveau A2 aus der Stadtbibliothek ausgeliehen. Jeden Abend vor dem Schlafen lese ich ein Kapitel, weil mir ruhige Geschichten beim Entspannen helfen. Wenn ich ein wichtiges Wort nicht kenne, schlage ich es kurz im Wörterbuch nach und schreibe es auf.

• Mögliche Frage 1 — Was fällt Ihnen im Deutschen besonders leicht oder schwer?:
Das Lesen von kurzen Texten fällt mir inzwischen ziemlich leicht, weil ich viele Wörter verstehe. Bei schnellen Telefongesprächen muss ich aber manchmal noch freundlich nachfragen und um Wiederholung bitten.

• Mögliche Frage 2 — Wie viele Stunden lernen Sie pro Woche zu Hause?:
Neben dem Unterricht im Kurs lerne ich ungefähr vier bis fünf Stunden pro Woche zu Hause. Am Wochenende mache ich meine Hausaufgaben und wiederhole die Grammatik.

• Mögliche Frage 3 — Haben Sie schon einmal mit einem Sprachtandem geübt?:
Noch nicht, aber ich habe eine Anzeige im Internet gesehen und möchte das diesen Monat unbedingt ausprobieren. So könnte ich beim Kaffeetrinken ganz locker Deutsch sprechen.

• Mögliche Frage 4 — Warum lernen Sie eigentlich Deutsch?:
Ich lerne Deutsch, weil ich hier lebe, nette Nachbarn kennenlernen möchte und für meinen Beruf gute Sprachkenntnisse brauche. Außerdem gefällt es mir, Nachrichten und Schilder auf der Straße selbst zu verstehen.

• Mögliche Frage 5 — Lernen Sie lieber allein oder in einer Gruppe?:
Grammatikregeln lerne ich lieber allein in Ruhe am Schreibtisch, aber zum Sprechen ist eine Gruppe viel besser. In der Gruppe bekommt man sofort Tipps und hat gemeinsam mehr Spaß.`,
        sampleDialogueOrSpeechEn: `• Learning Languages?:
I speak my native language, good English, and have been learning German for one and a half years. At the beginning I found the German articles and word order rather difficult, but now speaking works much better. For me it is important that I practice a few sentences out loud every day and am not afraid of small mistakes.

• Media & Internet?:
On my phone I use a learning app for ten minutes every morning to review new vocabulary. In the evening I often watch short videos or simple cooking shows online with German subtitles, because you hear very natural sentences that way. In addition, I sometimes read short news articles in German.

• Career & Future?:
In my home country I worked for five years as an office clerk in a small company. As soon as I pass this A2 exam, I would like to attend a B1 vocational language course in autumn. My big goal is to work in an office again here and use my language skills every day.

• ... like practicing ...:
I like practicing short dialogues and roleplays with other participants from my German course. When you speak in pairs, you lose your uncertainty and learn many practical expressions for daily life. Sometimes I also write small shopping lists or messages in German so that I don't forget the words.

• Daily Routine?:
My day starts at seven o'clock during the week because my German course begins at eight thirty. After lunch I study for another hour at the library or do shopping at the supermarket. In the late afternoon I like going for a walk before cooking at home and going to sleep at eleven o'clock.

• Books?:
Last week I borrowed a small reading book for level A2 from the city library. Every evening before sleeping I read one chapter because calm stories help me relax. When I don't know an important word, I look it up briefly in the dictionary and write it down.

• Follow-Up Question 1 — What do you find especially easy or hard in German?:
Reading short texts feels quite easy for me by now because I understand many words. However, on fast phone calls I sometimes still need to ask politely and request repetition.

• Follow-Up Question 2 — How many hours a week do you study at home?:
Besides the lessons in class, I study about four to five hours per week at home. On the weekend I do my homework and review the grammar.

• Follow-Up Question 3 — Have you ever practiced with a language tandem?:
Not yet, but I saw an ad online and definitely want to try that this month. That way I could speak German casually over coffee.

• Follow-Up Question 4 — Why are you actually learning German?:
I am learning German because I live here, want to get to know nice neighbors, and need good language skills for my job. Besides, I like understanding the news and street signs myself.

• Follow-Up Question 5 — Do you prefer studying alone or in a group?:
I prefer learning grammar rules alone in peace at my desk, whereas a group is much better for speaking. In a group you get immediate tips and have more fun together.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Unser Deutschkurs ist ja bald zu Ende. Wollen wir danach zusammen noch einen anderen Kurs besuchen?
B: Oh ja, das ist eine tolle Idee! Was möchtest du denn gern lernen – einen Computerkurs, einen Englischkurs oder vielleicht einen Kochkurs?
A: Kochen macht zwar viel Spaß, aber ein Kochkurs bringt mir im Beruf nicht so viel. Was hältst du von einem Sprachkurs Englisch oder einem Computerkurs?
B: Ein Computerkurs wäre wirklich sehr nützlich für uns beide, weil man heute in fast jeder Firma mit Excel und Textprogrammen arbeitet!
A: Einverstanden, dann entscheiden wir uns für einen Computerkurs! Wann hast du denn Zeit für den Unterricht: vormittags, nachmittags, abends oder am Wochenende?
B: Vormittags muss ich jetzt wieder arbeiten und nachmittags bis fünf Uhr auch. Deshalb geht es bei mir leider nicht am Tag.
A: Kein Problem! Wie wäre es zweimal pro Woche abends ab 18:30 Uhr? Dann müssen wir auch das Wochenende nicht für die Schule nutzen.
B: Abends um 18:30 Uhr passt mir perfekt, vielleicht immer am Dienstag und Donnerstag!
A: Super. Wo können wir uns am besten über freie Kursplätze und Preise informieren?
B: Am schnellsten schauen wir heute Abend im Internet auf der Webseite der Volkshochschule. Da stehen alle Termine und Kosten.
A: Gute Idee! Ich gehe außerdem morgen früh sowieso beim Arbeitsamt vorbei und kann dort nach kostenlosen oder günstigen Kursen fragen.
B: Klasse! Und am Samstag schaue ich noch in die Lokalzeitung, dort stehen oft kleine Anzeigen von Computer-Schulen in der Nähe.
A: Wie fahren wir abends zusammen zum Kurs? Mit dem Bus, dem Auto oder der Straßenbahn?
B: Mit dem Auto ist es im Zentrum schwer, einen Parkplatz zu finden, und es kostet viel Parkgeld.
A: Und der Bus steht abends oft im Berufsverkehr. Aber die Straßenbahn Nummer 4 fährt alle fünf Minuten und hält direkt vor der Volkshochschule!
B: Perfekt, dann nehmen wir immer die Straßenbahn! Wollen wir vorher noch kurz zusammen einen Kaffee trinken, bevor der Kurs anfängt?
A: Sehr gern, dann sind wir wach und haben genug Energie zum Lernen!
B: Wann telefonieren wir noch einmal, um die Anmeldung abzuschicken?
A: Lass uns am Freitag um 17 Uhr sprechen, dann wissen wir alle Preise vom Internet und vom Arbeitsamt.
B: Abgemacht! Bis Freitag und viel Erfolg bei der Suche!`,
        sampleDialogueOrSpeechEn: `A: Hello! Our German course is ending soon. Afterward, should we attend another course together?
B: Oh yes, that is a great idea! What would you like to learn—a computer course, an English course, or maybe a cooking class?
A: Cooking is a lot of fun, of course, yet a cooking class does not help me much at work. What do you think of an English language course or a computer course?
B: A computer course would really be very useful for both of us, because nowadays in almost every company you work with Excel and word processors!
A: Agreed, then let's decide on a computer course! When do you have time for classes: in the morning, afternoon, evening, or on the weekend?
B: In the morning I have to work again now, and in the afternoon until five o'clock too. Therefore daytime unfortunately does not work for me.
A: No problem! How about twice a week in the evening starting at 6:30 p.m.? Then we also don't have to use the weekend for school.
B: Evenings at 6:30 p.m. fits perfectly for me, maybe always on Tuesday and Thursday!
A: Great. Where is best for us to find information about open spots and prices?
B: Fastest is looking tonight on the internet on the adult education center website. All dates and fees are listed there.
A: Good idea! Besides, tomorrow morning I am walking past the employment office anyway and can ask there about free or affordable courses.
B: Awesome! And on Saturday I'll also check the local newspaper; small ads from computer schools nearby are often printed there.
A: How shall we commute together to the course in the evening? By bus, car, or tram?
B: By car it is hard to find a parking spot in the city center, and it costs a lot for parking.
A: And the bus often sits in rush-hour traffic in the evening. However, tram number 4 runs every five minutes and stops right in front of the adult education center!
B: Perfect, then let's always take the tram! Should we quickly drink a coffee together beforehand before class begins?
A: Very gladly, then we'll be awake and have enough energy to study!
B: When shall we call each other again to send off the registration?
A: Let's talk on Friday at 5 p.m., then we'll know all prices from the internet and the employment office.
B: Deal! See you Friday and good luck with the search!`,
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
Ich sehe sehr gerne Filme, besonders Familienkomödien und spannende Abenteuerfilme. Ungefähr einmal im Monat gehe ich mit Freunden ins Kino, weil dort die große Leinwand und der Ton einfach viel besser sind als zu Hause. Wenn ein Film auf Deutsch läuft, hilft er mir außerdem sehr beim Hörverstehen.

• Freizeit?:
In meiner Freizeit lese ich kurze Zeitschriften, gehe im Park spazieren oder koche gemeinsam mit Freunden. Am wichtigsten ist mir, dass ich am Wochenende ein wenig abschalte und nicht an die Arbeit denke. Wenn das Wetter schlecht ist, spiele ich auch gern Brettspiele oder höre ruhige Musik.

• Freunde?:
Meine drei besten Freunde kenne ich schon seit mehreren Jahren aus der Schule und vom Sprachkurs. Obwohl wir alle viel arbeiten und unterschiedliche Termine haben, schreiben wir uns fast täglich auf dem Handy. Mindestens zweimal im Monat treffen wir uns abends zum Essen oder für einen kleinen Ausflug.

• Essen?:
Abends esse ich am liebsten etwas Warmes, zum Beispiel eine frische Gemüsesuppe oder gegrillten Fisch mit Reis. Wenn ich aber mit Freunden unterwegs bin, bestelle ich auch gern eine gute Pizza mit viel Käse oder gehe in ein asiatisches Lokal. Zu Hause trinke ich zum Essen meistens stilles Wasser.

• ... schaue gern ...:
Am Wochenende schaue ich gern kurze Dokumentationen über Natur, Tiere und fremde Länder, weil man dabei viel Neues erfährt. Oft stelle ich deutsche Untertitel ein, damit ich auch schwierige Wörter gleichzeitig lesen und hören kann. Manchmal schaue ich danach noch eine lustige Serie zum Einschlafen.

• Abend?:
Unter der Woche gehe ich abends nicht so oft weg, weil ich am nächsten Morgen um sieben Uhr aufstehen muss. Deshalb esse ich gegen neunzehn Uhr zu Abend, rufe kurz meine Familie an und lese noch dreißig Minuten. Am Freitag- und Samstagabend bleibe ich dafür länger wach und treffe mich mit Freunden in der Stadt.

• Mögliche Frage 1 — Schauen Sie Filme lieber allein zu Hause oder im Kino?:
Bei großen Action- oder Abenteuerfilmen gehe ich lieber mit Freunden ins Kino, weil die Stimmung im Saal einfach toll ist. Danach können wir auch gleich bei einem Getränk über den Film sprechen.

• Mögliche Frage 2 — Welchen Film haben Sie zuletzt gesehen?:
Vor zwei Wochen habe ich eine österreichische Komödie im Kino gesehen und musste sehr viel lachen. Die Schauspieler haben zwar schnell gesprochen, aber ich habe fast alles gut verstanden.

• Mögliche Frage 3 — Essen Sie im Kino Popcorn oder Nachos?:
Ich kaufe mir fast immer eine mittlere Tüte salziges Popcorn und eine Flasche Wasser dazu. Süßigkeiten esse ich im Kino eher selten, weil man davon zu schnell Durst bekommt.

• Mögliche Frage 4 — Gehen Sie unter der Woche oder am Wochenende ins Kino?:
Meistens gehe ich am Freitag- oder Samstagabend ins Kino, weil ich dann am nächsten Tag ausschlafen kann. Manchmal ist der Montag als günstiger Kinotag aber auch eine gute Option.

• Mögliche Frage 5 — Sehen Sie Filme lieber auf Deutsch oder in Ihrer Muttersprache?:
Zu Hause schaue ich manchmal Filme in meiner Muttersprache, wenn ich sehr müde bin. Aber zur Übung wähle ich oft deutsche Filme mit Untertiteln, weil ich so viele neue Wörter lerne.`,
        sampleDialogueOrSpeechEn: `• Movies & Cinema?:
I really enjoy watching movies, especially family comedies and exciting adventure films. About once a month I go to the cinema with friends because the big screen and sound there are simply much better than at home. When a movie plays in German, it also helps me a lot with listening comprehension.

• Free Time?:
In my free time I read short magazines, go for walks in the park, or cook together with friends. What matters most to me is unwinding a bit on the weekend and not thinking about work. When the weather is bad, I also like playing board games or listening to calm music.

• Friends?:
I have known my three best friends for several years already from school and from the language course. Even though we all work a lot and have different schedules, we text each other almost daily on our phones. At least twice a month we meet up in the evening for dinner or for a short outing.

• Food?:
In the evening I prefer eating something warm, for example a fresh vegetable soup or grilled fish with rice. However, when I am out with friends, I also like ordering a good pizza with lots of cheese or going to an Asian restaurant. At home I mostly drink still water with meals.

• ... like watching ...:
On the weekend I like watching short documentaries about nature, animals, and foreign countries because you learn many new things that way. Often I turn on German subtitles so that I can read and hear difficult words at the same time. Sometimes I watch a funny series afterward before falling asleep.

• Evening?:
During the week I don't go out very often in the evening because I have to get up at seven o'clock the next morning. Therefore I have dinner around seven p.m., briefly call my family, and read for another thirty minutes. On Friday and Saturday evenings, though, I stay awake longer and meet friends in town.

• Follow-Up Question 1 — Do you prefer watching movies alone at home or in the cinema?:
For big action or adventure movies I prefer going to the cinema with friends because the atmosphere in the theater is simply great. Afterward we can also talk about the movie right away over a drink.

• Follow-Up Question 2 — What movie did you watch most recently?:
Two weeks ago I watched an Austrian comedy at the cinema and had to laugh a lot. Although the actors spoke quickly, I understood almost everything well.

• Follow-Up Question 3 — Do you eat popcorn or nachos at the cinema?:
I almost always buy a medium bag of salted popcorn and a bottle of water with it. I rarely eat sweets at the cinema because they make you thirsty too quickly.

• Follow-Up Question 4 — Do you go to the cinema during the week or on the weekend?:
Mostly I go to the cinema on Friday or Saturday evening because then I can sleep in the next day. Sometimes, however, Monday as the discount cinema day is also a good option.

• Follow-Up Question 5 — Do you prefer watching movies in German or in your native language?:
At home I sometimes watch movies in my native language when I am very tired. But for practice I often choose German movies with subtitles because I learn many new words that way.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Wir wollen nächste Woche doch mit unseren fünf Freunden ins Kino gehen. Wann passt es dir am besten?
B: In unserem Plan steht Freitagabend, Samstag um 20 Uhr oder der Kinotag am Montag. Was meinst du?
A: Am Montag arbeiten alle am nächsten Tag früh, deshalb ist der Kinotag nicht so gut. Freitagabend sind viele nach der Arbeit auch noch müde.
B: Stimmt! Samstag um 20 Uhr ist perfekt, weil am Sonntag niemand früh aufstehen muss.
A: Welchen Film sollen wir auswählen? Eine Komödie, einen Abenteuerfilm oder einen Dokumentarfilm?
B: Ein Dokumentarfilm interessiert vielleicht nicht jeden in der Gruppe. Aber es läuft gerade eine neue deutsche Komödie, die sehr lustige Kritiken hat!
A: Klasse, eine Komödie gefällt fast allen, und bei einem Abenteuerfilm ist es manchmal zu laut. Also nehmen wir die Komödie!
B: Und in welches Kino gehen wir? Ins Kino im Zentrum, ins Multiplex-Kino oder ins Kino am Bahnhof?
A: Das Multiplex-Kino liegt weit draußen und ist schwer ohne Auto erreichbar. Das kleine Kino im Zentrum ist direkt an der U-Bahn-Station und hat super bequeme Sitze.
B: Einverstanden, das Kino im Zentrum ist am besten! Sollen wir die Karten schon vorher online kaufen?
A: Unbedingt, weil am Samstagabend gute Plätze schnell ausverkauft sind! Ich kann heute Abend für alle sechs Plätze zusammen reservieren.
B: Das ist sehr nett von dir! Ich schreibe den anderen in unserer Chatgruppe und sammle das Geld ein.
A: Der Film endet um 22 Uhr. Was machen wir danach? Gehen wir noch Pizza essen, in ein Café oder gleich nach Hause?
B: Um 22 Uhr schließen viele Cafés schon, und alle haben bestimmt großen Hunger. Wie wäre eine warme Pizza in der kleinen Pizzeria um die Ecke?
A: Super Idee! Kannst du dort gleich einen Tisch für sechs Personen für 22:15 Uhr reservieren?
B: Ja, mache ich sehr gern! Sollen wir noch etwas für unseren Abend organisieren?
A: Wir könnten uns schon eine halbe Stunde vorher um 19:30 Uhr vor dem Kino treffen, damit jeder gemütlich Popcorn und Wasser kaufen kann.
B: Sehr gut, und falls jemand sich verspätet, warten wir einfach rechts am Eingang bei den Plakaten.
A: Perfekt! Dann schicke ich dir gleich den Link zum Film und freue mich auf Samstag.
B: Ich mich auch! Bis nächsten Samstag um 19:30 Uhr!`,
        sampleDialogueOrSpeechEn: `A: Hello! Next week we want to go to the cinema with our five friends. When does it suit you best?
B: Our plan says Friday evening, Saturday at 8 p.m., or discount cinema day on Monday. What do you think?
A: On Monday everyone works early the next day, so discount cinema day is not so good. On Friday evening many people are also still tired after work.
B: True! Saturday at 8 p.m. is perfect because nobody has to get up early on Sunday.
A: Which movie should we pick? A comedy, an adventure film, or a documentary?
B: A documentary might not interest everyone in the group. However, a new German comedy is playing right now that has very funny reviews!
A: Great, almost everyone likes a comedy, and an adventure movie is sometimes too loud. So let's take the comedy!
B: And which cinema shall we go to? The cinema in the center, the multiplex cinema, or the one at the train station?
A: The multiplex cinema is far out and hard to reach without a car. The small cinema in the center is right at the subway station and has super comfortable seats.
B: Agreed, the cinema in the center is best! Should we buy the tickets online beforehand?
A: Definitely, because on Saturday evening good seats sell out quickly! Tonight I can reserve six seats together for everyone.
B: That is very kind of you! I'll write to the others in our chat group and collect the money.
A: The movie ends at 10 p.m. What shall we do afterward? Do we go eat pizza, go to a café, or go straight home?
B: At 10 p.m. many cafés are already closing, and everyone will surely be very hungry. How about a warm pizza at the small pizzeria around the corner?
A: Great idea! Can you reserve a table for six people there right away for 10:15 p.m.?
B: Yes, I'll gladly do that! Should we organize anything else for our evening?
A: We could meet half an hour earlier at 7:30 p.m. in front of the cinema so everyone can comfortably buy popcorn and water.
B: Very good, and in case anyone is late, we'll simply wait on the right at the entrance by the posters.
A: Perfect! Then I'll send you the link to the movie right away and look forward to Saturday.
B: Me too! See you next Saturday at 7:30 p.m.!`,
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
In meiner Familie feiern wir Geburtstage und wichtige Feiertage immer gemeinsam mit einem großen Essen. Ich finde, das Schönste an einem Fest ist nicht der Preis der Geschenke, sondern dass alle an einem Tisch sitzen und aneinander denken. Zu besonderen Anlässen schreibe ich auch immer eine persönliche Glückwunschkarte mit ein paar netten Sätzen.

• Deutschkurs?:
Mein A2-Kurs dauert insgesamt drei Monate und findet jeden Vormittag von neun bis zwölf Uhr statt. Wir sind vierzehn Teilnehmer aus acht verschiedenen Ländern und helfen uns gegenseitig sehr oft. Jeden Tag lernen wir etwas Praktisches für das Leben hier, zum Beispiel wie man beim Arzt spricht oder einen Termin vereinbart.

• Einkaufen?:
Kleidung und schöne Geschenke kaufe ich viel lieber direkt im Geschäft als im Internet. Dort kann ich die Sachen in die Hand nehmen, die Qualität prüfen und mich persönlich beraten lassen. Nur wenn ich ein spezielles Buch nicht sofort im Laden finde, bestelle ich es manchmal online und hole es zwei Tage später ab.

• Lehrer / Lernen?:
Unsere Deutschlehrerin Frau Berger erklärt die Grammatik immer sehr geduldig und mit vielen klaren Beispielen. Wenn jemand einen Fehler macht, bleibt sie freundlich und ermutigt uns, einfach weiterzusprechen. Zu Hause lerne ich am besten mit Karteikarten, weil ich mir neue Verben so viel schneller merken kann.

• ... schenke gern ...:
Ich schenke gern interessante Bücher, schöne Teetassen oder eine besondere Sorte Tee, weil man solche Dinge im Alltag wirklich benutzt. Wenn ich mir nicht sicher bin, was jemand mag, frage ich vorher unauffällig nach seinen Hobbys. Ein kleines Geschenk mit Herz gefällt mir viel besser als etwas Teures ohne Bedeutung.

• Lesen?:
In meiner Freizeit lese ich gern kurze Romane, Reiseberichte und Kulturzeitschriften. An verregneten Sonntagen sitze ich am liebsten stundenlang mit einem spannenden Buch und einer Kanne heißem Tee auf dem Sofa. Momentan lese ich ein leichtes Buch auf Deutsch, damit ich nebenbei meinen Wortschatz verbessere.

• Mögliche Frage 1 — Was war das schönste Geschenk, das Sie bekommen haben?:
Letztes Jahr hat mir meine Schwester ein selbstgemachtes Fotoalbum mit vielen Erinnerungen an unsere Kindheit geschenkt. Darüber habe ich mich riesig gefreut, weil so viel Arbeit und Liebe darin steckt.

• Mögliche Frage 2 — Was gefällt Ihnen an Ihrem Deutschkurs besonders?:
Mir gefällt besonders, dass wir viele Partnerübungen machen und auch oft zusammen lachen. So vergehen drei Stunden Unterricht wie im Flug und man lernt dabei am meisten.

• Mögliche Frage 3 — Geben Sie für Geschenke viel Geld aus?:
Nein, ein kleines Geschenk zwischen zehn und zwanzig Euro reicht meistens völlig aus, wenn eine persönliche Karte dabei ist. Für einen großen runden Geburtstag legen wir in der Familie aber manchmal alle zusammen.

• Mögliche Frage 4 — Feiern Sie Ihren Geburtstag lieber groß oder im kleinen Kreis?:
Ich feiere meinen Geburtstag lieber im kleinen Kreis mit vier oder fünf guten Freunden zu Hause. Dann kann ich in Ruhe mit jedem sprechen und etwas Leckeres für alle kochen.

• Mögliche Frage 5 — Wann schenken sich die Menschen in Ihrem Heimatland etwas?:
In meiner Heimat schenkt man sich vor allem zu Geburtstagen, zu Hochzeiten und zu den großen Familienfesten im Frühling oder Winter etwas. Oft bringt man auch einfach Blumen oder Süßigkeiten mit, wenn man eingeladen ist.`,
        sampleDialogueOrSpeechEn: `• Celebrations & Gifts?:
In my family we always celebrate birthdays and important holidays together with a big meal. I think the nicest thing about a celebration is not the price of the gifts, but that everyone sits at one table and thinks of each other. For special occasions I also always write a personal greeting card with a few nice sentences.

• German Course?:
My A2 course lasts three months in total and takes place every morning from nine to twelve o'clock. We are fourteen participants from eight different countries and help each other very often. Every day we learn something practical for life here, for example how to talk at the doctor's or schedule an appointment.

• Shopping?:
I prefer buying clothes and nice gifts directly in a store rather than on the internet. There I can hold the items in my hand, check the quality, and get personal advice. Only when I cannot find a specific book right away in the shop do I sometimes order it online and pick it up two days later.

• Teacher / Learning?:
Our German teacher Ms. Berger always explains grammar very patiently and with many clear examples. When someone makes a mistake, she stays friendly and encourages us to simply keep speaking. At home I learn best with flashcards because I can memorize new verbs much faster that way.

• ... like giving gifts ...:
I like giving interesting books, pretty tea mugs, or a special kind of tea, because people truly use such things in everyday life. When I am not sure what someone likes, I subtly ask about their hobbies beforehand. I like a small gift from the heart much better than something expensive without meaning.

• Reading?:
In my free time I like reading short novels, travel stories, and culture magazines. On rainy Sundays I most like sitting on the sofa for hours with an exciting book and a pot of hot tea. At the moment I am reading an easy book in German so that I also improve my vocabulary on the side.

• Follow-Up Question 1 — What was the nicest gift you have received?:
Last year my sister gave me a handmade photo album with many memories from our childhood. I was hugely happy about it because so much work and love went into it.

• Follow-Up Question 2 — What do you especially like about your German course?:
I especially like that we do many partner exercises and also often laugh together. That way three hours of class fly by and you learn the most at the same time.

• Follow-Up Question 3 — Do you spend a lot of money on gifts?:
No, a small gift between ten and twenty euros is usually completely enough when a personal card goes with it. However, for a big milestone birthday in the family we sometimes all chip in together.

• Follow-Up Question 4 — Do you prefer celebrating your birthday big or in a small circle?:
I prefer celebrating my birthday in a small circle with four or five good friends at home. Then I can talk peacefully with everyone and cook something delicious for all of them.

• Follow-Up Question 5 — When do people give each other gifts in your home country?:
In my home country people give each other gifts mainly on birthdays, at weddings, and for the big family festivals in spring or winter. Often you also simply bring flowers or sweets when you are invited.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Übernächste Woche ist schon unser letzter Kurstag. Sollen wir im Namen der Klasse ein Abschiedsgeschenk für unsere Lehrerin Frau Berger kaufen?
B: Unbedingt! Sie hat uns so geduldig geholfen. Was könnten wir ihr schenken: Blumen und Karte, ein Buch und einen Gutschein oder Pralinen und Tee?
A: Pralinen allein sind schnell gegessen. Da Frau Berger so gern liest und Kaffee trinkt, wäre ein Gutschein für eine Buchhandlung zusammen mit einem frischen Blumenstrauß wunderbar!
B: Das stimmt! Und wenn genug Geld übrig bleibt, können wir noch eine kleine Packung guter Pralinen dazulegen.
A: Sehr gute Idee! Wie viel Geld soll jede Person beitragen? 5 Euro, 10 Euro oder freiwillig?
B: Manche Teilnehmer sind Studenten, deshalb wären 10 Euro vielleicht zu viel. Wir sind fünfzehn Leute im Kurs: Wenn jeder 5 Euro gibt, haben wir schon 75 Euro!
A: Genau, 5 Euro pro Person ist sehr fair! Davon kaufen wir einen Gutschein über 50 Euro, einen schönen Blumenstrauß und Pralinen.
B: Wer sammelt das Geld von den anderen ein, damit Frau Berger nichts merkt?
A: Das kann ich morgen in der Pause machen, wenn sie kurz im Lehrerzimmer ist. Ich bringe einen Briefumschlag mit!
B: Prima! Wann und wo wollen wir zusammen das Geschenk kaufen gehen? In der Buchhandlung, auf dem Blumenmarkt oder im Einkaufszentrum?
A: Im Einkaufszentrum ist es abends sehr voll. Am Donnerstag direkt nach dem Unterricht um 13 Uhr haben wir beide Zeit.
B: Ja! Dann gehen wir zuerst in die große Buchhandlung am Rathausplatz für den Gutschein und direkt daneben auf den Blumenmarkt für den Strauß.
A: Soll ich auch noch eine schöne große Glückwunschkarte besorgen?
B: Ja, bitte! Dann kann am Freitag vor dem Unterricht jeder etwas Liebes auf Deutsch auf die Karte schreiben und unterschreiben.
A: Wann sollen wir Frau Berger das Geschenk geben? Direkt nach der Prüfung oder am letzten Kurstag?
B: Direkt nach der Prüfung sind alle nervös und einige gehen sofort heim. Am letzten Kurstag sind alle entspannt und feiern ein bisschen zusammen.
A: Genau! Dann überreichen wir das Geschenk am letzten Kurstag nach der Pause, und wir machen alle noch ein schönes Gruppenfoto zur Erinnerung!
B: Was für ein tolles Ende für unseren Kurs! Soll ich das Geschenk zu Hause hübsch einpacken?
A: Ja, sehr gern! Ich kümmere mich um das Geld und die Karte, und du packst am Ende alles schön ein.
B: Abgemacht! Bis morgen früh im Kurs!`,
        sampleDialogueOrSpeechEn: `A: Hello! The week after next is already our last day of class. Should we buy a farewell gift on behalf of the class for our teacher Ms. Berger?
B: Definitely! She helped us so patiently. What could we give her: flowers and a card, a book and a voucher, or chocolates and tea?
A: Chocolates alone are eaten quickly. Since Ms. Berger loves reading and drinking coffee so much, a voucher for a bookstore together with a fresh bouquet of flowers would be wonderful!
B: That is true! And if enough money is left over, we can also add a small box of good chocolates.
A: Very good idea! How much money should each person contribute? 5 euros, 10 euros, or voluntary?
B: Some participants are students, so 10 euros might be too much. We are fifteen people in the course: if everyone gives 5 euros, we already have 75 euros!
A: Exactly, 5 euros per person is very fair! With that we buy a 50-euro voucher, a lovely bouquet of flowers, and chocolates.
B: Who will collect the money from the others so that Ms. Berger doesn't notice?
A: I can do that tomorrow during the break when she is briefly in the teachers' lounge. I'll bring an envelope!
B: Great! When and where should we go shopping for the gift together? At the bookstore, at the flower market, or in the shopping mall?
A: In the shopping mall it is very crowded in the evening. On Thursday right after class at 1 p.m. we both have time.
B: Yes! Then we'll first go to the big bookstore at Rathausplatz for the voucher and right next door to the flower market for the bouquet.
A: Should I also get a nice large greeting card?
B: Yes, please! Then on Friday before class everyone can write something kind in German on the card and sign it.
A: When should we give Ms. Berger the gift? Right after the exam or on the last day of class?
B: Right after the exam everyone is nervous and some go home immediately. On the last day of class everyone is relaxed and we celebrate a little together.
A: Exactly! Then we'll present the gift on the last day of class after the break, and we'll all take a nice group photo as a memory!
B: What a great ending for our course! Should I wrap the gift nicely at home?
A: Yes, gladly! I'll take care of the money and the card, and you wrap everything nicely in the end.
B: Deal! See you tomorrow morning in class!`,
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
Meine Lieblingsjahreszeit ist ganz klar der Sommer, besonders die Monate Juni und Juli. Es bleibt bis spät abends um halb zehn hell, sodass man keinen schweren Mantel braucht und nach der Arbeit noch lange draußen sein kann. Außerdem habe ich das Gefühl, dass die Menschen im Sommer viel mehr lächeln und öfter in Straßencafés sitzen.

• Schwimmen & Meer?:
Ich kann schon seit meiner Kindheit gut schwimmen und fühle mich im Wasser immer sehr wohl. Im Sommer gehe ich fast jedes Wochenende ins Freibad oder fahre an einen sauberen Badesee in der Nähe der Stadt. Wenn ich Urlaub habe, reise ich am liebsten ans Meer, weil die Luft dort frisch ist und das Salz gut für die Haut ist.

• Picknick & Essen?:
Wenn es draußen warm ist, esse ich viel lieber leichte Speisen als warme und schwere Gerichte. Für ein Picknick im Freien nehme ich deshalb immer gekühlte Wassermelone, Tomatensalat mit Käse und frisches Brot mit. Dazu trinke ich kühles Mineralwasser mit Zitrone oder einen selbstgemachten Eistee ohne viel Zucker.

• Familie?:
Meine Familie ist mir sehr wichtig, auch wenn wir nicht alle in derselben Stadt wohnen. Meine Eltern und meine jüngere Schwester besuchen mich aber im Sommer oft für ein langes Wochenende. Dann kochen wir abends auf dem Balkon zusammen oder machen am Sonntag gemeinsam einen langen Spaziergang am Fluss.

• ... bin gern ...:
Bei schönem Wetter bin ich gern den ganzen Nachmittag draußen in der Sonne und spiele mit meinen Freunden im Stadtpark Badminton oder Karten. Wir bringen eine große Decke mit und legen uns unter einen alten Baum, wenn es zu heiß wird. Solche ruhigen Stunden im Grünen geben mir viel Kraft für die Arbeitswoche.

• Urlaub?:
Meinen längsten Urlaub nehme ich meistens im August für zwei Wochen, weil meine Firma dann weniger Arbeit hat. Letztes Jahr war ich mit meiner Familie für sieben Tage an einem Bergsee, wo wir gewandert und viel geschwommen sind. Für nächstes Jahr planen wir eine Reise nach Spanien ans Meer, damit wir auch eine neue Kultur erleben können.

• Mögliche Frage 1 — Was machen Sie, wenn es im Sommer zu heiß ist?:
Wenn das Thermometer über dreißig Grad steigt, erledige ich meine Einkäufe schon früh am Morgen um acht Uhr. Am Nachmittag bleibe ich dann lieber in der kühlen Wohnung, trinke viel Wasser oder gehe ins schattige Freibad.

• Mögliche Frage 2 — Können Sie gut grillen?:
Ja, mein Bruder und ich grillen im Sommer ziemlich oft für unsere Freunde im Park oder im Garten. Neben Fleisch grillen wir auch sehr gern Paprika, Mais, Zucchini und frischen Fisch mit Kräutern.

• Mögliche Frage 3 — Wohin fahren Sie im Sommer am liebsten?:
Am liebsten fahre ich an einen großen Bergsee mit Bergen im Hintergrund, weil das Wasser dort so klar ist. Dort kann man morgens wandern gehen und nachmittags gleich im kühlen See schwimmen.

• Mögliche Frage 4 — Welche Kleidung tragen Sie im Sommer am liebsten?:
Im Sommer trage ich am liebsten leichte Baumwollhemden, kurze Hosen und bequeme Sandalen. Wenn die Sonne stark scheint, darf bei mir aber eine gute Sonnenbrille und eine Kappe nie fehlen.

• Mögliche Frage 5 — Bleiben Sie im Urlaub lieber aktiv oder ruhen Sie sich aus?:
Ich mag eine Mischung aus beidem sehr gern: Drei Tage lang schaue ich mir Städte und Sehenswürdigkeiten an, und danach liege ich einfach zwei Tage faul am Strand mit einem Buch.`,
        sampleDialogueOrSpeechEn: `• Favorite Season?:
My favorite season is clearly summer, especially the months of June and July. It stays bright until late in the evening around nine thirty, so you don't need a heavy coat and can still be outside for a long time after work. Besides, I have the feeling that people smile much more in summer and sit in street cafés more often.

• Swimming & Sea?:
I have known how to swim well since childhood and always feel very comfortable in the water. In summer I go to the outdoor pool almost every weekend or drive to a clean swimming lake near the city. When I have vacation, I prefer traveling to the sea because the air there is fresh and the salt is good for the skin.

• Picnic & Food?:
When it is warm outside, I much prefer eating light dishes rather than hot and heavy meals. For an outdoor picnic I therefore always take chilled watermelon, tomato salad with cheese, and fresh bread. With that I drink cool mineral water with lemon or homemade iced tea without much sugar.

• Family?:
My family is very important to me, even though we do not all live in the same city. However, my parents and my younger sister often visit me in summer for a long weekend. Then we cook together on the balcony in the evening or go for a long walk along the river together on Sunday.

• ... like being ...:
In nice weather I like being outside in the sun all afternoon and playing badminton or cards with my friends in the city park. We bring a large blanket and lie down under an old tree when it gets too hot. Such quiet hours in the greenery give me a lot of energy for the workweek.

• Vacation?:
I usually take my longest vacation in August for two weeks because my company has less work then. Last year I spent seven days with my family at a mountain lake, where we hiked and swam a lot. For next year we are planning a trip to Spain by the sea so that we can also experience a new culture.

• Follow-Up Question 1 — What do you do when it is too hot in summer?:
When the thermometer rises above thirty degrees, I run my errands early in the morning at eight o'clock. In the afternoon I then prefer staying in the cool apartment, drinking lots of water, or going to the shady outdoor pool.

• Follow-Up Question 2 — Are you good at barbecuing?:
Yes, my brother and I barbecue quite often in summer for our friends in the park or in the garden. Besides meat, we also really like grilling bell peppers, corn, zucchini, and fresh fish with herbs.

• Follow-Up Question 3 — Where do you prefer going in summer?:
I most prefer going to a large mountain lake with mountains in the background because the water there is so clear. There you can go hiking in the morning and swim in the cool lake right away in the afternoon.

• Follow-Up Question 4 — What clothes do you prefer wearing in summer?:
In summer I prefer wearing light cotton shirts, shorts, and comfortable sandals. However, when the sun shines brightly, good sunglasses and a cap must never be missing for me.

• Follow-Up Question 5 — On vacation do you prefer staying active or resting?:
I really like a mix of both: for three days I look at cities and sights, and afterward I simply lie lazily on the beach for two days with a book.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Laut Wetterbericht wird es am Sonntag richtig warm mit achtundzwanzig Grad! Wollen wir mit unseren Freunden ein Sommerpicknick am See machen?
B: Ja, das klingt fantastisch! Wie fahren wir dorthin: mit dem Bus, mit dem Fahrrad oder mit der S-Bahn?
A: Mit dem Fahrrad dauert es über eine Stunde und wir haben schwere Taschen dabei. Die S-Bahn fährt nicht direkt ans Wasser, aber der Bus Nummer 15 hält direkt am Strand!
B: Super, dann nehmen wir den Bus! Um wie viel Uhr treffen wir uns an der Haltestelle? Vielleicht um 11 Uhr?
A: 11 Uhr ist perfekt, dann finden wir noch einen schönen Schattenplatz unter den großen Bäumen.
B: Was nehmen wir alles zu essen mit? Wollen wir Obst und Salat, Picknickbrote oder vielleicht auch Kuchen mitbringen?
A: Wenn jeder etwas vorbereitet, haben wir ein tolles Büfett. Ich mache einen großen Nudelsalat und bringe frische Erdbeeren und Melone mit.
B: Das klingt lecker! Ich kaufe knuspriges Brot und Käse für belegte Brote, und ich kann auch noch einen einfachen Zitronenkuchen backen!
A: Klasse! Vergessen wir die Getränke nicht: Bei so viel Wärme braucht man viel zu trinken.
B: Wollen wir Kaffee im Café holen oder selbst Wasser, Saft und Limonade mitnehmen?
A: Im Café am See ist alles ziemlich teuer. Ich habe eine große Kühltasche zu Hause und packe zwei Flaschen Mineralwasser, Apfelsaft und Limonade ein.
B: Sehr gut! Und was machen wir nach dem Essen dort für Aktivitäten?
A: Auf jeden Fall müssen wir alle unsere Schwimmsachen und große Handtücher einpacken, weil das Wasser schon zwanzig Grad hat.
B: Klar! Ich bringe außerdem einen Volleyball mit, weil es dort ein schönes Feld im Sand gibt.
A: Brauchen wir noch etwas Wichtiges für unsere große Picknickwiese?
B: Eine große Picknickdecke für sechs Personen, Servietten und natürlich Sonnencreme und Sonnenbrillen!
A: Gute Idee, um die Picknickdecke und Becher kümmere ich mich! Soll ich auch eine kleine Bluetooth-Box für leise Musik mitnehmen?
B: Ja gern, solange wir andere Leute am Strand nicht stören!
A: Sagen wir allen fünf Freunden noch heute Abend in der Gruppe Bescheid, wann der Bus abfährt?
B: Ja, ich schreibe gleich: Sonntag um 11 Uhr an der Haltestelle Hauptplatz, Schwimmsachen nicht vergessen! Bis Sonntag!`,
        sampleDialogueOrSpeechEn: `A: Hello! According to the weather report it will be really warm on Sunday with twenty-eight degrees! Shall we have a summer picnic at the lake with our friends?
B: Yes, that sounds fantastic! How are we getting there: by bus, by bicycle, or by S-Bahn?
A: By bicycle it takes over an hour and we have heavy bags along. The S-Bahn doesn't go straight to the water, whereas bus number 15 stops right at the beach!
B: Great, then let's take the bus! What time do we meet at the stop? Maybe at 11 a.m.?
A: 11 a.m. is perfect, then we'll still find a nice shady spot under the big trees.
B: What are we bringing along to eat? Do we want to bring fruit and salad, picnic sandwiches, or maybe cake too?
A: If everyone prepares something, we'll have a great buffet. I'll make a large pasta salad and bring fresh strawberries and melon.
B: That sounds delicious! I'll buy crusty bread and cheese for sandwiches, and I can also bake a simple lemon cake!
A: Great! Let's not forget the drinks: in so much heat you need plenty to drink.
B: Should we get coffee at the café or bring water, juice, and lemonade ourselves?
A: At the café by the lake everything is rather expensive. I have a big cooler bag at home and will pack two bottles of mineral water, apple juice, and lemonade.
B: Very good! And what activities will we do there after eating?
A: Definitely we all need to pack our swimwear and large towels because the water is already twenty degrees.
B: Sure! I'll also bring a volleyball because there is a nice court in the sand there.
A: Do we still need anything else important for our big picnic lawn?
B: A large picnic blanket for six people, napkins, and of course sunscreen and sunglasses!
A: Good idea, I'll take care of the picnic blanket and cups! Should I also bring a small Bluetooth speaker for soft music?
B: Yes gladly, as long as we don't disturb other people on the beach!
A: Shall we let all five friends know tonight in the group when the bus leaves?
B: Yes, I'll write right away: Sunday at 11 a.m. at the Hauptplatz stop, don't forget swimwear! See you Sunday!`,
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
Ich interessiere mich sehr für Geschichte und alte Gebäude, deshalb gehe ich zwei- bis dreimal im Jahr ins Museum. Am liebsten sehe ich Ausstellungen über das Leben vor hundert Jahren oder über historische Fotografie. In vielen Museen unserer Stadt gibt es am ersten Sonntag im Monat sogar kostenlosen Eintritt, was ich super finde.

• Meine Stadt?:
Ich lebe jetzt seit zwei Jahren in einer mittelgroßen Stadt mit einer wunderschönen Altstadt und vielen grünen Parks. Besonders gut gefällt mir der zentrale Marktplatz, wo samstags viele Bauern frisches Obst, Blumen und warmes Brot verkaufen. Man kann hier fast alle Wege leicht zu Fuß oder mit der Straßenbahn erreichen.

• Fotografieren?:
Fotografieren ist eines meiner liebsten Hobbys, weil man schöne Momente damit für immer festhalten kann. Auf Spaziergängen fotografiere ich am liebsten alte Brücken, bunte Häuser und interessante Naturlandschaften mit meinem Handy oder meiner kleinen Kamera. Die schönsten Bilder drucke ich später aus und hänge sie in meiner Wohnung auf.

• ... besuche gern ...:
Am Wochenende besuche ich gern historische Sehenswürdigkeiten, alte Schlösser oder ruhige Stadtparks. Wenn Freunde oder Verwandte aus meiner Heimat zu Besuch kommen, zeige ich ihnen immer zuerst das alte Rathaus, die große Kirche und das Flussufer. Danach gehen wir meistens in ein traditionelles Kaffeehaus und essen einen Apfelstrudel.

• Beruf?:
Ich arbeite von Montag bis Freitag in einem Hotel an der Rezeption. Dort spreche ich jeden Tag auf Deutsch und Englisch mit internationalen Gästen und gebe ihnen Tipps zu guten Restaurants und Sehenswürdigkeiten. Meine Arbeit macht mir großen Spaß, weil kein Tag wie der andere ist und ich ständig nette Leute kennenlerne.

• Wochenende?:
Am Wochenende versuche ich, möglichst viel draußen zu unternehmen, statt nur vor dem Fernseher zu sitzen. Samstags mache ich zuerst meine Einkäufe auf dem Markt und gehe danach ein oder zwei Stunden mit meiner Kamera spazieren. Am Sonntag treffe ich mich oft mit Freunden zum Mittagessen oder fahre mit dem Zug in ein kleines Dorf in der Umgebung.

• Mögliche Frage 1 — Welches Museum in der Nähe kennen Sie?:
Ich war vor einem Monat im Stadtmuseum und fand die alten Fotos von unserer Straße sehr spannend. Man konnte dort genau sehen, wie die Menschen vor hundert Jahren gewohnt und gearbeitet haben.

• Mögliche Frage 2 — Mögen Sie eher Kunstmuseen oder Technikmuseen?:
Ehrlich gesagt mag ich Technikmuseen und Geschichtsmuseen ein bisschen lieber, weil man dort viel anfassen und ausprobieren kann. Moderne Kunst finde ich manchmal schwer zu verstehen, obwohl bunte Bilder mir gefallen.

• Mögliche Frage 3 — Was empfehlen Sie Touristen in Ihrer Stadt?:
Ich empfehle immer zuerst eine Fahrt mit der alten Straßenbahn durch das Zentrum, weil man so viel sieht. Danach sollte man unbedingt einen Kaffee auf dem Hauptplatz trinken und auf den kleinen Aussichtsturm steigen.

• Mögliche Frage 4 — Teilen Sie Ihre Fotos oft im Internet oder mit Freunden?:
Ich schicke meine schönsten Fotos meistens direkt per Chat an meine Familie und engen Freunde. Auf großen öffentlichen Seiten im Internet zeige ich eher selten private Bilder.

• Mögliche Frage 5 — Wann fotografieren Sie am liebsten?:
Am liebsten fotografiere ich früh am Morgen oder am späten Nachmittag, weil das Licht dann ganz weich und warm ist. In der Mittagssonne werden die Schatten auf den Fotos oft zu hart.`,
        sampleDialogueOrSpeechEn: `• Culture & Museums?:
I am very interested in history and old buildings, so I go to a museum two or three times a year. Most of all I like seeing exhibitions about life a hundred years ago or about historical photography. In many museums in our city there is even free admission on the first Sunday of the month, which I think is great.

• My City?:
I have been living for two years now in a medium-sized city with a gorgeous old town and many green parks. I especially like the central market square, where on Saturdays many farmers sell fresh fruit, flowers, and warm bread. Here you can easily reach almost every place on foot or by tram.

• Photography?:
Photography is one of my favorite hobbies because you can capture beautiful moments forever with it. On walks I most like photographing old bridges, colorful houses, and interesting nature landscapes with my phone or my small camera. Later I print out the nicest pictures and hang them up in my apartment.

• ... like visiting ...:
On the weekend I like visiting historical sights, old castles, or quiet city parks. When friends or relatives from my home country come to visit, I always first show them the old city hall, the big church, and the riverfront. Afterward we usually go to a traditional coffeehouse and eat an apple strudel.

• Profession?:
From Monday to Friday I work at a hotel reception desk. There I speak German and English with international guests every day and give them tips on good restaurants and sights. I enjoy my work very much because no day is like the other and I constantly meet nice people.

• Weekend?:
On the weekend I try to do as much outside as possible instead of just sitting in front of the TV. On Saturdays I first do my shopping at the market and afterward go for a walk with my camera for one or two hours. On Sunday I often meet friends for lunch or take the train to a small village in the surrounding area.

• Follow-Up Question 1 — Which nearby museum do you know?:
A month ago I went to the city museum and found the old photos of our street very exciting. There you could see exactly how people lived and worked a hundred years ago.

• Follow-Up Question 2 — Do you prefer art museums or technology museums?:
Honestly, I like technology museums and history museums a bit better because you can touch and try out a lot there. I sometimes find modern art difficult to understand, although I like colorful paintings.

• Follow-Up Question 3 — What do you recommend to tourists in your city?:
I always recommend a ride on the old tram through the center first, because you see so much that way. Afterward you should definitely drink a coffee on the main square and climb up the small lookout tower.

• Follow-Up Question 4 — Do you often share your photos online or with friends?:
I mostly send my nicest photos directly via chat to my family and close friends. On large public pages on the internet I rather rarely post private pictures.

• Follow-Up Question 5 — When do you prefer taking photos?:
I most prefer taking photos early in the morning or in the late afternoon because the light is very soft and warm then. In the midday sun the shadows in photos often become too harsh.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Wir haben doch beide das gleiche Hobby: Fotografieren! Wollen wir am Wochenende zusammen eine kleine Fototour machen?
B: Oh ja, unbedingt! Was sollen wir fotografieren – Sehenswürdigkeiten, Natur und Tiere oder vielleicht etwas anderes wie Menschen auf dem Markt?
A: Ich fotografiere besonders gern alte Sehenswürdigkeiten und schöne Häuserfassaden, aber Natur und Tiere im Park sind auch sehr spannend!
B: Genau! Warum kombinieren wir nicht einfach beides? Und wo fotografieren wir am besten: in der Stadt, auf dem Land oder bei jemandem zu Hause?
A: Zu Hause wird es schnell langweilig, und ganz aufs Land zu fahren dauert mit dem Bus zu lange. In der Stadt haben wir das alte Rathaus und gleich daneben den großen Stadtpark mit Teich und Vögeln!
B: Das stimmt, in der Stadt können wir in zwei Stunden ganz viele verschiedene Motive finden!
A: Welcher Wochentag und welche Tageszeit passen dir denn zum Treffen?
B: Am Samstagvormittag muss ich einkaufen, aber am Sonntagmorgen habe ich den ganzen Tag frei.
A: Sonntagmorgen ist ideal! Wie wäre es um 9 Uhr oder um 9:30 Uhr? Da steht die Sonne noch tief, das Licht ist ganz weich und es laufen nicht so viele Menschen durch das Bild.
B: 9:30 Uhr am Sonntag passt perfekt! Und wo genau treffen wir uns?
A: Treffen wir uns direkt vor dem Hauptbahnhof unter der großen Uhr? Von dort gehen wir zu Fuß in fünf Minuten in die Altstadt.
B: Einverstanden! Was brauchen wir alles für unseren Ausflug? Nimmst du einen richtigen Fotoapparat mit oder fotografierst du mit dem Handy?
A: Ich bringe meinen digitalen Fotoapparat und ein volles Ersatz-Akku mit, weil man damit sehr weit zoomen kann. Und du?
B: Mein neues Handy macht ganz scharfe Fotos, deshalb nehme ich mein Handy und eine kleine Powerbank mit, falls der Akku leer wird.
A: Vergessen wir auch nicht Essen und Getränke! Wenn wir drei Stunden laufen, bekommen wir bestimmt Hunger und Durst.
B: Richtig! Ich kann zu Hause zwei belegte Käsebrote und zwei Äpfel einpacken. Bringst du für uns zwei Flaschen Wasser mit?
A: Sehr gern! Und nach der Tour können wir uns noch kurz in ein Café auf dem Marktplatz setzen und unsere Fotos direkt anschauen!
B: Tolle Idee, dann suchen wir sofort die schönsten Bilder aus!
A: Haben wir noch etwas vergessen? Vielleicht bequeme Schuhe und eine dünne Jacke?
B: Ja, bequeme Schuhe sind wichtig! Dann bis Sonntag um 9:30 Uhr am Hauptbahnhof!`,
        sampleDialogueOrSpeechEn: `A: Hello! We both share the same hobby: photography! Shall we go on a short photo tour together on the weekend?
B: Oh yes, definitely! What should we photograph—sights, nature and animals, or maybe something else like people at the market?
A: I especially enjoy photographing old sights and pretty house facades, though nature and animals in the park are also very exciting!
B: Exactly! Why don't we simply combine both? And where is best to take photos: in the city, in the countryside, or at someone's home?
A: At home it gets boring quickly, and traveling all the way to the countryside takes too long by bus. In the city we have the old city hall and right next to it the large city park with a pond and birds!
B: That's true, in the city we can find lots of different subjects in two hours!
A: Which day of the week and time of day suit you to meet?
B: On Saturday morning I have to go grocery shopping, but on Sunday morning I am free all day.
A: Sunday morning is ideal! How about 9 a.m. or 9:30 a.m.? Then the sun is still low, the light is very soft, and not so many people walk through the frame.
B: 9:30 a.m. on Sunday fits perfectly! And where exactly shall we meet?
A: Shall we meet right in front of the main train station under the big clock? From there we can walk into the old town in five minutes.
B: Agreed! What do we need for our excursion? Are you bringing a real camera or taking photos with your phone?
A: I'll bring my digital camera and a full spare battery, because you can zoom very far with it. And you?
B: My new mobile phone takes very sharp photos, so I'll bring my phone and a small power bank in case the battery runs out.
A: Let's also not forget food and drinks! When we walk for three hours, we'll definitely get hungry and thirsty.
B: Right! I can pack two cheese sandwiches and two apples at home. Will you bring two bottles of water for us?
A: Gladly! And after the tour we can briefly sit down in a café on the market square and look at our photos right away!
B: Great idea, then we can pick out the nicest pictures immediately!
A: Have we forgotten anything else? Maybe comfortable shoes and a light jacket?
B: Yes, comfortable shoes are important! See you Sunday at 9:30 a.m. at the main train station then!`,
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
Unter der Woche arbeite ich bis siebzehn Uhr und bin am Abend oft etwas müde. Dann koche ich schnell etwas Leichtes, telefoniere mit meiner Familie und lese noch eine halbe Stunde ein Buch. Am Freitag- und Samstagabend habe ich aber mehr Energie, deshalb gehe ich sehr gerne aus und treffe andere Leute.

• Essen & Restaurant?:
Ich probiere gerne verschiedene Restaurants in meiner Stadt aus, wenn ich am Abend Zeit habe. Am liebsten esse ich italienische oder orientalische Gerichte, weil sie so viele frische Gewürze und leckeres Gemüse haben. Wenn ein Restaurant eine nette Terrasse draußen hat, sitze ich im Sommer dort besonders gern mit Freunden.

• Musik & Tanzen?:
Ich liebe rhythmische Musik und tanze sehr gerne auf Geburtstagsfeiern oder in einem schönen Tanzlokal. Beim Tanzen bewegt man sich viel, hört gute Lieder und vergisst den ganzen Stress der Arbeitswoche. Am liebsten mag ich moderne Popmusik und lateinamerikanische Rhythmen, zu denen man leicht tanzen kann.

• Freunde?:
Ich habe zwei sehr gute Freunde aus meinem Deutschkurs und auch mehrere nette Kollegen in meiner Firma. Obwohl wir nicht jeden Tag frei haben, schreiben wir uns oft Nachrichten und planen rechtzeitig unsere Treffen. Einmal im Monat kochen wir bei jemandem zu Hause oder gehen zusammen etwas trinken.

• ... gehe gern ...:
Am Samstagabend gehe ich gern mit Freunden in ein gemütliches Café oder durch die beleuchtete Altstadt spazieren. Wenn ein interessanter Film läuft, gehen wir manchmal auch spontan ins Kino und reden danach noch lange über die Geschichte. Es tut mir gut, nach einer langen Woche draußen frische Luft zu schnappen.

• Wochenende?:
Am Wochenende schlafe ich meistens bis neun Uhr aus, weil ich unter der Woche immer früh aufstehen muss. Am Samstag erledige ich vormittags den Einkauf und putze die Wohnung, damit der Sonntag ganz frei bleibt. Sonntags besuche ich oft einen Park oder fahre mit dem Bus zu Bekannten außerhalb des Zentrums.

• Mögliche Frage 1 — Wie oft gehen Sie abends aus?:
Normalerweise gehe ich einmal pro Woche aus, meistens am Freitag- oder Samstagabend nach der Arbeit. Unter der Woche bleibe ich lieber zu Hause, damit ich genug Schlaf bekomme.

• Mögliche Frage 2 — Wie kommen Sie spät am Abend nach Hause?:
In meiner Stadt fahren die Straßenbahnen und Nachtbusse sogar am Wochenende bis tief in die Nacht. Wenn es später als eins wird oder es stark regnet, teile ich mir mit Freunden einfach ein Taxi.

• Mögliche Frage 3 — Gehen Sie lieber ins Restaurant oder ins Kino?:
Ins Restaurant gehe ich tatsächlich etwas lieber, weil man dort beim Essen gut miteinander sprechen kann. Im Kino muss man zwei Stunden leise sein, obwohl mir gute Filme natürlich auch gefallen.

• Mögliche Frage 4 — Welches Essen bestellen Sie im Restaurant am liebsten?:
Ich bestelle sehr gern frische Pasta mit Meeresfrüchten oder einen großen gemischten Salat mit Hähnchen. Zum Nachtisch teile ich mir mit meinen Freunden meistens ein Stück Tiramisu.

• Mögliche Frage 5 — Treffen Sie Ihre Freunde lieber in großen Gruppen oder zu zweit?:
Ich treffe mich am liebsten in kleinen Gruppen von drei bis fünf Personen. So können alle zusammen am Tisch sitzen und sich wirklich gut unterhalten.`,
        sampleDialogueOrSpeechEn: `• Evenings & Free Time?:
During the week I work until five p.m. and am often a little tired in the evening. Then I quickly cook something light, talk on the phone with my family, and read a book for half an hour. On Friday and Saturday evenings, however, I have more energy, so I really like going out and meeting other people.

• Food & Restaurants?:
I enjoy trying different restaurants in my city when I have time in the evening. Most of all I like eating Italian or Middle Eastern dishes because they have so many fresh spices and tasty vegetables. When a restaurant has a nice outdoor terrace, I especially like sitting there with friends in summer.

• Music & Dancing?:
I love rhythmic music and really enjoy dancing at birthday parties or in a nice dance venue. While dancing you move a lot, listen to good songs, and forget all the stress of the workweek. Most of all I like modern pop music and Latin rhythms that are easy to dance to.

• Friends?:
I have two very good friends from my German course and also several nice colleagues at my company. Even though we are not free every day, we often write messages to each other and plan our meetups in advance. Once a month we cook at someone's home or go out for a drink together.

• ... like going ...:
On Saturday evening I like going to a cozy café with friends or walking through the lit-up old town. When an interesting movie is playing, we sometimes also spontaneously go to the cinema and talk about the story for a long time afterward. It does me good to get some fresh air outside after a long week.

• Weekend?:
On the weekend I usually sleep in until nine o'clock because during the week I always have to get up early. On Saturday morning I run the grocery errands and clean the apartment so that Sunday stays completely free. On Sundays I often visit a park or take the bus to acquaintances outside the center.

• Follow-Up Question 1 — How often do you go out in the evening?:
Normally I go out once a week, mostly on Friday or Saturday evening after work. During the week I prefer staying at home so that I get enough sleep.

• Follow-Up Question 2 — How do you get home late at night?:
In my city the trams and night buses run even late into the night on weekends. If it gets later than one o'clock or rains heavily, I simply share a taxi with friends.

• Follow-Up Question 3 — Do you prefer going to a restaurant or to the cinema?:
Actually, I prefer going to a restaurant a little more because there you can chat nicely while eating. In the cinema you have to stay quiet for two hours, although of course I enjoy good movies too.

• Follow-Up Question 4 — Which dish do you prefer ordering at a restaurant?:
I really like ordering fresh pasta with seafood or a large mixed salad with chicken. For dessert I usually share a piece of tiramisu with my friends.

• Follow-Up Question 5 — Do you prefer meeting friends in large groups or one-on-one?:
I most prefer meeting in small groups of three to five people. That way everyone can sit together at one table and really talk comfortably.`,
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
B: Ja, sehr gern! Welcher Tag und welche Uhrzeit passen dir denn am besten?
A: Am Freitagabend bin ich nach der Arbeit oft müde, deshalb passt mir der Samstagabend um 19 Uhr viel besser. Wo sollen wir uns treffen?
B: Treffen wir uns auf dem Hauptplatz direkt vor dem Rathaus! Diesen Ort kennt wirklich jeder und es gibt dort viele Haltestellen.
A: Super. Und wohin gehen wir an dem Abend? Zuerst in ein Restaurant, später in ein Tanzlokal oder vielleicht in ein Café?
B: Um 19 Uhr haben wir alle bestimmt Hunger! Wie wäre es, wenn wir zuerst in das neue italienische Restaurant am Eck essen gehen?
A: Eine tolle Idee, dort gibt es auch günstige Pizza und frische Salate! Und was machen wir nach dem Essen gegen 21:30 Uhr?
B: Danach hätten viele bestimmt Lust, noch in ein schönes Tanzlokal mit guter Musik zu gehen, statt nur im Café zu sitzen!
A: Klingt fantastisch! Ich kenne ein gemütliches Lokal zwei Straßen weiter, wo am Samstag internationale Musik läuft.
B: Wie kommen wir am besten hin und spät in der Nacht wieder nach Hause? Mit der Straßenbahn, dem Fahrrad oder dem Taxi?
A: Mit dem Fahrrad im Dunkeln möchte ich nicht fahren, wenn wir spät zurückkommen und vielleicht etwas getrunken haben.
B: Stimmt! Für den Hinweg um 19 Uhr nehmen wir die Straßenbahn, weil sie alle zehn Minuten fährt. Und für den Heimweg nach Mitternacht teilen wir uns einfach ein Taxi!
A: Sehr vernünftig, das ist sicher und gar nicht teuer zu viert.
B: Wen wollen wir denn noch zu unserem Abend mitnehmen? Freunde, Verwandte oder Kollegen aus der Arbeit?
A: Meine Verwandten wohnen leider in einer anderen Stadt. Aber ich frage gern zwei enge Freunde aus unserem Deutschkurs!
B: Klasse, und ich lade zwei nette Kollegen aus meiner Firma ein, die auch sehr gerne tanzen und Deutsch üben möchten.
A: Sollen wir im Restaurant schon heute einen Tisch für sechs Personen reservieren, weil am Samstag oft alles voll ist?
B: Ja, auf jeden Fall! Ich rufe gleich heute Abend dort an und bestelle einen Tisch auf meinen Namen für 19:15 Uhr.
A: Perfekt! Ich schreibe dir morgen eine Nachricht, wer von meinen Freunden mitkommt.
B: Abgemacht! Ich freue mich schon sehr auf Samstagabend!`,
        sampleDialogueOrSpeechEn: `A: Hello! We haven't seen each other in the evening for a long time. Should we go out together this weekend?
B: Yes, gladly! Which day and time suit you best?
A: On Friday evening I am often tired after work, so Saturday evening at 7 p.m. suits me much better. Where should we meet?
B: Let's meet on the main square right in front of city hall! Truly everyone knows that spot and there are many transit stops there.
A: Great. And where shall we go that evening? First to a restaurant, later to a dance club, or maybe to a café?
B: At 7 p.m. we will all definitely be hungry! How about if we first go eat at the new Italian restaurant on the corner?
A: A great idea, they also have affordable pizza and fresh salads there! And what do we do after dinner around 9:30 p.m.?
B: Afterward many people would surely feel like going to a nice dance club with good music instead of just sitting in a café!
A: Sounds fantastic! I know a cozy club two streets away where international music plays on Saturdays.
B: How is best for us to get there and get back home late at night? By tram, bicycle, or taxi?
A: I don't want to ride a bicycle in the dark if we come back late and have maybe had something to drink.
B: True! On the way there at 7 p.m. we'll take the tram because it runs every ten minutes. And for the ride home after midnight we'll simply share a taxi!
A: Very sensible, that is safe and not expensive at all split four ways.
B: Whom else should we bring along for our evening? Friends, relatives, or colleagues from work?
A: Unfortunately my relatives live in another city. However, I'll gladly ask two close friends from our German course!
B: Awesome, and I'll invite two nice colleagues from my company who also really enjoy dancing and practicing German.
A: Should we reserve a table for six people at the restaurant today already, because on Saturday everything is often full?
B: Yes, definitely! I'll call them right away tonight and book a table under my name for 7:15 p.m.
A: Perfect! I'll write you a message tomorrow letting you know which of my friends are coming along.
B: Deal! I am really looking forward to Saturday evening already!`,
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
Ich wohne in einer ruhigen Zweizimmerwohnung mit einem hellen Wohnzimmer und einer modernen Küche. Am liebsten sitze ich am großen Holztisch im Wohnzimmer, weil ich dort bequem arbeiten, lernen und essen kann. Mein Schlafzimmer ist zwar etwas kleiner, aber das stört mich nicht, solange alles ordentlich ist.

• Freunde helfen?:
Wenn meine Freunde umziehen oder Hilfe im Alltag brauchen, helfe ich immer sehr gerne. Letztes Jahr habe ich meinem Kollegen einen ganzen Samstag lang geholfen, sein Wohnzimmer neu weiß zu streichen und Regale aufzubauen. Ich finde, echte Freunde unterstützen sich, wenn viel Arbeit ansteht, und irgendwann hilft man sich wieder gegenseitig.

• Verkehr & Auto?:
Ich habe seit fünf Jahren einen Führerschein, aber in der großen Stadt fahre ich im Alltag nur selten Auto. Mit dem Fahrrad oder der U-Bahn bin ich zur Arbeit viel schneller und habe keinen Stress bei der Parkplatzsuche. Nur wenn ich schwere Möbel kaufe oder jemandem beim Umzug helfe, leihe ich mir für einen Tag einen Wagen.

• Arbeit?:
Ich arbeite seit drei Jahren als Techniker in einem mittelgroßen Betrieb außerhalb des Zentrums. Meine Arbeitszeit beginnt jeden Morgen früh um sieben Uhr, deshalb habe ich schon ab halb vier am Nachmittag frei. Das gefällt mir sehr gut, weil ich nach der Arbeit noch genug Zeit für Sport, Einkäufe und meinen Deutschkurs habe.

• ... mache gern ...:
In meiner Freizeit mache ich gern kleine Heimwerkerprojekte und repariere Dinge in meiner Wohnung selbst. Es macht mir großen Spaß, mit meinen Händen etwas Nützliches zu bauen, wie zum Beispiel ein neues Holzregal für meine Bücher. Wenn etwas kaputtgeht, schaue ich zuerst nach, ob ich es selbst reparieren kann.

• Essen?:
Unter der Woche koche ich abends meist etwas Schnelles wie Nudeln mit Tomatensoße oder eine Gemüsepfanne. Wenn ich aber Freunden beim Umzug geholfen habe und alle richtig müde sind, schmeckt eine gemeinsame warme Pizza besonders gut! Am Wochenende frühstücke ich morgens am liebsten ganz gemütlich mit frischen Brötchen, Käse und heißem Kaffee.

• Mögliche Frage 1 — Wie oft sind Sie schon umgezogen?:
In meinem Leben bin ich insgesamt dreimal umgezogen, zuletzt vor zwei Jahren in meine jetzige Wohnung. Jeder Umzug war zwar anstrengend, aber es war jedes Mal schön, die neue Wohnung einzurichten.

• Mögliche Frage 2 — Was ist für Sie beim Wohnen am wichtigsten?:
Mir sind viel Tageslicht, freundliche Nachbarn und wenig Straßenlärm in der Nacht am wichtigsten. Außerdem sollte eine Bushaltestelle oder ein Supermarkt nicht weit von der Haustür entfernt sein.

• Mögliche Frage 3 — Haben Sie ein großes oder ein kleines Zimmer?:
Mein Schlafzimmer ist eher klein und hat genau Platz für ein Bett und einen Kleiderschrank. Dafür hat mein Wohnzimmer über zwanzig Quadratmeter und viel Sonne am Nachmittag.

• Mögliche Frage 4 — Leihen Sie sich beim Umzug ein Auto oder nehmen Sie eine Firma?:
Bei kleinen Wohnungen leihe ich mir lieber einen Lieferwagen und frage ein paar Freunde, weil eine Umzugsfirma sehr teuer ist. Wenn man alles gut in Kartons verpackt, geht das zu viert ganz schnell.

• Mögliche Frage 5 — Kaufen Sie neue oder gebrauchte Möbel?:
Ein gutes Bett und eine Matratze kaufe ich lieber neu, aber Tische, Regale oder Stühle kaufe ich auch sehr gern gebraucht. Auf dem Flohmarkt oder im Internet findet man oft schöne Holzmöbel für wenig Geld.`,
        sampleDialogueOrSpeechEn: `• Apartment & Rooms?:
I live in a quiet two-room apartment with a bright living room and a modern kitchen. Most of all I sit at the large wooden table in the living room because there I can work, study, and eat comfortably. My bedroom is a little smaller, of course, though that does not bother me as long as everything is tidy.

• Helping Friends?:
Whenever my friends move or need help in daily life, I always love helping out. Last year I helped my colleague for a whole Saturday repaint his living room white and assemble shelves. I think true friends support each other when there is a lot of work to do, and eventually you help each other again in return.

• Traffic & Car?:
I have had a driver's license for five years, but in the big city I rarely drive a car in daily life. By bicycle or subway I am much faster to work and have no stress looking for parking. Only when I buy heavy furniture or help someone move do I rent a vehicle for one day.

• Work?:
For three years I have been working as a technician at a medium-sized company outside the city center. My work hours start early every morning at seven o'clock, so I am already off from three thirty in the afternoon. I like that very much because after work I still have enough time for sports, shopping, and my German course.

• ... like doing ...:
In my free time I like doing small DIY projects and fixing things in my apartment myself. I enjoy building something useful with my hands, such as a new wooden shelf for my books. When something breaks, I check first whether I can repair it myself.

• Food?:
During the week I usually cook something quick in the evening like pasta with tomato sauce or a vegetable stir-fry. However, when I have helped friends move and everyone is really tired, a shared warm pizza tastes especially delicious! On the weekend I most like having a cozy breakfast in the morning with fresh bread rolls, cheese, and hot coffee.

• Follow-Up Question 1 — How many times have you already moved?:
In my life I have moved three times in total, most recently two years ago into my current apartment. Every move was tiring, of course, yet each time it was nice to furnish the new place.

• Follow-Up Question 2 — What matters most to you about housing?:
Lots of daylight, friendly neighbors, and little street noise at night matter most to me. In addition, a bus stop or supermarket should not be far from the front door.

• Follow-Up Question 3 — Do you have a big or a small room?:
My bedroom is rather small and has just enough space for a bed and a wardrobe. In return, my living room is over twenty square meters and gets plenty of sun in the afternoon.

• Follow-Up Question 4 — Do you rent a vehicle for a move or hire a moving company?:
For small apartments I prefer renting a delivery van and asking a few friends, because a moving company is very expensive. When you pack everything neatly in boxes, four people finish very fast.

• Follow-Up Question 5 — Do you buy new or used furniture?:
I prefer buying a good bed and mattress new, whereas tables, shelves, or chairs I also really like buying second-hand. At the flea market or online you often find lovely wooden furniture for little money.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Unser Freund Lukas zieht doch nächste Woche um und hat uns gefragt, ob wir ihm helfen können. Wann sollen wir denn helfen?
B: Am Freitagabend wird es schon dunkel und am Sonntag darf man im Haus keinen Lärm machen. Deshalb passt mir Samstag um 9 Uhr morgens am besten!
A: Samstag um 9 Uhr ist perfekt, dann sind wir noch fit und werden schon am Nachmittag mit allem fertig.
B: Genau! Aber wie machen wir den Transport? Mit einem großen Auto, einem Lieferwagen oder mit mehreren Autos von Freunden?
A: Lukas hat ein breites Sofa, einen Kleiderschrank und zwanzig Bücherkartons. Mit einem normalen Auto müssen wir fünfmal hin- und herfahren.
B: Stimmt! Mein Cousin hat einen großen Lieferwagen, oder wir mieten einen Transporter für einen Tag. Kannst du ihn fahren?
A: Ja, sehr gern! Ich habe seit Jahren einen Führerschein und bin schon oft einen Lieferwagen gefahren.
B: Super! Wen fragen wir noch aus unserem Freundeskreis, damit wir die schweren Sachen nicht zu zweit tragen müssen?
A: Ich frage Tom und Sara! Zu viert können wir uns die Aufgaben viel besser aufteilen.
B: Wer übernimmt welche Aufgaben? Wollen wir zuerst Kartons packen, die Möbel tragen oder später die alte Wohnung putzen?
A: Lukas packt seine Kartons bis Freitagabend schon selbst. Samstagmorgen tragen wir zu viert zuerst alle Kartons nach unten und laden dann Sofa und Schrank in den Lieferwagen.
B: Und in der neuen Wohnung bauen Tom und ich gleich den Kleiderschrank wieder auf! Ich bringe meinen Werkzeugkasten und Arbeitshandschuhe mit.
A: Prima! Danach können Lukas und Sara die alte Wohnung kurz fegen und putzen, damit die Übergabe klappt.
B: Vergessen wir nicht eine kleine Pause und etwas zu essen! Bei so harter Arbeit bekommen alle schnell Hunger und Durst.
A: Richtig! Morgens um neun mache ich eine große Kanne heißen Kaffee und bringe belegte Brote für alle mit.
B: Klasse, und wenn am Nachmittag gegen 14 Uhr alle Möbel in der neuen Wohnung stehen, bestellen wir zusammen große Pizzen und kalte Getränke!
A: Brauchen wir sonst noch etwas für den Umzug? Vielleicht zwei Decken, damit das Sofa im Wagen keine Kratzer bekommt?
B: Oh ja, gute Idee! Die Decken lege ich schon am Freitagabend ins Auto.
A: Dann rufe ich Lukas gleich heute Abend an und sage ihm Bescheid, dass am Samstag um 9 Uhr alles organisiert ist.
B: Perfekt! Bis Samstagmorgen um 9 Uhr vor Lukas' alter Wohnung!`,
        sampleDialogueOrSpeechEn: `A: Hello! Our friend Lukas is moving next week and asked us if we can help him. When should we help?
B: On Friday evening it gets dark early and on Sunday you aren't allowed to make noise in the building. Therefore Saturday at 9 a.m. in the morning fits me best!
A: Saturday at 9 a.m. is perfect, then we are still fresh and will be done with everything by afternoon.
B: Exactly! But how do we handle transport? With a big car, a delivery van, or with several friends' cars?
A: Lukas has a wide sofa, a wardrobe, and twenty boxes of books. With a normal car we'd have to drive back and forth five times.
B: True! My cousin has a large delivery van, or we rent a transporter for a day. Can you drive it?
A: Yes, very gladly! I have had a driver's license for years and have often driven a delivery van.
B: Awesome! Who else from our circle of friends shall we ask so the two of us don't have to carry the heavy things alone?
A: I'll ask Tom and Sara! With four of us we can divide the tasks much better.
B: Who takes over which tasks? Should we pack boxes first, carry furniture, or clean the old apartment later?
A: Lukas will already pack his boxes himself by Friday evening. On Saturday morning the four of us will carry all the boxes downstairs first and then load the sofa and wardrobe into the van.
B: And in the new apartment Tom and I will assemble the wardrobe right away! I'll bring my toolbox and work gloves.
A: Great! Afterward Lukas and Sara can quickly sweep and clean the old apartment so the handover goes smoothly.
B: Let's not forget a short break and something to eat! With such hard work everyone quickly gets hungry and thirsty.
A: Right! At nine in the morning I'll make a large pot of hot coffee and bring sandwiches for everyone.
B: Great, and once all the furniture is inside the new apartment in the afternoon around 2 p.m., we'll order large pizzas and cold drinks together!
A: Do we need anything else for the move? Maybe two blankets so the sofa doesn't get scratched in the van?
B: Oh yes, good idea! I'll already put the blankets in the car on Friday evening.
A: Then I'll call Lukas tonight right away and let him know everything is organized for Saturday at 9 a.m.
B: Perfect! See you Saturday morning at 9 a.m. in front of Lukas's old apartment!`,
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
In meinem Heimatland scheint fast das ganze Jahr über die Sonne, deshalb war das graue Regenwetter hier am Anfang neu für mich. Mittlerweile mag ich aber auch den Herbst mit seinen bunten Blättern, solange es nicht zu kalt und windig ist. Am liebsten habe ich den Frühling, weil die Tage wieder länger werden und die Blumen blühen.

• Kleidung?:
Im Alltag kleide ich mich am liebsten bequem in Jeans, einem weichen Pullover und bequemen Sportschuhen. Für regnerische Tage habe ich mir letztes Jahr eine wasserdichte Jacke mit Kapuze und feste Schuhe gekauft. Wenn ich das Haus verlasse, schaue ich immer kurz auf die Temperatur, damit ich mich nicht erkälte.

• Freizeit drinnen?:
An Regentagen treffe ich Freunde oft in einem gemütlichen Café, gehe ins Kino oder besuche eine kleine Ausstellung im Museum. Zu Hause koche ich bei schlechtem Wetter gern eine heiße Gemüsesuppe und spiele Brettspiele mit Mitbewohnern. Manchmal räume ich auch meinen Schreibtisch auf und höre dabei ein spannendes Hörbuch auf Deutsch.

• Einkaufen?:
Wenn es draußen stark regnet, gehe ich am Wochenende manchmal durch ein großes Einkaufszentrum bummeln, weil alles überdacht ist. Ich kaufe dann nicht immer sofort etwas, sondern schaue mir einfach neue Bücher oder warme Haushaltssachen an. Lebensmittel kaufe ich aber am liebsten direkt im kleinen Supermarkt um die Ecke.

• ... trinke gern ...:
Wenn es draußen kalt und nass ist, trinke ich am liebsten heißen Ingwertee mit frischer Zitrone und etwas Honig. Morgens vor der Arbeit brauche ich aber immer eine große Tasse schwarzen Kaffee, damit ich richtig wach werde. Nach dem Sport trinke ich meistens nur stilles Wasser oder eine leichte Apfelsaftschorle.

• Sport?:
Obwohl ich am liebsten draußen im Park jogge, mache ich bei Regen auch regelmäßig Sport drinnen. Einmal in der Woche gehe ich ins Hallenbad schwimmen, weil das gut für den Rücken ist. Im Winter trainiere ich außerdem zweimal pro Woche im Fitnessstudio oder spiele mit Kollegen in einer Halle Badminton.

• Mögliche Frage 1 — Wie informieren Sie sich über das Wetter?:
Ich schaue jeden Morgen direkt nach dem Aufstehen kurz in die Wetter-App auf meinem Handy. So weiß ich sofort, ob ich einen Regenschirm oder eine dicke Jacke brauche.

• Mögliche Frage 2 — Welche Sportarten kann man gut drinnen machen?:
Man kann im Fitnessstudio an Geräten trainieren, im Hallenbad schwimmen oder in einer Sporthalle Badminton und Tischtennis spielen. Ich persönlich finde Schwimmen am entspannendsten nach einem langen Arbeitstag.

• Mögliche Frage 3 — Haben Sie immer einen Regenschirm in der Tasche?:
Ja, im Frühling und im Herbst habe ich fast immer einen kleinen, leichten Regenschirm in meinem Rucksack. Das Wetter ändert sich hier oft so schnell, dass man besser vorbereitet ist.

• Mögliche Frage 4 — Was machen Sie, wenn ein geplanter Ausflug wegen Regen ausfällt?:
Ich ärgere mich nicht lange, sondern suche schnell eine gute Alternative drinnen, zum Beispiel ein Museum oder ein Kino. Danach setzen wir uns einfach alle in ein warmes Café und reden gemütlich.

• Mögliche Frage 5 — Welche Jahreszeit gefällt Ihnen am wenigsten?:
Der späte November gefällt mir am wenigsten, weil es schon um vier Uhr nachmittags dunkel wird und oft neblig ist. Zum Glück helfen schöne Lichter und guter Tee zu Hause gegen die dunklen Tage.`,
        sampleDialogueOrSpeechEn: `• Weather & Seasons?:
In my home country the sun shines almost all year round, so the gray rainy weather here was new for me at first. By now, though, I also like autumn with its colorful leaves as long as it is not too cold and windy. I like spring best because the days grow longer again and the flowers bloom.

• Clothing?:
In daily life I prefer dressing comfortably in jeans, a soft sweater, and comfortable sneakers. For rainy days I bought myself a waterproof jacket with a hood and sturdy shoes last year. Whenever I leave the house, I always check the temperature briefly so that I don't catch a cold.

• Indoor Free Time?:
On rainy days I often meet friends in a cozy café, go to the cinema, or visit a small exhibition at the museum. At home in bad weather I like cooking a hot vegetable soup and playing board games with roommates. Sometimes I also tidy up my desk and listen to an exciting audiobook in German while doing so.

• Shopping?:
When it rains heavily outside, I sometimes stroll through a big shopping mall on the weekend because everything is covered. I don't always buy something right away then, but simply look at new books or warm household items. However, I prefer buying groceries directly at the small supermarket around the corner.

• ... like drinking ...:
When it is cold and wet outside, I most like drinking hot ginger tea with fresh lemon and a bit of honey. In the morning before work, though, I always need a large cup of black coffee so that I really wake up. After sports I usually drink only still water or a light apple juice spritzer.

• Sports?:
Although I prefer jogging outside in the park, when it rains I also regularly do sports indoors. Once a week I go swimming at the indoor pool because that is good for the back. In winter I also work out twice a week at the gym or play badminton in an indoor hall with colleagues.

• Follow-Up Question 1 — How do you check the weather?:
Every morning right after getting up I quickly check the weather app on my phone. That way I know immediately whether I need an umbrella or a thick jacket.

• Follow-Up Question 2 — Which sports can you easily do indoors?:
You can work out on machines at the gym, swim in the indoor pool, or play badminton and table tennis in a sports hall. Personally, I find swimming the most relaxing after a long workday.

• Follow-Up Question 3 — Do you always carry an umbrella in your bag?:
Yes, in spring and autumn I almost always have a small, lightweight umbrella in my backpack. The weather changes so quickly here that it is better to be prepared.

• Follow-Up Question 4 — What do you do when a planned excursion is canceled because of rain?:
I don't get upset for long, but quickly look for a good indoor alternative, for example a museum or a cinema. Afterward we all simply sit down in a warm café and chat comfortably.

• Follow-Up Question 5 — Which season do you like least?:
I like late November the least because it already gets dark at four o'clock in the afternoon and is often foggy. Fortunately, nice lights and good tea at home help against the dark days.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Hast du schon den Wetterbericht für morgen gesehen? Es soll den ganzen Samstag stark regnen!
B: Oh nein, dann müssen wir unsere Wanderung in den Bergen leider absagen. Was sollen wir denn stattdessen mit unserer Gruppe machen?
A: Wir brauchen unbedingt ein schönes Programm drinnen! In der Tabelle stehen das Kunstmuseum, das Hallenbad oder das Kino im Zentrum.
B: Im Hallenbad wäre es schön warm, aber nicht alle haben Schwimmsachen eingepackt oder Lust auf das Pool-Wasser.
A: Stimmt! Was hältst du davon, zuerst ins Kunstmuseum zu gehen und danach noch ins Kino im Zentrum?
B: Gute Idee, obwohl manchen ein ganzes Museum vielleicht zu lang ist! Gehen wir eine gute Stunde ins Museum, und wer nicht möchte, geht schon ins Einkaufszentrum bummeln!
A: Einverstanden! Wann sollen wir uns treffen: Samstag um 14 Uhr, Sonntag um 11 Uhr oder einfach am Nachmittag?
B: Sonntag um 11 Uhr passt einigen nicht, weil sie da mit der Familie essen. Samstag um 14 Uhr ist super, da kann morgens jeder ausschlafen!
A: Perfekt! Wo treffen wir uns denn am besten?
B: Direkt vor der U-Bahn-Station beim Museum! Mit der U-Bahn bleiben wir fast den ganzen Weg trocken.
A: Und was machen wir nach dem Museum für Essen und Trinken? Wollen wir Kaffee und Kuchen essen, Tee trinken oder Pizza bestellen?
B: Nach zwei Stunden Laufen im Museum werden alle müde und durstig sein. Setzen wir uns um 15:30 Uhr in ein warmes Café und bestellen heißen Tee, Kaffee und ein Stück Kuchen!
A: Klingt herrlich! Und gegen 17 Uhr könnten wir noch eine lustige Komödie im Kino schauen und danach zusammen eine Pizza essen.
B: Ja, das wird bestimmt ein toller Tag, auch ohne Wandern! Was muss jeder mitnehmen?
A: Wer nicht ins Schwimmbad geht, braucht natürlich keine Schwimmsachen. Aber jeder sollte eine gültige Bahn-Fahrkarte mitnehmen, damit wir zusammen fahren können!
B: Und vergesst nicht einen kleinen Regenschirm und eine Regenjacke für die paar Schritte von der U-Bahn bis zum Museum!
A: Guter Hinweis! Brauchen wir sonst noch etwas?
B: Ich schicke allen gleich eine Nachricht in unsere Chatgruppe über die Planänderung, damit niemand umsonst mit Wanderschuhen zum Bahnhof fährt.
A: Danke, dass du das übernimmst! Ich schaue inzwischen schon nach den Kinozeiten für Samstagabend.
B: Alles klar! Bis morgen Nachmittag um 14 Uhr an der U-Bahn-Station!`,
        sampleDialogueOrSpeechEn: `A: Hello! Have you seen the weather forecast for tomorrow? It is supposed to rain heavily all Saturday!
B: Oh no, then we unfortunately have to cancel our hike in the mountains. What should we do with our group instead?
A: We definitely need a nice indoor program! The table lists the art museum, the indoor swimming pool, or the cinema in the center.
B: At the indoor pool it would be nice and warm, yet not everyone packed swimwear or feels like going into the pool water.
A: True! What do you think about going to the art museum first and afterward to the cinema in the center?
B: Good idea, although a whole museum might be too long for some! Let's go to the museum for a solid hour, and whoever doesn't want to can already stroll in the shopping center!
A: Agreed! When should we meet: Saturday at 2 p.m., Sunday at 11 a.m., or simply in the afternoon?
B: Sunday at 11 a.m. doesn't suit some people because they eat with their families then. Saturday at 2 p.m. is great; everyone can sleep in in the morning!
A: Perfect! Where is best for us to meet?
B: Right in front of the subway station by the museum! By subway we stay dry almost the entire way.
A: And what do we do after the museum for food and drinks? Do we want coffee and cake, to drink tea, or order pizza?
B: After two hours of walking in the museum everyone will be tired and thirsty. Let's sit down in a warm café at 3:30 p.m. and order hot tea, coffee, and a slice of cake!
A: Sounds lovely! And around 5 p.m. we could still watch a funny comedy at the cinema and eat pizza together afterward.
B: Yes, that will definitely be a great day, even without hiking! What does everyone need to bring?
A: Whoever isn't going to the pool naturally doesn't need swimwear. However, everyone should bring a valid transit ticket so we can ride together!
B: And don't forget a small umbrella and a rain jacket for the few steps from the subway to the museum!
A: Good tip! Do we need anything else?
B: I'll send everyone a message in our chat group right away about the change of plan so nobody goes to the train station in hiking boots for nothing.
A: Thanks for taking care of that! Meanwhile I'll already look up the movie times for Saturday evening.
B: All right! See you tomorrow afternoon at 2 p.m. at the subway station!`,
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
Beim Einkaufen achte ich sehr auf gute Preise und die Qualität, besonders bei Lebensmitteln und Haushaltssachen. Zweimal im Monat gehe ich auch gern auf einen Flohmarkt, weil man dort oft schöne Tassen, Lampen oder Bücher sehr günstig findet. Ich versuche immer, jeden Monat ein bisschen Geld zu sparen, statt alles sofort auszugeben.

• Kleidung?:
In meinem Kleiderschrank habe ich meistens klassische, einfache und bequeme Kleidung für Alltag und Büro. Wenn ich ein Kleidungsstück ein ganzes Jahr lang nicht getragen habe, sortiere ich es aus und verschenke oder verkaufe es weiter. So bleibt mein Schrank ordentlich und jemand anderes freut sich noch über die Sachen.

• Umwelt?:
Umweltschutz im Alltag beginnt meiner Meinung nach mit vielen kleinen Dingen. Ich nehme zum Einkaufen immer eine eigene Stofftasche mit, trenne zu Hause den Müll nach Papier, Glas und Plastik und kaufe oft regionales Obst. Außerdem finde ich es wichtig, gute gebrauchte Dinge wiederzuverwenden, statt immer sofort etwas Neues zu kaufen.

• ... sammle gern ...:
Ich sammle gern schöne Postkarten aus Städten, die ich besucht habe, und bewahre sie in einer bunten Holzbox auf. Außerdem sammle ich ältere Kochbücher mit Bildern, weil man darin oft tolle alte Rezepte entdeckt. Manchmal tausche ich doppelte Postkarten oder Bücher auch mit meinen Freunden aus.

• Nachbarschaft?:
In meiner Nachbarschaft wohnen sehr nette und hilfsbereite Menschen jeden Alters. Im großen Innenhof treffen wir uns manchmal zufällig beim Fahrradabstellen und reden kurz über das Wetter oder Einkaufstipps. Letzten Sommer haben wir gemeinsam im Hof gegrillt und zusammen aufgeräumt, was unsere Hausgemeinschaft noch freundlicher gemacht hat.

• Wochenende?:
Am Sonntagmorgen stehe ich manchmal schon um acht Uhr auf und gehe früh über den Marktplatz spazieren, wenn noch nicht so viele Leute unterwegs sind. Danach trinke ich in einer Bäckerei einen heißen Cappuccino und lese ein paar Seiten Zeitung. Am Nachmittag ruhe ich mich zu Hause aus oder besuche Freunde im Viertel.

• Mögliche Frage 1 — Was haben Sie zuletzt auf einem Flohmarkt gekauft?:
Letzten Monat habe ich für nur fünf Euro eine schöne Schreibtischlampe aus Metall gefunden, die noch perfekt funktioniert. Sie steht jetzt auf meinem Schreibtisch und gibt sehr angenehmes Licht beim Lernen.

• Mögliche Frage 2 — Verkaufen Sie manchmal auch selbst etwas?:
Ja, zusammen mit meiner Mitbewohnerin habe ich letzten Sommer im Hof alte Bücher, Tassen und Winterjacken verkauft. Wir haben zwar nicht sehr viel Geld verdient, aber es hat großen Spaß gemacht, mit den Besuchern zu handeln.

• Mögliche Frage 3 — Geben Sie viel Geld für Kleidung aus?:
Nein, ich gebe nicht viel Geld für teure Mode aus. Ich kaufe lieber wenige gute und zeitlose Stücke, die man viele Jahre lang tragen und gut kombinieren kann.

• Mögliche Frage 4 — Warum mögen viele Menschen Flohmärkte so gern?:
Auf einem Flohmarkt bezahlt man viel weniger als im Geschäft und findet besondere Einzelstücke mit einer eigenen Geschichte. Außerdem ist es draußen an der frischen Luft einfach ein schönes Erlebnis am Sonntagmorgen.

• Mögliche Frage 5 — Was machen Sie mit Dingen, die Sie nicht mehr verkaufen können?:
Gut erhaltene Kleidung oder Bücher, die niemand gekauft hat, spende ich an ein Sozialkaufhaus in der Nähe. Dort bekommen Menschen mit wenig Geld noch nützliche Sachen zu kleinen Preisen.`,
        sampleDialogueOrSpeechEn: `• Shopping & Money?:
When shopping I pay close attention to good prices and quality, especially for groceries and household items. Twice a month I also like going to a flea market because you often find lovely mugs, lamps, or books very cheaply there. I always try to save a little money each month instead of spending everything right away.

• Clothing?:
In my closet I mostly have classic, simple, and comfortable clothes for daily life and the office. When I haven't worn an item of clothing for a whole year, I sort it out and give it away or sell it. That way my closet stays tidy and someone else still enjoys the items.

• Environment?:
Protecting the environment in daily life starts with many small things, in my opinion. I always bring my own cloth bag for shopping, sort trash at home into paper, glass, and plastic, and often buy regional fruit. In addition, I find it important to reuse good second-hand items instead of always buying something new right away.

• ... like collecting ...:
I like collecting pretty postcards from cities I have visited and keep them in a colorful wooden box. In addition, I collect older cookbooks with pictures because you often discover great old recipes in them. Sometimes I also trade duplicate postcards or books with my friends.

• Neighborhood?:
In my neighborhood live very nice and helpful people of all ages. In the large courtyard we sometimes meet by chance while parking our bikes and chat briefly about the weather or shopping tips. Last summer we barbecued together in the courtyard and cleaned up together, which made our building community even friendlier.

• Weekend?:
On Sunday morning I sometimes get up as early as eight o'clock and walk early across the market square when not too many people are out yet. Afterward I drink a hot cappuccino at a bakery and read a few pages of the newspaper. In the afternoon I rest at home or visit friends in the neighborhood.

• Follow-Up Question 1 — What did you buy most recently at a flea market?:
Last month I found a nice metal desk lamp for only five euros that still works perfectly. It now sits on my desk and gives very pleasant light while studying.

• Follow-Up Question 2 — Do you sometimes sell things yourself too?:
Yes, together with my roommate I sold old books, mugs, and winter jackets in the courtyard last summer. Even though we didn't earn very much money, it was great fun bargaining with the visitors.

• Follow-Up Question 3 — Do you spend a lot of money on clothes?:
No, I don't spend a lot of money on expensive fashion. I prefer buying a few good and timeless pieces that you can wear for many years and combine easily.

• Follow-Up Question 4 — Why do many people like flea markets so much?:
At a flea market you pay much less than in a store and find special one-of-a-kind items with their own story. Besides, outside in the fresh air it is simply a lovely experience on a Sunday morning.

• Follow-Up Question 5 — What do you do with things you can no longer sell?:
Well-preserved clothes or books that nobody bought I donate to a nearby charity second-hand shop. There people with little money still get useful things at low prices.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Wir haben doch alle so viele gute Sachen im Keller, die wir nicht mehr brauchen. Sollen wir mit den Nachbarn einen Flohmarkt im Viertel organisieren?
B: Oh, das ist eine tolle Idee! Wann und wo sollen wir den Flohmarkt denn machen?
A: Am Sonntagvormittag von 9 bis 14 Uhr haben fast alle frei. Wollen wir ihn auf dem Marktplatz oder lieber bei uns im großen Hof machen?
B: Auf dem Marktplatz braucht man oft eine Erlaubnis von der Stadt. In unserem großen Hof haben wir Schatten, keinen Verkehr und wir kennen schon alle Hausbewohner!
A: Stimmt! Und wenn wir das Haustor weit aufmachen, kommen auch viele Spaziergänger aus der Straße zu uns herein.
B: Was wollen wir denn alles verkaufen? Bücher und Spiele, Geschirr und Lampen oder auch Spielzeug und Kleidung?
A: Ich habe zwei Kisten mit alten Romanen, ein paar Brettspiele und zwei Schreibtischlampen. Und du?
B: Ich verkaufe warme Winterjacken, schönes altes Geschirr und viel Kinderspielzeug von meinem Neffen, das noch fast neu ist.
A: Vielleicht machen noch fünf andere Nachbarn mit einem eigenen Tisch mit, dann gibt es richtig viel Auswahl!
B: Sehr schön! Wollen wir für die Besucher auch Essen und Trinken anbieten, wie Kaffee und Tee oder Kuchen?
A: Auf jeden Fall! Wenn es frischen Kaffee und selbstgemachten Kuchen für einen Euro gibt, fühlen sich die Leute wohl und bleiben länger an den Ständen.
B: Super Idee! Ich backe zwei Bleche Schokoladenkuchen und koche eine große Thermoskanne Kaffee und Tee.
A: Dann kaufe ich zwei Kisten Mineralwasser und Apfelsaft ein, damit auch die Kinder etwas Kaltes trinken können.
B: Was brauchen wir sonst noch für den Flohmarkt? Vor allem genug Tische, Kleingeld und Plakate!
A: Richtig! Jeder Nachbar bringt einfach seinen eigenen Klapptisch oder eine große Decke für den Boden mit.
B: Ich hole auf der Bank eine Rolle Kleingeld in Ein-Euro- und Zwei-Euro-Münzen zum Wechseln, und ich sammle alte Papiertaschen zum Einpacken.
A: Kümmerst du dich auch um die Information für die Straße, oder soll ich das übernehmen?
B: Die Plakate kann ich gern gestalten und drucken! Am Mittwoch hängen wir sie in der Bäckerei, im Supermarkt und an den Straßenlaternen auf.
A: Prima, und ich frage vorher noch kurz unseren Hausmeister, ob wir den Hof am Sonntag ab 8 Uhr nutzen dürfen.
B: Perfekt! Dann treffen wir uns am Samstagabend um 18 Uhr, um schon ein paar Tische aufzustellen.`,
        sampleDialogueOrSpeechEn: `A: Hello! We all have so many good things in the basement that we don't need anymore. Should we organize a flea market in the neighborhood with the neighbors?
B: Oh, that is a great idea! When and where should we hold the flea market?
A: On Sunday morning from 9 a.m. to 2 p.m. almost everyone is free. Should we hold it on the market square or rather in our big courtyard?
B: On the market square you often need a permit from the city. In our big courtyard we have shade, no traffic, and we already know all the building residents!
A: True! And if we leave the front gate wide open, many passersby from the street will come in to us too.
B: What all do we want to sell? Books and games, dishes and lamps, or also toys and clothing?
A: I have two boxes of old novels, a few board games, and two desk lamps. And you?
B: I am selling warm winter jackets, pretty old dishes, and lots of children's toys from my nephew that are still almost new.
A: Maybe five other neighbors will also join with their own table, then there will be a really big selection!
B: Very nice! Do we also want to offer food and drinks for the visitors, like coffee and tea or cake?
A: Definitely! When there is fresh coffee and homemade cake for one euro, people feel comfortable and stay longer at the stalls.
B: Great idea! I'll bake two trays of chocolate cake and brew a large thermos of coffee and tea.
A: Then I'll buy two crates of mineral water and apple juice so the children can drink something cold too.
B: What else do we need for the flea market? Above all enough tables, small change, and posters!
A: Right! Each neighbor simply brings their own folding table or a large blanket for the ground.
B: I'll get a roll of small change in one-euro and two-euro coins from the bank for making change, and I'll collect old paper bags for packing.
A: Will you also take care of the neighborhood notice, or should I handle that?
B: I can gladly design and print the posters! On Wednesday we'll hang them up in the bakery, in the supermarket, and on the streetlamps.
A: Great, and I'll quickly ask our caretaker beforehand if we may use the courtyard on Sunday starting at 8 a.m.
B: Perfect! Then we'll meet on Saturday evening at 6 p.m. to set up a few tables already.`,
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
Ohne Musik kann ich mir meinen Alltag kaum vorstellen, deshalb höre ich jeden Tag mindestens eine Stunde meine Lieblingslieder. Morgens im Zug auf dem Weg zur Arbeit höre ich ruhige Popmusik, weil man damit entspannt in den Tag startet. Beim Sport oder beim Aufräumen am Wochenende wähle ich aber lieber schnelle, fröhliche Musik für gute Laune.

• Instrumente?:
Als Kind habe ich mit zehn Jahren angefangen, in der Musikschule ein wenig Gitarre zu spielen. Heute spiele ich leider nicht mehr jeden Tag, weil mir wegen der Arbeit manchmal die Zeit fehlt. Trotzdem nehme ich meine akustische Gitarre heraus, wenn Freunde zu Besuch kommen, und wir singen abends zwei oder drei bekannte Lieder zusammen.

• Konzerte & Feste?:
Große Stadionkonzerte sind leider oft sehr teuer, deshalb gehe ich im Sommer lieber auf kostenlose Konzerte im Stadtpark. Auf kleinen Straßenfesten ist die Stimmung meistens viel persönlicher, weil man ganz nah vor der Bühne stehen kann. Nach der Musik sitzt man dort noch gemütlich draußen und lernt schnell neue Nachbarn kennen.

• Heimatkultur?:
In meiner Heimat spielt traditionelle Musik bei fast jedem Familienfest und bei Hochzeiten eine ganz wichtige Rolle. Es gibt viele alte Volkslieder, die schon meine Großeltern gesungen haben, und dazu passende traditionelle Tänze. Bei Hochzeiten tanzt oft die ganze Familie stundenlang im großen Kreis, was immer ein wunderschönes Bild ist.

• ... höre gern ...:
Ich höre gern deutsche Lieder mit langsamen und klaren Texten, weil man beim Zuhören viele neue Wörter versteht. Manchmal lese ich den Liedtext auf meinem Handy mit, damit ich die richtige Aussprache besser lerne. Auf diese Weise macht das Deutschlernen sogar abends auf dem Sofa richtig viel Spaß.

• Freunde?:
Viele meiner Freunde interessieren sich genau wie ich für verschiedene Musikrichtungen aus aller Welt. Letzten Monat waren wir gemeinsam auf einem internationalen Kulturabend und haben Musik aus vier verschiedenen Ländern gehört. Am Wochenende schicken wir uns gegenseitig oft neue Lieder, die wir gerade entdeckt haben.

• Mögliche Frage 1 — Welches Musikinstrument gefällt Ihnen vom Klang am besten?:
Am besten gefällt mir der warme Klang vom Klavier und natürlich von der akustischen Gitarre. Beide Instrumente klingen sowohl allein als auch zusammen mit Gesang wunderschön.

• Mögliche Frage 2 — Tanzen Sie gern auf Partys?:
Ja, wenn gute rhythmische Musik läuft, tanze ich sehr gern mit meinen Freunden auf Geburtstagsfeiern oder Hochzeiten. Es ist egal, ob man perfekt tanzen kann, Hauptsache man hat Spaß zusammen.

• Mögliche Frage 3 — Waren Sie schon einmal in der Oper oder im Konzertsaal?:
Letztes Jahr war ich zum ersten Mal in meinem Leben in einem großen klassischen Konzertsaal. Die Musik vom Orchester klang live so stark und beeindruckend, dass ich bald wieder hingehen möchte.

• Mögliche Frage 4 — Hören Sie Musik lieber über Kopfhörer oder über Lautsprecher?:
Im Bus und im Zug benutze ich natürlich immer Kopfhörer, damit ich niemanden störe. Zu Hause beim Kochen lasse ich die Musik aber lieber über einen kleinen Lautsprecher laufen.

• Mögliche Frage 5 — Möchten Sie irgendwann noch ein neues Instrument lernen?:
Wenn ich später einmal mehr Freizeit habe, würde ich sehr gern lernen, ein bisschen Klavier zu spielen. Ein kleines Keyboard nimmt nicht viel Platz weg und klingt sehr schön.`,
        sampleDialogueOrSpeechEn: `• Music?:
Without music I can hardly imagine my daily life, so every day I listen to my favorite songs for at least an hour. In the morning on the train on the way to work I listen to calm pop music because you start the day relaxed that way. While exercising or tidying up on the weekend, though, I prefer choosing fast, cheerful music for a good mood.

• Instruments?:
As a child at age ten I started learning to play the guitar a little at music school. Today I unfortunately no longer play every day because I sometimes lack time due to work. Nevertheless, I take out my acoustic guitar when friends come to visit, and we sing two or three well-known songs together in the evening.

• Concerts & Festivals?:
Big stadium concerts are unfortunately often very expensive, so in summer I prefer going to free concerts in the city park. At small street festivals the atmosphere is usually much more personal because you can stand very close in front of the stage. After the music you sit comfortably outside there and quickly get to know new neighbors.

• Home Culture?:
In my homeland traditional music plays a very important role at almost every family celebration and at weddings. There are many old folk songs that even my grandparents used to sing, along with matching traditional dances. At weddings the whole family often dances in a big circle for hours, which is always a wonderful sight.

• ... like listening to ...:
I like listening to German songs with slow and clear lyrics because you understand many new words while listening. Sometimes I read along with the lyrics on my phone so that I learn the right pronunciation better. In this way learning German is really fun even in the evening on the sofa.

• Friends?:
Many of my friends are interested in various styles of music from all over the world just like me. Last month we went together to an international cultural evening and listened to music from four different countries. On the weekend we often send each other new songs we have just discovered.

• Follow-Up Question 1 — Which musical instrument do you like the sound of best?:
I like the warm sound of the piano and of course the acoustic guitar best. Both instruments sound wonderful both alone and together with singing.

• Follow-Up Question 2 — Do you like dancing at parties?:
Yes, when good rhythmic music is playing, I really enjoy dancing with my friends at birthday parties or weddings. It doesn't matter whether you can dance perfectly; the main thing is having fun together.

• Follow-Up Question 3 — Have you ever been to the opera or a concert hall?:
Last year I went to a large classical concert hall for the first time in my life. The music from the orchestra sounded so powerful and impressive live that I want to go again soon.

• Follow-Up Question 4 — Do you prefer listening to music on headphones or speakers?:
On the bus and train I naturally always use headphones so that I don't disturb anyone. At home while cooking, however, I prefer letting music play through a small speaker.

• Follow-Up Question 5 — Would you like to learn a new instrument someday?:
When I have more free time later on, I would really love to learn to play a bit of piano. A small keyboard doesn't take up much space and sounds very lovely.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Wir beide sollen doch den internationalen Musikabend für unseren Deutschkurs planen. Wann passt es unserer Gruppe am besten?
B: Unter der Woche haben viele bis abends Arbeit oder Hausaufgaben. Freitagabend um 19 Uhr finde ich ideal, weil am nächsten Tag Wochenende ist!
A: Stimmt, Freitag um 19 Uhr passt perfekt! Wo wollen wir den Abend machen: im Jugendzentrum oder im Musiksaal der Schule?
B: Unser normaler Klassenraum ist ein bisschen klein zum Tanzen. Im Jugendzentrum gibt es einen großen Musiksaal mit einer kleinen Bühne und sogar einem Klavier!
A: Toll! Fragst du den Leiter dort, ob wir den Saal am nächsten Freitag kostenlos benutzen dürfen?
B: Ja, da gehe ich morgen gleich vorbei! Wie wollen wir denn das musikalische Programm gestalten?
A: In unserem Plan stehen Gitarre und Lieder, Tanzen und eine Musik-Playlist. Ich schlage vor, dass am Anfang jeder Teilnehmer ein bekanntes Lied aus seinem Land kurz vorstellt!
B: Das ist wunderschön, dann lernen wir neue Kulturen kennen! Und dein Bruder spielt doch Gitarre: Können wir zwei deutsche Lieder gemeinsam zur Gitarre singen?
A: Gern, das spreche ich mit ihm ab! Danach machen wir eine bunte Musik-Playlist an, damit alle zusammen tanzen können.
B: Was brauchen wir für Essen und Trinken an diesem Abend? Tee und Kaffee, Snacks und Salat oder Saft und Wasser?
A: Da der Abend erst um 19 Uhr beginnt, essen die meisten wahrscheinlich schon vorher zu Hause. Aber wir brauchen unbedingt kalte Getränke wie Apfelsaft und Mineralwasser!
B: Genau, weil man beim Singen und Tanzen schnell Durst bekommt! Und ich koche zusätzlich eine große Kanne Pfefferminztee für die Pause.
A: Klasse! Ich bringe noch Knabbergebäck, Chips und einen kleinen Nudelsalat als Snack mit, und die anderen können auch etwas mitnehmen.
B: Jetzt fehlt noch der Punkt Technik! Was müssen wir dafür organisieren?
A: Für die Playlist brauchen wir zwei gute Lautsprecher und ein Mikrofon für die Moderation. Hat das Jugendzentrum schon Lautsprecher?
B: Ja, meistens stehen dort welche, aber ich bringe zur Sicherheit ein langes Kabel für dein Handy mit.
A: Super! Erstellst du bis Mittwoch die gemeinsame Playlist, damit alle ihre Musikwünsche schicken können?
B: Ja, mache ich sehr gern! Und ich nehme noch meine Kamera mit, um ein paar schöne Erinnerungsfotos von der Gruppe zu machen.
A: Vergessen wir nicht, am nächsten Tag kurz zusammen den Saal aufzuräumen!
B: Abgemacht! Ich schreibe morgen eine Nachricht an den Kurs, sobald der Raum im Jugendzentrum sicher ist.`,
        sampleDialogueOrSpeechEn: `A: Hello! The two of us are supposed to plan the international music evening for our German course. When does it suit our group best?
B: During the week many people have work or homework until evening. I find Friday evening at 7 p.m. ideal because the next day is the weekend!
A: True, Friday at 7 p.m. fits perfectly! Where should we hold the evening: at the youth center or in the school's music hall?
B: Our regular classroom is a bit small for dancing. At the youth center there is a large music hall with a small stage and even a piano!
A: Great! Will you ask the manager there if we may use the hall for free next Friday?
B: Yes, I'll stop by there tomorrow right away! How should we design the musical program?
A: Our plan lists guitar and songs, dancing, and a music playlist. I suggest that at the beginning each participant briefly introduces a famous song from their country!
B: That is lovely, then we get to know new cultures! And your brother plays guitar: can we sing two German songs together with the guitar?
A: Gladly, I'll check with him! Afterward we put on a lively music playlist so everyone can dance together.
B: What do we need for food and drinks on that evening? Tea and coffee, snacks and salad, or juice and water?
A: Since the evening doesn't start until 7 p.m., most people will probably already eat at home beforehand. However, we definitely need cold drinks like apple juice and mineral water!
B: Exactly, because you quickly get thirsty while singing and dancing! And I'll also make a large pot of peppermint tea for the break.
A: Awesome! I'll also bring crackers, chips, and a small pasta salad as snacks, and the others can bring something along too.
B: Now we are still missing the equipment point! What do we need to organize for that?
A: For the playlist we need two good speakers and a microphone for hosting. Does the youth center already have speakers?
B: Yes, there are usually some there, though to be safe I'll bring a long cable for your phone.
A: Great! Will you create the shared playlist by Wednesday so everyone can send their song requests?
B: Yes, I'll gladly do that! And I'll also take my camera along to take a few nice souvenir photos of the group.
A: Let's not forget to quickly tidy up the hall together the next day!
B: Deal! I'll write a message to the class tomorrow as soon as the room at the youth center is confirmed.`,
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
Ich mache jedes Jahr lieber zwei kleinere Städtereisen statt eines langen Strandurlaubs. Besonders gern fahre ich über ein verlängertes Wochenende in eine historische Stadt in Österreich oder Deutschland, um neue Orte kennenzulernen. Vor jeder Reise plane ich gern im Voraus die wichtigsten Sehenswürdigkeiten, damit ich vor Ort keine Zeit verliere.

• Verkehrsmittel?:
Für Strecken von drei bis fünf Stunden nehme ich fast immer den Schnellzug, weil das viel entspannter als Autofahren ist. Im Zug kann man gemütlich ein Buch lesen, Musik hören oder im Bordbistro einen Kaffee trinken, ohne jemals im Stau zu stehen. Außerdem genieße ich es sehr, durch das große Fenster die schöne Landschaft zu beobachten.

• Übernachten?:
Wenn ich allein oder mit guten Freunden reise, brauche ich kein teures Luxushotel mit großem Wellnessbereich. Eine saubere Pension oder eine günstige Jugendherberge in der Nähe vom Bahnhof reicht mir völlig aus, weil ich tagsüber sowieso die ganze Stadt besichtige. Wenn man früh im Internet bucht, findet man oft tolle kleine Zimmer zu fairen Preisen.

• Essen im Urlaub?:
Im Urlaub koche ich nie selbst, sondern gehe gern in traditionelle Gasthäuser oder kleine Bäckereien. Es macht mir Spaß, regionale Spezialitäten zu probieren, die es bei uns zu Hause nicht gibt. In Österreich schmecken mir zum Beispiel ein echtes Wiener Schnitzel, ein warmer Apfelstrudel und eine Wiener Melange am Nachmittag besonders gut.

• ... reise gern ...:
Ich reise gern mit ein oder zwei guten Freunden zusammen, weil man gemeinsam mehr lacht und die Reisekosten wie das Hotelzimmer teilen kann. Mit einem kleinen Rucksack packe ich für zwei Tage nur das Wichtigste ein, damit wir leicht und flexibel bleiben. Nach jeder Reise klebe ich die schönsten Fahrkarten und Fotos in ein kleines Album.

• Sprachen?:
Auf meinen Reisen merke ich immer wieder, wie hilfreich Fremdsprachen im Alltag sind. Neben meiner Muttersprache spreche ich Englisch und lerne jetzt intensiv Deutsch, damit ich in Österreich und Deutschland problemlos nach dem Weg fragen oder im Restaurant bestellen kann. Auch wenn man einmal ein Wort vergisst, freuen sich die Leute meistens, wenn man es auf Deutsch versucht.

• Mögliche Frage 1 — Wohin möchten Sie dieses Jahr noch reisen?:
Im Herbst möchte ich gern für drei oder vier Tage nach Wien fahren und dort das Schloss Schönbrunn besichtigen. Eine Freundin von mir wohnt dort und hat versprochen, mir ihre Lieblingscafés zu zeigen.

• Mögliche Frage 2 — Was darf in Ihrem Reisegepäck nie fehlen?:
Meine bequemen Schuhe zum langen Gehen, mein Handy-Ladegerät mit Powerbank und ein kleiner Reiseführer mit Stadtplan dürfen nie fehlen. Außerdem nehme ich immer eine dünne Regenjacke mit, falls sich das Wetter plötzlich ändert.

• Mögliche Frage 3 — Buchen Sie Ihre Reisen selbst oder im Reisebüro?:
Zugtickets und Unterkünfte buche ich immer selbst im Internet, weil ich dort die Preise und Bewertungen in Ruhe vergleichen kann. Nur für ganz weite Flugreisen in ein fremdes Land würde ich mich vielleicht im Reisebüro beraten lassen.

• Mögliche Frage 4 — Waren Sie schon einmal in Salzburg oder in einer anderen österreichischen Stadt?:
Ja, letztes Jahr war ich zum ersten Mal für ein Wochenende in Salzburg und war von der Altstadt und der Festung begeistert. Besonders schön fand ich den Blick auf die Berge gleich hinter der Stadt.

• Mögliche Frage 5 — Kaufen Sie im Urlaub oft Souvenirs?:
Für meine Familie kaufe ich meistens kleine Dinge zum Essen oder Trinken, wie besondere Pralinen oder eine lokale Teesorte. Für mich selbst mache ich lieber viele Fotos und kaufe eine Postkarte als Erinnerung.`,
        sampleDialogueOrSpeechEn: `• Travel & Vacation?:
Every year I prefer taking two smaller city trips instead of one long beach vacation. I especially like going over a long weekend to a historic city in Austria or Germany to get to know new places. Before every trip I like planning the most important sights in advance so that I don't lose time on site.

• Means of Transport?:
For routes of three to five hours I almost always take the express train because that is much more relaxed than driving a car. On the train you can comfortably read a book, listen to music, or drink coffee in the bistro without ever sitting in traffic. Besides, I really enjoy watching the lovely landscape through the big window.

• Accommodation?:
When I travel alone or with good friends, I don't need an expensive luxury hotel with a big spa area. A clean guesthouse or an affordable youth hostel near the train station is completely enough for me, because during the day I am out sightseeing in the city anyway. When you book early online, you often find great small rooms at fair prices.

• Food on Vacation?:
On vacation I never cook myself, but like going to traditional inns or small bakeries. I enjoy trying regional specialties that are not available back home. In Austria, for example, I especially enjoy a real Wiener Schnitzel, warm apple strudel, and a Viennese Melange coffee in the afternoon.

• ... like traveling ...:
I like traveling together with one or two good friends because together you laugh more and can share travel costs like the hotel room. With a small backpack I pack only the essentials for two days so that we stay light and flexible. After every trip I stick the nicest tickets and photos into a small album.

• Languages?:
On my trips I notice again and again how helpful foreign languages are in everyday life. Besides my native language I speak English and am now intensively learning German so that in Austria and Germany I can easily ask for directions or order at a restaurant. Even when you forget a word sometimes, people are usually happy when you try in German.

• Follow-Up Question 1 — Where would you still like to travel this year?:
In autumn I would like to go to Vienna for three or four days and visit Schönbrunn Palace there. A friend of mine lives there and promised to show me her favorite cafés.

• Follow-Up Question 2 — What must never be missing from your luggage?:
My comfortable shoes for long walks, my phone charger with power bank, and a small travel guide with a city map must never be missing. In addition, I always bring a thin rain jacket in case the weather suddenly changes.

• Follow-Up Question 3 — Do you book your trips yourself or at a travel agency?:
I always book train tickets and accommodations myself online because I can compare prices and reviews there in peace. Only for very far flights to an unfamiliar country would I maybe get advice at a travel agency.

• Follow-Up Question 4 — Have you ever been to Salzburg or another Austrian city?:
Yes, last year I was in Salzburg for the first time for a weekend and was thrilled by the old town and the fortress. I found the view of the mountains right behind the city especially beautiful.

• Follow-Up Question 5 — Do you often buy souvenirs on vacation?:
For my family I usually buy small things to eat or drink, like special chocolates or a local tea variety. For myself I prefer taking lots of photos and buying a postcard as a keepsake.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Wir wollten doch im Mai zusammen eine kleine Wochenendreise von Samstag bis Sonntag machen. Wohin fahren wir lieber: nach Wien oder nach Salzburg?
B: Ich war letzte Ostern schon in Wien, aber ich war noch nie in Salzburg! Und ich habe gehört, dass die Altstadt mit den Bergen dahinter wunderschön ist.
A: Salzburg klingt super, ich wollte die Stadt auch schon immer sehen! Wie fahren wir am besten dorthin: mit dem Zug oder mit dem Bus?
B: Mit dem Bus dauert es deutlich länger und es gibt oft Stau auf der Autobahn. Am Samstagmorgen fährt um 8 Uhr ein direkter Zug!
A: Gute Idee, wenn wir heute noch früh buchen, bekommen wir günstige Zugtickets!
B: Wo übernachten wir denn von Samstag auf Sonntag? In einer Jugendherberge, einem Hotel im Zentrum oder bei Bekannten?
A: Ich kenne dort leider niemanden, und ein Hotel im Zentrum kostet am Wochenende oft über hundert Euro.
B: Stimmt! Ich habe im Internet eine saubere Jugendherberge gleich in der Nähe vom Bahnhof gesehen, die nur dreißig Euro pro Nacht kostet. Soll ich zwei Betten reservieren?
A: Ja, bitte reserviere sofort für uns beide! Das spart viel Geld für Essen und Eintrittskarten.
B: Was wollen wir in Salzburg für ein Programm machen? Altstadt und Schloss, ein Museum besuchen oder ins Kaffeehaus gehen?
A: Wenn wir zum Mittagessen ankommen, machen wir am Samstagnachmittag zuerst einen Spaziergang durch die historische Altstadt und fahren hinauf zur großen Festung.
B: Klasse! Und am späten Nachmittag setzen wir uns in ein traditionelles Kaffeehaus und probieren eine Melange und Apfelstrudel!
A: Am Sonntagvormittag könnten wir dann noch ein interessantes Museum besuchen, bevor wir mittags langsam zurück zum Bahnhof gehen.
B: Was müssen wir eigentlich für diese zwei Tage alles mitnehmen? Einen Stadtplan, ein Reisebuch oder eine Kamera?
A: Jeder packt nur einen leichten Rucksack ein, weil wir nicht lange bleiben. Ich kaufe einen gedruckten Stadtplan mit kleinem Reiseführer, falls wir kein Netz haben.
B: Super, dann nehme ich meine gute Kamera mit und eine Powerbank für das Handy, damit wir viele Fotos machen können!
A: Vergessen wir nicht bequeme Schuhe und eine Regenjacke für das Bergwetter!
B: Richtig! Wann treffen wir uns am Samstagmorgen genau?
A: Treffen wir uns um 7:40 Uhr am Bahnhof vor dem Bäcker, damit wir noch schnell Kaffee und Brötchen für den Zug kaufen können!
B: Abgemacht! Ich buche heute Abend die Zugtickets und die Jugendherberge und schicke dir die Bestätigung.`,
        sampleDialogueOrSpeechEn: `A: Hello! We did want to take a little weekend trip together from Saturday to Sunday in May. Where would we rather go: to Vienna or to Salzburg?
B: I was already in Vienna last Easter, yet I have never been to Salzburg! And I heard that the old town with the mountains behind it is gorgeous.
A: Salzburg sounds great, I have always wanted to see the city too! How is best to travel there: by train or by bus?
B: By bus it takes noticeably longer and there is often traffic on the highway. On Saturday morning a direct train leaves at 8 a.m.!
A: Good idea, if we book early today, we'll get affordable train tickets!
B: Where shall we stay overnight from Saturday to Sunday? At a youth hostel, a hotel in the center, or with acquaintances?
A: Unfortunately I don't know anyone there, and a hotel in the center often costs over a hundred euros on the weekend.
B: True! Online I saw a clean youth hostel right near the train station that costs only thirty euros per night. Should I reserve two beds?
A: Yes, please reserve right away for both of us! That saves a lot of money for food and admission tickets.
B: What program do we want to do in Salzburg? Old town and castle, visit a museum, or go to a coffeehouse?
A: When we arrive around lunchtime, on Saturday afternoon we'll first take a walk through the historic old town and ride up to the big fortress.
B: Great! And in the late afternoon we'll sit down in a traditional coffeehouse and try a Melange coffee and apple strudel!
A: On Sunday morning we could then still visit an interesting museum before slowly heading back to the train station at noon.
B: What all do we actually need to bring along for these two days? A city map, a travel book, or a camera?
A: Everyone packs only a light backpack because we aren't staying long. I'll buy a printed city map with a small travel guide in case we don't have signal.
B: Super, then I'll take my good camera and a power bank for my phone so we can take lots of photos!
A: Let's not forget comfortable shoes and a rain jacket for the mountain weather!
B: Right! When exactly shall we meet on Saturday morning?
A: Let's meet at 7:40 a.m. at the train station in front of the bakery so we can still quickly buy coffee and bread rolls for the train!
B: Deal! Tonight I'll book the train tickets and the youth hostel and send you the confirmation.`,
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
Den Winter mag ich sehr, besonders wenn im Dezember zum ersten Mal frischer Schnee fällt und alle Dächer weiß aussehen. Wenn es sehr kalt ist, ziehe ich mich warm an, gehe eine halbe Stunde spazieren und wärme mich danach zu Hause wieder auf. Die ruhige Stimmung an einem verschneiten Sonntagmorgen gefällt mir ganz besonders gut.

• Feste & Traditionen?:
In meiner Kultur gibt es im Winter und im Frühling viele schöne Familienfeste mit leckerem Essen und Musik. Seit ich hier lebe, lerne ich auch gerne neue Traditionen kennen und finde es spannend, wie unterschiedlich die Menschen feiern. Besonders im Dezember gefällt mir die festliche Dekoration mit den vielen bunten Lichtern auf den Straßen.

• Essen & Trinken?:
In der kalten Jahreszeit esse ich am liebsten heiße Kartoffelsuppen, gebratene Kastanien und abends frische Lebkuchen. Auf einem Wintermarkt trinke ich sehr gern einen heißen Apfelsaft mit Zimt oder einen Kinderpunsch ohne Alkohol. Zu Hause koche ich mir vor dem Schlafen oft eine große Kanne Kräutertee.

• Kleidung?:
Im Winter ist gute, warme Kleidung für mich besonders wichtig, damit man draußen nicht friert. Ich trage fast immer eine gefütterte Winterjacke, feste wasserdichte Stiefel, einen dicken Schal und warme Handschuhe. Ohne meine Wollmütze verlasse ich im Januar kaum das Haus, weil der Wind oft ziemlich kalt ist.

• ... besuche gern ...:
Im Dezember besuche ich gern die schönen Weihnachtsmärkte in der Altstadt und auf dem großen Rathausplatz. Dort treffe ich mich am späten Nachmittag mit Kursteilnehmern, schaue mir die kleinen Holzstände an und probiere süßes Gebäck. Manchmal besuche ich im Winter aber auch einfach meine Freunde zu Hause, um gemeinsam Gesellschaftsspiele zu spielen.

• Jahresende & Urlaub?:
Zwischen Weihnachten und Neujahr habe ich meistens eine Woche Urlaub und muss nicht arbeiten. Diese ruhige Zeit nutze ich gern, um auszuschlafen, meine Familie zu besuchen und viele alte Freunde anzurufen. Am letzten Abend des Jahres schauen wir gemeinsam ein kleines Feuerwerk an und machen gute Pläne für das neue Jahr.

• Mögliche Frage 1 — Mögen Sie lieber den Winter oder den Sommer?:
Beide Jahreszeiten haben für mich etwas Schönes, obwohl ich im Sommer leichter ohne viel Gepäck reisen kann. Trotzdem liebe ich am Winter die gemütlichen Abende drinnen mit Kerzen und warmen Getränken.

• Mögliche Frage 2 — Machen Sie im Winter Sport, zum Beispiel Eislaufen?:
Ja, letztes Jahr war ich zweimal mit Freunden aus meinem Kurs auf der öffentlichen Eisbahn und es war sehr lustig. Am Anfang bin ich etwas vorsichtig gefahren, aber nach zwanzig Minuten ging es schon richtig gut.

• Mögliche Frage 3 — Was kaufen Sie manchmal auf einem Weihnachtsmarkt?:
Ich kaufe dort gern kleine handgemachte Geschenke wie bunte Bienenwachskerzen oder schöne Holzfiguren für meine Familie. Oft nehme ich auch eine Tüte gebrannte Mandeln mit, weil sie so gut duften.

• Mögliche Frage 4 — Wie feiern Sie normalerweise Silvester?:
Am einunddreißigsten Dezember koche ich meistens mit vier oder fünf engen Freunden zusammen ein großes Abendessen. Um Mitternacht gehen wir kurz auf den Balkon, wünschen uns alles Gute und stoßen mit Saft oder Sekt an.

• Mögliche Frage 5 — Mögen Sie es, wenn im Winter viel Schnee liegt?:
In der Freizeit am Wochenende mag ich viel Schnee sehr, weil Parks und Bäume wie im Märchen aussehen. Nur morgens auf dem Weg zur Arbeit ist es manchmal anstrengend, wenn die Straßenbahn Verspätung hat.`,
        sampleDialogueOrSpeechEn: `• Winter & Snow?:
I really like winter, especially when fresh snow falls for the first time in December and all the roofs look white. When it is very cold, I dress warmly, go for a half-hour walk, and warm back up at home afterward. I especially like the quiet atmosphere on a snowy Sunday morning.

• Celebrations & Traditions?:
In my culture there are many lovely family celebrations with delicious food and music in winter and spring. Since living here, I also enjoy getting to know new traditions and find it exciting how differently people celebrate. Especially in December I like the festive decorations with the many colorful lights in the streets.

• Food & Drink?:
In the cold season I most like eating hot potato soups, roasted chestnuts, and fresh gingerbread in the evening. At a winter market I really enjoy drinking hot apple juice with cinnamon or non-alcoholic punch. At home I often brew myself a big pot of herbal tea before going to sleep.

• Clothing?:
In winter good, warm clothing is especially important to me so that you don't freeze outside. I almost always wear a lined winter jacket, sturdy waterproof boots, a thick scarf, and warm gloves. In January I hardly leave the house without my wool hat because the wind is often quite cold.

• ... like visiting ...:
In December I like visiting the lovely Christmas markets in the old town and on the big City Hall Square. There I meet with course participants in the late afternoon, look at the small wooden stalls, and try sweet pastries. Sometimes in winter, however, I also simply visit my friends at home to play board games together.

• Year End & Vacation?:
Between Christmas and New Year's I usually have one week of vacation and don't have to work. I like using this quiet time to sleep in, visit my family, and call many old friends. On the last evening of the year we watch a small fireworks display together and make good plans for the new year.

• Follow-Up Question 1 — Do you prefer winter or summer?:
Both seasons have something nice for me, although in summer it is easier to travel without much luggage. Still, in winter I love the cozy evenings indoors with candles and warm drinks.

• Follow-Up Question 2 — Do you do winter sports, such as ice skating?:
Yes, last year I went to the public ice rink twice with friends from my course and it was a lot of fun. At first I skated a bit cautiously, yet after twenty minutes it already went really well.

• Follow-Up Question 3 — What do you sometimes buy at a Christmas market?:
I like buying small handmade gifts there like colorful beeswax candles or nice wooden figurines for my family. Often I also take along a bag of roasted almonds because they smell so good.

• Follow-Up Question 4 — How do you normally celebrate New Year's Eve?:
On the thirty-first of December I usually cook a big dinner together with four or five close friends. At midnight we step onto the balcony briefly, wish each other all the best, and toast with juice or sparkling wine.

• Follow-Up Question 5 — Do you like it when there is a lot of snow in winter?:
In my free time on the weekend I like lots of snow very much because parks and trees look like something out of a fairy tale. Only in the morning on the way to work is it sometimes tiring when the tram is delayed.`,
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
        sampleDialogueOrSpeech: `A: Hallo! Bald ist Dezember und unsere Kursgruppe möchte zusammen einen Weihnachtsmarkt besuchen. Welcher Tag wäre dafür gut?
B: In unserem Plan stehen Freitag 17 Uhr, Samstagnachmittag oder einfach direkt nach dem Kurs. Was denkst du?
A: Nach dem Kurs um 12 Uhr mittags ist es noch ganz hell und manche Stände haben noch gar nicht geöffnet. Am Samstagnachmittag ist es leider oft extrem voll.
B: Stimmt! Freitag um 17 Uhr am späten Nachmittag ist perfekt, weil es dann schon dunkel wird und man die schönen Lichter sieht!
A: Genau, um 17 Uhr ist die Stimmung wirklich am schönsten! Auf welchen Markt wollen wir denn gehen: am Rathaus, in der Altstadt oder beim Bergdorf?
B: Das Bergdorf liegt ziemlich weit außerhalb der Stadt und die Busfahrt dauert fast eine Stunde.
A: Und der Markt in der Altstadt ist ziemlich klein für vierzehn Personen. Auf dem großen Rathausplatz haben wir genug Platz und direkt davor ist eine U-Bahn-Station!
B: Einverstanden, der Weihnachtsmarkt am Rathaus ist für unsere Gruppe ideal! Was wollen wir dort essen und trinken?
A: Zum Aufwärmen trinken wir auf jeden Fall einen heißen Orangenpunsch oder heißen Tee mit Zimt!
B: Und zum Essen gibt es dort frische Brezeln, eine heiße Kartoffelsuppe im Brot oder süßes Gebäck und Kuchen!
A: Mhm, eine warme Kartoffelsuppe klingt bei der Kälte besonders lecker, und danach teilen wir uns noch Gebäck.
B: Wollen wir außer Essen, Trinken und Schauen sonst noch etwas unternehmen?
A: Direkt neben dem Rathausplatz ist eine große Eisbahn im Freien! Hätten wir Lust, nachher noch eine Stunde Eislaufen zu gehen?
B: Oh ja, wer möchte, kann Eislaufen, und die anderen können in Ruhe kleine Geschenke wie Kerzen oder Holzsachen für ihre Familien kaufen!
A: Sehr gute Lösung, dann ist für jeden etwas dabei!
B: Was sollten wir den anderen Teilnehmern vorher schreiben, damit alle gut vorbereitet sind?
A: Ich schreibe in unsere Chatgruppe, dass sich alle sehr warm anziehen sollen – mit Mütze, Schal, Handschuhen und festen Stiefeln!
B: Ja, und sag ihnen bitte auch, dass sie ein bisschen Bargeld mitnehmen sollen, weil die kleinen Stände oft keine Bankkarte nehmen.
A: Guter Tipp, daran denke ich! Treffen wir uns dann am Freitag pünktlich um 17 Uhr direkt vor dem großen Eingangstor am Rathausplatz?
B: Abgemacht! Ich freue mich schon sehr auf den Ausflug mit dem ganzen Kurs!`,
        sampleDialogueOrSpeechEn: `A: Hello! Soon it will be December and our course group would like to visit a Christmas market together. Which day would be good for that?
B: Our plan lists Friday at 5 p.m., Saturday afternoon, or simply right after class. What do you think?
A: After class at 12 noon it is still completely bright and some stalls aren't even open yet. On Saturday afternoon it is unfortunately often extremely crowded.
B: True! Friday at 5 p.m. in the late afternoon is perfect because it is already getting dark then and you see the lovely lights!
A: Exactly, at 5 p.m. the atmosphere is truly nicest! Which market should we go to: at City Hall, in the old town, or by the mountain village?
B: The mountain village is quite far outside the city and the bus ride takes almost an hour.
A: And the market in the old town is rather small for fourteen people. On the big City Hall Square we have enough space and right in front of it is a subway station!
B: Agreed, the Christmas market at City Hall is ideal for our group! What do we want to eat and drink there?
A: To warm up we'll definitely drink a hot orange punch or hot tea with cinnamon!
B: And for food there are fresh pretzels, hot potato soup in a bread bowl, or sweet pastries and cake there!
A: Mmm, a warm potato soup sounds especially delicious in the cold, and afterward we'll share some pastries.
B: Besides eating, drinking, and browsing, do we want to do anything else?
A: Right next to City Hall Square there is a big outdoor ice rink! Would we feel like going ice skating for an hour afterward?
B: Oh yes, whoever wants can go ice skating, and the others can peacefully buy small gifts like candles or wooden items for their families!
A: Very good solution, then there is something for everyone!
B: What should we write to the other participants beforehand so everyone is well prepared?
A: I'll write in our chat group that everyone should dress very warmly—with a hat, scarf, gloves, and sturdy boots!
B: Yes, and please also tell them that they should bring a bit of cash because the small stalls often don't take bank cards.
A: Good tip, I'll remember that! Shall we meet punctually on Friday at 5 p.m. right in front of the big entrance gate on City Hall Square then?
B: Deal! I am already looking forward very much to the outing with the whole course!`,
        durationMinutes: 5,
      },
    ],
  },
];
