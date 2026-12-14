import set2Bild1Cafe from '../assets/images/set2_bild1_cafe_1796743567124.jpg';
import set2Bild2Kueche from '../assets/images/set2_bild2_kueche_1796743567268.jpg';
import set2Bild3Bahnhof from '../assets/images/set2_bild3_bahnhof_1796743568006.jpg';
import set3Bild1Arztpraxis from '../assets/images/set3_bild1_arztpraxis_1796743568092.jpg';
import set3Bild2ParkSport from '../assets/images/set3_bild2_park_sport_1796743569777.jpg';
import set3Bild3Supermarkt from '../assets/images/set3_bild3_supermarkt_1796743568452.jpg';
import set4HotelRezeption from '../assets/images/set4_hotel_rezeption_1796750716514.jpg';
import set5ApothekeTheke from '../assets/images/set5_apotheke_theke_1796750717720.jpg';
import set6RestaurantTisch from '../assets/images/set6_restaurant_tisch_1796750717898.jpg';
import set7DeutschkursKlasse from '../assets/images/set7_deutschkurs_klasse_1796750719116.jpg';
import set8BueroArbeit from '../assets/images/set8_buero_arbeit_1796750718889.jpg';
import set9PostPaket from '../assets/images/set9_post_paket_1796750719145.jpg';
import genBaeckereiTheke from '../assets/images/gen_baeckerei_theke_1796751830530.jpg';
import genFahrkartenschalter from '../assets/images/gen_fahrkartenschalter_1796751829499.jpg';
import genBibliothek from '../assets/images/gen_bibliothek_1796751830936.jpg';
import genKinokasse from '../assets/images/gen_kinokasse_1796751831670.jpg';
import genBlumenladen from '../assets/images/gen_blumenladen_1796751831241.jpg';
import genTouristinfo from '../assets/images/gen_touristinfo_1796751834655.jpg';
import set16Fitnessstudio from '../assets/images/set16_fitnessstudio_1796829558195.jpg';
import set18Eisdiele from '../assets/images/set18_eisdiele_1796829559315.jpg';
import set19SprachschulePause from '../assets/images/set19_sprachschule_pause_1796829558598.jpg';
import set19BewerbungBuero from '../assets/images/set19_bewerbung_buero_1796829559295.jpg';
import set20FlughafenSchalter from '../assets/images/set20_flughafen_schalter_1796829559383.jpg';
import set20CampingSee from '../assets/images/set20_camping_see_1796829559881.jpg';
import set12Bushaltestelle from '../assets/images/set12_bushaltestelle_1796830537361.jpg';
import set13ZahnarztEmpfang from '../assets/images/set13_zahnarzt_empfang_1796830537128.jpg';
import set19Sprachtandem from '../assets/images/set19_sprachtandem_1796830537202.jpg';
import set19Schreibwaren from '../assets/images/set19_schreibwaren_1796830538887.jpg';
import set20RegenSchirme from '../assets/images/set20_regen_schirme_1796830538981.jpg';
import set20Reisebuero from '../assets/images/set20_reisebuero_1796830538868.jpg';
import a2CountrysideHills from '../assets/images/a2_countryside_hills_1797098959065.jpg';
import a2HistoricCitySkyline from '../assets/images/a2_historic_city_skyline_1797098959814.jpg';
import a2MountainCyclingTour from '../assets/images/a2_mountain_cycling_tour_1797098959778.jpg';
import a2NightOutFriends from '../assets/images/a2_night_out_friends_1797098960083.jpg';
import a2PicnicGuitarPark from '../assets/images/a2_picnic_guitar_park_1797098960119.jpg';
import a2WinterChristmasMarket from '../assets/images/a2_winter_christmas_market_1797098960195.jpg';

export interface ScenePhotoEntry {
  id: string;
  imageUrl: string;
  category: string;
  titleDe: string;
  titleEn: string;
  descriptionForPrompt: string;
}

/**
 * Curated 4:3 Photorealistic Scene Library bundled in the app
 * for matching or swapping photos inside ÖSD A2 Sprechen exams.
 */
