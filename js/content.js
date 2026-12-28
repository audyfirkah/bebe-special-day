// EDIT ALL YOUR WORDS, PHOTOS AND SONGS HERE
const titles = [
  "Welcome",
  "Introduction",
  "Birthday Letter",
  "Photo Gallery",
  "Little Moments",
  "The Playlist",
  "Songs for You",
  "Things I Appreciate",
  "15 Little Reasons",
  "Our Timeline",
  "Random Thoughts",
  "Open When…",
  "A Surprise",
  "Make a Wish",
  "Final Letter",
]
const C = {
  intro:
    "Hi [PERSON_NAME]. A normal card seemed too small, and I couldn't fit you in one anyway.\n\nSo I made you a little place instead. Wander around. Click things. Nothing here bites.\n\n[PERSONAL_MESSAGE]",
  letter:
    "Dear [PERSON_NAME],\n\nHappy birthday. I hope today is gentle with you and that someone brings you food you didn't have to ask for.\n\nI don't always say it well, but having you around changes ordinary days. Errands become stories. Bad days get shorter.\n\nThis year I hope you get rest that actually works, one plan that goes better than expected, and many reasons to laugh until you can't talk.\n\n[PERSONAL_MESSAGE]\n\nLove,\n[YOUR_NAME]",
  photos: ["photo-01", "photo-02", "photo-03", "birthday-photo"],
  moments: [
    ["memory-01", "The day nothing went to plan. [MEMORY_DESCRIPTION]"],
    ["memory-02", "Proof we can look normal for one photo."],
    ["photo-02", "You, mid-laugh. My favourite version. [PHOTO_DESCRIPTION]"],
  ],
  // file goes in assets/audio/
  songs: [
    [
      "song-01.mp3",
      "[SONG_TITLE_1]",
      "[ARTIST]",
      "photo-01",
      "This one sounds like our long rides home.",
    ],
    [
      "song-02.mp3",
      "[SONG_TITLE_2]",
      "[ARTIST]",
      "photo-02",
      "You sang it wrong with total confidence.",
    ],
    [
      "song-03.mp3",
      "[SONG_TITLE_3]",
      "[ARTIST]",
      "photo-03",
      "For the quiet, good days.",
    ],
  ],
  thanks: [
    ["How you listen", "You remember the small thing I mentioned once."],
    ["Your honesty", "You tell me the truth and stay kind while doing it."],
    ["Your humour", "You can rescue a terrible afternoon with one face."],
    ["Your courage", "You do things scared. I notice every time."],
    ["Your care", "You check that people got home."],
    ["Just you", "You never have to be impressive to be good company."],
  ],
  reasons: [
    "Your laugh arrives before the joke ends.",
    "You share your food (sometimes).",
    "You're soft with animals.",
    "You get excited about tiny things.",
    "You keep your promises.",
    "Your terrible puns.",
    "You make waiting fun.",
    "You try again.",
    "You're curious about everything.",
    "You defend your friends.",
    "Silence with you is comfortable.",
    "Your very serious snack opinions.",
    "You celebrate other people.",
    "You're still growing.",
    "There is only one of you.",
  ],
  timeline: [
    ["[DATE]", "We met", "photo-01", "Neither of us knew this would matter."],
    ["[DATE]", "The first real talk", "memory-01", "[MEMORY_DESCRIPTION]"],
    [
      "[DATE]",
      "An adventure",
      "memory-02",
      "We got lost and called it exploring.",
    ],
    [
      "[BIRTHDAY_DATE]",
      "Today",
      "birthday-photo",
      "Another year of you. Lucky us.",
    ],
  ],
  notes: [
    ["Psst", "Drink some water."],
    ["Confession", "I save your funny messages."],
    ["Important", "You owe me one snack."],
    ["Thought", "The world is nicer with you in it."],
    ["Question", "When is our next outing?"],
    ["Secret", "I rehearsed saying something nice. Then I built a website."],
  ],
  open: [
    [
      "you're sad",
      "You don't have to fix today. Eat something, lie down, message me. I'd rather know.",
    ],
    [
      "you need motivation",
      "Do just the first ten minutes. You've finished harder things than this.",
    ],
    [
      "you miss someone",
      "Missing them means something good happened. Send the message.",
    ],
    [
      "you need a reminder",
      "You are not behind. You're a person, not a train.",
    ],
  ],
  surprise:
    "Your real present: one whole day, planned by me, chosen by you. Redeem any time. [PERSONAL_MESSAGE]",
  final:
    "You've reached the last page, [PERSON_NAME].\n\nThe website ends here. The part where I'm glad you exist doesn't.\n\nHappy birthday.\n[YOUR_NAME]",
}
