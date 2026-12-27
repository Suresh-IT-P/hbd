/* =========================================================================
   config.js  ·  "Your Name in Lights"  ·  Birthday-Website V3
   -------------------------------------------------------------------------
   EVERYTHING you can change lives in this one file: her name, your photos,
   the song, your message and every word on the screen. You never need to
   touch any other file.

   How to edit safely (no coding needed):
   1. Change only the words between the quote marks "like this".
      Apostrophes are fine inside them:  "I'm here"  works.
   2. Keep the commas at the ends of lines exactly where they are.
   3. Your message (part 7) sits between two backticks  `  ...  `
      Type it line by line. Leave ONE empty line to start a new card.
      Never type a backtick inside it.
   4. Save, then open  index.html?preview  in your browser. It skips the
      countdown and lists "rehearsal notes" if anything needs fixing.
   5. Lines that start with // are notes for you. The page ignores them.
   ========================================================================= */
window.BDAY_CONFIG = {

  /* ---------- 1. Who it's for --------------------------------------------- */
  name: "Keerthipriya",  // her name, the way you'd write it in a sentence
  nickname: "Chellow",   // what you call her. "" = use her name instead
  lights: "",            // what the sign spells at the big moment.
                         // "" = her name. Up to 20 letters; spaces allowed.
                         // Examples: "BAABYY", "HBD BABY". Two words can wrap to two lines.
  portrait: "assets/images/IMG_20260815_125431_666.jpg",   // her picture for the "Starring" slide. "" = none

  /* ---------- 2. Who it's from -------------------------------------------- */
  from: "Suresh",        // your name. "" = your name is never shown anywhere
  replyLink: "",         // optional: a link she can tap at the very end to message you,
                         // e.g. "https://wa.me/6281234567890". "" = no button

  /* ---------- 3. Dates and clocks ----------------------------------------- */
  birthdayDate: "2027-03-30 00:01", // "YYYY-MM-DD" or "YYYY-MM-DD HH:MM" (local time)
                         // Before midnight of that day the page stays locked and shows
                         // a countdown. "" = never locked.
                         // Testing? Open index.html?preview to skip the lock.
  locale: "en-US",       // how dates are written: "en-US", "en-GB", "id-ID", ...
  clock: "12h",          // "12h" shows 12:03 AM, "24h" shows 00:03

  /* ---------- 4. The cake -------------------------------------------------- */
  age: 16,               // optional. A number like 24 puts number candles "2" and "4"
                         // on the cake. null = plain candles instead
  candles: 5,            // how many plain candles when age is null (1 to 9)

  /* ---------- 5. Photos (up to 60, any shape) ------------------------------ */
  // Every photo is shown whole, never cropped.
  // Optional per-photo fields:
  //   caption: ""      short line shown under the photo
  //   date: ""         date / chapter label above the caption
  //   look: ""         visual effect tuned to the photo ("warm-glow", "golden-portrait",
  //                    "moonlight", "streetlight", "dreamy-night", "cinema-night",
  //                    "warm-night", "soft-morning", "vintage-film", "rose-dream",
  //                    "playful-pop", "letter-crisp")
  //   rotate: 0        90, -90 or 180 to straighten sideways photos without editing originals
  // Ordered chronologically into chapters; letters & chats are in reading order.
  // Note: IMG_20261022_142920.jpg is a re-saved copy of IMG_20261022_075531.jpg, so it's omitted below.
  photos: [
    // Chapter 1 — First Meet (15 Aug 2026)
    { src: "assets/images/IMG_20260815_112332.jpg", date: "15 Aug 2026 · Namma First Meet", look: "warm-glow", caption: "Idhu dhaan namma start di chellow — ellame inga dhaan aarambichuchu!" },
    { src: "assets/images/IMG_20260815_112341.jpg", date: "15 Aug 2026 · First Meet", look: "warm-glow", rotate: 90, caption: "Konjam saanjirundhaalum semma special photo idhu!" },
    { src: "assets/images/IMG_20260815_125431_666.jpg", date: "15 Aug 2026 · En Thangoo", look: "golden-portrait", caption: "Andha siripum andha jhumka-vum… sema azhagu di maa!" },

    // Chapter 2 — Night Walk (24 Sep 2026)
    { src: "assets/images/IMG_20260924_203104.jpg", date: "24 Sep 2026 · Evening Vibes", look: "moonlight", caption: "Silent-aana evening, en pakkathula un azhagaana smile." },
    { src: "assets/images/IMG_20260924_203226.jpg", date: "24 Sep 2026 · Streetlight Night", look: "streetlight", caption: "Streetlight velichathula un kooda nadandha sweet night." },
    { src: "assets/images/IMG_20260924_203235.jpg", date: "24 Sep 2026 · Streetlight Glow", look: "streetlight", caption: "Endha plan-um illa… aana un kooda irundha best time idhu." },
    { src: "assets/images/IMG_20260924_203236.jpg", date: "24 Sep 2026 · One Second Later", look: "dreamy-night", caption: "Konjam blur-ah irundhaalum, romba real-aana memory di." },

    // Chapter 3 — Evening Ride & Night Walk (21 Oct 2026)
    { src: "assets/images/IMG_20261021_202748.jpg", date: "21 Oct 2026 · Night Ride", look: "moonlight", caption: "Kelambum munnaadi gold vandi pakkathula oru quick click." },
    { src: "assets/images/IMG_20261021_202816.jpg", date: "21 Oct 2026 · Night Walk", look: "cinema-night", caption: "Un kooda pesitte nadakkum bodhu time poradhe theriyadhu." },
    { src: "assets/images/IMG_20261021_202828.jpg", date: "21 Oct 2026 · Night Walk", look: "cinema-night", caption: "Light ellam minnudhu… aana namma siripu dhaan mass!" },
    { src: "assets/images/IMG_20261021_202907.jpg", date: "21 Oct 2026 · Un Turn", look: "warm-night", caption: "Camera un kaiyila poona udane scene total-ah maariduchu!" },
    { src: "assets/images/IMG_20261021_202912.jpg", date: "21 Oct 2026 · Fav Angle", look: "warm-night", caption: "Pakkathula ninnu edutha simple & sweet memory." },

    // Chapter 4 — Morning Memories (22 Oct 2026)
    { src: "assets/images/IMG_20261022_075512.jpg", date: "22 Oct 2026 · Morning Time", look: "soft-morning", caption: "Kaalaila 7:55-ku un kooda start aana happy morning." },
    { src: "assets/images/IMG_20261022_075514.jpg", date: "22 Oct 2026 · Morning Smile", look: "soft-morning", caption: "Rendu second kalichu adhe cute smile di thangoo!" },
    { src: "assets/images/IMG_20261022_075526.jpg", date: "22 Oct 2026 · Fav View", look: "soft-morning", caption: "En favourite person close-up — day-vey azhaga aayiduchu." },
    { src: "assets/images/IMG_20261022_075531.jpg", date: "22 Oct 2026 · Side by Side", look: "warm-glow", caption: "Andha chinna smirk paaru… sema photo idhu chellow!" },

    // Chapter 5 — Snapchat Moments (22 Oct 2026)
    { src: "assets/images/Snapchat-253907215.jpg", date: "22 Oct 2026 · Natural Glow", look: "soft-morning", caption: "Filter-ey venam di… un smile-ey podhum!" },
    { src: "assets/images/Snapchat-724423672.jpg", date: "22 Oct 2026 · Happy Snap", look: "warm-glow", rotate: -90, caption: "Nalla sirichu, sandhosama save panna innoru memory." },
    { src: "assets/images/Snapchat-703740815.jpg", date: "22 Oct 2026 · Retro Hearts", look: "vintage-film", caption: "Konjam retro vibe, kutty hearts, forever memory." },
    { src: "assets/images/Snapchat-962911436.jpg", date: "22 Oct 2026 · Pink Hearts", look: "rose-dream", caption: "Soft dream maari oru cute blurry snap di!" },
    { src: "assets/images/Snapchat-1812805718.jpg", date: "22 Oct 2026 · Comedy Time", look: "playful-pop", rotate: -90, caption: "Rendu perum full comedy piece… marakkave mudiyadhu loosu!" },

    // Chapter 6 — Your Words & Promises (in reading order)
    { src: "assets/images/Screenshot_20261117_053232.jpg", date: "17 Nov 2026 · Un Letter (1/3)", look: "letter-crisp", caption: "Nee ezhudhuna first line-lendhe manasu niranjiduchu..." },
    { src: "assets/images/Screenshot_20261117_053238.jpg", date: "17 Nov 2026 · Un Letter (2/3)", look: "letter-crisp", caption: "...ovvoru vaarthaiyum enakku romba romba precious di." },
    { src: "assets/images/Screenshot_20261117_053225.jpg", date: "17 Nov 2026 · Un Letter (3/3)", look: "letter-crisp", caption: "Indha promise ellam eppovume en manasula irukkum thangoo." },
    { src: "assets/images/WhatsApp Image 2026-12-27 at 10.16.15 AM (1).jpeg", date: "27 Dec 2026 · 8:41 AM · Promise", look: "letter-crisp", caption: "“Bike la slow ah ponum ok va” — evlo paasam paaru unakku!" },
    { src: "assets/images/WhatsApp Image 2026-12-27 at 10.16.15 AM.jpeg", date: "27 Dec 2026 · 9:14 AM · Eppovume", look: "letter-crisp", caption: "Enna purinjikittu, koodave irukkuradhukku romba thanks chellow!" }
  ],
  photosPasscode: "3003", // passcode to unlock scene 3 (photos). "" = no passcode
  bearStickers: [         // transparent animated bear stickers from assets/GIF/ ("" or [] = off)
    "assets/GIF/milk-and-mocha (1).webp",
    "assets/GIF/clean/hug.png",
    "assets/GIF/clean/kiss.png",
    "assets/GIF/milk-and-mocha.webp",
    "assets/GIF/milk-mocha-bear-falling.webp",
    "assets/GIF/play-fight.webp",
    "assets/GIF/clean/choco.png",
    "assets/GIF/clean/iloveyou.png"
  ],

  /* ---------- 6. Music ----------------------------------------------------- */
  music: {
    src: "assets/audio/hbd.mp3",   // "" = no music at all
    volume: 0.9,                   // 0 (silent) to 1 (full)
    // At the big moment the room sings "happy birthday dear ..." and her name
    // lights up exactly on the name. These three numbers fit hbd.mp3 only.
    // Using another song? Leave them alone: when your song is a different
    // length, the page notices and restarts your song from the top instead.
    nameAt: 50.36,                 // the second where hbd.mp3 sings the name
    beat: 0.673,                   // seconds per beat (89 beats a minute)
    songLength: 77.45              // how long hbd.mp3 is, in seconds
  },

  /* ---------- 7. Your message ---------------------------------------------- */
  // One line here = one line on a card. An EMPTY line starts the next card.
  // Up to 5 lines fit on a card; a longer card is split into smaller cards for you.
  // No empty lines at all? Then the lines are grouped into cards of about 3.
  // Every word is shown exactly as you type it.
  message: `
💗 Happiest Birthdayyy Keerthiiii! 🎂🦋
Happiest birthdayyy diii maa! 🥳😘❤️
En uyirukku uyiraana chellowww,
indha naal un life-la romba special!

Enna solli start panradhu nu
theriyala chellowww... 🥹💕
Unakku birthday wish panradhu mattum illa,
namma sweet memories-ahyum thirumbi paakalaam nu dhaan
indha chinna letter unakkaga. 🫶

First of all, en chellowww
nee eppovume happy-ah irukkanum di maa.
Un face-la irukkura andha azhagaana smile
eppovume maraiyama irukkanum.
Seriyaa thangooo? 🥺❤️

Namma first pesuna days nyabagam irukka?
Appolendhu evlo silly conversations,
random talks, teasing, comedy,
chinna chinna sandaigal nu
evlo azhagaana memories create pannirukkom! 💕

Sila neram enna pesuromne theriyama
non-stop-ah pesitte iruppom paaru 😂
Aana un kooda irundha andha moments dhaan
en life-la romba romba special,
chellowww. ✨❤️

Un kooda pesumbodhu
time poradhe theriyadhu thangooo...
Oru chinna conversation kooda
en full day-vey happiness-ah maathidum! 🥹

Unnudaiya kutty kutty reactions,
andha childish behaviour,
nee panra cute-aana teasing ellame
enakku thani azhagu dii loosuuu! 😚🦋

Sometimes romba cute-ah behave pannuva,
sometimes semma torture pannuva! 😂
Aana rendu perum serndhu create panna
ovvoru memory-um enakku romba special dhaan
en thangooo. 🫂❤️

Namma serndhu siricha moments,
heart open panni emotional-ah pesina nights,
random thoughts, namma mattum purinjikira silly things...
Idhellam ninaikkumbodhu
automatick-ah oru smile varum di maa! 🥹💗

Unkitta sometimes naan over-ah pesirukkalam,
konjam childish-ah nadandhirukkalam...
Aana namma bond enakku eppovume close to heart.
Eppovume ippadiye comfortable-ah, free-ah,
happy-ah pesikitte irukkanum nu dhaan en aasai. 🫶

And one more thing diii chellowww,
un dreams ellam nee achieve pannanum!
Nalla padichu, life-la nalla position-ku varanum.
Unakku pidicha ella vishayangalum
un kaiyila vandhu seranum. 🌷✨

Konjam naughty-ah iru,
konjam childish-ah iru,
nalla sirichitte iru thangooo!
Aana un happiness-ah mattum
eppovume compromise pannadha di maa. 🥹😘

You know what, thangooo? 💌
Sila people life-la vandhu poiduvaanga,
aana avanga kooda share panna memories dhaan kooda irukkum.
Andha maari enaku smile vara vaikura memories-la
nee eppovume oru special part di chellowww! ❤️🦋

Enna aanaalum, unakku nalla things mattum nadakkanum nu
manasaara wish panren. 🧿💗
Seri seri, romba emotional-ah poitten pola 😂🙈
Inimey birthday girl sirichitte irukkanum...
No sad face, okayyy di maa? 😘🫂

Once again, Happiest Birthdayyy my chellowww! 🎂💋❤️
Eppovume ippadiye cute-ah, happy-ah,
childish-ah en thangoo-va iru! 🥰
Lots of love and tight hugs! 🫂💕
Un Suresh ❤️
`,

  /* ---------- 8. Analytics (optional) -------------------------------------- */
  googleAnalyticsId: "",               // "" = no tracking script is loaded at all

  /* ---------- 9. Every word on the screen ---------------------------------- */
  // Reword or translate anything below. Words in {curly braces} are filled in
  // for you, so keep them as they are:
  //   {name} {nickname} {from} {lights} {age} {time} {date} {n} {total}
  // A line that uses {from} is simply not shown while "from" (part 2) is "".
  ui: {
    meta: {
      title: "Happy birthday, {name}"                     // the browser tab
    },
    chrome: {                                             // the thin bar at the top
      slate: "Scene {n} of {total}",
      soundHint: "(Sound on, if you can)",
      pauseMusic: "Pause music",
      playMusic: "Play music"
    },
    countdown: {                                          // only if birthdayDate is in the future
      slug: "INT. A DARK ROOM — NOT YET",
      lead: "Not yet, {nickname}.",
      line: "Wait pannu thangoo... your surprise opens right on time.",
      oneDay: "{n} DAY",                                  // shown before the clock: 1 DAY 03:14:09
      manyDays: "{n} DAYS",                               // 2 DAYS 03:14:09
      hint: "(Leave this open. It starts by itself.)",
      timerLabel: "Time left until the surprise opens"    // read aloud by screen readers
    },
    dark: {                                               // scene 1: the dark room
      slug: "INT. A DARK ROOM — {time}",
      leadOfficial: "It’s officially your birthday, {name}.",   // first hour of the day
      leadToday: "It’s your birthday, {name}.",                 // later on the birthday
      leadDefault: "Happy birthday, {name}.",                   // any other time
      line: "Every light in here is yours to turn on.",
      cordLabel: "Pull for the lights",
      cordAria: "Pull the cord to turn on the lights",
      cordHint: "(A tap works too.)",
      lightsUp: "(Lights up. It’s all for you.)",
      midnight: "(You came at midnight. Of course you did.)",
      playRecord: "Put the record on"
    },
    record: {                                             // scene 2: the record player
      playing: "(It’s your song today.)",
      blocked: "(No sound? Tap Play music, up top.)",
      missing: "(The record’s quiet tonight. The show goes on.)",
      projectorOn: "Turn on the projector"
    },
    projector: {                                          // scene 3: the photos
      starring: "STARRING",
      portraitAlt: "{name}",
      passcodeLabel: "Enter the passcode to open the photos",
      passcodeInputAria: "Passcode",
      passcodeUnlock: "Unlock",
      passcodeSkip: "Skip",
      passcodeWrong: "Wrong passcode. Try again.",
      next: "Next photo",
      back: "Back",
      skip: "Skip to the cake",
      counter: "Photo {n} / {total}",
      photoAlt: "Photo {n} of {total}",
      fullView: "Full view",
      fullViewClose: "Close",
      captionHint: "(add a caption in config.js)",        // only seen with ?preview
      bringCake: "Bring out the cake"
    },
    cake: {                                               // scene 4: candles and the wish
      enter: "(Candles first. Then a wish.)",
      strike: "Strike a match",
      strikeHint: "(Tap it, or swipe the match along the box.)",
      light: "Light the candles",
      lightHint: "(Touch the flame to each wick, or tap Light the candles.)",
      counter: "{n} of {total} lit",
      candleAria: "Light candle {n} of {total}",
      wish: "Make a wish. Take your time.",
      hold: "Hold to blow out the candles",
      holdLonger: "Hold it a little longer.",
      useMic: "or blow into your mic",
      micNote: "(Nothing is recorded.)",
      listening: "Blow now. I’m listening.",
      micFailed: "Couldn’t hear you. Hold the label instead."
    },
    peak: {                                               // scene 5: your name in lights
      title: "Happy birthday,",
      wishMade: "(Wish made at {time}. Don’t tell anyone.)",
      openCard: "Open your card",
      encore: "Light your name again",
      sr: "Happy birthday, {name}. Your name is in lights.",
      srCustom: "Happy birthday, {name}. The sign says {lights}."
    },
    card: {                                               // scene 6: the cue cards
      next: "Next card",
      back: "Back",
      counter: "{n} / {total}",
      cardLabel: "Card {n} of {total}",
      lightsOff: "Turn off the lights",
      readAll: "Read it all at once"
    },
    letter: {                                             // the whole message on one page
      heading: "For {nickname}",
      stamp: "({date} · {time})",
      signoff: "",
      save: "Save it as a picture",
      saved: "(Saved. Look in your downloads.)",
      savedIos: "(Press and hold the picture to keep it.)",
      close: "Close",
      fileName: "a-letter-for-{name}"
    },
    curtain: {                                            // scene 7: one light stays on
      direction: "(The show’s over. One light stays on for you.)",
      title: "Happy birthday, {name}.",
      playbill: "Opening night · {date} · {time}",
      credit: "Lights, music and words by {from}.",
      promiseEyebrow: "Kadasia oru vishayam kekkanum, {nickname}…",
      promiseQuestion: "Enakku nee evlo mukkiyam nu vaarthaiyila solla mudiyala di maa… Indha bond enakku vaazhkai full-ah venum. Eppovume en koodave iruppiyaa?",
      promiseSub: "Naan sandhosama irundhaalum sari, konjam odanju poonaalum sari… nee oru message panna podhum di, en manasu thana calm aayidum. Un siripu, un kovam, un care, namma sandaigal… ellame enakku romba romba special. Unna vida enakku yaarumey mukkiyam illa thangoo.",
      promiseYes: "Aamaa, eppovume ❤️",
      promiseNo: "Illa",
      promiseNoFirst: "Nijamaava di {nickname}? Konjam yosichu paaru… namma pesuna nights, siricha moments, neeye ezhudhuna andha vaarthai ellam marandhuduviyaa? 🥺",
      promiseNoFinal: "Parava illa di thangoo… nee enna mudivu eduthaalum sari. Naan eppovume unakku nalladhu nadakkanum nu vendikittu, indha edathula unakkaga wait pannittu iruppen. 🤍",
      promiseYesTitle: "Romba romba thanks di {nickname} ❤️",
      promiseYesBody: "Indha oru vaarthai podhum di maa… en manasu romba niranjiduchu. Unna maari oru nalla manasu enakku kedachadhu naan senja periya punniyam. Enna vandhaalum, endha nerama irundhaalum, un kaiya naan vidave maatten. Eppovume un pakkathula, un sandhosathukkaaga naan iruppen thangoo.",
      promiseYesSign: "— Eppovume unnoda {from}",
      replay: "Start from the top",
      relight: "or light the candles again",
      reply: "Write back to {from}",
      replyNoName: "Write back"
    },
    rehearsal: {                                          // notes for YOU, only with ?preview
      heading: "REHEARSAL NOTES",
      start: "(Tap anywhere to start the show.)",
      roll: "(Rehearsal: {scene}. Tap anywhere to roll.)",
      photoFailed: "{file} didn’t load, so it’s skipped.",
      tooManyPhotos: "Only the first 60 photos are shown.",
      portraitFailed: "{file} didn’t load. The Starring slide shows the name only.",
      musicFailed: "{file} didn’t load. The show runs without music.",
      songSync: "Your song isn’t {seconds} seconds long, so the big moment restarts it from the top.",
      signTrimmed: "The sign fits 20 characters, so it shows “{lights}”.",
      signEmoji: "The sign can’t light up emoji (a heart works), so it shows “{lights}”.",
      signSmall: "On phones the sign comes out small. A shorter word, or two words, reads bigger.",
      dateInvalid: "birthdayDate “{value}” isn’t a date like 2026-12-01, so there’s no countdown.",
      cardSplit: "A card had more than 5 lines, so it was split to fit.",
      replyRefused: "replyLink should start with https://, so the Write back button is hidden.",
      missingText: "Some words are missing in config.js: {key}.",
      unknownWord: "{key} has {word}, which the page doesn’t know, so it’s left out. Check the spelling."
    }
  }
};
