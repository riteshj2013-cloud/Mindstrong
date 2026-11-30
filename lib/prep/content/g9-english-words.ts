import type { ChapterDef, PrepQuestion } from "../types";

/** Writing & Vocabulary - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g9-eng-ch03-a-q01",
    prompt: "Choose the synonym of “frugal”.",
    options: [
      { id: "a", text: "thrifty" },
      { id: "b", text: "wasteful" },
      { id: "c", text: "generous" },
      { id: "d", text: "careless" }
    ],
    answerId: "a",
    explanation: "Frugal means careful with money and avoiding waste, the same as thrifty. 'wasteful' is the opposite.",
    hints: ["A frugal family saves every rupee and wastes nothing.", "Find the word for being careful with money, like frugal."]
  },
  {
    id: "g9-eng-ch03-a-q02",
    prompt: "Antonym of “frequent” is…",
    options: [
      { id: "a", text: "regular" },
      { id: "b", text: "rare" },
      { id: "c", text: "common" },
      { id: "d", text: "often" }
    ],
    answerId: "b",
    explanation: "Frequent means happening often, so its opposite is rare. “Regular” and “common” are tempting, but they are close to frequent in meaning, not opposite.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q03",
    prompt: "Choose the correct word: After dinner, we had ice cream for ____.",
    options: [
      { id: "a", text: "desert" },
      { id: "b", text: "deserts" },
      { id: "c", text: "dessert" },
      { id: "d", text: "dissert" }
    ],
    answerId: "c",
    explanation: "Dessert (double s) is the sweet dish after a meal. 'desert' is a dry, sandy region.",
    hints: ["The blank names the sweet course after dinner.", "The word \"desert\" names a dry sandy region; the sweet course is spelt differently."]
  },
  {
    id: "g9-eng-ch03-a-q04",
    prompt: "Idiom: “the ball is in your court” means…",
    options: [
      { id: "a", text: "you must play tennis now" },
      { id: "b", text: "you have lost the game" },
      { id: "c", text: "the match is over" },
      { id: "d", text: "it is your turn to decide or act" }
    ],
    answerId: "d",
    explanation: "'The ball is in your court' means the next decision or move is yours. 'you must play tennis now' takes the sports image literally.",
    hints: ["This idiom comes from tennis but is about decisions, not sport.", "After the firm sent its offer, \"the ball is in your court\". Who acts next?"]
  },
  {
    id: "g9-eng-ch03-a-q05",
    prompt: "One-word substitute: A person who loves books.",
    options: [
      { id: "a", text: "bibliophile" },
      { id: "b", text: "philanthropist" },
      { id: "c", text: "sceptic" },
      { id: "d", text: "optimist" }
    ],
    answerId: "a",
    explanation: "A bibliophile is a book lover. 'philanthropist' tempts because it shares phil-, love, but it means a lover of people.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q06",
    prompt: "Choose: The storm will ____ our picnic plans.",
    options: [
      { id: "a", text: "effect" },
      { id: "b", text: "affect" },
      { id: "c", text: "affection" },
      { id: "d", text: "effective" }
    ],
    answerId: "b",
    explanation: "Affect (verb) = influence; effect (noun) = result.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q07",
    prompt: "Synonym of “diligent”…",
    options: [
      { id: "a", text: "lazy" },
      { id: "b", text: "rude" },
      { id: "c", text: "hardworking" },
      { id: "d", text: "noisy" }
    ],
    answerId: "c",
    explanation: "Diligent means careful and hardworking, like a student who revises daily. 'lazy' tempts because it is an effort word, but lazy people avoid work.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q08",
    prompt: "Antonym of “optimistic”…",
    options: [
      { id: "a", text: "hopeful" },
      { id: "b", text: "cheerful" },
      { id: "c", text: "eager" },
      { id: "d", text: "pessimistic" }
    ],
    answerId: "d",
    explanation: "Pessimistic is the opposite of optimistic. 'hopeful' tempts if you read it as a contrast, but hopeful people expect good things, just as optimists do.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q09",
    prompt: "Phrasal verb: “call off” means…",
    options: [
      { id: "a", text: "cancel" },
      { id: "b", text: "phone someone" },
      { id: "c", text: "shout loudly" },
      { id: "d", text: "visit briefly" }
    ],
    answerId: "a",
    explanation: "\"Call off\" means cancel. 'phone someone' tempts because call can mean phone, but call off is a phrasal verb.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q10",
    prompt: "Choose formal option for a notice heading style:",
    options: [
      { id: "a", text: "hey guys picnic!!!" },
      { id: "b", text: "NOTICE" },
      { id: "c", text: "yo read this" },
      { id: "d", text: "sup" }
    ],
    answerId: "b",
    explanation: "School notices use a clear formal heading such as NOTICE. 'hey guys picnic!!!' tempts because it names the event, but it is far too casual.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q11",
    prompt: "Word meaning “capable of being heard”…",
    options: [
      { id: "a", text: "edible" },
      { id: "b", text: "visible" },
      { id: "c", text: "audible" },
      { id: "d", text: "legible" }
    ],
    answerId: "c",
    explanation: "Audible means able to be heard. 'legible' tempts because it also describes taking something in, but it means able to be read.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q12",
    prompt: "Choose correctly: stationery vs stationary — “The bus was ____ in traffic.”",
    options: [
      { id: "a", text: "stationery" },
      { id: "b", text: "stationerly" },
      { id: "c", text: "stationory" },
      { id: "d", text: "stationary" }
    ],
    answerId: "d",
    explanation: "Stationary = not moving; stationery = writing materials.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q13",
    prompt: "Idiom: “a blessing in disguise” means…",
    options: [
      { id: "a", text: "something good that first seemed bad" },
      { id: "b", text: "a gift wrapped in paper" },
      { id: "c", text: "a person in a costume" },
      { id: "d", text: "a lucky charm" }
    ],
    answerId: "a",
    explanation: "A blessing in disguise is something that seems unfortunate at first but turns out to be good. “A gift wrapped in paper” is tempting because it is hidden, but the idiom is about a situation, not an object.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q14",
    prompt: "Synonym of “obstinate”…",
    options: [
      { id: "a", text: "flexible" },
      { id: "b", text: "stubborn" },
      { id: "c", text: "obedient" },
      { id: "d", text: "timid" }
    ],
    answerId: "b",
    explanation: "Obstinate means refusing to change one's mind, which is stubborn. “Flexible” and “obedient” may look right, but they describe someone who changes or gives in easily, which is nearly the opposite of obstinate.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q15",
    prompt: "Antonym of “conceal”…",
    options: [
      { id: "a", text: "hide" },
      { id: "b", text: "cover" },
      { id: "c", text: "reveal" },
      { id: "d", text: "bury" }
    ],
    answerId: "c",
    explanation: "To conceal is to hide something, so its opposite is to reveal it. “Cover” and “bury” are tempting because they are common actions, but they also mean hiding something, so they are near-synonyms, not opposites.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q16",
    prompt: "Choose the best word: A ____ speech bored the audience.",
    options: [
      { id: "a", text: "concise" },
      { id: "b", text: "vivid" },
      { id: "c", text: "witty" },
      { id: "d", text: "tedious" }
    ],
    answerId: "d",
    explanation: "Tedious means long and boring, which explains the bored audience. 'concise' tempts because it describes speeches, but concise speeches are short.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q17",
    prompt: "One-word: A person who cannot read or write…",
    options: [
      { id: "a", text: "illiterate" },
      { id: "b", text: "illegible" },
      { id: "c", text: "ignorant" },
      { id: "d", text: "innocent" }
    ],
    answerId: "a",
    explanation: "Illiterate means unable to read or write. 'Ignorant' means lacking knowledge in general, which is broader.",
    hints: ["Think of someone who never learned to read a newspaper or write a letter.", "Ignorant is about knowledge in general; this word is only about reading and writing."]
  },
  {
    id: "g9-eng-ch03-a-q18",
    prompt: "Phrasal: “look into” means…",
    options: [
      { id: "a", text: "glance at" },
      { id: "b", text: "investigate" },
      { id: "c", text: "ignore" },
      { id: "d", text: "memorise" }
    ],
    answerId: "b",
    explanation: "\"Look into\" means investigate, as when a principal looks into a complaint. 'glance at' tempts because look suggests seeing, but the phrasal verb means checking carefully.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q19",
    prompt: "Choose for a formal email opening to an unknown reader:",
    options: [
      { id: "a", text: "Hey!" },
      { id: "b", text: "Yo," },
      { id: "c", text: "Dear Sir or Madam," },
      { id: "d", text: "What’s up," }
    ],
    answerId: "c",
    explanation: "An unknown recipient is greeted \"Dear Sir or Madam\". 'Hey!' tempts because it is a greeting, but it is too casual for a formal email.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q20",
    prompt: "Confusable: “accept” vs “except” — “All ____ Rohan were present.”",
    options: [
      { id: "a", text: "accept" },
      { id: "b", text: "expect" },
      { id: "c", text: "access" },
      { id: "d", text: "except" }
    ],
    answerId: "d",
    explanation: "Except = leaving out; accept = receive/agree.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q21",
    prompt: "Synonym of “courageous”…",
    options: [
      { id: "a", text: "brave" },
      { id: "b", text: "timid" },
      { id: "c", text: "silent" },
      { id: "d", text: "clever" }
    ],
    answerId: "a",
    explanation: "Courageous means brave, like someone who speaks up for a friend. 'timid' tempts because it is a feeling about danger, but a timid person is shy and easily scared.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q22",
    prompt: "Idiom: “bite the bullet” means…",
    options: [
      { id: "a", text: "give up a task" },
      { id: "b", text: "face something difficult bravely" },
      { id: "c", text: "eat very quickly" },
      { id: "d", text: "hurt one's teeth" }
    ],
    answerId: "b",
    explanation: "To bite the bullet is to make yourself do something unpleasant or difficult with courage. “Give up a task” is tempting because the situation is hard, but the idiom means the opposite: you go ahead with it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q23",
    prompt: "Choose precise word: The ____ of the mountain was covered with snow.",
    options: [
      { id: "a", text: "peek" },
      { id: "b", text: "pique" },
      { id: "c", text: "peak" },
      { id: "d", text: "peel" }
    ],
    answerId: "c",
    explanation: "A peak is the top of a mountain. 'peek' tempts because it sounds the same, but it means a quick look.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-a-q24",
    prompt: "One-word: A person who travels to work daily…",
    options: [
      { id: "a", text: "tourist" },
      { id: "b", text: "pilgrim" },
      { id: "c", text: "nomad" },
      { id: "d", text: "commuter" }
    ],
    answerId: "d",
    explanation: "A commuter travels regularly to work. 'tourist' tempts because tourists travel too, but they travel for pleasure.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g9-eng-ch03-b-q01",
    prompt: "Antonym of “reckless”…",
    options: [
      { id: "a", text: "cautious" },
      { id: "b", text: "careless" },
      { id: "c", text: "hasty" },
      { id: "d", text: "daring" }
    ],
    answerId: "a",
    explanation: "Reckless means acting without thinking of danger; cautious is the opposite. 'careless' is close to reckless, not its opposite.",
    hints: ["A reckless driver speeds through red lights.", "Find the word for a careful driver, the opposite of reckless."]
  },
  {
    id: "g9-eng-ch03-b-q02",
    prompt: "Synonym of “meticulous”…",
    options: [
      { id: "a", text: "careless" },
      { id: "b", text: "painstaking" },
      { id: "c", text: "hasty" },
      { id: "d", text: "casual" }
    ],
    answerId: "b",
    explanation: "Meticulous means very careful about every detail, which is what painstaking means. “Hasty” is tempting for a busy worker, but it means too quick and careless.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q03",
    prompt: "Idiom: “the tip of the iceberg” means…",
    options: [
      { id: "a", text: "the coldest part of the sea" },
      { id: "b", text: "the highest point of a mountain" },
      { id: "c", text: "a small visible part of a much bigger problem" },
      { id: "d", text: "the end of a matter" }
    ],
    answerId: "c",
    explanation: "Most of an iceberg is hidden under water, so “the tip of the iceberg” is a small visible sign of a much larger problem. “The end of a matter” is tempting because a tip is an end, but the idiom suggests much more is still to come.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q04",
    prompt: "Confusable: “complement” vs “compliment” — “Her scarf was a perfect ____ to the dress.”",
    options: [
      { id: "a", text: "compliment" },
      { id: "b", text: "compliance" },
      { id: "c", text: "complex" },
      { id: "d", text: "complement" }
    ],
    answerId: "d",
    explanation: "Complement = completes/goes well with; compliment = praise.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q05",
    prompt: "Phrasal: “put off” means…",
    options: [
      { id: "a", text: "postpone" },
      { id: "b", text: "wear clothes" },
      { id: "c", text: "extinguish" },
      { id: "d", text: "publish" }
    ],
    answerId: "a",
    explanation: "\"Put off\" means postpone or delay. 'extinguish' tempts because we put out a fire, but that is put out, not off.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q06",
    prompt: "One-word: A detailed plan of a journey, listing places and dates…",
    options: [
      { id: "a", text: "diary" },
      { id: "b", text: "itinerary" },
      { id: "c", text: "souvenir" },
      { id: "d", text: "passport" }
    ],
    answerId: "b",
    explanation: "An itinerary is the planned route and schedule of a trip. A 'diary' records what already happened, day by day, not the plan ahead.",
    hints: ["Travel agents send this plan before a journey so you know where to be each day.", "A diary looks back on events; this document looks ahead to the trip."]
  },
  {
    id: "g9-eng-ch03-b-q07",
    prompt: "Choose the closing for a formal letter that begins “Dear Mr Mehta,” (the reader is named):",
    options: [
      { id: "a", text: "Yours faithfully" },
      { id: "b", text: "See ya" },
      { id: "c", text: "Yours sincerely" },
      { id: "d", text: "Love" }
    ],
    answerId: "c",
    explanation: "When a formal letter names the reader (Dear Mr Mehta), it closes with 'Yours sincerely'. 'Yours faithfully' is for 'Dear Sir/Madam', when the name is unknown.",
    hints: ["The salutation names the reader, Mr Mehta.", "\"Yours faithfully\" pairs with Dear Sir/Madam; which formal closing pairs with a name?"]
  },
  {
    id: "g9-eng-ch03-b-q08",
    prompt: "Synonym of “candid”…",
    options: [
      { id: "a", text: "secretive" },
      { id: "b", text: "shy" },
      { id: "c", text: "polite" },
      { id: "d", text: "frank" }
    ],
    answerId: "d",
    explanation: "Candid means honest and open, the same as frank. 'polite' is tempting, but a candid remark may not be polite at all.",
    hints: ["A candid answer tells the plain truth, even if it is awkward.", "Find the word for speaking openly and honestly, like candid."]
  },
  {
    id: "g9-eng-ch03-b-q09",
    prompt: "Antonym of “humble”…",
    options: [
      { id: "a", text: "arrogant" },
      { id: "b", text: "modest" },
      { id: "c", text: "meek" },
      { id: "d", text: "simple" }
    ],
    answerId: "a",
    explanation: "Humble means not proud, so its opposite is arrogant. “Modest” and “meek” are tempting, but they are close in meaning to humble.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q10",
    prompt: "Confusable: “council” vs “counsel” — “She sought legal ____.”",
    options: [
      { id: "a", text: "council" },
      { id: "b", text: "counsel" },
      { id: "c", text: "cancel" },
      { id: "d", text: "console" }
    ],
    answerId: "b",
    explanation: "Counsel = advice; council = a group of people.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q11",
    prompt: "Idiom: “under the weather” means…",
    options: [
      { id: "a", text: "outdoors in the rain" },
      { id: "b", text: "very happy" },
      { id: "c", text: "feeling unwell" },
      { id: "d", text: "worried about the forecast" }
    ],
    answerId: "c",
    explanation: "If you are under the weather, you feel slightly ill. “Outdoors in the rain” is tempting as the literal reading, but idioms are not literal.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q12",
    prompt: "Word for “a period of ten years”…",
    options: [
      { id: "a", text: "century" },
      { id: "b", text: "millennium" },
      { id: "c", text: "fortnight" },
      { id: "d", text: "decade" }
    ],
    answerId: "d",
    explanation: "A decade is ten years. 'century' tempts because it is also a period of years, but it means a hundred.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q13",
    prompt: "Phrasal: “give up” means…",
    options: [
      { id: "a", text: "quit / stop trying" },
      { id: "b", text: "donate upward" },
      { id: "c", text: "raise a hand" },
      { id: "d", text: "start again" }
    ],
    answerId: "a",
    explanation: "\"Give up\" means quit. 'donate upward' tempts if give and up are read separately, but the phrasal verb means stop.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q14",
    prompt: "Confusable: “advice” vs “advise” — “Please ____ me on this choice.”",
    options: [
      { id: "a", text: "advice" },
      { id: "b", text: "advise" },
      { id: "c", text: "advicing" },
      { id: "d", text: "advisory" }
    ],
    answerId: "b",
    explanation: "Advise = verb; advice = noun.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q15",
    prompt: "Choose the most precise word: The witness gave a ____ account of the event.",
    options: [
      { id: "a", text: "blurry" },
      { id: "b", text: "mute" },
      { id: "c", text: "vivid" },
      { id: "d", text: "lazy" }
    ],
    answerId: "c",
    explanation: "Vivid means clear and detailed, like a bright dream you remember. 'blurry' tempts because vivid is about how clearly we see, but a blurry image is hard to make out.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q16",
    prompt: "Antonym of “hostile”…",
    options: [
      { id: "a", text: "aggressive" },
      { id: "b", text: "unfriendly" },
      { id: "c", text: "bitter" },
      { id: "d", text: "welcoming" }
    ],
    answerId: "d",
    explanation: "Hostile means unfriendly and aggressive; welcoming is the opposite. 'unfriendly' is a synonym, not an antonym.",
    hints: ["A hostile crowd boos and shouts at the visiting team.", "Find the word for a crowd that greets visitors warmly, the opposite of hostile."]
  },
  {
    id: "g9-eng-ch03-b-q17",
    prompt: "One-word: A fictitious name used by a writer…",
    options: [
      { id: "a", text: "pseudonym" },
      { id: "b", text: "biography" },
      { id: "c", text: "autograph" },
      { id: "d", text: "manuscript" }
    ],
    answerId: "a",
    explanation: "A pseudonym is a pen name. 'autograph' tempts because it is a writer's name too, but it is a signature.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q18",
    prompt: "Formal notice body should usually include…",
    options: [
      { id: "a", text: "only emojis" },
      { id: "b", text: "purpose, date/time/place, and who to contact" },
      { id: "c", text: "a poem only" },
      { id: "d", text: "slang greetings" }
    ],
    answerId: "b",
    explanation: "Notices need a clear purpose and logistics: date, time, place and contact. 'slang greetings' tempts because notices address readers, but formal notices avoid slang.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q19",
    prompt: "Synonym of “diminish”…",
    options: [
      { id: "a", text: "increase" },
      { id: "b", text: "brighten" },
      { id: "c", text: "lessen" },
      { id: "d", text: "repeat" }
    ],
    answerId: "c",
    explanation: "To diminish is to become or make smaller, which is to lessen. “Increase” is its opposite.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q20",
    prompt: "Idiom: “on cloud nine” means…",
    options: [
      { id: "a", text: "lost in fog" },
      { id: "b", text: "asleep" },
      { id: "c", text: "angry" },
      { id: "d", text: "very happy" }
    ],
    answerId: "d",
    explanation: "\"On cloud nine\" means extremely happy. 'lost in fog' tempts because clouds are foggy, but the idiom is about joy.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q21",
    prompt: "Choose: Their ideas ____ each other well.",
    options: [
      { id: "a", text: "complement" },
      { id: "b", text: "compliment" },
      { id: "c", text: "comply" },
      { id: "d", text: "complicate" }
    ],
    answerId: "a",
    explanation: "Complement means go well together. 'compliment' tempts because it sounds the same, but it means praise.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q22",
    prompt: "Phrasal: “turn down” can mean…",
    options: [
      { id: "a", text: "turn something upside down" },
      { id: "b", text: "reject an offer" },
      { id: "c", text: "stand up" },
      { id: "d", text: "wake up" }
    ],
    answerId: "b",
    explanation: "\"Turn down\" can mean refuse, as with an offer. 'turn something upside down' tempts because turn suggests flipping, but down here means saying no.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q23",
    prompt: "One-word: Happening every year…",
    options: [
      { id: "a", text: "manual" },
      { id: "b", text: "casual" },
      { id: "c", text: "annual" },
      { id: "d", text: "neutral" }
    ],
    answerId: "c",
    explanation: "Annual means yearly. 'manual' tempts because it rhymes, but it means done by hand.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch03-b-q24",
    prompt: "Best subject line for a school email requesting leave:",
    options: [
      { id: "a", text: "sup" },
      { id: "b", text: "!!!!!!" },
      { id: "c", text: "see attached meme" },
      { id: "d", text: "Request for leave — [dates] — [name]" }
    ],
    answerId: "d",
    explanation: "Clear, formal, informative subject lines help readers. 'see attached meme' tempts because it describes the attachment, but it is casual and says nothing about leave.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "✉️",
    title: "Precision & format",
    body: ["The right word and the right form make writing work.", "Register changes with the reader.", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "word-cards",
    speak: "Vocabulary precision and school writing formats.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "word-cards",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Confusables", reveal: "principal/principle · affect/effect", emoji: "👯" },
      { label: "Idioms", reveal: "Meaning from use, not word-by-word", emoji: "🧩" },
      { label: "One-word substitutes", reveal: "Compress a phrase into one term", emoji: "🎯" },
      { label: "Formats", reveal: "Notice and email: purpose + details + sign-off", emoji: "📋" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Register fix",
    visual: "word-cards",
    speak: "Replace hey fix the bus with a polite specific request.",
    steps: ["Identify the reader (principal)", "State the fact clearly", "Use polite formal phrasing", "Close correctly"],
    punchline: "Same message, fitting voice.",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "The match was ____ due to rain.",
    options: [
        { id: "a", text: "called off" },
        { id: "b", text: "called up" },
        { id: "c", text: "called on" },
        { id: "d", text: "called in" }
    ],
    answerId: "a",
    why: "Call off means cancel.",
    visual: "word-cards",
    speak: "The match was ____ due to rain.",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Precision pro!",
    bullets: ["Who is the reader?", "Confusables differ by one letter", "Formats have expected parts", "Set A and Set B ready — 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Precision pro! You are ready for the practice sets.",
  },
];

export const g9EnglishWords: ChapterDef = {
  id: "writing-vocab",
  title: "Writing & Vocabulary",
  emoji: "✉️",
  blurb: "Confusables, idioms, formats",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "vocabulary",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "vocabulary",
      questions: SET_B,
    },
  ],
  paperTopics: ["vocabulary", "idioms-lite", "comprehension"],
};

export const g9EnglishWordsQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
