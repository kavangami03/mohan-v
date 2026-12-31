/**
 * ════════════════════════════════════════════════════════════════════════
 *  ALL INVITATION DATA LIVES HERE. It follows the printed card
 *  ("Mohan - Dimpal.pdf"); the Hindi keeps the card's own wording.
 *
 *  - Every text has two versions: en (English) and hi (Hindi).
 *  - Dates and times: "YYYY-MM-DDTHH:MM" in 24-hour form. The site prints them
 *    as 12-hour times in both languages, and weekdays are worked out for you.
 *  - Venue links: paste the Google Maps "Share" link into `mapsUrl`.
 *    If it is empty, a Google Maps search for `mapsQuery` opens instead.
 * ════════════════════════════════════════════════════════════════════════
 */

export type Bi = { en: string; hi: string };

export type Venue = {
  id: string;
  /** What the place is for, as headed on the card */ label: Bi;
  name: Bi;
  address: Bi;
  mapsUrl?: string;
  mapsQuery: string;
};
export type WeddingEvent = {
  /** Also names its photo: /public/images/event-<id>.jpg */ id: string;
  start: string;
  end?: string;
  title: Bi;
  /** Only where the card names the place of this event */ venue?: string;
};
export type WeddingDay = {
  id: string;
  date: string;
  tithi?: Bi;
  events: WeddingEvent[];
};
export type Person = { name: Bi; /** Village, in brackets on the card */ place?: Bi };
export type FamilyGroup = { id: string; label: Bi; names: Person[] };
export type Contact = { id: string; name: Bi; address: Bi; /** 10 digits */ phones: string[] };

