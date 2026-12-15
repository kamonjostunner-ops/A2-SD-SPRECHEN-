import { ExamSet } from '../types/exam';
import {
  renderAufgabe1BubblesPngDataUrl,
  renderA2PlanningGridPngDataUrl,
} from '../services/osdVisualEngine';
import { OSD_A2_EXAM_SETS_PART2 } from './a2ExamSetsPart2';

const A2_TEIL1_INSTRUCTION_DE =
  'Situation: Ihre Gesprächspartnerin/Ihr Gesprächspartner möchte Sie gerne kennenlernen. Wählen Sie 5 der 6 Themen aus und sprechen Sie darüber. Ihre Gesprächspartnerin/Ihr Gesprächspartner kann Ihnen dazu auch Fragen stellen.';

const A2_TEIL1_INSTRUCTION_EN =
  'Situation: Your conversation partner would like to get to know you. Choose 5 of the 6 topics and talk about them in connected sentences. Your conversation partner may also ask you follow-up questions.';

export const OSD_A2_EXAM_SETS_PART1: ExamSet[] = [
  // ============================================================================
  // A2 SET 1: Persönliches Kennenlernen & Ausflug Deutschkurs (Verbatim Official)
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-01',
    level: 'A2',
    title: 'A2 Satz 1: Sich vorstellen & Ausflug Deutschkurs',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Sich vorstellen (Beruf, Musik, Sprachen, Reisen, Sport, Familie) & Ausflug Deutschkurs',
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
          'Meine Muttersprache ist ..., aber ich spreche auch ein bisschen ...',
          'Ich arbeite seit drei Jahren bei ... und meine Arbeit gefällt mir sehr gut.',
          'Zweimal pro Woche gehe ich ins Fitnessstudio, weil Sport wichtig ist.',
          'Ich liebe es, neue Städte zu besichtigen.',
          'Am liebsten höre ich ..., weil sie mich nach der Arbeit entspannt.',
          'Wir verstehen uns sehr gut und verbringen gerne Zeit zusammen.',
        ],
        usefulPhrasesEn: [
          'My native language is ..., but I also speak a little ...',
          'I have been working at ... for three years and I really like my job.',
          'Twice a week I go to the gym because sports are important.',
          'I love visiting / sightseeing in new cities.',
          'I like listening to ... best because it relaxes me after work.',
          'We get along very well and enjoy spending time together.',
        ],
        images: [
          {
            id: 'a2_set1_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Beruf?',
              'Musik?',
              'Sprachen?',
              'Reisen?',
              '... mache gern ...',
              'Familie?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Beruf?:
Ich bin Elektriker. Ich arbeite bei Ford. Meine Arbeit gefällt mir sehr gut. Dort arbeite ich mit vielen Kollegen zusammen und wir helfen einander immer, wenn es ein Problem gibt. Manchmal muss ich früh aufstehen, aber der Beruf ist sehr interessant.

• Sprachen?:
Meine Muttersprache ist Türkisch. Aber ich kann auch ein bisschen Deutsch und Englisch sprechen. Ich lerne seit zwei Jahren Deutsch, weil ich mich hier besser verständigen möchte. Es macht mir Spaß, neue Sprachen zu lernen, und im Kurs übe ich jeden Tag viele Dialoge.

• ... mache gern ...:
Ich mache gern Sport. Zweimal pro Woche gehe ich ins Fitnessstudio, meistens am Dienstag und Donnerstag nach der Arbeit. Sport ist wichtig für meine Gesundheit, und am Wochenende spiele ich auch gern Fußball mit meinen Freunden im Park.

• Reisen?:
Ich reise gerne. Ich liebe es, neue Städte zu besichtigen, weil man dort viele neue Dinge kennenlernt. In meiner Freizeit besuche ich gerne interessante Orte und Sehenswürdigkeiten, und ich mache auch immer viele Fotos für meine Familie.

• Familie?:
Ich habe eine kleine Familie. Ich habe eine jüngere Schwester und wohne mit meinen Eltern zusammen in einer schönen Wohnung. Wir verstehen uns sehr gut und verbringen gerne Zeit zusammen, besonders am Sonntag beim gemeinsamen Frühstück.

• Musik?:
Ich höre gerne Musik. Am liebsten höre ich romantische und türkische Musik, wenn ich abends zu Hause bin oder mit dem Bus fahre. Musik entspannt mich nach der Arbeit, und manchmal singe ich auch leise mit.

• Mögliche Frage 1 — Wohin reisen Sie gerne?:
Ich reise gerne in die Türkei, besonders im Sommer zu meinen Verwandten. Dort ist das Wetter sehr schön warm, das Essen schmeckt fantastisch und die Menschen sind sehr nett.

• Mögliche Frage 2 — Seit wann arbeiten Sie?:
Ich arbeite schon seit drei Jahren als Elektriker bei Ford. Vorher habe ich eine dreijährige Ausbildung gemacht und viel praktische Erfahrung gesammelt.

• Mögliche Frage 3 — Sie haben eine jüngere Schwester? Wo wohnt Ihre Familie?:
Ja, ich habe eine jüngere Schwester, die noch zur Schule geht. Meine Familie wohnt ganz in meiner Nähe, etwa drei Kilometer von meiner Arbeitsstelle entfernt, weil wir alle in derselben Stadt leben.

• Mögliche Frage 4 — Sind Sie verheiratet?:
Nein, ich bin noch nicht verheiratet, aber ich habe eine nette Freundin. Wir verbringen viel Freizeit zusammen und möchten später einmal eine eigene Familie gründen.

• Mögliche Frage 5 — Haben Sie Hobbys?:
Ja, ich habe viele Hobbys für meine Freizeit. Ich höre sehr gerne Musik, mache regelmäßig Sport im Fitnessstudio und reise am liebsten in neue Städte.

• Mögliche Frage 6 — Wie oft besuchen Sie Ihre Familie?:
Da ich noch bei meinen Eltern wohne, sehe ich sie jeden Tag beim Abendessen. Meine Tante und meinen Onkel besuchen wir fast jedes Wochenende.`,
        sampleDialogueOrSpeechEn: `• Profession?:
I am an electrician. I work at Ford. I really enjoy my job. There I work together with many colleagues and we always help each other when there is a problem. Sometimes I have to get up early, but the profession is very interesting.

• Languages?:
My native language is Turkish. However, I can also speak a little German and English. I have been learning German for two years because I want to communicate better here. I enjoy learning new languages, and in the course I practice many dialogues every day.

• ... like doing ...:
I like doing sports. Twice a week I go to the gym, usually on Tuesday and Thursday after work. Sport is important for my health, and on the weekend I also like playing soccer with my friends in the park.

• Traveling?:
I like traveling. I love sightseeing in new cities because you get to know many new things there. In my free time, I like visiting interesting places and sights, and I also always take lots of photos for my family.

• Family?:
I have a small family. I have a younger sister and I live together with my parents in a nice apartment. We get along very well and enjoy spending time together, especially on Sunday during breakfast together.

• Music?:
I like listening to music. Most of all, I listen to romantic and Turkish music when I am at home in the evening or riding the bus. Music relaxes me after work, and sometimes I also sing along quietly.

• Follow-Up Question 1 — Where do you like to travel?:
I like traveling to Turkey, especially in summer to see my relatives. The weather there is very nicely warm, the food tastes fantastic, and the people are very kind.

• Follow-Up Question 2 — Since when have you been working?:
I have already been working as an electrician at Ford for three years. Before that I completed a three-year apprenticeship and gained a lot of practical experience.

• Follow-Up Question 3 — You have a younger sister? Where does your family live?:
Yes, I have a younger sister who still goes to school. My family lives very close to me, about three kilometers away from my workplace, because we all live in the same city.

• Follow-Up Question 4 — Are you married?:
No, I am not married yet, though I have a nice girlfriend. We spend a lot of free time together and would like to start our own family later on.

• Follow-Up Question 5 — Do you have hobbies?:
Yes, I have many hobbies for my free time. I really enjoy listening to music, do sports regularly at the gym, and like traveling to new cities best.

• Follow-Up Question 6 — How often do you visit your family?:
Since I still live with my parents, I see them every day at dinner. We visit my aunt and uncle almost every weekend.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen für die Teilnehmerinnen und Teilnehmer Ihres Deutschkurses einen Ausflug. Sie haben sich dazu Fragen notiert. Besprechen Sie die Fragen mit Ihrer Gesprächspartnerin/Ihrem Gesprächspartner.',
        instructionEn:
          'Situation: You and your conversation partner are planning an excursion for the participants of your German course. You have noted down questions for this. Discuss the questions with your conversation partner.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wohin? (aufs Land? / in eine Stadt? / an einen See?)',
          'Wann? (Tag / Monat / Uhrzeit)',
          'Wie reisen? (Zug / Bus / Fahrrad)',
          'Was mitnehmen? (Picknick / Musikinstrument / noch etwas?)',
        ],
        usefulPhrases: [
          'Sollen wir zusammen einen Ausflug machen?',
          'Ich denke, wir können aufs Land fahren.',
          'Was denkst du? / Hast du einen Vorschlag?',
          'Ich glaube, Samstag ist am besten. Oder?',
          'Ja, das hört sich gut an!',
          'Ich schlage vor, dass wir Orangensaft und Wasser mitnehmen.',
        ],
        usefulPhrasesEn: [
          'Should we go on an excursion together?',
          'I think we can drive/go to the countryside.',
          'What do you think? / Do you have a suggestion?',
          'I believe Saturday is best. Right?',
          'Yes, that sounds good!',
          'I suggest that we take orange juice and water with us.',
        ],
        images: [
          {
            id: 'a2_set1_aufgabe2_ausflug',
            number: 1,
            label: 'Ausflug Deutschkurs — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Ausflug Deutschkurs', [
              { question: 'Wohin?', options: ['aufs Land?', 'in eine Stadt?', 'an einen See?'] },
              { question: 'Wann?', options: ['Tag', 'Monat', 'Uhrzeit'] },
              { question: 'Wie reisen?', options: ['Zug', 'Bus', 'Fahrrad'] },
              { question: 'Was mitnehmen?', options: ['Picknick', 'Musikinstrument', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Unser Deutschkurs ist zu Ende. Sollen wir zusammen einen Ausflug machen?
B: Ja, das ist eine tolle Idee. Wohin denn?
A: Ich denke, wir können aufs Land fahren.
B: Okay, wir können aufs Land fahren. Was denkst du? Was können wir dort machen?
A: Ich finde, das ist eine gute Idee. Wir können vielleicht auf einen Bauernhof gehen und uns ein bisschen entspannen.
B: Wann hast du Zeit?
A: Ich weiß es nicht genau. Hast du einen Vorschlag? Wann hast du Zeit?
B: Ich habe immer Zeit. Aber wir wollen den Ausflug mit unserer ganzen Gruppe machen. Ich glaube, Samstag ist am besten. Oder?
A: Ja, das finde ich auch. Am Wochenende haben alle Zeit.
B: Um wie viel Uhr treffen wir uns?
A: Ich denke, 8 Uhr morgens ist eigentlich ideal.
B: Gut. Dann fahren wir zusammen los. Wie fahren wir denn? Hast du eine Idee?
A: Ich weiß es nicht. Ich habe noch keinen Plan. Vielleicht mit dem Bus?
B: Ja, das hört sich gut an. Wir fahren mit dem Bus.
A: Was nehmen wir mit?
B: Gute Frage. Vielleicht etwas zu essen für die Busfahrt. Was sollen wir mitnehmen?
A: Wir können Hamburger und Obst mitnehmen.
B: Und was nehmen wir zum Trinken mit?
A: Ich schlage vor, dass wir Orangensaft und Wasser mitnehmen.
B: Brauchen wir sonst noch etwas? Vielleicht Musik, ein Musikinstrument oder einen Fußball?
A: Ich kann leider kein Instrument spielen. Aber ich kann einen Fußball mitbringen.
B: Ja, okay. Sehr gut. Was können wir sonst noch auf dem Land machen?
A: Wir können wandern und ein bisschen Fußball spielen.
B: Super! Ich freue mich schon auf Samstag.
A: Ich auch. Bis Samstag!
B: Bis Samstag! Tschüss.`,
        sampleDialogueOrSpeechEn: `A: Our German course is coming to an end. Should we take a trip together?
B: Yes, that is a great idea. Where to, then?
A: I think we can go to the countryside.
B: Okay, we can go to the countryside. What do you think? What can we do there?
A: I think that's a good idea. Maybe we can go to a farm and relax a little bit.
B: When do you have time?
A: I don't know for sure. Do you have a suggestion? When are you free?
B: I always have time. But we want to do the trip with our whole group. I think Saturday is best. Don't you?
A: Yes, I think so too. Everyone has time on the weekend.
B: What time shall we meet?
A: I think 8 o'clock in the morning is actually ideal.
B: Good. Then we'll set off together. How are we traveling? Do you have an idea?
A: I don't know. I don't have a plan yet. Maybe by bus?
B: Yes, that sounds good. We'll go by bus.
A: What are we taking with us?
B: Good question. Maybe something to eat for the bus ride. What should we bring?
A: We can take hamburgers and fruit with us.
B: And what are we bringing to drink?
A: I suggest that we bring orange juice and water.
B: Do we need anything else? Maybe music, a musical instrument, or a soccer ball?
A: Unfortunately I can't play an instrument. But I can bring a soccer ball.
B: Yes, okay. Very good. What else can we do in the countryside?
A: We can go hiking and play a little soccer.
B: Awesome! I am already looking forward to Saturday.
A: Me too. See you Saturday!
B: See you Saturday! Bye.`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 2: Sich vorstellen & Familienfest (Verbatim User Solution)
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-02',
    level: 'A2',
    title: 'A2 Satz 2: Sich vorstellen & Familienfest',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Wohnen, Essen, Sprachen, Wochenende, Freunde & Familienfest planen',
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
          'Ich wohne seit ... in einer hellen Wohnung im Zentrum.',
          'Am liebsten esse ich ..., weil es frisch und gesund ist.',
          'Am Wochenende treffe ich oft Freunde oder gehe im Park spazieren.',
          'Seit einem Jahr besuche ich einen Deutschkurs am Abend.',
          'In meiner Freizeit koche ich gerne für meine Familie.',
          'Wir kennen uns schon lange und helfen einander immer.',
        ],
        usefulPhrasesEn: [
          'I have been living in a bright apartment in the center for ...',
          'I like eating ... best because it is fresh and healthy.',
          'On weekends I often meet friends or go for a walk in the park.',
          'For one year I have been attending a German course in the evening.',
          'In my free time I like cooking for my family.',
          'We have known each other for a long time and always help each other.',
        ],
        images: [
          {
            id: 'a2_set2_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Wohnort?',
              'Essen & Trinken?',
              'Sprachen?',
              'Wochenende?',
              '... mache gern ...',
              'Freunde?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Wohnort?:
Ich wohne seit drei Jahren in Graz. Meine Wohnung liegt in der Nähe vom Zentrum, deshalb kann ich fast jeden Tag zu Fuß einkaufen gehen. Die Gegend ist sehr ruhig und es gibt viele grüne Bäume sowie einen kleinen Park direkt vor dem Haus. Außerdem fahren dort zwei Straßenbahnlinien, sodass ich schnell überall hinkomme.

• Essen & Trinken?:
Ich koche jeden Abend frisch zu Hause, weil mir selbst gekochtes Essen besser schmeckt. Am liebsten esse ich Reis mit Gemüse, Fisch und einem bunten Salat, weil das gesund ist und viel Energie gibt. Morgens trinke ich immer eine große Tasse schwarzen Tee mit Zitrone. Süßigkeiten esse ich nur selten, höchstens am Sonntag ein Stück Kuchen.

• Sprachen?:
Meine Muttersprache ist Arabisch, aber ich spreche auch gut Englisch und lerne jetzt Deutsch auf Niveau A2. Der Unterricht in der Sprachschule macht mir viel Spaß, besonders wenn wir Partnerdialoge üben. Jeden Abend wiederhole ich zwanzig Minuten neue Wörter, weil ich bald die Prüfung bestehen möchte.

• Wochenende?:
Am Wochenende schlafe ich zuerst ein bisschen länger, weil ich unter der Woche früh aufstehen muss. Danach gehe ich auf den Wochenmarkt, putze meine Wohnung und rufe meine Familie an. Am Nachmittag koche ich oft etwas Besonderes oder besuche meine Verwandten zum Kaffee.

• ... mache gern ...:
In meiner Freizeit mache ich gern Fotos von alten Gebäuden und schönen Straßen in der Stadt. Außerdem fahre ich bei schönem Wetter oft mit dem Fahrrad am Fluss entlang, weil die Luft dort frisch ist. Wenn es regnet, bleibe ich lieber zu Hause und schaue eine Dokumentation.

• Freunde?:
Ich habe drei sehr gute Freunde aus meinem Deutschkurs, die aus verschiedenen Ländern kommen. Nach dem Unterricht gehen wir manchmal zusammen Kaffee trinken und sprechen nur auf Deutsch miteinander. Am Wochenende kochen wir abwechselnd bei jemandem zu Hause und helfen uns gegenseitig beim Lernen.

• Mögliche Frage 1 — Wie lange wohnen Sie schon dort?:
Ich wohne schon seit drei Jahren in dieser Wohnung in Graz und fühle mich dort sehr wohl. Vorher habe ich ein Jahr lang bei meinem Bruder gewohnt, bis ich eine eigene Wohnung gefunden habe.

• Mögliche Frage 2 — Wer kocht bei Ihnen zu Hause am meisten?:
Meistens koche ich selbst unter der Woche, weil ich sehr gern neue Rezepte ausprobiere. Aber am Sonntag kochen meine Schwester und ich zusammen ein großes Mittagessen für alle.

• Mögliche Frage 3 — Was machen Sie mit Ihren Freunden im Sommer?:
Im Sommer machen wir fast jedes Wochenende ein Picknick im Stadtpark oder fahren gemeinsam mit dem Zug an einen Badesee. Dort schwimmen wir, spielen Karten und bleiben bis zum Sonnenuntergang.

• Mögliche Frage 4 — Warum lernen Sie Deutsch?:
Ich lerne Deutsch, weil ich hier langfristig leben und in meinem Beruf arbeiten möchte. Außerdem möchte ich mich mit meinen Nachbarn und Kollegen ohne Probleme unterhalten können.

• Mögliche Frage 5 — Wie sieht Ihre Wohnung aus?:
Meine Wohnung ist nicht sehr groß, aber sie ist sehr hell und hat zwei Zimmer, eine Küche und einen kleinen Balkon. Auf dem Balkon stehen viele bunte Blumen und Kräuter.`,
        sampleDialogueOrSpeechEn: `• Place of residence?:
I have been living in Graz for three years. My apartment is near the center, so I can walk to go shopping almost every day. The neighborhood is very quiet and there are many green trees as well as a small park right in front of the building. Furthermore, two tram lines run there so I can get everywhere quickly.

• Food & Drink?:
I cook fresh at home every evening because homemade food tastes better to me. Most of all I like eating rice with vegetables, fish, and a colorful salad because that is healthy and gives plenty of energy. In the morning I always drink a large cup of black tea with lemon. I eat sweets only rarely, at most a slice of cake on Sunday.

• Languages?:
My native language is Arabic, but I also speak good English and am now learning German at level A2. I really enjoy the classes at the language school, especially when we practice partner dialogues. Every evening I review new words for twenty minutes because I want to pass the exam soon.

• Weekend?:
On the weekend I first sleep a little longer because during the week I have to get up early. Afterward I go to the weekly market, clean my apartment, and call my family. In the afternoon I often cook something special or visit my relatives for coffee.

• ... like doing ...:
In my free time I like taking photos of old buildings and lovely streets in the city. In addition, when the weather is nice, I often ride my bicycle along the river because the air is fresh there. When it rains, I prefer staying at home and watching a documentary.

• Friends?:
I have three very good friends from my German course who come from different countries. After class we sometimes go for coffee together and only speak German with each other. On the weekend we take turns cooking at someone's place and help each other study.

• Follow-Up Question 1 — How long have you been living there?:
I have already been living in this apartment in Graz for three years and feel very comfortable there. Before that I lived with my brother for one year until I found my own apartment.

• Follow-Up Question 2 — Who cooks the most at your home?:
Mostly I cook myself during the week because I really enjoy trying new recipes. However, on Sunday my sister and I cook a big lunch together for everyone.

• Follow-Up Question 3 — What do you do with your friends in summer?:
In summer we almost every weekend have a picnic in the city park or take the train together to a swimming lake. There we swim, play cards, and stay until sunset.

• Follow-Up Question 4 — Why are you learning German?:
I am learning German because I want to live here long-term and work in my profession. In addition, I would like to be able to talk with my neighbors and colleagues without any problems.

• Follow-Up Question 5 — What does your apartment look like?:
My apartment is not very big, but it is very bright and has two rooms, a kitchen, and a small balcony. On the balcony there are many colorful flowers and herbs.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Ihr Deutschkurs ist bald zu Ende. Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten ein Familienfest für die Teilnehmerinnen und Teilnehmer sowie ihre Familien organisieren. Besprechen Sie die Fragen in der Tabelle.',
        instructionEn:
          'Situation: Your German course is ending soon. You and your conversation partner want to organize a family celebration for the participants and their families. Discuss the questions in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Tag / am Vormittag / am Nachmittag)',
          'Wo? (im Haus / im Park / auf einem Spielplatz)',
          'Speisen / Getränke? (kaltes Buffet / warme Speisen / Getränke)',
          'Was mitnehmen? (Musik / Spiele / Spielzeug für die Kinder / ?)',
        ],
        usefulPhrases: [
          'Wir möchten ein Fest für die Familien organisieren. Was meinst du?',
          'Ich würde lieber am Nachmittag feiern, dann haben alle Zeit.',
          'Wenn das Wetter schlecht ist, können wir im Haus feiern.',
          'Wir können ein kaltes Buffet und warme Speisen vorbereiten.',
          'Ich kann meine Musikbox mitbringen.',
          'Dann können die Kinder spielen und die Erwachsenen sich unterhalten.',
        ],
        usefulPhrasesEn: [
          'We would like to organize a party for the families. What do you think?',
          'I would prefer to celebrate in the afternoon; then everyone has time.',
          'If the weather is bad, we can celebrate indoors.',
          'We can prepare a cold buffet and warm dishes.',
          'I can bring my music speaker.',
          'Then the children can play and the adults can chat.',
        ],
        images: [
          {
            id: 'a2_set2_aufgabe2_familienfest',
            number: 1,
            label: 'Familienfest — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Familienfest', [
              { question: 'Wann?', options: ['Tag', 'am Vormittag', 'am Nachmittag'] },
              { question: 'Wo?', options: ['im Haus', 'im Park', 'auf einem Spielplatz'] },
              { question: 'Speisen / Getränke?', options: ['kaltes Buffet', 'warme Speisen', 'Getränke'] },
              { question: 'Was mitnehmen?', options: ['Musik', 'Spiele / Spielzeug für die Kinder', '?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Unser Deutschkurs ist bald zu Ende. Wir möchten ein Fest für die Familien unserer Kolleginnen und Kollegen organisieren. Was meinst du?
B: Ja, das finde ich eine gute Idee. Wann sollen wir das Fest machen?
A: Ich denke, am Samstag wäre es am besten. Am Vormittag oder am Nachmittag?
B: Ich würde lieber am Nachmittag feiern. Dann haben die meisten Leute Zeit. Was denkst du?
A: Ja, das passt gut. Dann machen wir das Fest am Samstag am Nachmittag.
B: Und wo wollen wir das Fest machen? Bei jemandem zu Hause oder lieber im Park?
A: Ich finde, der Park ist eine gute Idee. Dort haben die Kinder viel Platz zum Spielen.
B: Ja, das gefällt mir. Wenn das Wetter schlecht ist, können wir das Fest vielleicht im Haus machen.
A: Genau. Was sollen wir zum Essen und Trinken vorbereiten?
B: Wir können ein kaltes Buffet machen. Zum Beispiel Salat, Käse, Brot und Obst.
A: Gute Idee! Aber ich denke, warme Speisen sind auch schön. Wir können vielleicht Würstchen und Gemüse machen.
B: Ja, das klingt gut. Und natürlich brauchen wir auch Getränke.
A: Wir nehmen Wasser, Saft und vielleicht Cola mit. Das ist genug, oder?
B: Ja, ich denke schon. Was sollen wir noch mitnehmen?
A: Wir brauchen Musik. Ich kann meine Musikbox mitbringen.
B: Super! Für die Kinder brauchen wir auch Spiele und Spielzeug. Was können wir mitnehmen?
A: Wir können einen Ball, ein paar Spiele und Spielzeug für die kleinen Kinder mitbringen.
B: Das ist eine gute Idee. Dann können die Kinder zusammen spielen und die Erwachsenen können sich unterhalten.
A: Genau. Dann haben wir alles geplant. Samstag am Nachmittag im Park, Essen, Getränke, Musik und Spiele für die Kinder.
B: Super! Ich freue mich schon auf unser Familienfest.
A: Ich mich auch. Das wird bestimmt ein schöner Tag!
B: Ja, bestimmt. Bis Samstag!`,
        sampleDialogueOrSpeechEn: `A: Our German course will soon be over. We would like to organize a celebration for the families of our colleagues/classmates. What do you think?
B: Yes, I think that is a good idea. When should we hold the celebration?
A: I think Saturday would be best. In the morning or in the afternoon?
B: I would prefer to celebrate in the afternoon. Then most people have time. What do you think?
A: Yes, that works well. Then we'll have the celebration on Saturday afternoon.
B: And where do we want to hold the celebration? At someone's home or rather in the park?
A: I think the park is a good idea. There the children have plenty of space to play.
B: Yes, I like that. If the weather is bad, maybe we can have the party inside the house.
A: Exactly. What should we prepare to eat and drink?
B: We can make a cold buffet. For example, salad, cheese, bread, and fruit.
A: Good idea! But I think warm dishes are also nice. Maybe we can make sausages and vegetables.
B: Yes, that sounds good. And of course we also need drinks.
A: We'll bring water, juice, and maybe cola. That's enough, right?
B: Yes, I think so. What else should we bring?
A: We need music. I can bring my portable speaker.
B: Great! For the children we also need games and toys. What can we bring?
A: We can bring a ball, a few games, and toys for the small children.
B: That is a good idea. Then the children can play together and the adults can chat.
A: Exactly. Then we have planned everything: Saturday afternoon in the park, food, drinks, music, and games for the children.
B: Awesome! I am already looking forward to our family celebration.
A: Me too. It will definitely be a lovely day!
B: Yes, definitely. See you Saturday!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 3: Abschiedsparty im Deutschkurs
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-03',
    level: 'A2',
    title: 'A2 Satz 3: Sich vorstellen & Abschiedsparty',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Heimatland, Alltag, Arbeit, Einkaufen, Zukunft & Abschiedsparty planen',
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
          'Ich komme ursprünglich aus ..., einer lebendigen Stadt im Süden.',
          'Mein Alltag beginnt meistens schon um halb sieben Uhr morgens.',
          'Zurzeit arbeite ich als ... und besuche nebenbei einen Kurs.',
          'Am liebsten kaufe ich frische Lebensmittel auf dem Wochenmarkt.',
          'Nächstes Jahr möchte ich meine B1-Prüfung bestehen.',
          'Das ist mir wichtig, weil ich mich beruflich weiterentwickeln will.',
        ],
        usefulPhrasesEn: [
          'I originally come from ..., a lively city in the south.',
          'My daily routine usually starts as early as 6:30 in the morning.',
          'Currently I work as ... and attend a course on the side.',
          'I prefer buying fresh groceries at the weekly farmers market.',
          'Next year I would like to pass my B1 exam.',
          'That is important to me because I want to grow professionally.',
        ],
        images: [
          {
            id: 'a2_set3_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Heimatland?',
              'Alltag?',
              'Hobbys?',
              'Arbeit / Studium?',
              '... kaufe gern ...',
              'Zukunft?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Heimatland?:
Ich komme aus Marokko, genauer gesagt aus Casablanca. Die Stadt liegt direkt am Meer und hat das ganze Jahr über viele Sonnenstunden sowie schöne Strände. Meine Eltern und meine Geschwister leben noch dort, deshalb telefonieren oder schreiben wir uns fast jeden Tag. Im Sommer besuche ich meine Familie für zwei Wochen, weil ich sie sehr vermisse.

• Alltag?:
Mein Alltag ist ziemlich voll, aber sehr gut organisiert. Morgens stehe ich um sechs Uhr auf, frühstücke schnell und fahre dann mit der U-Bahn zur Arbeit. Am Nachmittag lerne ich nach der Schicht eine Stunde lang Deutsch, damit ich immer besser spreche. Abends koche ich gerne etwas Warmes und entspanne mich bei einer Tasse Minztee.

• Hobbys?:
In meiner Freizeit habe ich mehrere Hobbys, die mir viel Freude machen. Zweimal pro Woche gehe ich abends ins Schwimmbad, weil Schwimmen gut für den Rücken ist. Außerdem backe ich am Wochenende gern süße Kekse oder treffe meine Freundinnen zu einem langen Spaziergang im Park.

• Arbeit / Studium?:
Ich arbeite als Krankenpflegerin in einer großen Klinik im Stadtzentrum. Der Beruf ist manchmal körperlich anstrengend, aber ich helfe sehr gerne anderen Menschen. Alle Ärztinnen und Kollegen im Team sind sehr freundlich und wir unterstützen uns gegenseitig bei der Arbeit.

• ... kaufe gern ...:
Ich kaufe gern frisches Obst, Gemüse und Gewürze auf dem großen Wochenmarkt ein, weil dort alles frisch und günstig ist. Außerdem kaufe ich manchmal zweisprachige Bücher auf Deutsch, weil ich dadurch viele neue Wörter lerne und mein Lesen schnell verbessere.

• Zukunft?:
In der Zukunft möchte ich bald das Zertifikat B1 bestehen, weil ich das für meinen weiteren Weg brauche. Danach will ich eine berufliche Weiterbildung im Krankenhaus beginnen und noch mehr praktische Erfahrung sammeln. Später möchte ich vielleicht in einer Kinderstation arbeiten.

• Mögliche Frage 1 — Was vermissen Sie aus Ihrem Heimatland?:
Am meisten vermisse ich das traditionelle Essen meiner Mutter und die langen gemeinsamen Abende mit meinen Verwandten. Auch das sonnige Wetter im Winter fehlt mir hier manchmal.

• Mögliche Frage 2 — Wie lange dauert Ihr Weg zur Arbeit?:
Mit der U-Bahn brauche ich morgens ungefähr zwanzig Minuten direkt bis zur Klinik. Wenn das Wetter schön ist, fahre ich die Strecke manchmal auch mit dem Fahrrad.

• Mögliche Frage 3 — Was für Bücher lesen Sie am liebsten?:
Ich lese am liebsten kurze Geschichten über den Alltag und einfache Romane für Deutschlernende. Wenn ich ein spannendes Buch finde, lese ich oft bis spät in die Nacht.

• Mögliche Frage 4 — Warum haben Sie diesen Beruf gewählt?:
Ich habe diesen Beruf gewählt, weil ich schon als Kind gern anderen Menschen geholfen habe. Es ist ein sehr schönes Gefühl, wenn es den Patientinnen und Patienten wieder besser geht.

• Mögliche Frage 5 — Wie oft lernen Sie Deutsch pro Woche?:
Ich besuche dreimal pro Woche einen Abendkurs und lerne am Wochenende noch etwa zwei Stunden allein zu Hause. So vergesse ich die neuen Grammatikregeln nicht.`,
        sampleDialogueOrSpeechEn: `• Home Country?:
I come from Morocco, more precisely from Casablanca. The city lies right by the sea and has many hours of sunshine all year round as well as lovely beaches. My parents and siblings still live there, so we call or text each other almost every day. In summer I visit my family for two weeks because I miss them very much.

• Daily Routine?:
My daily routine is quite busy, yet very well organized. In the morning I get up at six o'clock, have a quick breakfast, and then take the subway to work. In the afternoon after my shift I study German for an hour so that I speak better and better. In the evening I like cooking something warm and relaxing with a cup of mint tea.

• Hobbies?:
In my free time I have several hobbies that bring me a lot of joy. Twice a week I go to the swimming pool in the evening because swimming is good for the back. In addition, on weekends I like baking sweet cookies or meeting my female friends for a long walk in the park.

• Work / Studies?:
I work as a nurse in a large clinic in the city center. The profession is sometimes physically exhausting, but I really enjoy helping other people. All the doctors and colleagues on the team are very friendly and we support each other at work.

• ... like buying ...:
I like buying fresh fruit, vegetables, and spices at the large weekly market because everything there is fresh and affordable. In addition, I sometimes buy bilingual books in German because through them I learn many new words and quickly improve my reading.

• Future?:
In the future I would like to pass the B1 certificate soon because I need it for my next steps. After that I want to begin professional continuing training at the hospital and gain even more practical experience. Later I would maybe like to work in a pediatric ward.

• Follow-Up Question 1 — What do you miss from your home country?:
Most of all I miss my mother's traditional cooking and the long evenings together with my relatives. I also sometimes miss the sunny weather in winter here.

• Follow-Up Question 2 — How long is your commute to work?:
By subway it takes me about twenty minutes in the morning straight to the clinic. When the weather is nice, I sometimes ride the route by bicycle as well.

• Follow-Up Question 3 — What kind of books do you like reading most?:
I most like reading short stories about everyday life and easy novels for German learners. When I find an exciting book, I often read until late at night.

• Follow-Up Question 4 — Why did you choose this profession?:
I chose this profession because even as a child I liked helping other people. It is a very nice feeling when the patients get better again.

• Follow-Up Question 5 — How often do you study German per week?:
I attend an evening course three times a week and study on the weekend for another two hours alone at home. That way I don't forget the new grammar rules.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten am Ende Ihres Kurses eine kleine Abschiedsparty organisieren. Besprechen Sie gemeinsam die Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to organize a small farewell party at the end of your course. Discuss the points in the table together.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Freitagabend / Samstagmittag / Sonntag)',
          'Wo? (im Kursraum / im Café / bei mir zu Hause)',
          'Essen & Trinken? (Pizza bestellen / Kuchen backen / Getränke)',
          'Programm / Musik? (Musik hören / Fotos zeigen / noch etwas?)',
        ],
        usefulPhrases: [
          'Wollen wir am Freitagabend nach der Prüfung feiern?',
          'Im Café ist es bequem, aber im Kursraum zahlen wir keine Miete.',
          'Was hältst du davon, wenn jeder etwas Kleines mitbringt?',
          'Ich schlage vor, dass wir eine Playlist mit Liedern aus allen Ländern machen.',
          'Können wir auch ein kleines Geschenk für unsere Lehrerin kaufen?',
          'Einverstanden! Ich kümmere mich um die Getränke und du um die Musik.',
        ],
        usefulPhrasesEn: [
          'Shall we celebrate on Friday evening after the exam?',
          'It is comfortable in a café, but in the classroom we pay no rent.',
          'What do you think if everyone brings something small?',
          'I suggest that we make a playlist with songs from all countries.',
          'Can we also buy a small gift for our teacher?',
          'Agreed! I will take care of the drinks and you take care of the music.',
        ],
        images: [
          {
            id: 'a2_set3_aufgabe2_party',
            number: 1,
            label: 'Abschiedsparty im Deutschkurs — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Abschiedsparty im Deutschkurs', [
              { question: 'Wann?', options: ['Freitagabend', 'Samstagmittag', 'Sonntag'] },
              { question: 'Wo?', options: ['im Kursraum', 'im Café', 'zu Hause'] },
              { question: 'Essen & Trinken?', options: ['Pizza bestellen', 'Kuchen backen', 'Getränke'] },
              { question: 'Programm?', options: ['Musik hören', 'Fotos zeigen', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Bald ist unser Deutschkurs fertig und alle haben hart gearbeitet. Sollen wir eine Abschiedsparty für unsere Gruppe organisieren?
B: Ja, das ist eine super Idee! Wann passt es allen am besten? Vielleicht am Freitagabend direkt nach dem Unterricht?
A: Am Freitagabend arbeiten einige Leute noch bis spät und sind müde. Was denkst du über Samstagmittag oder Sonntag?
B: Am Sonntag haben viele Familienzeit. Ich finde Samstagmittag um 14 Uhr viel besser, weil dann niemand Stress hat.
A: Gut, dann nehmen wir Samstag um 14 Uhr! Und wo wollen wir feiern? Im Kursraum, im Café oder bei mir zu Hause?
B: Bei dir zu Hause wird es für zwanzig Personen leider zu eng, und im Café kostet alles ziemlich viel Geld.
A: Das stimmt. Ich schlage vor, dass wir unsere Lehrerin fragen, ob wir den großen Kursraum benutzen dürfen.
B: Perfekt, im Kursraum haben wir genug Tische, Stühle und zahlen keine Miete! Was machen wir mit Essen und Trinken?
A: Wollen wir einfach ein paar große Pizzen bestellen oder lieber selbst kochen?
B: Pizzen bestellen ist praktisch, und ich kann zu Hause einen großen Schokoladenkuchen backen. Vielleicht bringt jeder noch eine Kleinigkeit aus seinem Land mit?
A: Toll! Und wer kümmert sich um die Getränke?
B: Ich kann Mineralwasser, Apfelsaft und Cola besorgen. Kannst du Plastikteller und Servietten mitbringen?
A: Na klar, das mache ich gern! Brauchen wir auch ein besonderes Programm oder Musik?
B: Ja, auf jeden Fall! Ich bringe meine Musikbox mit, dann können wir internationale Lieder aus unseren Ländern hören.
A: Super! Und was meinst du: Sollen wir auch die Fotos von unserem letzten Kursausflug auf dem Bildschirm zeigen?
B: Das wird bestimmt richtig lustig! Außerdem können wir noch ein paar Spiele spielen oder ein kurzes Quiz machen.
A: Gute Idee! Und wollen wir noch etwas Besonderes für unsere Lehrerin besorgen, zum Beispiel Blumen oder eine Karte?
B: Ja, unbedingt! Wir kaufen zusammen einen schönen Blumenstrauß und alle unterschreiben eine große Dankeskarte.
A: Wunderbar, dann haben wir an alles gedacht! Ich schreibe heute Abend in unsere Chatgruppe und sage allen Bescheid.
B: Alles klar, danke dir! Bis Samstag um 14 Uhr im Kursraum. Tschüss!`,
        sampleDialogueOrSpeechEn: `A: Hello! Soon our German course will be finished and everyone has worked hard. Should we organize a farewell party for our group?
B: Yes, that is a great idea! When does it suit everyone best? Maybe on Friday evening right after class?
A: On Friday evening some people still work until late and are tired. What do you think about Saturday noon or Sunday?
B: On Sunday many have family time. I think Saturday noon at 2 p.m. is much better because then nobody is stressed.
A: Good, then let's pick Saturday at 2 p.m.! And where do we want to celebrate? In the classroom, in a café, or at my home?
B: At your home it unfortunately gets too crowded for twenty people, and in a café everything costs quite a lot of money.
A: That's true. I suggest that we ask our teacher if we may use the large classroom.
B: Perfect, in the classroom we have enough tables and chairs and pay no rent! What shall we do about food and drinks?
A: Should we simply order a few large pizzas or rather cook ourselves?
B: Ordering pizzas is practical, and I can bake a big chocolate cake at home. Maybe everyone can also bring a small dish from their country?
A: Great! And who will take care of the drinks?
B: I can get mineral water, apple juice, and cola. Can you bring paper plates and napkins?
A: Of course, I'll gladly do that! Do we also need a special program or music?
B: Yes, definitely! I'll bring my music speaker, then we can listen to international songs from our countries.
A: Awesome! And what do you think: should we also show the photos from our last course excursion on the screen?
B: That will surely be really fun! Furthermore, we can play a few games or do a short quiz.
A: Good idea! And should we get something else special for our teacher, for example flowers or a card?
B: Yes, absolutely! Together we'll buy a lovely bouquet of flowers and everyone will sign a big thank-you card.
A: Wonderful, then we have thought of everything! I'll write in our group chat tonight and let everyone know.
B: Alright, thank you! See you Saturday at 2 p.m. in the classroom. Bye!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 4: Internationaler Kochabend
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-04',
    level: 'A2',
    title: 'A2 Satz 4: Sich vorstellen & Kochabend planen',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Kochen, Wohnen, Lesen, Urlaub, Familie & Internationaler Kochabend',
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
          'Ich wohne zusammen mit meinem Bruder in einer Dreizimmerwohnung.',
          'Am Wochenende koche ich gerne typische Gerichte aus meiner Heimat.',
          'Wenn ich Zeit habe, lese ich Nachrichten und Artikel auf Deutsch.',
          'Im letzten Urlaub bin ich ans Meer gefahren und habe mich ausgeruht.',
          'Mein Lieblingsessen ist ..., weil es sehr aromatisch schmeckt.',
          'Für mich ist gemeinsames Essen mit der Familie besonders schön.',
        ],
        usefulPhrasesEn: [
          'I live together with my brother in a three-room apartment.',
          'On weekends I enjoy cooking traditional dishes from my homeland.',
          'When I have time, I read news and articles in German.',
          'On my last vacation I went to the sea and rested.',
          'My favorite food is ... because it tastes very aromatic.',
          'For me, eating together with family is especially nice.',
        ],
        images: [
          {
            id: 'a2_set4_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Familie?',
              'Kochen & Essen?',
              'Sprachen?',
              'Wohnen?',
              '... lese gern ...',
              'Urlaub?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Familie?:
Meine Eltern und meine zwei jüngeren Brüder wohnen ganz in meiner Nähe. Jeden Sonntag mittag essen wir zusammen bei meinen Eltern und erzählen uns, was in der Woche passiert ist. Wir helfen einander immer, wenn jemand ein Problem hat, und feiern alle Geburtstage zusammen.

• Kochen & Essen?:
Ich koche sehr gerne, besonders wenn Freunde oder Verwandte zu Besuch kommen. Am liebsten bereite ich eine warme Linsensuppe, gegrilltes Gemüse und frisches Fladenbrot zu, weil das gesund und aromatisch schmeckt. Fast Food esse ich nur ganz selten, wenn ich einmal überhaupt keine Zeit habe.

• Sprachen?:
Meine Muttersprache ist Persisch, aber ich spreche auch ein bisschen Englisch und lerne jetzt intensiv Deutsch. Seit einem Jahr besuche ich am Abend einen Sprachkurs, weil ich mich im Alltag noch sicherer ausdrücken möchte. Wenn ich neue Wörter höre, schreibe ich sie sofort auf.

• Wohnen?:
Ich wohne seit vier Jahren mit meinem Bruder zusammen in einer gemütlichen Wohnung im zweiten Stock. Sie hat zwei Schlafzimmer, ein helles Wohnzimmer, eine große Küche und einen kleinen Balkon. Vom Balkon aus sehe ich direkt auf einen grünen Park mit vielen Bäumen.

• ... lese gern ...:
Ich lese gern verschiedene Rezepte, internationale Kochbücher und kurze Zeitungsartikel auf Deutsch. Abends vor dem Schlafen lese ich immer fünfzehn bis zwanzig Minuten lang, weil ich mich dabei sehr gut entspannen kann. Manchmal leihe ich mir auch Zeitschriften aus der Bibliothek aus.

• Urlaub?:
Letzten Sommer habe ich zwei Wochen Urlaub in Italien gemacht und bin mit dem Zug von Stadt zu Stadt gereist. Das Essen dort war fantastisch und ich habe viele alte Gebäude, Museen und Kirchen besichtigt. Nächstes Jahr möchte ich im Urlaub gerne ans Meer fahren und mich einfach erholen.

• Mögliche Frage 1 — Welches Zimmer gefällt Ihnen in Ihrer Wohnung am besten?:
Am besten gefällt mir unsere Küche, weil sie sehr hell ist und ein großes Fenster zum Garten hat. Außerdem stehen dort ein großer Holztisch und bequeme Stühle, wo wir oft stundenlang zusammen sitzen und Tee trinken.

• Mögliche Frage 2 — Können Sie ein typisches Gericht aus Ihrem Land nennen?:
Ja, zum Beispiel ein traditionelles Reisgericht mit Kräutern, Safran und zartem Gemüse. Das kocht man bei uns besonders gerne am Wochenende oder wenn Gäste eingeladen sind.

• Mögliche Frage 3 — Wohin möchten Sie im nächsten Urlaub reisen?:
Nächstes Jahr möchte ich gerne für fünf Tage nach Wien fahren und dort berühmte Museen und Kaffeehäuser besuchen. Wenn das Geld reicht, fahre ich danach noch weiter nach Salzburg.

• Mögliche Frage 4 — Wer kocht bei Ihnen in der Wohnung meistens?:
Mein Bruder und ich teilen uns die Arbeit sehr fair. Unter der Woche kocht derjenige, der früher nach Hause kommt, und am Wochenende stehen wir meistens zusammen in der Küche.

• Mögliche Frage 5 — Wie verbessern Sie Ihr Deutsch außerhalb des Kurses?:
Ich schaue deutsche Kochsendungen im Fernsehen und höre morgens im Bus deutsche Nachrichten. Außerdem versuche ich beim Einkaufen auf dem Markt immer mit den Verkäufern zu sprechen.`,
        sampleDialogueOrSpeechEn: `• Family?:
My parents and my two younger brothers live very close to me. Every Sunday at noon we eat together at my parents' place and tell each other what happened during the week. We always help one another whenever someone has a problem and celebrate all birthdays together.

• Cooking & Food?:
I really like cooking, especially when friends or relatives come to visit. Most of all I prepare warm lentil soup, grilled vegetables, and fresh flatbread because that tastes healthy and aromatic. I eat fast food only very rarely when I have no time at all.

• Languages?:
My native language is Persian, but I also speak a bit of English and am now learning German intensively. For one year I have been attending an evening language course because I want to express myself even more confidently in daily life. Whenever I hear new words, I write them down immediately.

• Housing?:
I have been living together with my brother for four years in a cozy apartment on the second floor. It has two bedrooms, a bright living room, a large kitchen, and a small balcony. From the balcony I look directly onto a green park with many trees.

• ... like reading ...:
I like reading different recipes, international cookbooks, and short newspaper articles in German. In the evening before sleeping, I always read for fifteen to twenty minutes because I can relax very well doing that. Sometimes I also borrow magazines from the library.

• Vacation?:
Last summer I took two weeks of vacation in Italy and traveled by train from city to city. The food there was fantastic and I visited many old buildings, museums, and churches. Next year I would like to travel to the sea on vacation and simply rest.

• Follow-Up Question 1 — Which room do you like best in your apartment?:
I like our kitchen best because it is very bright and has a large window facing the garden. In addition, there is a large wooden table and comfortable chairs where we often sit together for hours and drink tea.

• Follow-Up Question 2 — Can you name a typical dish from your country?:
Yes, for example a traditional rice dish with herbs, saffron, and tender vegetables. In our country people especially enjoy cooking that on weekends or when guests are invited.

• Follow-Up Question 3 — Where would you like to travel on your next vacation?:
Next year I would like to go to Vienna for five days and visit famous museums and coffeehouses there. If the budget allows, I'll travel onward to Salzburg afterward.

• Follow-Up Question 4 — Who usually cooks in your apartment?:
My brother and I share the work very fairly. During the week whoever gets home earlier cooks, and on the weekend we usually stand in the kitchen together.

• Follow-Up Question 5 — How do you improve your German outside class?:
I watch German cooking shows on TV and listen to German news on the bus in the morning. Also, when shopping at the market I always try to speak with the vendors.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten mit Freundinnen und Freunden einen internationalen Kochabend machen. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner want to host an international cooking evening with friends. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Samstagabend / Sonntagmittag / Freitag)',
          'Wo kochen? (bei mir / bei dir / in der Schulküche)',
          'Welche Gerichte? (Suppe / Salat / Hauptgericht & Dessert)',
          'Was noch besorgen? (Zutaten / Getränke / ?)',
        ],
        usefulPhrases: [
          'Hättest du Lust, nächsten Samstag zusammen zu kochen?',
          'Meine Küche ist groß genug für fünf Personen.',
          'Wir könnten ein Menü mit Vorspeise, Hauptgericht und Dessert machen.',
          'Isst jemand aus der Gruppe vegetarisch?',
          'Wir treffen uns eine Stunde vorher und gehen gemeinsam einkaufen.',
          'Das klingt nach einem tollen Abend!',
        ],
        usefulPhrasesEn: [
          'Would you like to cook together next Saturday?',
          'My kitchen is big enough for five people.',
          'We could make a menu with starter, main dish, and dessert.',
          'Does anyone in the group eat vegetarian?',
          'We can meet one hour earlier and go grocery shopping together.',
          'That sounds like a wonderful evening!',
        ],
        images: [
          {
            id: 'a2_set4_aufgabe2_kochabend',
            number: 1,
            label: 'Internationaler Kochabend — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Internationaler Kochabend', [
              { question: 'Wann?', options: ['Freitagabend', 'Samstagabend', 'Sonntagmittag'] },
              { question: 'Wo kochen?', options: ['bei mir zu Hause', 'bei dir', 'Schulküche'] },
              { question: 'Welche Gerichte?', options: ['Suppe & Salat', 'Hauptgericht', 'Dessert'] },
              { question: 'Was besorgen?', options: ['frisches Gemüse', 'Getränke', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir haben doch gesagt, dass wir mit unseren Freunden einen internationalen Kochabend machen wollen. Wann hast du Zeit?
B: Ich könnte am Freitagabend, am Samstagabend oder am Sonntagmittag. Was wäre für dich und unsere Freunde am besten?
A: Am Freitagabend sind viele nach der Arbeit zu müde, und am Sonntagabend müssen alle früh schlafen. Samstagabend um 18 Uhr passt allen viel besser!
B: Stimmt! Dann nehmen wir Samstag um 18 Uhr. Wo sollen wir kochen: bei mir, bei dir oder in der Schulküche?
A: Die Schulküche ist am Wochenende leider geschlossen, und bei dir ist die Küche sehr klein für fünf Personen.
B: Ja, das stimmt. Wenn es für dich okay ist, können wir gern bei dir zu Hause kochen.
A: Sehr gern! Meine Küche hat einen großen Esstisch und zwei Backöfen. Welche Gerichte wollen wir als Vorspeise und Hauptgericht kochen?
B: Ich schlage vor, dass wir zuerst eine warme Gemüsesuppe mit frischen Kräutern machen. Dazu einen bunten Salat mit Olivenöl und Zitrone!
A: Super Idee! Als Hauptgericht kann ich Reis mit Hähnchen und einer milden Soße kochen. Aber wir brauchen auch etwas Vegetarisches für Lena.
B: Kein Problem! Wir können für Lena extra Gemüse und Kichererbsen braten, das schmeckt jedem sehr gut.
A: Und was machen wir als Dessert? Vielleicht einen Kuchen oder etwas Leichtes?
B: Nach so viel Essen passt ein frischer Obstsalat mit Vanilleeis am besten!
A: Lecker! Was müssen wir vorher noch alles besorgen?
B: Wir brauchen frisches Gemüse, Reis, Gewürze, Obst und Eis. Gehen wir am Samstagvormittag zusammen auf den Markt?
A: Ja, auf dem Markt sind Tomaten, Paprika und Kräuter viel frischer als im Supermarkt. Wer kauft die Getränke?
B: Ich besorge Mineralwasser, Apfelsaft, Cola und Pfefferminztee für nach dem Essen.
A: Brauchen wir sonst noch etwas für den Tisch? Ich habe noch bunte Servietten, Kerzen und genügend große Teller zu Hause.
B: Vielleicht eine gute Musik-Playlist, damit die Stimmung beim Kochen schön gemütlich ist!
A: Gute Idee, darum kümmere ich mich! Dann treffen wir uns am Samstag um 10 Uhr vor dem Markt zum Einkaufen.
B: Abgemacht! Ich freue mich schon sehr auf unseren Kochabend. Bis Samstag!`,
        sampleDialogueOrSpeechEn: `A: Hello! We did say that we wanted to host an international cooking evening with our friends. When do you have time?
B: I could do Friday evening, Saturday evening, or Sunday noon. What would be best for you and our friends?
A: On Friday evening many people are too tired after work, and on Sunday evening everyone has to sleep early. Saturday evening at 6 p.m. suits everyone much better!
B: True! Then let's choose Saturday at 6 p.m. Where should we cook: at my place, at your place, or in the school kitchen?
A: Unfortunately the school kitchen is closed on weekends, and at your place the kitchen is very small for five people.
B: Yes, that's true. If it is okay with you, we can gladly cook at your place.
A: With pleasure! My kitchen has a large dining table and two ovens. Which dishes do we want to cook as starter and main course?
B: I suggest that we first make a warm vegetable soup with fresh herbs. Alongside it, a colorful salad with olive oil and lemon!
A: Great idea! As a main dish I can cook rice with chicken and a mild sauce. But we also need something vegetarian for Lena.
B: No problem! We can fry extra vegetables and chickpeas for Lena; everyone enjoys that very much.
A: And what shall we make for dessert? Maybe a cake or something light?
B: After so much food, a fresh fruit salad with vanilla ice cream fits best!
A: Delicious! What else do we still need to get beforehand?
B: We need fresh vegetables, rice, spices, fruit, and ice cream. Shall we go to the market together on Saturday morning?
A: Yes, at the market tomatoes, peppers, and herbs are much fresher than in the supermarket. Who will buy the drinks?
B: I will get mineral water, apple juice, cola, and peppermint tea for after the meal.
A: Do we need anything else for the table? I still have colorful napkins, candles, and enough large plates at home.
B: Maybe a good music playlist so the atmosphere while cooking is nice and cozy!
A: Good idea, I'll take care of that! Then we'll meet on Saturday at 10 a.m. in front of the market to shop.
B: Deal! I am already really looking forward to our cooking evening. See you Saturday!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 5: Wochenendausflug in die Berge
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-05',
    level: 'A2',
    title: 'A2 Satz 5: Sich vorstellen & Ausflug in die Berge',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Natur, Sport, Verkehrsmittel, Wetter, Freunde & Wochenendausflug in die Berge',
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
          'Ich arbeite im Büro, deshalb sitze ich unter der Woche viel.',
          'Am Wochenende bin ich am liebsten draußen in der Natur.',
          'Normalerweise fahre ich mit dem Zug, weil das sehr bequem ist.',
          'Wenn das Wetter schön ist, gehe ich mit Freunden wandern.',
          'Regen gefällt mir nicht so gut, aber im Winter mag ich Schnee.',
          'Diese Aktivität macht mir Spaß, weil ich dabei den Kopf frei bekomme.',
        ],
        usefulPhrasesEn: [
          'I work in an office, so I sit a lot during the week.',
          'On weekends I prefer being outdoors in nature.',
          'Normally I travel by train because it is very comfortable.',
          'When the weather is nice, I go hiking with friends.',
          'I do not like rain as much, but in winter I like snow.',
          'I enjoy this activity because it helps me clear my mind.',
        ],
        images: [
          {
            id: 'a2_set5_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Beruf?',
              'Sport & Natur?',
              'Freunde?',
              'Verkehrsmittel?',
              '... fahre gern ...',
              'Wetter?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Beruf?:
Ich bin Informatiker und arbeite seit zwei Jahren in einer kleinen Softwarefirma. Meine Arbeit ist sehr interessant, weil wir jeden Tag neue Programme testen, aber ich sitze acht Stunden vor dem Computer. Deshalb brauche ich am Abend viel frische Luft und Bewegung. Mit meinen Kollegen verstehe ich mich sehr gut und wir essen oft zusammen zu Mittag.

• Sport & Natur?:
Nach der Arbeit gehe ich dreimal pro Woche joggen oder spiele mit meinem Nachbarn Badminton. Am Sonntag wandere ich gerne im Wald oder auf einem Berg in der Nähe, weil die ruhige Natur mir sehr gut tut. Wenn ich den ganzen Tag draußen bin, fühle ich mich danach viel fitter und zufriedener.

• Freunde?:
Ich habe drei enge Freunde, die ich noch aus der Schulzeit kenne, und auch einige neue Freunde aus meinem Sportverein. Obwohl wir alle viel arbeiten, treffen wir uns mindestens einmal pro Woche zum Abendessen oder zum Kaffeetrinken. Im Sommer grillen wir oft zusammen im Garten oder spielen Brettspiele.

• Verkehrsmittel?:
Ich habe kein eigenes Auto, weil es in der Stadt viele Staus und wenige Parkplätze gibt. Jeden Tag benutze ich die Straßenbahn oder fahre mit meinem Fahrrad zur Arbeit und zum Einkaufen. Für längere Reisen in andere Städte nehme ich fast immer den schnellen Zug, weil man darin bequem lesen kann.

• ... fahre gern ...:
Ich fahre gern am Wochenende mit dem Fahrrad an einem Fluss oder See entlang, weil die Wege dort flach und ruhig sind. Im Urlaub fahre ich auch gern mit dem Zug in die Berge oder ans Meer, weil man durch das große Fenster die schöne Landschaft sehen kann.

• Wetter?:
Mein Lieblingswetter ist sonnig und mild, ungefähr zwanzig Grad mit einem leichten Wind. Bei diesem Wetter kann man draußen sitzen, spazieren gehen oder Sport machen. Bei starkem Regen oder Sturm bleibe ich lieber gemütlich zu Hause, koche eine heiße Suppe und schaue einen Film.

• Mögliche Frage 1 — Wie fahren Sie bei schlechtem Wetter zur Arbeit?:
Wenn es stark regnet oder schneit, nehme ich die Straßenbahn, weil man darin trocken bleibt. Zum Glück liegt die Haltestelle direkt vor meinem Wohnhaus, sodass ich nur fünfzehn Minuten brauche.

• Mögliche Frage 2 — Wandern Sie lieber allein oder mit Freunden?:
Ich wandere meistens mit zwei guten Freunden zusammen, weil man sich unterwegs nett unterhalten und gemeinsam Pausen machen kann. Außerdem ist es in den Bergen sicherer, wenn man nicht allein unterwegs ist.

• Mögliche Frage 3 — Welche Jahreszeit mögen Sie am liebsten?:
Am liebsten mag ich den Frühling, wenn alle Bäume grün werden und die Blumen blühen. Dann ist es draußen angenehm warm, aber noch nicht zu heiß zum Wandern.

• Mögliche Frage 4 — Was nehmen Sie bei einer Wanderung immer mit?:
In meinem Rucksack habe ich immer zwei Liter Wasser, ein paar Äpfel, Käsebrote und eine leichte Regenjacke. Natürlich trage ich auch immer feste Wanderschuhe, damit ich nicht ausrutsche.

• Mögliche Frage 5 — Wie lange dauert Ihre Arbeitswoche?:
Ich arbeite vierzig Stunden von Montag bis Freitag, meistens von halb neun bis siebzehn Uhr. Am Wochenende habe ich immer frei und muss keine E-Mails lesen.`,
        sampleDialogueOrSpeechEn: `• Profession?:
I am a computer scientist and have been working at a small software company for two years. My work is very interesting because we test new programs every day, though I sit in front of the computer for eight hours. Therefore I need plenty of fresh air and exercise in the evening. I get along very well with my colleagues and we often eat lunch together.

• Sports & Nature?:
After work I go jogging three times a week or play badminton with my neighbor. On Sunday I like hiking in the forest or on a nearby mountain because quiet nature is very good for me. When I spend the whole day outdoors, I feel much fitter and happier afterward.

• Friends?:
I have three close friends whom I still know from school days, and also a few new friends from my sports club. Even though we all work a lot, we meet at least once a week for dinner or coffee. In summer we often barbecue together in the garden or play board games.

• Means of Transport?:
I do not own a car because there are lots of traffic jams and few parking spots in the city. Every day I use the tram or ride my bicycle to work and for shopping. For longer trips to other cities I almost always take the fast train because you can read comfortably on it.

• ... like riding / traveling ...:
I like riding my bicycle along a river or lake on the weekend because the paths there are flat and quiet. On vacation I also like traveling by train to the mountains or to the sea because you can see the lovely landscape through the large window.

• Weather?:
My favorite weather is sunny and mild, around twenty degrees with a light breeze. In this weather you can sit outside, go for a walk, or do sports. In heavy rain or storms I prefer staying cozily at home, cooking hot soup, and watching a movie.

• Follow-Up Question 1 — How do you go to work in bad weather?:
When it rains heavily or snows, I take the tram because you stay dry inside. Fortunately the stop is right in front of my apartment building, so it only takes me fifteen minutes.

• Follow-Up Question 2 — Do you prefer hiking alone or with friends?:
I usually hike together with two good friends because you can chat nicely along the way and take breaks together. Plus it is safer in the mountains when you are not out alone.

• Follow-Up Question 3 — Which season do you like most?:
I like spring the most, when all the trees turn green and the flowers bloom. Then it is pleasantly warm outside, yet not too hot for hiking.

• Follow-Up Question 4 — What do you always take along on a hike?:
In my backpack I always have two liters of water, a few apples, cheese sandwiches, and a light rain jacket. Of course I also always wear sturdy hiking boots so I don't slip.

• Follow-Up Question 5 — How long is your workweek?:
I work forty hours from Monday to Friday, mostly from 8:30 a.m. to 5:00 p.m. On the weekend I am always off and don't have to read emails.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner planen am nächsten Wochenende einen Ausflug in die Berge. Besprechen Sie alle Punkte in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner are planning a weekend trip to the mountains next weekend. Discuss all points in the table.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wohin? (zum Bergsee / auf eine Alm / ins Bergdorf)',
          'Wann abfahren? (Samstag früh / Samstagmittag / Sonntag)',
          'Wie reisen? (mit dem Zug / mit dem Bus / mit dem Auto)',
          'Was einpacken? (Wanderschuhe / Proviant & Wasser / ?)',
        ],
        usefulPhrases: [
          'Wollen wir am Samstag früh um 8 Uhr losfahren?',
          'Mit dem Zug kommen wir direkt bis ins Bergdorf.',
          'Ich schlage vor, dass wir zuerst zum Bergsee wandern.',
          'Vergiss nicht deine Regenjacke, weil sich das Wetter schnell ändert.',
          'Wir sollten genug Wasser und belegte Brote mitnehmen.',
          'Abgemacht! Ich reserviere die Zugtickets.',
        ],
        usefulPhrasesEn: [
          'Shall we leave early on Saturday at 8 a.m.?',
          'By train we arrive directly in the mountain village.',
          'I suggest that we first hike to the mountain lake.',
          'Do not forget your rain jacket because the weather changes quickly.',
          'We should take enough water and sandwiches with us.',
          'Agreed! I will book the train tickets.',
        ],
        images: [
          {
            id: 'a2_set5_aufgabe2_berge',
            number: 1,
            label: 'Ausflug in die Berge — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Wochenendausflug in die Berge', [
              { question: 'Wohin?', options: ['zum Bergsee', 'auf eine Alm', 'ins Bergdorf'] },
              { question: 'Wann abfahren?', options: ['Samstag 8 Uhr', 'Samstagmittag', 'Sonntag früh'] },
              { question: 'Wie reisen?', options: ['mit dem Zug', 'mit dem Bus', 'mit dem Auto'] },
              { question: 'Was einpacken?', options: ['Wanderschuhe', 'Essen & Wasser', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hast du nächste Woche Lust auf einen Ausflug in die Berge? Der Wetterbericht sagt, dass die Sonne scheinen soll.
B: Oh ja, sehr gerne! Wohin genau wollen wir fahren: zum blauen Bergsee, auf eine Alm oder in das kleine Bergdorf?
A: Im Bergdorf waren wir schon letzten Herbst. Ich schlage vor, dass wir zuerst zum Bergsee wandern und dort Fotos machen.
B: Der Bergsee ist wunderschön! Und am Mittag können wir dann weiter auf eine Alm gehen und dort etwas Warmes essen.
A: Klingt super! Wann wollen wir abfahren? Passt es dir am Samstag um 8 Uhr morgens, am Samstagmittag oder lieber am Sonntag früh?
B: Samstagmittag ist zu spät für eine lange Wanderung. Samstag um 8 Uhr früh wäre ideal, weil wir dann den ganzen Tag Zeit haben.
A: Einverstanden, am Samstagmorgen sind die Wege auch noch schön ruhig und leer! Und wie sollen wir reisen?
B: Wir können mit dem Zug, dem Bus oder meinem Auto fahren. Was denkst du?
A: Mit dem Auto gibt es am Wochenende oft Stau auf der Landstraße, und der Bus fährt nur selten. Mit dem Zug kommen wir in einer Stunde direkt bis ins Tal!
B: Das stimmt, im Zug können wir uns entspannt unterhalten. Ich schaue heute Abend gleich im Internet nach den Zugtickets.
A: Danke! Und was müssen wir für die Berge unbedingt einpacken?
B: Auf jeden Fall feste Wanderschuhe, eine Sonnenbrille und warme Socken, weil die Wege im Wald manchmal steinig sind.
A: Vergessen wir nicht genügend Essen und Wasser! Jeder braucht mindestens zwei Liter Wasser für den Aufstieg.
B: Richtig! Ich mache für uns beide Käsebrote und kaufe frische Äpfel und Müsliriegel für den Weg.
A: Das ist sehr nett von dir. Sollen wir sicherheitshalber noch etwas einpacken, zum Beispiel eine leichte Regenjacke und ein kleines Pflaster?
B: Ja, in den Bergen wechselt das Wetter am Nachmittag oft schnell und es wird windig. Eine Regenjacke ist immer vernünftig.
A: Perfekt! Und denkst du an deine Kamera oder ein Ladekabel für das Handy?
B: Klar, meine Powerbank stecke ich auch in den Rucksack.
A: Dann haben wir wirklich alles geplant: Samstag 8 Uhr abfahren, mit dem Zug zum Bergsee und auf die Alm!
B: Alles klar, treffen wir uns um 7:45 Uhr vor dem Haupteingang am Bahnhof. Ich freue mich schon sehr auf unsere Wanderung!`,
        sampleDialogueOrSpeechEn: `A: Do you feel like going on a trip to the mountains next week? The weather forecast says the sun is supposed to shine.
B: Oh yes, gladly! Where exactly do we want to go: to the blue mountain lake, up to an alpine pasture, or to the small mountain village?
A: We already went to the mountain village last autumn. I suggest that we hike to the mountain lake first and take photos there.
B: The mountain lake is gorgeous! And at noon we can continue up to an alpine pasture and eat something warm there.
A: Sounds awesome! When do we want to set off? Does Saturday at 8 a.m. in the morning, Saturday noon, or rather Sunday early work for you?
B: Saturday noon is too late for a long hike. Saturday at 8 a.m. early would be ideal because then we have the whole day.
A: Agreed, on Saturday morning the trails are still nice and quiet and empty too! And how should we travel?
B: We can go by train, by bus, or in my car. What do you think?
A: By car there are often traffic jams on the country road on weekends, and the bus only runs rarely. By train we get straight into the valley in one hour!
B: That is true, on the train we can chat comfortably. Tonight I will look up the train tickets online right away.
A: Thanks! And what do we definitely need to pack for the mountains?
B: Definitely sturdy hiking boots, sunglasses, and warm socks because the trails in the forest are sometimes rocky.
A: Let's not forget enough food and water! Everyone needs at least two liters of water for the climb.
B: Right! I will make cheese sandwiches for both of us and buy fresh apples and granola bars for the trail.
A: That is very kind of you. Just to be safe, should we pack anything else, for example a light rain jacket and a small bandage?
B: Yes, in the mountains the weather often changes quickly in the afternoon and gets windy. A rain jacket is always sensible.
A: Perfect! And will you remember your camera or a charging cable for your phone?
B: Sure, I'll put my power bank in the backpack too.
A: Then we have really planned everything: depart Saturday at 8 a.m., by train to the mountain lake and the alpine pasture!
B: Alright, let's meet at 7:45 a.m. in front of the main entrance at the train station. I am really looking forward to our hike!`,
        durationMinutes: 5,
      },
    ],
  },

  // ============================================================================
  // A2 SET 6: Sporttag im Park organisieren
  // ============================================================================
  {
    serialNumber: 'OSD-A2-SP-06',
    level: 'A2',
    title: 'A2 Satz 6: Sich vorstellen & Sporttag im Park',
    subtitle: 'ÖSD Zertifikat A2 — Sprechen (insgesamt ca. 10 Minuten, max. 20 Punkte)',
    examBoard: 'ÖSD Zertifikat A2',
    theme: 'Gesundheit, Tagesablauf, Musik, Lernen, Freunde & Sporttag im Park',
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
          'Um gesund zu bleiben, trinke ich viel Wasser und schlafe acht Stunden.',
          'Mein Tagesablauf ist von Montag bis Freitag fast immer gleich.',
          'Beim Putzen oder Kochen höre ich immer fröhliche Musik.',
          'Am Wochenende treffe ich gern meine Freundinnen im Café.',
          'Deutsch lerne ich am besten mit Lernkarten und kurzen Videos.',
          'Bewegung an der frischen Luft macht mich sofort wacher.',
        ],
        usefulPhrasesEn: [
          'To stay healthy, I drink plenty of water and sleep eight hours.',
          'My daily schedule is almost always the same from Monday to Friday.',
          'While cleaning or cooking I always listen to cheerful music.',
          'On weekends I like meeting my friends at a café.',
          'I learn German best with flashcards and short videos.',
          'Exercise in the fresh air immediately makes me more awake.',
        ],
        images: [
          {
            id: 'a2_set6_aufgabe1_bubbles',
            label: 'Aufgabe 1 — Sich vorstellen (Themenblasen)',
            imageUrl: renderAufgabe1BubblesPngDataUrl([
              'Gesundheit?',
              'Tagesablauf?',
              'Musik?',
              'Wochenende?',
              '... treffe gern ...',
              'Lernen?',
            ]),
          },
        ],
        sampleDialogueOrSpeech: `• Gesundheit?:
Gesundheit ist für mich im Alltag sehr wichtig, weil man nur dann genug Kraft für die Arbeit und das Lernen hat. Ich gehe jeden Tag mindestens dreißig Minuten zu Fuß und esse viel frisches Gemüse sowie Obst. Außerdem trinke ich zwei Liter Wasser am Tag, rauche nicht und schlafe nachts mindestens sieben Stunden.

• Tagesablauf?:
Mein Tagesablauf ist von Montag bis Freitag fast immer gleich. Ich stehe um sieben Uhr auf, dusche und frühstücke in Ruhe. Von halb neun bis halb eins besuche ich meinen Deutschkurs in der Stadt. Am Nachmittag erledige ich Einkäufe, koche zu Hause und mache anschließend meine Hausaufgaben für den nächsten Tag.

• Musik?:
Ich höre fast jeden Tag Musik, besonders beim Kochen, Aufräumen oder in der Straßenbahn. Am liebsten höre ich moderne Popmusik und ruhige Gitarrenlieder, weil man dabei gut träumen kann. Wenn ich nach einem langen Tag müde bin, gibt mir gute Musik sofort wieder neue Energie und gute Laune.

• Wochenende?:
Am Wochenende möchte ich mich immer ein wenig erholen und Zeit draußen verbringen. Am Samstagvormittag gehe ich oft auf den Bauernmarkt und putze danach meine Wohnung. Am Sonntag schlafe ich lange, rufe meine Familie an und gehe bei schönem Wetter im großen Stadtpark spazieren.

• ... treffe gern ...:
Ich treffe gern meine Nachbarn und Kurskollegen nach dem Unterricht oder am Wochenende im Park. Manchmal spielen wir gemeinsam Tischtennis auf den Steintischen oder trinken zusammen einen Kaffee in der Sonne. Dabei sprechen wir fast immer Deutsch und lernen voneinander neue Ausdrücke.

• Lernen?:
Beim Deutschlernen schreibe ich neue Wörter immer in ein kleines Notizheft mit Artikeln und kurzen Beispielsätzen. So kann ich die Grammatik schneller verstehen und mir neue Ausdrücke viel besser merken. Außerdem höre ich jeden Abend zehn Minuten einfache deutsche Podcasts oder sehe kurze Videos mit Untertiteln.

• Mögliche Frage 1 — Was machen Sie am liebsten zur Entspannung?:
Zur Entspannung trinke ich am Abend einen warmen Kräutertee und höre leise Instrumentalmusik auf dem Sofa. Manchmal lese ich auch ein paar Seiten in einem leichten Roman, bevor ich schlafen gehe.

• Mögliche Frage 2 — Wie viele Stunden schlafen Sie pro Nacht?:
Normalerweise schlafe ich sieben bis acht Stunden pro Nacht, weil ich sonst am nächsten Morgen im Kurs unkonzentriert bin. Am Wochenende schlafe ich meistens sogar neun Stunden lang.

• Mögliche Frage 3 — Lernen Sie lieber in einer Gruppe oder allein?:
Neue Vokabeln und Grammatikregeln lerne ich lieber allein in Ruhe am Schreibtisch. Aber das Sprechen und Hören übe ich viel lieber in der Gruppe, weil man zusammen mehr Spaß hat und Fehler direkt korrigieren kann.

• Mögliche Frage 4 — Essen Sie oft Süßigkeiten oder Fast Food?:
Unter der Woche versuche ich, gesund zu essen und fast keine Süßigkeiten zu kaufen. Nur wenn ich am Sonntag Freunde treffe, esse ich sehr gerne ein Stück Apfelkuchen mit Sahne.

• Mögliche Frage 5 — Welche Sportarten machen Sie regelmäßig?:
Ich jogge zweimal in der Woche eine halbe Stunde durch den Park und fahre fast jeden Tag mit dem Fahrrad zum Einkaufen. Im Sommer gehe ich zusätzlich sehr gerne schwimmen.`,
        sampleDialogueOrSpeechEn: `• Health?:
Health is very important to me in daily life because only then do you have enough strength for work and studying. Every day I walk for at least thirty minutes and eat plenty of fresh vegetables and fruit. In addition, I drink two liters of water a day, do not smoke, and sleep at least seven hours at night.

• Daily Schedule?:
My daily schedule is almost always the same from Monday to Friday. I get up at seven o'clock, take a shower, and have breakfast calmly. From 8:30 a.m. to 12:30 p.m. I attend my German course in the city. In the afternoon I run errands, cook at home, and afterward do my homework for the next day.

• Music?:
I listen to music almost every day, especially while cooking, tidying up, or on the tram. Most of all I listen to modern pop music and calm guitar songs because they help you dream nicely. When I am tired after a long day, good music immediately gives me new energy and a good mood again.

• Weekend?:
On the weekend I always want to rest a little and spend time outdoors. On Saturday morning I often go to the farmers market and clean my apartment afterward. On Sunday I sleep in, call my family, and go for a walk in the big city park when the weather is nice.

• ... like meeting ...:
I like meeting my neighbors and course colleagues after class or on the weekend in the park. Sometimes we play table tennis together on the stone tables or drink coffee together in the sun. While doing so we almost always speak German and learn new expressions from one another.

• Learning?:
When learning German, I always write new words in a small notebook with articles and short example sentences. That way I can understand the grammar faster and remember new expressions much better. In addition, every evening I listen for ten minutes to simple German podcasts or watch short videos with subtitles.

• Follow-Up Question 1 — What do you like to do most to relax?:
To relax, I drink warm herbal tea in the evening and listen to quiet instrumental music on the sofa. Sometimes I also read a few pages in an easy novel before going to sleep.

• Follow-Up Question 2 — How many hours do you sleep per night?:
Normally I sleep seven to eight hours per night because otherwise I am unfocused in class the next morning. On the weekend I usually even sleep for nine hours.

• Follow-Up Question 3 — Do you prefer studying in a group or alone?:
I prefer studying new vocabulary and grammar rules alone quietly at my desk. However, I much prefer practicing speaking and listening in a group because together you have more fun and can correct mistakes right away.

• Follow-Up Question 4 — Do you often eat sweets or fast food?:
During the week I try to eat healthily and buy almost no sweets. Only when I meet friends on Sunday do I really enjoy eating a slice of apple cake with cream.

• Follow-Up Question 5 — Which sports do you do regularly?:
Twice a week I jog through the park for half an hour and ride my bicycle to go shopping almost every day. In summer I additionally really enjoy going swimming.`,
        durationMinutes: 5,
      },
      {
        teilNumber: 2,
        title: 'Aufgabe 2 | Gemeinsam eine Aufgabe lösen',
        instruction:
          'Situation: Sie und Ihre Gesprächspartnerin/Ihr Gesprächspartner möchten mit Ihrer Lerngruppe einen Sporttag im Park organisieren. Besprechen Sie gemeinsam alle Fragen in der Tabelle.',
        instructionEn:
          'Situation: You and your conversation partner would like to organize a sports day in the park with your study group. Discuss all questions in the table together.',
        promptContent:
          'insgesamt 10 Punkte\nBereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.',
        bulletPoints: [
          'Wann? (Sonntagvormittag / Samstagnachmittag / Feiertag)',
          'Welche Sportarten? (Fußball / Volleyball / Joggen & Spiele)',
          'Wer macht mit? (nur der Kurs / auch Freunde / Familien)',
          'Essen & Trinken? (Obst & Wasser / Picknick / ?)',
        ],
        usefulPhrases: [
          'Wollen wir am Sonntagnachmittag im Stadtpark Sport machen?',
          'Fußball und Volleyball können alle zusammen in Teams spielen.',
          'Es wäre schön, wenn auch Freunde und Kinder mitmachen dürfen.',
          'Beim Sport braucht jeder viel Wasser und leichtes Essen.',
          'Ich kann einen Volleyball und eine Decke mitbringen.',
          'Super, dann lade ich alle Teilnehmer heute per Nachricht ein!',
        ],
        usefulPhrasesEn: [
          'Shall we do sports in the city park on Sunday afternoon?',
          'Everyone can play soccer and volleyball together in teams.',
          'It would be nice if friends and children were allowed to join as well.',
          'During sports everyone needs plenty of water and light food.',
          'I can bring a volleyball and a picnic blanket.',
          'Great, then I will invite all participants by message today!',
        ],
        images: [
          {
            id: 'a2_set6_aufgabe2_sporttag',
            number: 1,
            label: 'Sporttag im Park — Planungsraster',
            imageUrl: renderA2PlanningGridPngDataUrl('Sporttag im Park organisieren', [
              { question: 'Wann?', options: ['Samstagnachmittag', 'Sonntagvormittag', 'Feiertag'] },
              { question: 'Welche Sportarten?', options: ['Fußball', 'Volleyball', 'Spiele & Laufen'] },
              { question: 'Wer macht mit?', options: ['nur der Kurs', 'auch Freunde', 'mit Familien'] },
              { question: 'Essen & Trinken?', options: ['Wasser & Saft', 'Obst & Snacks', 'noch etwas?'] },
            ]),
          },
        ],
        sampleDialogueOrSpeech: `A: Hallo! Wir wollen doch mit unserer Lerngruppe bald einen Sporttag im Park organisieren. Welcher Tag wäre dafür gut?
B: Wir könnten ihn am Samstagnachmittag, am Sonntagvormittag oder an einem Feiertag machen. Was meinst du?
A: Am Samstagnachmittag gehen viele einkaufen, und ein Feiertag ist erst in drei Wochen. Sonntagvormittag um 10 Uhr ist super, weil die Luft dann noch frisch ist!
B: Gute Idee! Um 10 Uhr sind alle wach und die Wiese im Stadtpark ist noch frei. Welche Sportarten wollen wir anbieten?
A: Ich schlage vor, dass wir zuerst ein kleines Fußballspiel in zwei Teams machen. Spielst du auch gern Fußball?
B: Ja, sehr gern! Aber manche mögen vielleicht lieber Volleyball oder Spiele ohne großen Ball.
A: Stimmt! Dann nehmen wir außerdem einen Volleyball und Federball-Schläger mit, und wer möchte, kann zusammen eine Runde um den Park laufen.
B: Das gefällt mir, so ist für jeden etwas dabei! Sollen wir nur unseren Kurs einladen oder auch Freunde und Familien?
A: Wenn nur der Kurs kommt, sind wir vielleicht nur acht Personen. Ich finde es viel schöner, wenn auch Freunde und Kinder mitmachen dürfen!
B: Genau, auf der großen Wiese im Park gibt es ja genug Platz für alle, und die Kinder können auch Ball spielen.
A: Was machen wir mit Essen und Trinken? Nach viel Bewegung hat jeder schnell Hunger und Durst.
B: Beim Sport braucht jeder vor allem viel Wasser und vielleicht Apfelsaft.
A: Genau, jeder bringt seine eigene Wasserflasche mit, und wir beide kaufen für die Pause frische Bananen, Äpfel, Orangen und Müsliriegel.
B: Super, gesundes Obst und Snacks passen perfekt zu einem Sporttag! Wollen wir noch etwas anderes organisieren?
A: Ich bringe eine große Picknickdecke und eine kleine Erste-Hilfe-Tasche mit Pflastern mit, falls jemand hinfällt.
B: Sehr vernünftig! Hast du zu Hause auch einen guten Fußball und ein Volleyballnetz?
A: Einen Fußball und zwei Federballschläger habe ich im Keller, aber ein Volleyballnetz leider nicht.
B: Kein Problem, dann spielen wir Volleyball einfach im großen Kreis ohne Netz! Ich bringe auch meine kleine Musikbox für die Pausen mit.
A: Klasse! Dann schreibe ich jetzt alle wichtigen Infos und die Treffzeit in unsere Gruppe, damit sich alle anmelden können.
B: Perfekt! Bis nächsten Sonntag um 10 Uhr vor dem Parkeingang. Tschüss!`,
        sampleDialogueOrSpeechEn: `A: Hello! We do want to organize a sports day in the park soon with our study group. Which day would be good for that?
B: We could hold it on Saturday afternoon, Sunday morning, or on a public holiday. What do you think?
A: On Saturday afternoon many people go shopping, and a public holiday isn't for three weeks. Sunday morning at 10 a.m. is great because the air is still fresh then!
B: Good idea! By 10 a.m. everyone is awake and the lawn in the city park is still free. Which sports do we want to offer?
A: I suggest that we first play a short soccer match in two teams. Do you like playing soccer too?
B: Yes, very much! Though some people might prefer volleyball or games without a big ball.
A: True! Then we will also bring a volleyball and badminton rackets, and whoever wants can go for a jog around the park together.
B: I like that, that way there is something for everyone! Should we invite only our course or also friends and families?
A: If only the course comes, we might be just eight people. I think it is much nicer if friends and children are allowed to join as well!
B: Exactly, on the big lawn in the park there is plenty of space for everyone, and the children can play ball too.
A: What shall we do about food and drinks? After lots of exercise everyone quickly gets hungry and thirsty.
B: During sports everyone mainly needs plenty of water and maybe apple juice.
A: Exactly, everyone brings their own water bottle, and the two of us will buy fresh bananas, apples, oranges, and granola bars for the break.
B: Great, healthy fruit and snacks fit a sports day perfectly! Should we organize anything else?
A: I'll bring a large picnic blanket and a small first-aid pouch with bandages in case someone falls.
B: Very sensible! Do you also have a good soccer ball and a volleyball net at home?
A: I have a soccer ball and two badminton rackets in the basement, but unfortunately no volleyball net.
B: No problem, then we'll simply play volleyball in a big circle without a net! I'll also bring my small speaker for the breaks.
A: Great! Then I'll write all the important info and the meeting time in our group chat now so everyone can sign up.
B: Perfect! See you next Sunday at 10 a.m. in front of the park entrance. Bye!`,
        durationMinutes: 5,
      },
    ],
  },
];

export const OSD_A2_EXAM_SETS: ExamSet[] = [
  ...OSD_A2_EXAM_SETS_PART1,
  ...OSD_A2_EXAM_SETS_PART2,
];
