/**
 * ════════════════════════════════════════════════════════════════════════
 *  ALL INVITATION DATA LIVES HERE. Replace the sample values with your own.
 *
 *  - Every text has two versions: en (English) and hi (Hindi).
 *  - Dates and times: "YYYY-MM-DDTHH:MM" in 24-hour form. The site prints them
 *    as 12-hour times in both languages, and weekdays are worked out for you.
 *  - Venue links: paste the Google Maps "Share" link into `mapsUrl`.
 *    If it is empty, a Google Maps search for `mapsQuery` opens instead.
 * ════════════════════════════════════════════════════════════════════════
 */

export type Bi = { en: string; hi: string };

export type Emblem =
  | "kalash"
  | "thali"
  | "diya"
  | "mehndi"
  | "haldi"
  | "mayra"
  | "sangeet"
  | "baraat"
  | "varmala"
  | "phere"
  | "feast"
  | "reception"
  | "vidai";

export type Venue = {
  id: string;
  name: Bi;
  address: Bi;
  note: Bi;
  mapsUrl?: string;
  mapsQuery: string;
  /** Pin position on the illustrated map, in % */ pin: [number, number];
};
export type WeddingEvent = {
  id: string;
  emblem: Emblem;
  start: string;
  end?: string;
  title: Bi;
  text: Bi;
  dress?: Bi;
  venue: string;
};
export type WeddingDay = {
  id: string;
  theme: "mehndi" | "haldi" | "vivah" | "vidai";
  date: string;
  title: Bi;
  tithi: Bi;
  line: Bi;
  events: WeddingEvent[];
};