export const wedding = {
  couple: {
    groom: {
      name: { en: "Mohan", hi: "मोहन" },
      honorific: { en: "Chi.", hi: "चि." },
      relation: { en: "Son of", hi: "सुपुत्र" },
      parents: { en: "Smt. Manjulaben Sonaji Medtiya", hi: "श्रीमती मंजुलाबेन सोनाजी मेडतिया" },
      grandparents: {
        en: "Grandson of Late Smt. Hansaben Ramaji Medtiya",
        hi: "स्व. श्रीमती हंसाबेन रामाजी मेडतिया के सुपौत्र",
      },
    },
    bride: {
      name: { en: "Dimpal", hi: "डिम्पल" },
      honorific: { en: "Sau. Kan.", hi: "सौ.कां." },
      relation: { en: "Daughter of", hi: "सुपुत्री" },
      parents: { en: "Smt. Kamlaben Rameshji Rotagan", hi: "श्रीमती कमलाबेन रमेशजी रोटागण" },
    },
  },

  /** The wedding day: used by the hero, the letter and the closing */
  muhurat: {
    /** Hast Milap */
    start: "2027-02-21T17:00",
    /** India Standard Time */
    utcOffset: "+05:30",
    tithi: {
      en: "Vikram Samvat 2083, Phalgun Vad 1",
      hi: "विक्रम संवत 2083, फाल्गुन वद - 1",
    },
    city: { en: "Ahmedabad", hi: "अहमदाबाद" },
  },

  venues: [
    {
      id: "vivah",
      label: { en: "Wedding Venue", hi: "शुभ विवाह स्थल" },
      name: { en: "Plot No. A, B, Event Ground", hi: "प्लोट नं. A, B, ईवेन्ट ग्राउन्ड" },
      address: {
        en: "Sabarmati Riverfront, opposite Tagore Hall, Paldi, Ahmedabad",
        hi: "साबरमती रिवरफ्रंट, टागोंर होल के सामने, पालडी, अहमदाबाद",
      },
      mapsQuery: "Sabarmati Riverfront Event Ground, opposite Tagore Hall, Paldi, Ahmedabad",
    },
    {
      id: "home",
      label: { en: "Family Residence", hi: "शुभ स्थल" },
      name: { en: "Shri Sonaji Ramaji Medtiya", hi: "श्री सोनाजी रामाजी मेडतिया" },
      address: {
        en: "D-6, Vibhag-1, Muktajivan Society, near Bachuram Ashram, Ghodasar, Ahmedabad-380050",
        hi: "D-6, विभाग-1, मुक्तजीवन सोसायटी, बचुराम आश्रम के पास, घोडासर, अहमदाबाद-380050",
      },
      mapsQuery: "Muktajivan Society, Bachuram Ashram, Ghodasar, Ahmedabad 380050",
    },
    {
      id: "vatika",
      label: { en: "Reception Venue", hi: "रिसेप्शन स्थल" },
      name: { en: "Smruti Vatika", hi: "स्मृति वाटिका" },
      address: {
        en: "Beside Urban Health Centre, behind Smruti Mandir, Canal Road, Ghodasar, Ahmedabad",
        hi: "अर्बन हेल्थ सेन्टर के बाजुमें, स्मृति मंदिर के पीछे, केनाल रोड, घोडासर, अहमदाबाद",
      },
      mapsQuery: "Smruti Mandir, Canal Road, Ghodasar, Ahmedabad",
    },
  ] satisfies Venue[] as Venue[],

  days: [
    {
      id: "day-1",
      date: "2027-02-20",
      events: [
        {
          id: "sthapana",
          start: "2027-02-20T15:00",
          title: { en: "Ganesh Sthapana", hi: "गणेश स्थापना" },
        },
        {
          id: "bandoli",
          start: "2027-02-20T22:00",
          title: { en: "Bandoli", hi: "बंदोली" },
        },
      ],
    },
    {
      id: "day-2",
      date: "2027-02-21",
      tithi: { en: "Phalgun Vad 1", hi: "फाल्गुन वद - 1" },
      events: [
        {
          id: "baraat",
          start: "2027-02-21T12:30",
          title: { en: "Baraat Departure", hi: "बारात प्रस्थान" },
        },
        {
          id: "hast-milap",
          start: "2027-02-21T17:00",
          title: { en: "Hast Milap", hi: "हस्त मिलाप" },
          venue: "vivah",
        },
      ],
    },
    {
      id: "day-3",
      date: "2027-02-23",
      events: [
        {
          id: "reception",
          start: "2027-02-23T19:00",
          end: "2027-02-23T22:00",
          title: { en: "Reception", hi: "रिसेप्शन" },
          venue: "vatika",
        },
      ],
    },
  ] satisfies WeddingDay[] as WeddingDay[],

  /** The first group heads the section */
  family: [
    {
      id: "vinit",
      label: { en: "With Warm Regards", hi: "विनित" },
      names: [
        { name: { en: "Shri Sonaji Ramaji Medtiya", hi: "श्री सोनाजी रामाजी मेडतिया" } },
        { name: { en: "Shri Ganeshaji Ramaji Medtiya", hi: "श्री गणेशाजी रामाजी मेडतिया" } },
        { name: { en: "Shri Dipaji Ramaji Medtiya", hi: "श्री दिपाजी रामाजी मेडतिया" } },
        { name: { en: "Shri Lalaji Ramaji Medtiya", hi: "श्री लालाजी रामाजी मेडतिया" } },
        { name: { en: "Shri Ghisaji Khumaji Medtiya", hi: "श्री घीसाजी खुमाजी मेडतिया" } },
        { name: { en: "Shri Chenaji Khumaji Medtiya", hi: "श्री चेनाजी खुमाजी मेडतिया" } },
        { name: { en: "Shri Rameshkumar Sonaji Medtiya", hi: "श्री रमेशकुमार सोनाजी मेडतिया" } },
        { name: { en: "Shri Ashokkumar Dipaji Medtiya", hi: "श्री अशोककुमार दिपाजी मेडतिया" } },
        { name: { en: "Shri Kishorkumar Dipaji Medtiya", hi: "श्री किशोरकुमार दिपाजी मेडतिया" } },
        { name: { en: "Shri Vikram Chenaji Medtiya", hi: "श्री विक्रम चेनाजी मेडतिया" } },
        { name: { en: "Shri Manish Chenaji Medtiya", hi: "श्री मनीष चेनाजी मेडतिया" } },
        { name: { en: "Shri Viral Lalaji Medtiya", hi: "श्री विरल लालाजी मेडतिया" } },
        { name: { en: "Shri Vinod Ghisaji Medtiya", hi: "श्री विनोद घीसाजी मेडतिया" } },
        {
          name: {
            en: "Shri Premkumar Rameshkumar Medtiya",
            hi: "श्री प्रेमकुमार रमेशकुमार मेडतिया",
          },
        },
      ],
    },
    {
      id: "ashish",
      label: { en: "Divine Blessings", hi: "दिव्य आशिष" },
      names: [
        { name: { en: "Late Shri Ramaji Bhairaji Medtiya", hi: "स्व. श्री रामाजी भैराजी मेडतिया" } },
        {
          name: { en: "Late Smt. Hansaben Ramaji Medtiya", hi: "स्व. श्रीमती हंसाबेन रामाजी मेडतिया" },
        },
        { name: { en: "Late Shri Khumaji Bhairaji Medtiya", hi: "स्व. श्री खुमाजी भैराजी मेडतिया" } },
        {
          name: {
            en: "Late Smt. Dakuben Ganeshaji Medtiya",
            hi: "स्व. श्रीमती दाकुबेन गणेशाजी मेडतिया",
          },
        },
      ],
    },
    {
      id: "jamai",
      label: { en: "Sons-in-law's Families", hi: "जमाई पक्ष" },
      names: [
        {
          name: { en: "Smt. Kamlaben Champakji Dantlesa", hi: "श्रीमती कमलाबेन चंपकजी दांतलेसा" },
          place: { en: "Punadiya", hi: "पुनाडिया" },
        },
        {
          name: { en: "Smt. Vidyaben Sureshji Ramina", hi: "श्रीमती विद्याबेन सुरेशजी रामीणा" },
          place: { en: "Padarli", hi: "पादरली" },
        },
        {
          name: { en: "Smt. Rekhaben Manishji Bagrecha", hi: "श्रीमती रेखाबेन मनीषजी बागरेचा" },
          place: { en: "Sumerpur", hi: "सुमेरपुर" },
        },
        {
          name: { en: "Smt. Gitaben Himantji Chandora", hi: "श्रीमती गीताबेन हिमंतजी चांदोरा" },
          place: { en: "Sindru", hi: "सिंदरु" },
        },
        {
          name: { en: "Smt. Kanchanben Lalitji Tank", hi: "श्रीमती कंचनबेन ललीतजी टांक" },
          place: { en: "Kavrada", hi: "कवराडा" },
        },
        {
          name: { en: "Smt. Ratanben Prakashji Jalora", hi: "श्रीमती रतनबेन प्रकाशजी जालोरा" },
          place: { en: "Sanderao", hi: "सांडेराव" },
        },
      ],
    },
    {
      id: "bhua",
      label: { en: "Paternal Aunts' Families", hi: "भुआ पक्ष" },
      names: [
        {
          name: { en: "Smt. Manguben Bhuraji Jalora", hi: "श्रीमती मंगुबेन भुराजी जालोरा" },
          place: { en: "Sanderao", hi: "सांडेराव" },
        },
        {
          name: { en: "Smt. Fenshiben Hiraji Rotagan", hi: "श्रीमती फेन्शीबेन हिराजी रोटागण" },
          place: { en: "Bangdi", hi: "बांगडी" },
        },
        {
          name: { en: "Smt. Huliben Himmataji Chandora", hi: "श्रीमती हुलीबेन हिंमताजी चांदोरा" },
          place: { en: "Bhuti", hi: "भुती" },
        },
        {
          name: { en: "Smt. Radhaben Hansaji Tank", hi: "श्रीमती राधाबेन हंसाजी टांक" },
          place: { en: "Khimada", hi: "खिमाडा" },
        },
        {
          name: { en: "Smt. Pankuben Shankarji Tank", hi: "श्रीमती पंकुबेन शंकरजी टांक" },
          place: { en: "Sindru", hi: "सिंदरु" },
        },
      ],
    },
    {
      id: "nanihal",
      label: { en: "Maternal Family", hi: "ननिहाल पक्ष" },
      names: [
        { name: { en: "Late Shri Malaji Savaji Jalora", hi: "स्व. श्री मालाजी सवाजी जालोरा" } },
        { name: { en: "Shri Bhuraji Malaji Jalora", hi: "श्री भुराजी मालाजी जालोरा" } },
        { name: { en: "Shri Dudaramji Malaji Jalora", hi: "श्री दुदारामजी मालाजी जालोरा" } },
        { name: { en: "Shri Amar Dudaramji Jalora", hi: "श्री अमर दुदारामजी जालोरा" } },
        { name: { en: "Shri Pravin Dudaramji Jalora", hi: "श्री प्रविण दुदारामजी जालोरा" } },
        { name: { en: "Shri Shravan Bhuraji Jalora", hi: "श्री श्रवण भुराजी जालोरा" } },
        { name: { en: "and the entire Jalora family", hi: "एवं समस्त जालोरा परिवार" } },
      ],
    },
    {
      id: "swagat",
      label: { en: "Eager to Welcome You", hi: "स्वागत्तातुर" },
      names: [
        { name: { en: "Smt. Manjulaben Sonaji Medtiya", hi: "श्रीमती मंजुलाबेन सोनाजी मेडतिया" } },
        { name: { en: "Smt. Bhartiben Dipaji Medtiya", hi: "श्रीमती भारतीबेन दिपाजी मेडतिया" } },
        { name: { en: "Smt. Chandrikaben Lalaji Medtiya", hi: "श्रीमती चंद्रिकाबेन लालाजी मेडतिया" } },
        { name: { en: "Smt. Savita Rameshkumar Medtiya", hi: "श्रीमती सविता रमेशकुमार मेडतिया" } },
        { name: { en: "Smt. Lalita Ashokkumar Medtiya", hi: "श्रीमती ललिता अशोककुमार मेडतिया" } },
        { name: { en: "Smt. Manjula Kishorkumar Medtiya", hi: "श्रीमती मंजुला किशोरकुमार मेडतिया" } },
        { name: { en: "Smt. Kanyaben Khumaji Medtiya", hi: "श्रीमती कन्याबेन खुमाजी मेडतिया" } },
      ],
    },
  ] satisfies FamilyGroup[] as FamilyGroup[],

  children: {
    title: { en: "A Sweet Request", hi: "मीठी मनुहार" },
    text: {
      en: "There is haldi, there is chandan, there is the bond of family. Welcome to the wedding of our chacha and mama!",
      hi: "हल्दी है, चन्दन है, रिश्तो का बंधन है, मेरे चाचा एवं मामा की शादी में आपका अभिनंदन है।",
    },
    names: {
      en: "Pooja, Manisha, Harsh, Dinesh, Bhavisha, Ronak, Khushbu, Navya, Hetanshi, Kavya, Vishva, Manya, Riya",
      hi: "पूजा, मनीषा, हर्ष, दिनेश, भाविशा, रोनक, खुश्बु, नव्या, हेतांशी, काव्या, विश्वा, मान्या, रिया",
    },
    alsoTitle: { en: "We Will Welcome You Too", hi: "हम भी करेंगे आपका स्वागत" },
    alsoNames: { en: "Harshita, Payal, Prasann, Dhapu", hi: "हर्षिता, पायल, प्रसन्न, धापू" },
  },

  host: {
    id: "host",
    name: {
      en: "Shri Sonaji Ramaji Medtiya (Prajapati)",
      hi: "श्री सोनाजी रामाजी मेडतिया (प्रजापति)",
    },
    address: {
      en: "D-6, Vibhag-1, Muktajivan Society, near Bachuram Ashram, Ghodasar, Ahmedabad-380050",
      hi: "D-6, विभाग-1, मुक्तजीवन सोसायटी, बचुराम आश्रम के पास, घोडासर, अहमदाबाद-380050",
    },
    phones: ["9725593652", "9723135208"],
  } satisfies Contact as Contact,

  firms: [
    {
      id: "iron",
      name: { en: "Jayshree Charbhuja Iron Works", hi: "जयश्री चारभुजा आर्यन वर्कस" },
      address: {
        en: "10, Shivam Complex, Ghodasar, Ahmedabad",
        hi: "10, शिवम कोम्पलेक्ष, घोडासर, अहमदाबाद",
      },
      phones: ["9725593652"],
    },
    {
      id: "fashion",
      name: { en: "Shreeram Fashion", hi: "श्रीराम फेशन" },
      address: {
        en: "2, Rainbow Heights, opposite Divine Life School, New Narol, Ahmedabad-382405",
        hi: "2, रेन्बो हाईट्स, डिवान लाईफ स्कूल के सामने, न्यु नारोल, अहमदाबाद-382405",
      },
      phones: ["9662038251"],
    },
  ] satisfies Contact[] as Contact[],

  music: {
    /** Your own track: put an MP3 in /public/audio and change the path */
    src: "/audio/bansuri.mp3",
    /** Starts softly when a guest taps a language (they can mute it at the top) */
    autoplay: true,
    /** The licence of this recording asks for a credit. Remove it only if you change the music. */
    credit: {
      text: "Bansuri by MayankSingh33 (CC BY-SA 4.0), tanpura added",
      href: "https://commons.wikimedia.org/wiki/File:Indian_Folk_Classical_Flute_Music_(1).wav",
    },
  },
};