export const SCENE_PHOTO_LIBRARY: ScenePhotoEntry[] = [
  {
    id: 'countryside_hills',
    imageUrl: a2CountrysideHills,
    category: 'Landschaft & Ausflug',
    titleDe: 'Grüne Landschaft auf dem Land',
    titleEn: 'Sunny Rolling Countryside',
    descriptionForPrompt:
      'Green rolling countryside hills under blue sky with cypress trees, meadows, and sunlit fields.',
  },
  {
    id: 'historic_city_skyline',
    imageUrl: a2HistoricCitySkyline,
    category: 'Stadt & Sehenswürdigkeiten',
    titleDe: 'Historische Altstadt mit Dom',
    titleEn: 'Historic European City Skyline',
    descriptionForPrompt:
      'Warm historic European city skyline featuring terracotta rooftops, cathedral dome, and sunlit stone towers.',
  },
  {
    id: 'mountain_cycling_tour',
    imageUrl: a2MountainCyclingTour,
    category: 'Sport & Radtour',
    titleDe: 'Fahrradtour durch die Natur',
    titleEn: 'Cycling Tour Along Mountain Path',
    descriptionForPrompt:
      'Friends riding bicycles along a sunlit tree-lined path with scenic green hills in the background.',
  },
  {
    id: 'picnic_guitar_park',
    imageUrl: a2PicnicGuitarPark,
    category: 'Freizeit & Musik',
    titleDe: 'Picknick und Gitarre im Park',
    titleEn: 'Park Picnic with Acoustic Guitar',
    descriptionForPrompt:
      'Cheerful outdoor picnic blanket on sunny green grass with fresh fruit, sandwiches, drinks, and a friend playing acoustic guitar.',
  },
  {
    id: 'night_out_friends',
    imageUrl: a2NightOutFriends,
    category: 'Abend & Ausgehen',
    titleDe: 'Abends ausgehen mit Freunden',
    titleEn: 'Evening Out at Cafe & Dance Bar',
    descriptionForPrompt:
      'Warm cozy evening social venue with string lights, smiling friends talking and dancing at tables.',
  },
  {
    id: 'winter_christmas_market',
    imageUrl: a2WinterChristmasMarket,
    category: 'Winter & Feste',
    titleDe: 'Weihnachtsmarkt am Abend',
    titleEn: 'Festive Evening Winter Market',
    descriptionForPrompt:
      'Festive European winter evening market with warm wooden stalls, glowing fairy lights, and hot mugs.',
  },
  {
    id: 'students_park',
    imageUrl: '/assets/osd/user_students_park.jpg',
    category: 'Schule & Alltag',
    titleDe: 'Zwei Schüler auf dem Weg',
    titleEn: 'Two Students Talking Outdoors',
    descriptionForPrompt:
      'Two young male students wearing jeans, T-shirts, and backpacks talking on a tree-lined park pathway.',
  },
  {
    id: 'road_map_car',
    imageUrl: '/assets/osd/user_road_map_car.jpg',
    category: 'Reisen & Orientierung',
    titleDe: 'Mit Straßenkarte am Auto',
    titleEn: 'Reading a Road Map Beside Car',
    descriptionForPrompt:
      'Young man and woman holding a road map beside an open car door on a sunny country road.',
  },
  {
    id: 'obstladen_einkauf',
    imageUrl: '/assets/osd/user_obstladen.jpg',
    category: 'Einkaufen & Lebensmittel',
    titleDe: 'Einkauf im Obstladen',
    titleEn: 'Shopping at the Fruit & Vegetable Shop',
    descriptionForPrompt:
      'Woman with a tote bag buying fresh oranges and apples from a fruit shop counter.',
  },
  {
    id: 'cafe_bakery',
    imageUrl: set2Bild1Cafe,
    category: 'Essen & Café',
    titleDe: 'Im Café / In der Bäckerei',
    titleEn: 'At the Café / Bakery',
    descriptionForPrompt:
      'Two women at a bright wooden neighborhood café counter beside croissants, cakes, and coffee cups.',
  },
  {
    id: 'bakery_bread_counter',
    imageUrl: genBaeckereiTheke,
    category: 'Essen & Bäckerei',
    titleDe: 'Brot kaufen in der Bäckerei',
    titleEn: 'Buying Bread at the Bakery',
    descriptionForPrompt:
      'Friendly young baker behind a wooden bakery counter handing rolls and pretzels to a customer.',
  },
  {
    id: 'cooking_kitchen',
    imageUrl: set2Bild2Kueche,
    category: 'Alltag & Wohnen',
    titleDe: 'Zusammen kochen in der Küche',
    titleEn: 'Cooking Together in the Kitchen',
    descriptionForPrompt:
      'Young man and woman cooking vegetables together in a bright modern kitchen.',
  },
  {
    id: 'train_station',
    imageUrl: set2Bild3Bahnhof,
    category: 'Reisen & Verkehr',
    titleDe: 'Am Bahnhof (Reise mit dem Zug)',
    titleEn: 'At the Train Station',
    descriptionForPrompt:
      'Travelers with backpacks and suitcases standing on a bright German train station platform beside a red regional train.',
  },
  {
    id: 'ticket_counter',
    imageUrl: genFahrkartenschalter,
    category: 'Reisen & Verkehr',
    titleDe: 'Am Fahrkartenschalter',
    titleEn: 'At the Train Ticket Counter',
    descriptionForPrompt:
      'Friendly railway clerk handing a train ticket to a traveler with a backpack.',
  },
  {
    id: 'tourist_information',
    imageUrl: genTouristinfo,
    category: 'Reisen & Stadt',
    titleDe: 'An der Touristeninformation',
    titleEn: 'At the Tourist Information Desk',
    descriptionForPrompt:
      'Staff member pointing to a city map while speaking with tourists carrying a camera.',
  },
  {
    id: 'doctor_clinic',
    imageUrl: set3Bild1Arztpraxis,
    category: 'Gesundheit & Termine',
    titleDe: 'In der Arztpraxis',
    titleEn: 'At the Doctor Clinic',
    descriptionForPrompt:
      'Smiling female doctor in white coat speaking with a patient holding an appointment slip.',
  },
  {
    id: 'park_jogging',
    imageUrl: set3Bild2ParkSport,
    category: 'Freizeit & Sport',
    titleDe: 'Sport und Joggen im Park',
    titleEn: 'Sports & Jogging in the Park',
    descriptionForPrompt:
      'Three friends in sportswear standing on a sunny park path with water bottles.',
  },
  {
    id: 'supermarket_shopping',
    imageUrl: set3Bild3Supermarkt,
    category: 'Einkaufen & Lebensmittel',
    titleDe: 'Im Supermarkt einkaufen',
    titleEn: 'Shopping at the Supermarket',
    descriptionForPrompt:
      'Couple in the fresh produce aisle selecting apples, bread, and fresh vegetables.',
  },
  {
    id: 'hotel_reception',
    imageUrl: set4HotelRezeption,
    category: 'Reisen & Hotel',
    titleDe: 'An der Hotelrezeption',
    titleEn: 'At the Hotel Reception',
    descriptionForPrompt:
      'Friendly receptionist handing a room key card to a guest with suitcase.',
  },
  {
    id: 'restaurant_table',
    imageUrl: set6RestaurantTisch,
    category: 'Essen & Restaurant',
    titleDe: 'Im Restaurant bestellen',
    titleEn: 'Ordering at the Restaurant',
    descriptionForPrompt:
      'Waiter taking orders beside a table with guests reading menus.',
  },
  {
    id: 'german_class',
    imageUrl: set7DeutschkursKlasse,
    category: 'Schule & Deutschkurs',
    titleDe: 'Im Deutschkurs',
    titleEn: 'In the German Class',
    descriptionForPrompt:
      'Teacher pointing at a flipchart while adult learners sit around a classroom table with notebooks.',
  },
  {
    id: 'library_counter',
    imageUrl: genBibliothek,
    category: 'Schule & Bibliothek',
    titleDe: 'In der Bibliothek ausleihen',
    titleEn: 'Borrowing Books at the Library',
    descriptionForPrompt:
      'Librarian scanning a hardcover book at a wooden desk for a student.',
  },
  {
    id: 'office_meeting',
    imageUrl: set8BueroArbeit,
    category: 'Arbeit & Büro',
    titleDe: 'Besprechung im Büro',
    titleEn: 'Meeting at the Office',
    descriptionForPrompt:
      'Two colleagues at an oak office desk reviewing a calendar on a laptop.',
  },
  {
    id: 'flower_shop',
    imageUrl: genBlumenladen,
    category: 'Einkaufen & Geschenke',
    titleDe: 'Im Blumenladen',
    titleEn: 'In the Flower Shop',
    descriptionForPrompt:
      'Smiling florist wrapping a colorful bouquet of tulips and sunflowers.',
  },
  {
    id: 'cinema_counter',
    imageUrl: genKinokasse,
    category: 'Freizeit & Kino',
    titleDe: 'An der Kinokasse',
    titleEn: 'At the Cinema Box Office',
    descriptionForPrompt:
      'Friends buying movie tickets with popcorn at a cinema counter.',
  },
  {
    id: 'real_family_stroller_walk',
    imageUrl: '/assets/osd/real_family_stroller_walk.jpg',
    category: 'Familie & Freizeit',
    titleDe: 'Spaziergang im Park mit Kinderwagen',
    titleEn: 'Family Walk with Stroller in Park',
    descriptionForPrompt:
      'Mother and father walking with a toddler in a stroller along a sunny park path.',
  },
  {
    id: 'real_couple_park_grill',
    imageUrl: '/assets/osd/real_couple_park_grill.jpg',
    category: 'Freizeit & Feste',
    titleDe: 'Grillen im Park',
    titleEn: 'Barbecue in the Park',
    descriptionForPrompt:
      'Smiling couple grilling outdoors in a green park.',
  },
  {
    id: 'real_tourists_city_map',
    imageUrl: '/assets/osd/real_tourists_city_map.jpg',
    category: 'Reisen & Orientierung',
    titleDe: 'Touristen mit Stadtplan',
    titleEn: 'Tourists with a City Map',
    descriptionForPrompt:
      'Couple wearing backpacks holding open a folded city map on a city street.',
  },
  {
    id: 'real_outdoor_veg_market',
    imageUrl: '/assets/osd/real_outdoor_veg_market.jpg',
    category: 'Essen & Markt',
    titleDe: 'Auf dem Wochenmarkt',
    titleEn: 'At the Outdoor Farmers Market',
    descriptionForPrompt:
      'Fresh lettuce and red tomatoes at a sunny outdoor market stall.',
  },
  {
    id: 'real_older_women_cake',
    imageUrl: '/assets/osd/real_older_women_cake.jpg',
    category: 'Alltag & Essen',
    titleDe: 'Kaffee und Kuchen zu Hause',
    titleEn: 'Friends Eating Cake Together',
    descriptionForPrompt:
      'Two smiling women eating cake on plates in a bright living room.',
  },
  {
    id: 'real_phone_store',
    imageUrl: '/assets/osd/real_phone_store.jpg',
    category: 'Einkaufen & Technik',
    titleDe: 'Mit Smartphone und Tablet',
    titleEn: 'Smartphones & Tablets',
    descriptionForPrompt:
      'People holding a smartphone and tablet in front of display shelves.',
  },
  {
    id: 'real_sofa_friends_talk',
    imageUrl: '/assets/osd/real_sofa_friends_talk.jpg',
    category: 'Freizeit & Freunde',
    titleDe: 'Freundinnen auf dem Sofa',
    titleEn: 'Friends Talking on Sofa',
    descriptionForPrompt:
      'Two young women sitting comfortably on a living room sofa having an animated conversation.',
  },
  {
    id: 'fitness_gym_trainer',
    imageUrl: set16Fitnessstudio,
    category: 'Sport & Freizeit',
    titleDe: 'Training im Fitnessstudio',
    titleEn: 'Workout at the Fitness Gym',
    descriptionForPrompt:
      'Young man with a water bottle speaking with a trainer beside treadmills in a bright gym.',
  },
  {
    id: 'ice_cream_parlor',
    imageUrl: set18Eisdiele,
    category: 'Essen & Eisdiele',
    titleDe: 'In der Eisdiele',
    titleEn: 'At the Ice Cream Parlor',
    descriptionForPrompt:
      'Mother and boy pointing at colorful gelato at an ice cream counter.',
  },
  {
    id: 'language_school_break',
    imageUrl: set19SprachschulePause,
    category: 'Schule & Sprachkurs',
    titleDe: 'Pause in der Sprachschule',
    titleEn: 'Break at the Language School',
    descriptionForPrompt:
      'Adult learners around a wooden table with coffee mugs, notebooks, and textbooks.',
  },
  {
    id: 'job_interview_office',
    imageUrl: set19BewerbungBuero,
    category: 'Arbeit & Bewerbung',
    titleDe: 'Beratung & Bewerbung im Büro',
    titleEn: 'Consultation at the Office',
    descriptionForPrompt:
      'Manager with laptop and documents talking across an oak desk.',
  },
  {
    id: 'lake_camping_tent',
    imageUrl: set20CampingSee,
    category: 'Urlaub & Camping',
    titleDe: 'Camping am See',
    titleEn: 'Camping by the Lake',
    descriptionForPrompt:
      'Couple pitching a tent beside a calm alpine lake with green forest.',
  },
  {
    id: 'bus_stop_waiting',
    imageUrl: set12Bushaltestelle,
    category: 'Reisen & Verkehr',
    titleDe: 'An der Bushaltestelle',
    titleEn: 'Waiting at the Bus Stop',
    descriptionForPrompt:
      'Passengers waiting at a German bus shelter as a yellow city bus approaches.',
  },
  {
    id: 'language_tandem_cafe',
    imageUrl: set19Sprachtandem,
    category: 'Schule & Lernen',
    titleDe: 'Sprachtandem im Café',
    titleEn: 'Language Tandem at Study Café',
    descriptionForPrompt:
      'Two adults studying together with textbooks and coffee cups beside a bright window.',
  },
  {
    id: 'rainy_street_umbrellas',
    imageUrl: set20RegenSchirme,
    category: 'Wetter & Alltag',
    titleDe: 'Spaziergang im Regen',
    titleEn: 'Walking in the Rain with Umbrellas',
    descriptionForPrompt:
      'Couple walking on a cobblestone street holding colorful umbrellas.',
  },
];