export const wedding = {
  couple: {
    /** Order: first name on the card, then second */
    groom: {
      name: { en: "Aarav", hi: "आरव" },
      full: { en: "Aarav Singh Rathore", hi: "आरव सिंह राठौड़" },
      relation: { en: "Son of", hi: "सुपुत्र" },
      parents: {
        en: "Smt. Sunita and Shri Vikram Singh Rathore",
        hi: "श्रीमती सुनीता एवं श्री विक्रम सिंह राठौड़",
      },
      grandparents: {
        en: "Grandson of Smt. Gulab Devi and Late Shri Bhanwar Singh Rathore",
        hi: "सुपौत्र: श्रीमती गुलाब देवी एवं स्व. श्री भंवर सिंह राठौड़",
      },
      place: { en: "Jodhpur, Rajasthan", hi: "जोधपुर, राजस्थान" },
    },
    bride: {
      name: { en: "Meera", hi: "मीरा" },
      full: { en: "Meera Shekhawat", hi: "मीरा शेखावत" },
      relation: { en: "Daughter of", hi: "सुपुत्री" },
      parents: {
        en: "Smt. Kamla and Shri Rajendra Singh Shekhawat",
        hi: "श्रीमती कमला एवं श्री राजेन्द्र सिंह शेखावत",
      },
      grandparents: {
        en: "Granddaughter of Smt. Rukmani Devi and Shri Mohan Singh Shekhawat",
        hi: "सुपौत्री: श्रीमती रुक्मणी देवी एवं श्री मोहन सिंह शेखावत",
      },
      place: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान" },
    },
    initials: { en: "A & M", hi: "आ & मी" },
  },

  /** The auspicious moment: used by the hero, the letter and the countdown */
  muhurat: {
    start: "2027-02-20T21:15",
    /** India Standard Time, so the countdown is right for guests abroad too */
    utcOffset: "+05:30",
    tithi: { en: "Magha Shukla Paksha, Vikram Samvat 2083", hi: "माघ शुक्ल पक्ष, विक्रम संवत् २०८३" },
    city: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान" },
  },

  venues: [
    {
      id: "mahal",
      name: { en: "Mayur Mahal Palace", hi: "मयूर महल पैलेस" },
      address: { en: "Lake Pichola Road, Udaipur 313001", hi: "पिछोला झील मार्ग, उदयपुर ३१३००१" },
      note: { en: "Wedding, baraat and stay", hi: "विवाह, बारात एवं आवास" },
      mapsQuery: "Lake Pichola, Udaipur, Rajasthan",
      pin: [24, 46],
    },
    {
      id: "bagh",
      name: { en: "Suraj Bagh Lawns", hi: "सूरज बाग़ लॉन्स" },
      address: { en: "Fateh Sagar Road, Udaipur 313004", hi: "फतेह सागर मार्ग, उदयपुर ३१३००४" },
      note: { en: "Haldi and Sangeet", hi: "हल्दी एवं संगीत" },
      mapsQuery: "Fateh Sagar Lake, Udaipur, Rajasthan",
      pin: [58, 24],
    },
    {
      id: "haveli",
      name: { en: "Shekhawat Haveli", hi: "शेखावत हवेली" },
      address: {
        en: "Jagdish Chowk, Old City, Udaipur 313001",
        hi: "जगदीश चौक, पुराना शहर, उदयपुर ३१३००१",
      },
      note: { en: "Ganesh Sthapana, Mehndi and Vidai", hi: "गणेश स्थापना, मेहंदी एवं विदाई" },
      mapsQuery: "Jagdish Temple, Udaipur, Rajasthan",
      pin: [74, 47],
    },
    {
      id: "darbar",
      name: { en: "Darbar Hall, Rathore Niwas", hi: "दरबार हॉल, राठौड़ निवास" },
      address: { en: "Sardarpura, Jodhpur 342003", hi: "सरदारपुरा, जोधपुर ३४२००३" },
      note: { en: "Griha Pravesh and Reception", hi: "गृह प्रवेश एवं प्रीतिभोज" },
      mapsQuery: "Sardarpura, Jodhpur, Rajasthan",
      pin: [78, 12],
    },
  ] satisfies Venue[] as Venue[],

  days: [
    {
      id: "day-1",
      theme: "mehndi",
      date: "2027-02-18",
      title: { en: "Mehndi", hi: "मेहंदी" },
      tithi: { en: "The first lamp is lit", hi: "प्रथम दीप प्रज्वलन" },
      line: {
        en: "Ganpati is welcomed first, and henna paints the story on her hands.",
        hi: "सर्वप्रथम गणपति का आह्वान, फिर हथेलियों पर रचेगी प्रेम की मेहंदी।",
      },
      events: [
        {
          id: "ganesh",
          emblem: "kalash",
          start: "2027-02-18T09:00",
          end: "2027-02-18T11:00",
          title: { en: "Ganesh Sthapana", hi: "गणेश स्थापना" },
          text: {
            en: "Lord Ganesha is invited to bless every ritual that follows.",
            hi: "विघ्नहर्ता श्री गणेश का पूजन एवं मंगल कलश की स्थापना।",
          },
          dress: { en: "Yellow or saffron", hi: "पीला या केसरिया" },
          venue: "haveli",
        },
        {
          id: "welcome",
          emblem: "feast",
          start: "2027-02-18T12:30",
          end: "2027-02-18T15:00",
          title: { en: "Welcome Feast", hi: "स्वागत भोज" },
          text: {
            en: "Dal baati churma, folk songs and a seat for everyone.",
            hi: "दाल-बाटी-चूरमा, लोकगीत और अपनों का साथ।",
          },
          venue: "haveli",
        },
        {
          id: "mehndi",
          emblem: "mehndi",
          start: "2027-02-18T16:00",
          end: "2027-02-18T20:00",
          title: { en: "Mehndi Rasm", hi: "मेहंदी रस्म" },
          text: {
            en: "An evening of henna, banna-banni songs and Ghoomar.",
            hi: "मेहंदी, बन्ना-बन्नी के गीत और घूमर की संध्या।",
          },
          dress: { en: "Shades of green", hi: "हरे रंग की छटा" },
          venue: "haveli",
        },
      ],
    },
    {
      id: "day-2",
      theme: "haldi",
      date: "2027-02-19",
      title: { en: "Haldi and Sangeet", hi: "हल्दी एवं संगीत" },
      tithi: { en: "Turmeric by day, music by night", hi: "दिन में हल्दी, रात में संगीत" },
      line: {
        en: "A morning the colour of marigolds, and a night that dances till the stars tire.",
        hi: "गेंदे-सी पीली सुबह और तारों तक थिरकती रात।",
      },
      events: [
        {
          id: "haldi",
          emblem: "haldi",
          start: "2027-02-19T10:00",
          end: "2027-02-19T12:30",
          title: { en: "Haldi Pithi", hi: "हल्दी पीठी" },
          text: {
            en: "Turmeric, sandalwood and plenty of mischief from the cousins.",
            hi: "हल्दी-चंदन का उबटन और भाई-बहनों की शरारतें।",
          },
          dress: { en: "Marigold yellow", hi: "गेंदा पीला" },
          venue: "bagh",
        },
        {
          id: "mayra",
          emblem: "mayra",
          start: "2027-02-19T13:00",
          end: "2027-02-19T16:00",
          title: { en: "Mayra (Bhaat)", hi: "मायरा (भात)" },
          text: {
            en: "The maternal uncles arrive with chunari, gifts and blessings.",
            hi: "ननिहाल पक्ष द्वारा चुनरी, उपहार एवं आशीर्वाद।",
          },
          dress: { en: "Traditional bandhani", hi: "पारंपरिक बांधनी" },
          venue: "bagh",
        },
        {
          id: "sangeet",
          emblem: "sangeet",
          start: "2027-02-19T19:00",
          end: "2027-02-19T23:00",
          title: { en: "Sangeet Sandhya", hi: "संगीत संध्या" },
          text: {
            en: "Dhol, Kalbeliya and both families on one stage.",
            hi: "ढोल, कालबेलिया और दोनों परिवार एक मंच पर।",
          },
          dress: { en: "Royal blue and silver", hi: "राजसी नीला एवं रजत" },
          venue: "bagh",
        },
      ],
    },
    {
      id: "day-3",
      theme: "vivah",
      date: "2027-02-20",
      title: { en: "Vivah", hi: "विवाह" },
      tithi: { en: "Seven steps, seven promises", hi: "सात फेरे, सात वचन" },
      line: {
        en: "Before the sacred fire, two families become one.",
        hi: "पवित्र अग्नि के साक्षी में दो परिवार होंगे एक।",
      },
      events: [
        {
          id: "baraat",
          emblem: "baraat",
          start: "2027-02-20T17:00",
          end: "2027-02-20T18:30",
          title: { en: "Baraat and Toran", hi: "बारात एवं तोरण" },
          text: {
            en: "The groom rides in with elephants, dhol and dancing.",
            hi: "हाथी, ढोल और नाचते बारातियों संग वर का आगमन।",
          },
          dress: { en: "Safa for all the men", hi: "सभी पुरुषों के लिए साफा" },
          venue: "mahal",
        },
        {
          id: "varmala",
          emblem: "varmala",
          start: "2027-02-20T19:00",
          end: "2027-02-20T20:00",
          title: { en: "Varmala", hi: "वरमाला" },
          text: {
            en: "Garlands are exchanged under a shower of rose petals.",
            hi: "पुष्प वर्षा के बीच जयमाल।",
          },
          venue: "mahal",
        },
        {
          id: "bhoj",
          emblem: "feast",
          start: "2027-02-20T20:00",
          end: "2027-02-20T23:00",
          title: { en: "Wedding Feast", hi: "प्रीतिभोज" },
          text: { en: "A royal Mewari thali by the lakeside.", hi: "झील किनारे राजसी मेवाड़ी थाली।" },
          venue: "mahal",
        },
        {
          id: "phere",
          emblem: "phere",
          start: "2027-02-20T21:15",
          title: { en: "Phere, the Muhurat", hi: "फेरे, शुभ मुहूर्त" },
          text: {
            en: "Seven rounds of the holy fire. Please stay and bless them.",
            hi: "अग्नि के सात फेरे। कृपया पधारकर आशीर्वाद दें।",
          },
          dress: { en: "Red and gold", hi: "लाल एवं स्वर्णिम" },
          venue: "mahal",
        },
      ],
    },
    {
      id: "day-4",
      theme: "vidai",
      date: "2027-02-21",
      title: { en: "Vidai and Reception", hi: "विदाई एवं स्वागत समारोह" },
      tithi: { en: "A new home awaits", hi: "नए आँगन की ओर" },
      line: {
        en: "A tearful goodbye at dawn, and a glittering welcome by night.",
        hi: "भोर की नम विदाई और रात का जगमगाता स्वागत।",
      },
      events: [
        {
          id: "vidai",
          emblem: "vidai",
          start: "2027-02-21T07:00",
          end: "2027-02-21T08:30",
          title: { en: "Vidai", hi: "विदाई" },
          text: {
            en: "With rice, tears and every good wish, we send her home.",
            hi: "अक्षत, अश्रु और आशीषों संग बिटिया की विदाई।",
          },
          venue: "haveli",
        },
        {
          id: "reception",
          emblem: "reception",
          start: "2027-02-21T19:30",
          end: "2027-02-21T23:00",
          title: { en: "Griha Pravesh and Reception", hi: "गृह प्रवेश एवं आशीर्वाद समारोह" },
          text: {
            en: "Dinner, blessings and photographs with the newlyweds.",
            hi: "नवदंपति को आशीर्वाद एवं प्रीतिभोज।",
          },
          dress: { en: "Formal Indian", hi: "भारतीय परिधान" },
          venue: "darbar",
        },
      ],
    },
  ] satisfies WeddingDay[] as WeddingDay[],

  travel: [
    {
      id: "air",
      label: { en: "By air", hi: "हवाई मार्ग" },
      name: { en: "Maharana Pratap Airport, Udaipur", hi: "महाराणा प्रताप हवाई अड्डा, उदयपुर" },
      mapsQuery: "Maharana Pratap Airport Udaipur",
    },
    {
      id: "rail",
      label: { en: "By train", hi: "रेल मार्ग" },
      name: { en: "Udaipur City Railway Station", hi: "उदयपुर सिटी रेलवे स्टेशन" },
      mapsQuery: "Udaipur City Railway Station",
    },
  ] as { id: string; label: Bi; name: Bi; mapsUrl?: string; mapsQuery: string }[],

  family: [
    {
      id: "darshan",
      label: { en: "Darshanabhilashi", hi: "दर्शनाभिलाषी" },
      names: [
        { en: "Shri Mohan Singh Shekhawat", hi: "श्री मोहन सिंह शेखावत" },
        { en: "Shri Vikram Singh Rathore", hi: "श्री विक्रम सिंह राठौड़" },
        { en: "Shri Rajendra Singh Shekhawat", hi: "श्री राजेन्द्र सिंह शेखावत" },
      ],
    },
    {
      id: "swagat",
      label: { en: "Swagatotsuk", hi: "स्वागतोत्सुक" },
      names: [
        { en: "Karan and Nisha Rathore", hi: "करण एवं निशा राठौड़" },
        { en: "Abhay and Pooja Shekhawat", hi: "अभय एवं पूजा शेखावत" },
        { en: "Digvijay Singh Rathore", hi: "दिग्विजय सिंह राठौड़" },
      ],
    },
    {
      id: "vineet",
      label: { en: "Vineet", hi: "विनीत" },
      names: [
        { en: "The Rathore Family, Jodhpur", hi: "समस्त राठौड़ परिवार, जोधपुर" },
        { en: "The Shekhawat Family, Udaipur", hi: "समस्त शेखावत परिवार, उदयपुर" },
      ],
    },
  ] as { id: string; label: Bi; names: Bi[] }[],

  children: {
    title: { en: "A request from the little ones", hi: "बाल मनुहार" },
    text: {
      en: "Our mama is getting married, so you simply have to come!",
      hi: "मेरे मामा की शादी में ज़लूल-ज़लूल आना!",
    },
    names: { en: "Vihaan, Anaya, Kabir and Tara", hi: "विहान, अनाया, कबीर एवं तारा" },
  },

  rsvp: [
    {
      id: "groom",
      label: { en: "Groom's family", hi: "वर पक्ष" },
      name: { en: "Karan Rathore", hi: "करण राठौड़" },
      /** Digits with country code */ phone: "910000000001",
    },
    {
      id: "bride",
      label: { en: "Bride's family", hi: "वधू पक्ष" },
      name: { en: "Abhay Shekhawat", hi: "अभय शेखावत" },
      phone: "910000000002",
    },
  ] as { id: string; label: Bi; name: Bi; phone: string }[],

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

/** Fixed interface wording */
export const ui = {
  ganesh: { en: "Shri Ganeshaya Namah", hi: "श्री गणेशाय नमः" },
  weds: { en: "weds", hi: "संग" },
  invite: {
    en: "Together with their families, invite you to their wedding",
    hi: "दोनों परिवार आपको विवाहोत्सव में सादर आमंत्रित करते हैं",
  },
  scroll: { en: "Scroll to enter", hi: "भीतर पधारें" },
  padharo: { en: "Padharo Mhare Desh", hi: "पधारो म्हारे देस" },
  padharoSub: { en: "Come, be welcomed to our land", hi: "आपके पगफेरे से आँगन महके" },
  shlokMeaning: {
    en: "O Lord with the curved trunk and mighty form, radiant as ten million suns, keep every one of our undertakings free of obstacles, always.",
    hi: "घुमावदार सूंड और विशाल काया वाले, करोड़ों सूर्यों के समान तेजस्वी प्रभु, हमारे सभी शुभ कार्य सदा निर्विघ्न पूर्ण करें।",
  },
  letterTo: { en: "Dear family and friends,", hi: "मान्यवर," },
  letterBody: {
    en: "With the grace of Lord Ganesha and the blessings of our elders, we joyfully invite you and your family to the wedding of our children",
    hi: "परमपिता परमेश्वर की असीम कृपा एवं पूर्वजों के आशीर्वाद से हमारे यहाँ मंगल परिणय की शुभ वेला आई है। इस पावन अवसर पर आप सपरिवार सादर आमंत्रित हैं।",
  },
  letterClose: {
    en: "Your presence will be our greatest blessing.",
    hi: "आपकी गरिमामयी उपस्थिति ही हमारा सौभाग्य होगी।",
  },
  muhurat: { en: "Auspicious muhurat", hi: "शुभ मुहूर्त" },
  at: { en: "at", hi: "समय" },
  coupleTitle: { en: "The Bride and Groom", hi: "वर एवं वधू" },
  coupleSub: { en: "Two hearts, two houses, one promise", hi: "दो हृदय, दो कुल, एक वचन" },
  countdown: { en: "The blessed hour is near", hi: "शुभ घड़ी आने में शेष" },
  countdownDone: { en: "The celebrations have begun", hi: "मंगल वेला आ गई" },
  units: { en: ["Days", "Hours", "Minutes", "Seconds"], hi: ["दिन", "घंटे", "मिनट", "सेकंड"] },
  programme: { en: "Four Days of Celebration", hi: "मांगलिक कार्यक्रम" },
  programmeSub: { en: "Every ritual, its time and its place", hi: "प्रत्येक रस्म, उसका समय एवं स्थान" },
  day: { en: "Day", hi: "दिवस" },
  dress: { en: "Dress", hi: "परिधान" },
  directions: { en: "Open in Google Maps", hi: "गूगल मैप पर देखें" },
  calendar: { en: "Add to calendar", hi: "कैलेंडर में जोड़ें" },
  onwards: { en: "onwards", hi: "से" },
  baraatTitle: { en: "The Baraat Arrives", hi: "बारात आगमन" },
  sangeetTitle: { en: "A Night of Song", hi: "सुरों की रात" },
  venues: { en: "Where to Find Us", hi: "विवाह स्थल" },
  venuesSub: { en: "Tap a place to open directions", hi: "मार्ग देखने हेतु स्थान को छुएँ" },
  travel: { en: "Getting here", hi: "यहाँ कैसे पहुँचें" },
  family: { en: "With Love, Our Families", hi: "हमारे परिवार की ओर से" },
  rsvp: { en: "Will You Join Us?", hi: "आपकी प्रतीक्षा रहेगी" },
  rsvpSub: {
    en: "A short message helps us prepare your welcome. Your blessings are the only gift we wish for.",
    hi: "आपके आगमन की सूचना से हमें स्वागत की तैयारी में सुविधा होगी। आपका आशीर्वाद ही हमारा उपहार है।",
  },
  whatsapp: { en: "Reply on WhatsApp", hi: "व्हाट्सऐप पर उत्तर दें" },
  call: { en: "Call", hi: "फ़ोन करें" },
  rsvpMessage: {
    en: "Khamma Ghani! We would love to attend the wedding of",
    hi: "खम्मा घणी! हम विवाह में अवश्य पधारेंगे:",
  },
  share: { en: "Share this invitation", hi: "निमंत्रण साझा करें" },
  copied: { en: "Link copied", hi: "लिंक कॉपी हो गया" },
  thanks: { en: "With folded hands and full hearts", hi: "सादर प्रणाम सहित" },
  nav: {
    en: ["Couple", "Programme", "Venues", "Reply"],
    hi: ["वर-वधू", "कार्यक्रम", "स्थल", "उत्तर दें"],
  },
  music: { en: ["Play music", "Pause music"], hi: ["संगीत चलाएँ", "संगीत रोकें"] },
  switchTo: { en: "हिन्दी में देखें", hi: "View in English" },
  gateTitle: { en: "Shubh Vivah", hi: "शुभ विवाह" },
  gateLoading: { en: "The palace doors are being decorated", hi: "द्वार सजाए जा रहे हैं" },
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