/** Card headings and sentences, then the interface wording */
export const ui = {
  ganesh: { en: "Shri Ganeshaya Namah", hi: "श्री गणेशाय नमः" },
  thakurji: { en: "Shri Thakurji Namah", hi: "श्री ठाकुरजी नमः" },
  varahi: { en: "Shri Varahi Mataya Namah", hi: "श्री वाराही माताय नमः" },
  ashapura: { en: "Shri Ashapura Mataya Namah", hi: "श्री आशापुरा माताय नमः" },
  shubhVivah: { en: "Shubh Vivah", hi: "शुभ विवाह" },
  parinay: { en: "Mangal Parinay", hi: "मंगल परिणय" },
  weds: { en: "weds", hi: "संग" },
  comeAlong: { en: "Please do not forget to come", hi: "आप भुला न जाना आने को" },
  letterTo: { en: "Dear Sir / Madam,", hi: "श्रीमान / मान्यवरजी," },
  letterBody: {
    en: "With great joy we share that, by the boundless grace of our Ishtadev Shri Thakurji and our Kuldevi Shri Ashapura Mataji, the wedding of",
    hi: "सहर्ष निवेदन है कि हमारे ईष्टदेव श्री ठाकुरजी एवं कुलदेवी श्री आशापुरा माताजी की असीम कृपासे",
  },
  letterWhen: { en: "will take place on", hi: "का शुभ विवाह" },
  /** Hindi finishes its sentence after the date; English does not need it */
  letterFixed: { en: "", hi: "को होना सुनिश्चित हुवा है।" },
  letterClose: {
    en: "On this occasion, please come with your whole family, give the bride and groom your blessings, and honour us with your presence.",
    hi: "अतः इस अवसर पर आप सहपरिवार पधारकर वर - वधु को शुभ आशिर्वाद प्रदान कर हमें अनुग्रहित करें।",
  },
  programme: { en: "Wedding Programme", hi: "वैवाहिक कार्यक्रम" },
  venues: { en: "Venues", hi: "स्थल" },
  host: { en: "Invited By", hi: "निमंत्रक" },
  firms: { en: "Our Businesses", hi: "प्रतिष्ठान" },

  timeTo: { en: "to", hi: "से" },
  timeEnd: { en: "", hi: "तक" },
  directions: { en: "Open in Google Maps", hi: "गूगल मैप पर देखें" },
  map: { en: "Map", hi: "मैप" },
  calendar: { en: "Add to calendar", hi: "कैलेंडर में जोड़ें" },
  call: { en: "Call", hi: "फ़ोन करें" },
  share: { en: "Share this invitation", hi: "निमंत्रण साझा करें" },
  copied: { en: "Link copied", hi: "लिंक कॉपी हो गया" },
  nav: {
    en: ["Invitation", "Programme", "Venues", "Hosts"],
    hi: ["निमंत्रण", "कार्यक्रम", "स्थल", "निमंत्रक"],
  },
  music: { en: ["Play music", "Pause music"], hi: ["संगीत चलाएँ", "संगीत रोकें"] },
  musicBy: { en: "Music", hi: "संगीत" },
  ganeshaAlt: { en: "Shri Ganesha idol with flower garlands", hi: "पुष्पमाला से सजे श्री गणेश" },
  quickLinks: { en: "Quick links", hi: "त्वरित लिंक" },
  switchTo: { en: "हिन्दी में देखें", hi: "View in English" },
  gateChoose: { en: "Choose your language", hi: "अपनी भाषा चुनें" },
} satisfies Record<string, Bi | { en: string[]; hi: string[] }>;

export const shlok = {
  hi: ["वक्रतुण्ड महाकाय", "सूर्यकोटि समप्रभ।", "निर्विघ्नं कुरु मे देव", "सर्वकार्येषु सर्वदा॥"],
  en: [
    "Vakratunda Mahakaya",
    "Suryakoti Samaprabha",
    "Nirvighnam Kuru Me Deva",
    "Sarvakaryeshu Sarvada",
  ],
};

/** The invitation couplet at the top of the card's letter */
export const verse = {
  hi: ["भेज रहे है, स्नेह निमंत्रण,", "प्रियवर तुम्हे बुलाने को।", "हे मानस के राजहंस,", "आप भुला न जाना आने को॥"],
  en: [
    "We send this invitation with love,",
    "dear one, to call you to us.",
    "O royal swan of our hearts,",
    "please do not forget to come.",
  ],
};