export const BUILTIN_SET_2_PHOTOS = {
  bubbles: '/assets/osd/set2_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/user_students_park.jpg',
  bild2: '/assets/osd/user_road_map_car.jpg',
  bild3: '/assets/osd/user_obstladen.jpg',
  rollenspiel: set2Bild1Cafe,
};

export const BUILTIN_SET_3_PHOTOS = {
  bubbles: '/assets/osd/set3_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_family_stroller_walk.jpg',
  bild2: '/assets/osd/real_couple_supermarket.jpg',
  bild3: '/assets/osd/real_couple_park_grill.jpg',
  rollenspiel: '/assets/osd/real_doctor_mother_child.jpg',
};

export const BUILTIN_SET_4_PHOTOS = {
  bubbles: '/assets/osd/set4_aufgabe1_bubbles.jpg',
  bild1: set2Bild3Bahnhof,
  bild2: '/assets/osd/real_tourists_city_map.jpg',
  bild3: '/assets/osd/real_car_mechanic.jpg',
  rollenspiel: '/assets/osd/real_desk_map_info.jpg',
};

export const BUILTIN_SET_5_PHOTOS = {
  bubbles: '/assets/osd/set5_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_doctor_sore_throat.jpg',
  bild2: '/assets/osd/real_knee_pain_bench.jpg',
  bild3: '/assets/osd/real_vet_dog_clinic.jpg',
  rollenspiel: '/assets/osd/real_pharmacist_woman.jpg',
};

export const BUILTIN_SET_6_PHOTOS = {
  bubbles: '/assets/osd/set6_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_butcher_counter.jpg',
  bild2: '/assets/osd/real_outdoor_veg_market.jpg',
  bild3: '/assets/osd/real_older_women_cake.jpg',
  rollenspiel: set6RestaurantTisch,
};

export const BUILTIN_SET_7_PHOTOS = {
  bubbles: '/assets/osd/set7_aufgabe1_bubbles.jpg',
  bild1: set7DeutschkursKlasse,
  bild2: '/assets/osd/real_students_library_study.jpg',
  bild3: '/assets/osd/real_bookstore_elderly.jpg',
  rollenspiel: genBibliothek,
};

export const BUILTIN_SET_8_PHOTOS = {
  bubbles: '/assets/osd/set8_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_doctor_headache.jpg',
  bild2: '/assets/osd/real_doctor_patient_clipboard.jpg',
  bild3: '/assets/osd/real_pregnant_exercise_class.jpg',
  rollenspiel: set8BueroArbeit,
};

export const BUILTIN_SET_9_PHOTOS = {
  bubbles: '/assets/osd/set9_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_clothes_shop_shirts.jpg',
  bild2: '/assets/osd/real_shoe_store.jpg',
  bild3: '/assets/osd/real_phone_store.jpg',
  rollenspiel: set9PostPaket,
};

export const BUILTIN_SET_10_PHOTOS = {
  bubbles: '/assets/osd/set10_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_sofa_friends_talk.jpg',
  bild2: '/assets/osd/real_couple_sofa_tv.jpg',
  bild3: '/assets/osd/real_women_snacks_store.jpg',
  rollenspiel: genKinokasse,
};

