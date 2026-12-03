export interface TimelineMoment {
  id: string;
  dateLabel: string;
  chapter: string;
  title: string;
  story: string;
  dmSender: 'hafsa' | 'sweetu';
  dmHandle: string;
  dmTime: string;
  dmLines: string[];
  dmReply?: {
    senderLabel: string;
    text: string;
  };
  reaction?: string;
}

export interface ComfortItem {
  id: string;
  iconName: 'chocolate' | 'tea' | 'sunrise' | 'mountain' | 'cat' | 'film' | 'flame';
  title: string;
  subtitle: string;
  promiseTitle: string;
  promiseBody: string;
  detailNote?: string;
}

export interface ReassuranceNote {
  id: string;
  tag: string;
  heading: string;
  body: string;
  signoff: string;
}

export const LOVE_DATA = {
  partnerName: 'Hafsa',
  nicknames: ['Gudia', 'Babu'],
  senderNickname: 'Sweetu',
  senderPlayfulTitle: 'your gol matol rasmalai',
  // August 24, 2026 — when the story began
  startDateIso: '2026-08-24T00:00:00+05:30',
  startDateDisplay: 'August 24, 2026',
  birthdayDisplay: 'November 5',
  // Local MP3 track bundled in /public/raabta-lofi.mp3 — plays directly with smooth fade-in
  youtubeVideoIds: [] as readonly string[],
  customAudioUrl: '/raabta-lofi.mp3',
  songTitle: 'Raabta · Lo-fi',

  envelope: {
    toLabel: 'For Hafsa — my Gudia, my Babu',
    fromLabel: 'From your Sweetu',
    note: 'A quiet little place on the internet, built only for you. Whenever your heart feels heavy or your mind starts overthinking, open this.',
    sealLetter: 'H',
    buttonText: 'Break the wax seal',
  },

  hero: {
    dateLine: 'Since August 24, 2026 · Saved in every message',
    headline: 'A quiet corner where you never have to overthink',
    lead: 'You once told me that with your Sweetu, you never have to change who you are. This little keepsake is my reminder to you, Hafsa: stay exactly as soft, ziddi, and naughty as you are. I am listening, I am holding on, and I am not going anywhere.',
    primaryAction: 'Read our story',
    secondaryAction: 'Open a reassurance note',
  },

  stats: [
    {
      label: 'Since our first chats',
      value: 'Aug 24',
      detail: 'The best notification of 2026',
    },
    {
      label: 'Day my favorite person was born',
      value: 'Nov 5',
      detail: 'Always worth celebrating',
    },
    {
      label: 'Chocolates owed by Sweetu',
      value: 'Unlimited',
      detail: 'Silk, Bubbly, Oreo & Ferrero Rocher',
    },
  ],

  timeline: [
    {
      id: 'first-dm',
      dateLabel: 'August 24–25, 2026',
      chapter: 'Chapter I',
      title: 'When Instagram became my favorite place',
      story:
        'We did not even need a hundred photos to feel close. It started with simple messages in late August, and before I knew it, your name lighting up my screen became the best part of every single day.',
      dmSender: 'sweetu',
      dmHandle: 'sweetu · instagram dm',
      dmTime: 'Aug 24 · Late evening',
      dmLines: [
        'Didn’t realize one chat could make every ordinary day feel this warm.',
        'Still my favorite notification.',
      ],
      reaction: 'Seen & kept forever',
    },
    {
      id: 'her-words',
      dateLabel: 'Saved in my heart',
      chapter: 'Chapter II',
      title: 'The message I still re-read when I smile',
      story:
        'You teased me as your gol matol rasmalai, called yourself ziddi and naughty, and worried you bother me too much. You never, ever bother me, Gudia. Listening to you and sambhal-ing you is my favorite thing in the world.',
      dmSender: 'hafsa',
      dmHandle: 'hafsa · saved message',
      dmTime: 'Kept close',
      dmLines: [
        'Ap mere sweetu ho, gol matol rasmalai ho 😂🤭😅',
        'Pyare se sweetu ho jiske samne mujhe khud ko badalna nhi padta — my jaisi hu ziddi naughty waisi he reh sakhti hu...',
        'I knw apko bht pareshan kr rhi my but phr b ap sunlete ho mujhe sambhal lete ho you deserve 👑 this...',
      ],
      dmReply: {
        senderLabel: 'Sweetu’s reply',
        text: 'Tum kabhi pareshan nahi karti, Babu. Stay exactly as you are — you never have to change a single thing for me.',
      },
      reaction: 'Mashallah',
    },
    {
      id: 'her-laugh',
      dateLabel: 'A promise I mean',
      chapter: 'Chapter III',
      title: 'Bringing back your “positive wala pet dard”',
      story:
        'When you told me you missed your carefree college days—and that kind of laughter that makes your stomach hurt in the happiest way—I made a quiet promise to myself.',
      dmSender: 'hafsa',
      dmHandle: 'hafsa · saved message',
      dmTime: 'A quiet confession',
      dmLines: [
        'Mujhe na ye meri hasne wali side bht pasnd hai lekin aj kal hasi mei wo positive wala pet dard b ny... ache the wo clg k din mujhe yaad aati 🥺',
      ],
      dmReply: {
        senderLabel: 'Sweetu’s promise',
        text: 'I love your hasne wali side too, Gudia. I am going to bring back that exact stomach-ache-from-laughing joy, one silly talk at a time.',
      },
      reaction: 'Promise kept',
    },
    {
      id: 'november-and-beyond',
      dateLabel: 'November 5 & every tomorrow',
      chapter: 'Chapter IV',
      title: 'Praying for your peace, and staying loyal',
      story:
        'I know the past left scars and made your soft heart afraid that people leave. You deserve a love that is gentle, steady, and full of barakah—and every day, I want to prove that with me, you are safe.',
      dmSender: 'sweetu',
      dmHandle: 'sweetu · for every tomorrow',
      dmTime: 'Always',
      dmLines: [
        'No disappearing. No mixed signals. Just loyalty, patience, warm chai, and your Sweetu right here.',
      ],
      reaction: 'InshaAllah',
    },
  ] as TimelineMoment[],

  comforts: [
    {
      id: 'chocolates',
      iconName: 'chocolate',
      title: 'Her exact chocolate list',
      subtitle: 'Zero compromises on flavor',
      promiseTitle: 'The official Gudia Chocolate Reserve',
      promiseBody:
        'Dairy Milk Silk, Dairy Milk Silk Bubbly, Dairy Milk Silk Oreo, and Ferrero Rocher. Whenever a tiny thing hurts your heart or a day feels too heavy, your Sweetu owes you all four—no questions asked.',
      detailNote: 'Dairy Milk Silk · Silk Bubbly · Silk Oreo · Ferrero Rocher',
    },
    {
      id: 'tea',
      iconName: 'tea',
      title: 'Warm cups of chai',
      subtitle: 'Slow talks and comfort',
      promiseTitle: 'Two cups, zero rush',
      promiseBody:
        'A hot cup of tea, quiet evening air, and hours of talking about everything and nothing until every overthinking thought melts away.',
    },
    {
      id: 'sunrise',
      iconName: 'sunrise',
      title: 'Mountain sunrises',
      subtitle: 'Quiet mornings, soft light',
      promiseTitle: 'Peaceful mornings ahead',
      promiseBody:
        'Cool mountain air, golden light rising over the ridges, and a calm, unhurried future where your heart finally feels completely at rest.',
    },
    {
      id: 'cats',
      iconName: 'cat',
      title: 'Cats (too much love)',
      subtitle: 'Soft paws & soft heart',
      promiseTitle: 'Stopping for every single cat',
      promiseBody:
        'Just like you, cats are soft, a little ziddi, and impossible not to adore. I promise we will stop to say hi to every single cat we ever meet.',
    },
    {
      id: 'horror',
      iconName: 'film',
      title: 'Horror movie nights',
      subtitle: 'Brave heart, cozy company',
      promiseTitle: 'You pick the scariest one',
      promiseBody:
        'Even if I jump at the quiet parts, I will watch every horror movie on your list with you—with chocolates ready for the intermission.',
    },
    {
      id: 'spicy',
      iconName: 'flame',
      title: 'Spicy food cravings',
      subtitle: 'Extra mirchi, full flavor',
      promiseTitle: 'The spiciest plates, shared together',
      promiseBody:
        'Whether it is fiery street food or your favorite spicy dish, your gol matol rasmalai is always ready to join you (with extra water on standby).',
    },
  ] as ComfortItem[],

  reassuranceNotes: [
    {
      id: 'not-leaving',
      tag: 'When you fear people leave',
      heading: 'I am not going anywhere, Babu',
      body: 'I know past heartbreak taught your mind to brace for goodbyes. You do not have to brace with me. Even on quiet days, tired days, or overthinking nights, I am staying right here—loyal, steady, and yours.',
      signoff: 'Always your Sweetu',
    },
    {
      id: 'never-a-burden',
      tag: 'When you feel you bother me',
      heading: 'You never bother me, not even once',
      body: 'You once wrote “I know apko bht pareshan kr rhi my.” Listen carefully, Gudia: talking to you, listening to every small worry, and sambhal-ing your heart is never a burden. It is a privilege I cherish.',
      signoff: 'Always listening',
    },
    {
      id: 'be-yourself',
      tag: 'When you overthink your words',
      heading: 'Stay ziddi, stay naughty, stay soft',
      body: 'You never have to edit yourself around me or worry if you are “too sensitive.” Your softness is not a weakness—it is what makes your heart so rare and Mashallah so beautiful.',
      signoff: 'Your gol matol rasmalai',
    },
    {
      id: 'laugh-again',
      tag: 'When your heart feels heavy',
      heading: 'Your hasne wali side is safe here',
      body: 'Life has been heavy lately, I know. Take all the time you need. Whenever you are ready, I am right here with silly jokes and warm chats until you get that positive wala pet dard from laughing again.',
      signoff: 'Rooting for your smile',
    },
    {
      id: 'sweet-craving',
      tag: 'Emergency comfort protocol',
      heading: 'Breathe, drink water, and think of Ferrero Rocher',
      body: 'Step one: unclench your shoulders. Step two: remember that Allah is with you, and your Sweetu is one text away. Step three: collect one Dairy Milk Silk Oreo or Bubbly from me as soon as possible.',
      signoff: 'Redeemable anytime',
    },
    {
      id: 'dua-note',
      tag: 'A quiet prayer for you',
      heading: 'You are always in my duas, Hafsa',
      body: 'More than anything else, I pray Allah protects your heart from every hurt, fills your future with sukoon and barakah, and writes only kindness, loyalty, and gentle days for you.',
      signoff: 'Ameen',
    },
  ] as ReassuranceNote[],

  finale: {
    eyebrow: 'One last question from your Sweetu',
    question:
      'Will you let me stay by your side—through every overthinking night, every cup of chai, and every sunrise ahead?',
    yesLabel: 'Yes, always',
    noLabels: [
      'No',
      'Are you sure, Gudia?',
      'Think of the Ferrero Rocher',
      'What about Dairy Milk Silk?',
      'Nice try, ziddi',
      'Only Yes is allowed',
    ],
    promiseHeading: 'My promise & dua for you, Hafsa',
    promiseParagraphs: [
      'Thank you for trusting me with your soft heart, your late-night thoughts, and your laughter. You deserve a future filled with warmth, loyalty, and deep sukoon—never doubt, never pain.',
      'May Allah always keep you close to Him, heal every quiet ache from the past, protect your smile, and bless us with goodness, patience, and barakah in everything ahead. Ameen.',
    ],
    urduCouplet: [
      'Alfaz kam pad gaye duaon mein teri,',
      'Humne keh kar InshaAllah, apna har kal tere naam kar diya.',
    ],
    signature: 'Forever yours, Sweetu',
  },
} as const;