export const BUILTIN_SET_11_PHOTOS = {
  bubbles: '/assets/osd/set11_aufgabe1_bubbles.jpg',
  bild1: genBaeckereiTheke,
  bild2: set2Bild2Kueche,
  bild3: set3Bild3Supermarkt,
  rollenspiel: '/assets/osd/real_supermarket_staff_basket.jpg',
};

export const BUILTIN_SET_12_PHOTOS = {
  bubbles: '/assets/osd/set12_aufgabe1_bubbles.jpg',
  bild1: genFahrkartenschalter,
  bild2: genTouristinfo,
  bild3: set12Bushaltestelle,
  rollenspiel: set4HotelRezeption,
};

export const BUILTIN_SET_13_PHOTOS = {
  bubbles: '/assets/osd/set13_aufgabe1_bubbles.jpg',
  bild1: set3Bild2ParkSport,
  bild2: set13ZahnarztEmpfang,
  bild3: set5ApothekeTheke,
  rollenspiel: set3Bild1Arztpraxis,
};

export const BUILTIN_SET_14_PHOTOS = {
  bubbles: '/assets/osd/set14_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/aufgabe2_bild2.jpg',
  bild2: '/assets/osd/real_car_mechanic.jpg',
  bild3: '/assets/osd/real_vet_dog_clinic.jpg',
  rollenspiel: a2NightOutFriends,
};

export const BUILTIN_SET_15_PHOTOS = {
  bubbles: '/assets/osd/set15_aufgabe1_bubbles.jpg',
  bild1: '/assets/osd/real_bookstore_elderly.jpg',
  bild2: a2HistoricCitySkyline,
  bild3: set19Schreibwaren,
  rollenspiel: set8BueroArbeit,
};

export const BUILTIN_SET_16_PHOTOS = {
  bubbles: '/assets/osd/set16_aufgabe1_bubbles.jpg',
  bild1: a2MountainCyclingTour,
  bild2: a2PicnicGuitarPark,
  bild3: set16Fitnessstudio,
  rollenspiel: set3Bild2ParkSport,
};

export const BUILTIN_SET_17_PHOTOS = {
  bubbles: '/assets/osd/set17_aufgabe1_bubbles.jpg',
  bild1: genBlumenladen,
  bild2: '/assets/osd/real_older_women_cake.jpg',
  bild3: '/assets/osd/real_clothes_shop_shirts.jpg',
  rollenspiel: genBlumenladen,
};

export const BUILTIN_SET_18_PHOTOS = {
  bubbles: '/assets/osd/set18_aufgabe1_bubbles.jpg',
  bild1: a2PicnicGuitarPark,
  bild2: set2Bild1Cafe,
  bild3: genBlumenladen,
  rollenspiel: set18Eisdiele,
};

export const BUILTIN_SET_19_PHOTOS = {
  bubbles: '/assets/osd/set19_aufgabe1_bubbles.jpg',
  bild1: set19SprachschulePause,
  bild2: set19Sprachtandem,
  bild3: set19Schreibwaren,
  rollenspiel: set19BewerbungBuero,
};

export const BUILTIN_SET_20_PHOTOS = {
  bubbles: '/assets/osd/set20_aufgabe1_bubbles.jpg',
  bild1: set20CampingSee,
  bild2: set20RegenSchirme,
  bild3: set20Reisebuero,
  rollenspiel: set20FlughafenSchalter,
};

function escapeXml(raw: string): string {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function assignTopicsToSet1Slots(topics: string[]): string[] {
  const clean = [
    topics[0] || 'Beruf?',
    topics[1] || 'Musik?',
    topics[2] || 'Sprachen?',
    topics[3] || 'Reisen?',
    topics[4] || '... mache gern ...',
    topics[5] || 'Familie?',
  ].map((t) => String(t).trim().slice(0, 28));

  // Keep any "... verb ..." phrase in the wide bottom-left bubble, matching official ÖSD layout
  const ellipsisIdx = clean.findIndex((t) => t.startsWith('...') || t.includes('...'));
  if (ellipsisIdx !== -1) {
    const ellipsisTopic = clean[ellipsisIdx];
    const others = clean.filter((_, i) => i !== ellipsisIdx);
    // Remaining 5 topics: [TopCenter, TopRight, MidLeft, MidRight, BotRight]
    return [
      others[0] || 'Beruf?',
      others[1] || 'Musik?',
      others[2] || 'Sprachen?',
      others[3] || 'Reisen?',
      ellipsisTopic,
      others[4] || 'Familie?',
    ];
  }

  return [clean[0], clean[1], clean[2], clean[3], clean[4], clean[5]];
}

/**
 * Generates an authentic ÖSD Zertifikat A2 Aufgabe 1 ("Sich vorstellen") illustration:
 * minimalist crimson-lips + jawline portrait surrounded by 6 crisp white shadowed speech bubbles.
 */
export function renderAufgabe1BubblesPngDataUrl(topics: string[]): string {
  const slotted = assignTopicsToSet1Slots(topics);
  const W = 1280;
  const H = 560;

  // [TopCenter, TopRight, MidLeft, MidRight, BotLeft, BotRight]
  const bubbleSpecs: Array<{
    cx: number;
    cy: number;
    rx: number;
    ry: number;
    tailPoints: string;
  }> = [
    {
      // TopCenter
      cx: 660,
      cy: 80,
      rx: 130,
      ry: 48,
      tailPoints: '600,121 638,186 644,124',
    },
    {
      // TopRight
      cx: 954,
      cy: 118,
      rx: 138,
      ry: 50,
      tailPoints: '838,144 794,196 874,158',
    },
    {
      // MidLeft
      cx: 396,
      cy: 204,
      rx: 146,
      ry: 50,
      tailPoints: '496,240 562,276 522,226',
    },
    {
      // MidRight
      cx: 998,
      cy: 248,
      rx: 132,
      ry: 50,
      tailPoints: '926,286 902,340 966,294',
    },
    {
      // BotLeft (wide)
      cx: 326,
      cy: 392,
      rx: 204,
      ry: 52,
      tailPoints: '496,368 624,334 516,396',
    },
    {
      // BotRight (wide)
      cx: 888,
      cy: 444,
      rx: 196,
      ry: 54,
      tailPoints: '868,392 874,322 908,392',
    },
  ];

  const bubblesSvg = bubbleSpecs
    .map((b, idx) => {
      const label = slotted[idx];
      const fontSize = label.length > 20 ? 21 : label.length > 14 ? 24 : 27;

      return `
        <g filter="url(#bubbleShadow)">
          <ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx}" ry="${b.ry}" fill="#ffffff" stroke="#475569" stroke-width="2.1" />
          <polygon points="${b.tailPoints}" fill="#ffffff" stroke="#475569" stroke-width="2.1" stroke-linejoin="round" />
          <ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx - 1.5}" ry="${b.ry - 1.5}" fill="#ffffff" />
          <text x="${b.cx}" y="${b.cy + 1}" text-anchor="middle" dominant-baseline="central" font-family="'Segoe UI', 'Helvetica Neue', Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="#0f172a">${escapeXml(label)}</text>
        </g>`;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="55%" stop-color="#fafbfc" />
        <stop offset="100%" stop-color="#f3f5f8" />
      </linearGradient>
      <filter id="cardShadow" x="-4%" y="-6%" width="108%" height="114%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.12" />
      </filter>
      <filter id="bubbleShadow" x="-12%" y="-18%" width="124%" height="145%">
        <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.14" />
      </filter>
    </defs>

    <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" />
    <rect x="18" y="14" width="${W - 36}" height="${H - 28}" rx="20" fill="url(#cardGrad)" stroke="#cbd5e1" stroke-width="1.8" filter="url(#cardShadow)" />

    <!-- Authentic minimalist ÖSD speaker portrait (crimson lips, nose curve, chin outline, geometric side hair/ear) -->
    <g transform="translate(650, 278)">
      <!-- Left geometric hair/ear block accent -->
      <path d="M-218,-36 L-124,-54 L-124,14 C-146,16 -178,24 -218,34 Z" fill="#18181b" />
      <path d="M-192,-42 C-170,-38 -164,-12 -184,2 C-198,12 -198,32 -180,46 C-166,58 -172,72 -184,82 L-184,126 C-170,114 -158,96 -166,80 C-178,60 -164,42 -152,28 C-142,16 -156,-14 -176,-30 Z" fill="#ffffff" opacity="0.92" />
      <path d="M-192,-42 C-170,-38 -164,-12 -184,2 C-198,12 -198,32 -180,46" fill="none" stroke="#18181b" stroke-width="3.2" stroke-linecap="round" />

      <!-- Cheek & chin contour stroke -->
      <path d="M-126,-26 C-112,26 -72,96 -42,126 C-18,150 20,148 76,124 C124,104 166,78 192,48" fill="none" stroke="#18181b" stroke-width="5.5" stroke-linecap="round" />
      <path d="M-126,-26 C-112,26 -72,96 -42,126 C-18,150 20,148 76,124" fill="none" stroke="#18181b" stroke-width="6.5" stroke-linecap="round" />

      <!-- Stylized nostril & nose bridge shadow -->
      <path d="M-42,-44 C-32,-20 -12,-8 6,-12 C22,-16 32,-16 44,-14 C54,-12 60,-18 48,-24 C34,-30 16,-24 4,-20 C-10,-16 -24,-30 -36,-46 Z" fill="#0f172a" />

      <!-- Crimson red lips (expressive artistic brushstroke) -->
      <path d="M-76,16 C-56,14 -38,24 -22,28 C-8,32 4,22 14,22 C24,22 52,46 88,58 C56,50 28,44 10,44 C-4,44 -14,52 -24,52 C-38,52 -56,34 -76,16 Z" fill="#b91c1c" />
      <path d="M-58,28 C-56,64 -26,90 10,88 C32,87 48,78 62,68 C40,76 22,80 4,80 C-22,80 -44,60 -48,32 Z" fill="#b91c1c" />
      <!-- Lip highlight detail -->
      <path d="M-24,42 L-22,52 M-16,46 L-15,54 M-18,74 C-4,76 12,74 26,68" fill="none" stroke="#991b1b" stroke-width="1.6" stroke-linecap="round" opacity="0.65" />
    </g>

    ${bubblesSvg}
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Generates Aufgabe 1 Topic Bubbles image synchronously using our crisp editorial SVG artwork.
 */
export async function renderAufgabe1BubblesFromTemplate(topics: string[]): Promise<string> {
  return renderAufgabe1BubblesPngDataUrl(topics);
}

/**
 * Strips any potentially active scripts/event handlers/external links from generated SVG
 * before safely rasterizing via isolated Blob onto Canvas.
 */
export function sanitizeSvgMarkup(rawSvg: string): string | null {
  const startIdx = rawSvg.indexOf('<svg');
  const endIdx = rawSvg.lastIndexOf('</svg>');
  if (startIdx === -1 || endIdx === -1) return null;

  let cleaned = rawSvg.slice(startIdx, endIdx + 6);
  cleaned = cleaned
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(['"])[\s\S]*?\1/gi, '')
    .replace(/\s(href|xlink:href)\s*=\s*(['"])\s*(?:javascript:|https?:|\/\/)[^'"]*\2/gi, '');

  if (!/viewBox\s*=/.test(cleaned)) {
    cleaned = cleaned.replace('<svg', '<svg viewBox="0 0 800 600"');
  }
  if (!/xmlns\s*=/.test(cleaned)) {
    cleaned = cleaned.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return cleaned;
}

/**
 * Converts a sanitized SVG string into a compressed 4:3 JPEG data URL (800x600).
 */
export async function rasterizeSvgTo4x3Jpeg(
  rawSvg: string,
  fallbackUrl?: string
): Promise<string> {
  const cleanSvg = sanitizeSvgMarkup(rawSvg);
  if (!cleanSvg || typeof document === 'undefined') {
    return fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg';
  }

  return new Promise((resolve) => {
    const blob = new Blob([cleanSvg], { type: 'image/svg+xml;charset=utf-8' });
    const objUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objUrl);
          resolve(fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg');
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 800, 600);
        ctx.drawImage(img, 0, 0, 800, 600);
        URL.revokeObjectURL(objUrl);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      } catch {
        URL.revokeObjectURL(objUrl);
        resolve(fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg');
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      resolve(fallbackUrl || '/assets/osd/aufgabe2_bild1.jpg');
    };
    img.src = objUrl;
  });
}

/**
 * Compresses any uploaded image File into a crisp 4:3 (1200x900) JPEG data URL.
 */
export async function compressUploadedPhotoTo4x3(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const W = 1200;
        const H = 900;
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
        const targetRatio = W / H;
        let drawW = W;
        let drawH = H;
        let drawX = 0;
        let drawY = 0;
        if (imgRatio > targetRatio) {
          drawH = W / imgRatio;
          drawY = (H - drawH) / 2;
        } else {
          drawW = H * imgRatio;
          drawX = (W - drawW) / 2;
        }
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export interface A2PlanningRowSpec {
  question: string;
  options: [string, string, string];
  accents?: [string, string, string];
}

export interface A2PlanningBoardSpec {
  boardTitle: string;
  rows: A2PlanningRowSpec[];
  footerHint: string;
}

export type A2CellVisual =
  | { kind: 'photo'; src: string }
  | { kind: 'calendar'; highlightWeekend?: boolean }
  | { kind: 'months' }
  | { kind: 'clock'; label: string }
  | { kind: 'daytime'; mode: 'morning' | 'afternoon' | 'evening' | 'split' }
  | { kind: 'sunglasses' }
  | { kind: 'bottle' }
  | { kind: 'camera' }
  | { kind: 'music_inst' }
  | { kind: 'pool' }
  | { kind: 'toys' }
  | { kind: 'question'; label: string };

const A2_BOARD_REGISTRY = new Map<string, A2PlanningBoardSpec>();

export function getA2BoardSpec(url: string): A2PlanningBoardSpec | undefined {
  return A2_BOARD_REGISTRY.get(url);
}

/**
 * Resolves any German A2 planning-board option label to a high-resolution photographic JPG
 * or crisp studio symbolic tile (calendar, 12-month grid, clock, daytime, question card, etc.).
 */
export function resolveA2CellVisual(optionLabel: string, rowQuestion = ''): A2CellVisual {
  const low = optionLabel.trim().toLowerCase();
  const qLow = rowQuestion.trim().toLowerCase();

  // 1. Open/wildcard text prompt card matching authentic ÖSD cards ("noch etwas?", "?", "wohin sonst?", "etwas anderes?")
  if (
    low === '?' ||
    /\bnoch etwas\b|\bwas noch\b|\bwohin sonst\b|\betwas anderes\b|\beigene idee\b/.test(low)
  ) {
    return { kind: 'question', label: optionLabel.trim() };
  }

  // 2. Time / Calendar / Months / Clock / Daytime
  if (/^monat/.test(low)) {
    return { kind: 'months' };
  }
  if (/^uhrzeit|^wie lange|\buhr\b/.test(low) && !/freitag|samstag|sonntag|donnerstag/.test(low)) {
    return { kind: 'clock', label: optionLabel.trim() };
  }
  if (/vormittags oder nachmittags|tageszeit/.test(low)) {
    return { kind: 'daytime', mode: 'split' };
  }
  if (/vormittag|morgen|früh/.test(low) && !/sonntag|samstag/.test(low)) {
    return { kind: 'daytime', mode: 'morning' };
  }
  if (/nachmittag/.test(low) && !/samstag|sonntag/.test(low)) {
    return { kind: 'daytime', mode: 'afternoon' };
  }
  if (/^abends|^abend/.test(low)) {
    return { kind: 'daytime', mode: 'evening' };
  }
  if (/^tag\b|^tag\?$|^wochentag/.test(low)) {
    return { kind: 'calendar', highlightWeekend: false };
  }
  if (/wochenende|samstag|sonntag|freitag|dienstag|donnerstag|montag|nächste woche|feiertag/.test(low)) {
    return { kind: 'calendar', highlightWeekend: /wochenende|samstag|sonntag/.test(low) };
  }

  // 3. Specific items from authentic 6 user sheets + 20 A2 sets
  if (/sonnenbrille/.test(low)) return { kind: 'sunglasses' };
  if (/wasserflasche/.test(low)) return { kind: 'bottle' };
  if (/fotoapparat|kamera/.test(low)) return { kind: 'camera' };
  if (/musikinstrument/.test(low)) return { kind: 'music_inst' };
  if (/schwimm|hallenbad|pool/.test(low)) return { kind: 'pool' };
  if (/spielzeug|spiele für kinder|spiele/.test(low) && !/bücher/.test(low)) {
    return { kind: 'toys' };
  }

  // 4. Photorealistic locations, activities & objects
  if (/land\b|land\?|bauernhof|bergdorf|alm\b/.test(low)) {
    return { kind: 'photo', src: a2CountrysideHills };
  }
  if (/stadt|zentrum|altstadt|sehenswürdigkeiten|rathaus|wien|salzburg|marktplatz/.test(low)) {
    return { kind: 'photo', src: a2HistoricCitySkyline };
  }
  if (/fahrrad|rad\b|radtour|leihrad/.test(low)) {
    return { kind: 'photo', src: a2MountainCyclingTour };
  }
  if (/berge/.test(low)) {
    return { kind: 'photo', src: a2MountainCyclingTour };
  }
  if (/see\b|see\?|meer\b|meer\?|camp|zelt|bergsee/.test(low)) {
    return { kind: 'photo', src: set20CampingSee };
  }
  if (/picknick/.test(low)) {
    return { kind: 'photo', src: a2PicnicGuitarPark };
  }
  if (/gitarre|lieder|musik/.test(low)) {
    return { kind: 'photo', src: a2PicnicGuitarPark };
  }
  if (/tanzlokal|tanzen|ausgehen/.test(low)) {
    return { kind: 'photo', src: a2NightOutFriends };
  }
  if (/weihnachtsmarkt|eislaufen|schnee|winter/.test(low)) {
    return { kind: 'photo', src: a2WinterChristmasMarket };
  }
  if (/zug|bahn|s-bahn|u-bahn|fahrkarte/.test(low)) {
    return { kind: 'photo', src: set2Bild3Bahnhof };
  }
  if (/bus|straßenbahn|tram/.test(low)) {
    return { kind: 'photo', src: set12Bushaltestelle };
  }
  if (/auto|taxi|lieferwagen/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/user_road_map_car.jpg' };
  }
  if (/park\b|fußball|volleyball|laufen/.test(low)) {
    return { kind: 'photo', src: set3Bild2ParkSport };
  }
  if (/spielplatz|familie|familien|kinder/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_family_stroller_walk.jpg' };
  }
  if (/haus\b|wohnung|zu hause|bei mir|bei dir|wohnung/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/aufgabe2_bild2.jpg' };
  }
  if (/hof\b|garten|grill/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_couple_park_grill.jpg' };
  }
  if (/kochkurs|kochen|schulküche/.test(low)) {
    return { kind: 'photo', src: set2Bild2Kueche };
  }
  if (/restaurant|warme speisen|hauptgericht|pizza|suppe|etwas essen/.test(low)) {
    return { kind: 'photo', src: set6RestaurantTisch };
  }
  if (/café|cafe|kaffee|tee|punsch|kuchen|gebäck|dessert|lerncafé/.test(low)) {
    return { kind: 'photo', src: set2Bild1Cafe };
  }
  if (/buffet|obst|gemüse|salat|fingerfood|brote/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_outdoor_veg_market.jpg' };
  }
  if (/getränk|wasser|saft|limo/.test(low)) {
    return { kind: 'photo', src: set18Eisdiele };
  }
  if (/sprachkurs|kursraum|nur der kurs|kursgruppe|dialoge/.test(low)) {
    return { kind: 'photo', src: set7DeutschkursKlasse };
  }
  if (/computerkurs|online|video|internet|kollegen/.test(low)) {
    return { kind: 'photo', src: set8BueroArbeit };
  }
  if (/arbeitsamt|bewerbung|hotel|jugendherberge|bekannten/.test(low)) {
    return { kind: 'photo', src: set19BewerbungBuero };
  }
  if (/bibliothek|bücher|buch|wortschatz|hören|lesen|stadtplan|zeitung|plakate/.test(low)) {
    return { kind: 'photo', src: set19Sprachtandem };
  }
  if (/handy/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_phone_store.jpg' };
  }
  if (/natur \/ tiere|tiere/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_vet_dog_clinic.jpg' };
  }
  if (/freunde|nur freunde|nachbarn/.test(low)) {
    return { kind: 'photo', src: set19SprachschulePause };
  }
  if (/verwandte/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_older_women_cake.jpg' };
  }
  if (/ort\?|wo treffen|fuß/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_tourists_city_map.jpg' };
  }
  if (/kino|film|komödie|abenteuer|dokumentar|multiplex/.test(low)) {
    return { kind: 'photo', src: genKinokasse };
  }
  if (/blumen|kerzen|geschenke/.test(low)) {
    return { kind: 'photo', src: genBlumenladen };
  }
  if (/sportkleidung|wanderschuhe/.test(low)) {
    return { kind: 'photo', src: set3Bild2ParkSport };
  }
  if (/ausruhen/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/real_sofa_friends_talk.jpg' };
  }
  if (/geschirr|lampen|kartons|möbel|putzen/.test(low)) {
    return { kind: 'photo', src: '/assets/osd/aufgabe2_bild2.jpg' };
  }
  if (/tische|geld/.test(low)) {
    return { kind: 'photo', src: set9PostPaket };
  }
  if (/kunstmuseum|museum/.test(low)) {
    return { kind: 'photo', src: a2HistoricCitySkyline };
  }
  if (/nach dem kurs|jugendzentrum|musiksaal/.test(low)) {
    return { kind: 'photo', src: set19SprachschulePause };
  }
  if (/lautsprecher|playlist/.test(low)) {
    return { kind: 'photo', src: a2NightOutFriends };
  }
  if (/wann/.test(qLow)) {
    return { kind: 'calendar', highlightWeekend: false };
  }

  return { kind: 'photo', src: genTouristinfo };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), 5000);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

function drawCanvasIconCell(
  ctx: CanvasRenderingContext2D,
  visual: Exclude<A2CellVisual, { kind: 'photo' }>,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  const cx = x + w / 2;
  const cy = y + h / 2;

  if (visual.kind === 'question') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#334155';
    ctx.font = '600 28px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(visual.label, cx, cy);
    return;
  }

  if (visual.kind === 'calendar') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x, y, w, h);
    const cw = 138;
    const ch = 122;
    const calX = cx - cw / 2;
    const calY = cy - ch / 2 + 4;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, calX, calY, cw, ch, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1e3a5f';
    drawRoundedRectPath(ctx, calX, calY, cw, 34, 10);
    ctx.fill();
    ctx.fillRect(calX, calY + 20, cw, 14);

    // Calendar rings
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(calX + 30, calY - 10, 11, 22);
    ctx.fillRect(calX + cw - 41, calY - 10, 11, 22);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MO DI MI DO FR SA SO', cx, calY + 18);

    // Mini day grid
    const cols = 5;
    const rows = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = calX + 14 + c * 22;
        const by = calY + 46 + r * 22;
        const isHi = (r === 1 && c === 3) || (visual.highlightWeekend && c === 4);
        ctx.fillStyle = isHi ? '#f59e0b' : '#e2e8f0';
        drawRoundedRectPath(ctx, bx, by, 17, 16, 3);
        ctx.fill();
      }
    }
    return;
  }

  if (visual.kind === 'months') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, w, h);
    const months = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
    const padX = 28;
    const padY = 14;
    const gap = 8;
    const cellW = (w - padX * 2 - gap * 3) / 4;
    const cellH = (h - padY * 2 - gap * 2) / 3;
    months.forEach((m, i) => {
      const c = i % 4;
      const r = Math.floor(i / 4);
      const mx = x + padX + c * (cellW + gap);
      const my = y + padY + r * (cellH + gap);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      drawRoundedRectPath(ctx, mx, my, cellW, cellH, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#991b1b';
      ctx.fillRect(mx + 1, my + 1, cellW - 2, 13);

      ctx.fillStyle = '#0f172a';
      ctx.font = '800 15px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(m, mx + cellW / 2, my + 14 + (cellH - 14) / 2);
    });
    return;
  }

  if (visual.kind === 'clock') {
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 120);
    grad.addColorStop(0, '#f8fafc');
    grad.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    const r = 68;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
    ctx.fillStyle = '#94a3b8';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Hour ticks & numbers
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 14px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let hIdx = 1; hIdx <= 12; hIdx++) {
      const ang = (hIdx * Math.PI) / 6 - Math.PI / 2;
      ctx.fillText(String(hIdx), cx + Math.cos(ang) * (r - 16), cy + Math.sin(ang) * (r - 16));
    }

    // Hands (10:10 style)
    ctx.strokeStyle = '#0f172a';
    ctx.lineCap = 'round';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - 26, cy - 22);
    ctx.stroke();

    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 38, cy - 26);
    ctx.stroke();

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 12, cy + 44);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    return;
  }

  if (visual.kind === 'daytime') {
    const isEve = visual.mode === 'evening';
    const isSplit = visual.mode === 'split';
    ctx.fillStyle = isEve ? '#1e293b' : visual.mode === 'afternoon' ? '#ffedd5' : '#e0f2fe';
    ctx.fillRect(x, y, w, h);

    if (isSplit) {
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(x, y, w / 2, h);
      ctx.fillStyle = '#ffedd5';
      ctx.fillRect(x + w / 2, y, w / 2, h);
      ctx.beginPath();
      ctx.arc(x + w * 0.25, cy, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w * 0.75, cy + 8, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#f97316';
      ctx.fill();
      return;
    }

    if (isEve) {
      ctx.beginPath();
      ctx.arc(cx, cy, 42, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + 18, cy - 10, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      return;
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 44, 0, Math.PI * 2);
    ctx.fillStyle = visual.mode === 'afternoon' ? '#f97316' : '#facc15';
    ctx.fill();
    return;
  }

  if (visual.kind === 'sunglasses') {
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#0f172a';
    drawRoundedRectPath(ctx, cx - 96, cy - 30, 82, 56, 18);
    ctx.fill();
    drawRoundedRectPath(ctx, cx + 14, cy - 30, 82, 56, 18);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 14);
    ctx.lineTo(cx + 14, cy - 14);
    ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 76, cy - 14);
    ctx.lineTo(cx - 56, cy - 14);
    ctx.moveTo(cx + 34, cy - 14);
    ctx.lineTo(cx + 54, cy - 14);
    ctx.stroke();
    return;
  }

  if (visual.kind === 'bottle') {
    ctx.fillStyle = '#ecfeff';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#0284c7';
    drawRoundedRectPath(ctx, cx - 18, cy - 72, 36, 18, 5);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.strokeStyle = '#0369a1';
    ctx.lineWidth = 3;
    drawRoundedRectPath(ctx, cx - 34, cy - 52, 68, 122, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx - 31, cy + 6, 62, 42);
    return;
  }

  if (visual.kind === 'camera') {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#1e293b';
    drawRoundedRectPath(ctx, cx - 72, cy - 34, 144, 84, 14);
    ctx.fill();
    ctx.fillStyle = '#334155';
    drawRoundedRectPath(ctx, cx - 28, cy - 52, 56, 22, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 28, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 20, 0, Math.PI * 2);
    ctx.fillStyle = '#0284c7';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + 7, cy + 1, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    return;
  }

  if (visual.kind === 'music_inst') {
    ctx.fillStyle = '#f5f3ff';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.arc(cx - 38, cy + 32, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + 38, cy + 18, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5b21b6';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 32);
    ctx.lineTo(cx - 22, cy - 42);
    ctx.lineTo(cx + 54, cy - 56);
    ctx.lineTo(cx + 54, cy + 18);
    ctx.stroke();
    return;
  }

  if (visual.kind === 'pool') {
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      const wy = y + 48 + r * 36;
      ctx.moveTo(x + 24, wy);
      ctx.bezierCurveTo(x + 90, wy - 16, x + 170, wy + 16, x + w - 24, wy);
      ctx.stroke();
    }
    return;
  }

  // toys / board games
  ctx.fillStyle = '#fefce8';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#ef4444';
  drawRoundedRectPath(ctx, cx - 64, cy - 34, 56, 56, 12);
  ctx.fill();
  ctx.fillStyle = '#2563eb';
  drawRoundedRectPath(ctx, cx + 8, cy - 22, 56, 56, 12);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 36, cy - 6, 7, 0, Math.PI * 2);
  ctx.arc(cx + 24, cy - 4, 6, 0, Math.PI * 2);
  ctx.arc(cx + 48, cy + 18, 6, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Composites a full 1600x1200 photorealistic ÖSD A2 Aufgabe 2 planning board onto Canvas 2D
 * and returns a crisp JPEG data URL for PDF & HTML exports.
 */
export async function compositeA2PlanningBoardToJpeg(
  spec: A2PlanningBoardSpec
): Promise<{ dataUrl: string; format: 'JPEG'; width: number; height: number } | null> {
  if (typeof document === 'undefined') return null;

  const W = 1600;
  const H = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // 1. Preload all cell photos concurrently
  const cellVisuals: A2CellVisual[][] = spec.rows
    .slice(0, 4)
    .map((r) => r.options.map((opt) => resolveA2CellVisual(opt, r.question)));
  const photoUrls = Array.from(
    new Set(
      cellVisuals
        .flat()
        .filter((v): v is { kind: 'photo'; src: string } => v.kind === 'photo')
        .map((v) => v.src)
    )
  );
  const loadedPhotos = new Map<string, HTMLImageElement>();
  await Promise.all(
    photoUrls.map(async (src) => {
      const im = await loadHtmlImage(src);
      if (im) loadedPhotos.set(src, im);
    })
  );

  // 2. White background + subtle authentic ÖSD top gray header strip
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(42, 28, W - 84, 64);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(42, 28, W - 84, 64);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 32px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.boardTitle, W / 2, 61);

  // 3. Layout 4 rows × 3 real-photo cards with labels above each card
  const colsX = [364, 774, 1184];
  const cardW = 354;
  const cardH = 198;
  const labelH = 38;
  const rowStartY = 118;
  const rowStride = 262;

  spec.rows.slice(0, 4).forEach((row, rIdx) => {
    const ry = rowStartY + rIdx * rowStride;

    // Subtle horizontal separator between rows
    if (rIdx > 0) {
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(48, ry - 14);
      ctx.lineTo(W - 48, ry - 14);
      ctx.stroke();
    }

    // Left-column question text
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 28px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const words = row.question.split(/\s+/);
    const lines: string[] = [];
    let cur = '';
    for (const word of words) {
      const test = cur ? `${cur} ${word}` : word;
      if (ctx.measureText(test).width > 290 && cur) {
        lines.push(cur);
        cur = word;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);

    const qCenterY = ry + labelH + cardH / 2;
    const lineH = 34;
    const firstLineY = qCenterY - ((lines.length - 1) * lineH) / 2;
    lines.forEach((ln, li) => {
      ctx.fillText(ln, 50, firstLineY + li * lineH);
    });

    // 3 Option Cards across row
    row.options.forEach((opt, cIdx) => {
      const cx = colsX[cIdx];
      const visual = cellVisuals[rIdx][cIdx];

      // Option label centered cleanly ABOVE the rounded photo card
      ctx.fillStyle = '#1e293b';
      const fontPx = opt.length > 23 ? 21 : opt.length > 17 ? 23 : 25;
      ctx.font = `600 ${fontPx}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(opt, cx + cardW / 2, ry + 18);

      const cardY = ry + labelH;

      // Soft drop shadow beneath rounded card
      ctx.save();
      ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = '#ffffff';
      drawRoundedRectPath(ctx, cx, cardY, cardW, cardH, 20);
      ctx.fill();
      ctx.restore();

      // Clipped rounded rectangle interior
      ctx.save();
      drawRoundedRectPath(ctx, cx, cardY, cardW, cardH, 20);
      ctx.clip();

      if (visual.kind === 'photo') {
        const im = loadedPhotos.get(visual.src);
        if (im && im.naturalWidth > 0 && im.naturalHeight > 0) {
          const imgRatio = im.naturalWidth / im.naturalHeight;
          const targetRatio = cardW / cardH;
          let dw = cardW;
          let dh = cardH;
          let dx = cx;
          let dy = cardY;
          if (imgRatio > targetRatio) {
            dw = cardH * imgRatio;
            dx = cx - (dw - cardW) / 2;
          } else {
            dh = cardW / imgRatio;
            dy = cardY - (dh - cardH) / 2;
          }
          ctx.drawImage(im, dx, dy, dw, dh);
        } else {
          drawCanvasIconCell(ctx, { kind: 'question', label: opt }, cx, cardY, cardW, cardH);
        }
      } else {
        drawCanvasIconCell(ctx, visual, cx, cardY, cardW, cardH);
      }
      ctx.restore();

      // Crisp hairline border
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, cx, cardY, cardW, cardH, 20);
      ctx.stroke();
    });
  });

  // 4. Footer instruction hint
  ctx.fillStyle = '#475569';
  ctx.font = 'italic 600 21px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.footerHint, 48, H - 22);

  return {
    dataUrl: canvas.toDataURL('image/jpeg', 0.9),
    format: 'JPEG',
    width: W,
    height: H,
  };
}

/**
 * Registers an ÖSD A2 Aufgabe 2 planning board in A2_BOARD_REGISTRY (so React UI renders
 * real HD photos immediately and pdfGenerator/exportManager composites 1600x1200 JPEGs)
 * and returns a clean deterministic fallback SVG data URL.
 */
export function renderA2PlanningGridPngDataUrl(
  boardTitle: string,
  rows: A2PlanningRowSpec[],
  footerHint = 'Bereiten Sie sich auf das Gespräch vor, Sie haben 10 Minuten Zeit.'
): string {
  const W = 1280;
  const H = 960;

  const colsX = [318, 622, 926];
  const cardW = 274;
  const cardH = 148;
  const startY = 112;
  const rowStride = 198;

  const rowsSvg = rows
    .slice(0, 4)
    .map((row, rIdx) => {
      const y = startY + rIdx * rowStride;
      const divider =
        rIdx > 0
          ? `<line x1="36" y1="${y - 16}" x2="${W - 36}" y2="${y - 16}" stroke="#e2e8f0" stroke-width="1.5" />`
          : '';
      const cardsSvg = row.options
        .map((opt, cIdx) => {
          const cx = colsX[cIdx];
          return `
            <g transform="translate(${cx}, ${y})">
              <text x="${cardW / 2}" y="14" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="16" font-weight="600" fill="#1e293b">${escapeXml(opt)}</text>
              <rect x="0" y="24" width="${cardW}" height="${cardH - 24}" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6" />
              <text x="${cardW / 2}" y="88" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="15" font-weight="700" fill="#475569">${escapeXml(opt)}</text>
            </g>`;
        })
        .join('');

      return `
        ${divider}
        <text x="42" y="${y + 84}" font-family="'Segoe UI', Arial, sans-serif" font-size="20" font-weight="700" fill="#0f172a">${escapeXml(row.question)}</text>
        ${cardsSvg}`;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" />
    <rect x="34" y="22" width="${W - 68}" height="52" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
    <text x="${W / 2}" y="49" text-anchor="middle" dominant-baseline="central" font-family="'Segoe UI', Arial, sans-serif" font-size="24" font-weight="800" fill="#0f172a">${escapeXml(boardTitle)}</text>
    ${rowsSvg}
    <text x="36" y="${H - 18}" font-family="'Segoe UI', Arial, sans-serif" font-size="16" font-style="italic" font-weight="600" fill="#475569">${escapeXml(footerHint)}</text>
  </svg>`;

  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  A2_BOARD_REGISTRY.set(url, {
    boardTitle,
    rows: rows.slice(0, 4),
    footerHint,
  });
  return url;
}
