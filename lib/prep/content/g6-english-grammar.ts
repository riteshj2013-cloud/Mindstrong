import type { ChapterDef, PrepQuestion } from "../types";

/** Grammar - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g6-eng-gram-a-q01",
    prompt: "Choose the correct verb: My grandmother ____ the plants every evening.",
    options: [
      { id: "a", text: "waters" },
      { id: "b", text: "water" },
      { id: "c", text: "watering" },
      { id: "d", text: "have watered" }
    ],
    answerId: "a",
    explanation: "'My grandmother' is singular and 'every evening' shows a habit, so the simple present takes -s: waters. 'water' would need a plural subject.",
    hints: ["\"every evening\" shows a habit, so use the simple present.", "\"My grandmother\" is one person; think of the -s ending used with he or she."]
  },
  {
    id: "g6-eng-gram-a-q02",
    prompt: "Choose the correct verb: The puppies ____ sleeping in the basket.",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "am" },
      { id: "c", text: "be" },
      { id: "d", text: "are" }
    ],
    answerId: "d",
    explanation: "'Puppies' is plural, so it takes 'are'. 'is' would be right only for one puppy.",
    hints: ["\"puppies\" means more than one puppy.", "A plural subject with an -ing verb needs the plural helper, not is or am."]
  },
  {
    id: "g6-eng-gram-a-q03",
    prompt: "Identify the noun: The librarian opened a new shelf.",
    options: [
      { id: "a", text: "librarian" },
      { id: "b", text: "opened" },
      { id: "c", text: "new" },
      { id: "d", text: "a" }
    ],
    answerId: "a",
    explanation: "Librarian names a person, so it is a noun. 'new' tempts because it sits beside the noun shelf, but it describes the shelf, so it is an adjective.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q04",
    prompt: "Identify the adjective: Meera read an exciting story.",
    options: [
      { id: "a", text: "Meera" },
      { id: "b", text: "exciting" },
      { id: "c", text: "read" },
      { id: "d", text: "story" }
    ],
    answerId: "b",
    explanation: "Exciting describes the story — an adjective.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q05",
    prompt: "Which choice makes the sentence correct? ____ apple a day keeps the doctor away.",
    options: [
      { id: "a", text: "A" },
      { id: "b", text: "An" },
      { id: "c", text: "Many" },
      { id: "d", text: "No word needed" }
    ],
    answerId: "b",
    explanation: "'Apple' starts with a vowel sound, so it takes 'An'. 'A' tempts because the proverb says 'a day', but 'a' goes before consonant sounds. 'Many' needs 'apples', and a lone 'apple' needs a word.",
    hints: ["Any word placed before apple must flow into its first sound without stopping; say each pairing aloud.", "The proverb gives health advice: eat fruit daily and you will stay well, far from the doctor."]
  },
  {
    id: "g6-eng-gram-a-q06",
    prompt: "Choose the correct article: ____ Himalayas are beautiful.",
    options: [
      { id: "a", text: "A" },
      { id: "b", text: "An" },
      { id: "c", text: "The" },
      { id: "d", text: "No article" }
    ],
    answerId: "c",
    explanation: "Mountain ranges take 'the': the Himalayas. 'No article' tempts because names of single mountains drop it, but a range like the Himalayas needs 'the'.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q07",
    prompt: "Past tense of write is —",
    options: [
      { id: "a", text: "writed" },
      { id: "b", text: "writtened" },
      { id: "c", text: "writing" },
      { id: "d", text: "wrote" }
    ],
    answerId: "d",
    explanation: "Write becomes wrote in the past, written as the past participle. 'writed' tempts because many verbs add -ed, but write is irregular.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q08",
    prompt: "Choose the correct pronoun: Ravi and ____ are partners.",
    options: [
      { id: "a", text: "me" },
      { id: "b", text: "mine" },
      { id: "c", text: "I" },
      { id: "d", text: "myself" }
    ],
    answerId: "c",
    explanation: "The subject position needs I: Ravi and I are partners. 'me' tempts because 'Ravi and me' is common in speech, but me is an object pronoun.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q09",
    prompt: "Which sentence is in the future tense?",
    options: [
      { id: "a", text: "She will walk home." },
      { id: "b", text: "She walks home." },
      { id: "c", text: "She walked home." },
      { id: "d", text: "She is walking home." }
    ],
    answerId: "a",
    explanation: "\"Will walk\" marks future time. 'She is walking home.' tempts because the continuous can describe plans, but on its own it shows an action happening now.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q10",
    prompt: "Choose the correct form: Neither of the answers ____ correct.",
    options: [
      { id: "a", text: "are" },
      { id: "b", text: "is" },
      { id: "c", text: "were" },
      { id: "d", text: "be" }
    ],
    answerId: "b",
    explanation: "\"Neither\" means not either one, so it is singular: is. 'are' tempts because answers sits next to the verb, but the subject is neither.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q11",
    prompt: "Identify the adverb: He spoke politely to the vendor.",
    options: [
      { id: "a", text: "He" },
      { id: "b", text: "spoke" },
      { id: "c", text: "politely" },
      { id: "d", text: "vendor" }
    ],
    answerId: "c",
    explanation: "Politely tells how he spoke — an adverb.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q12",
    prompt: "Choose the correct preposition: The book is ____ the table.",
    options: [
      { id: "a", text: "in" },
      { id: "b", text: "at" },
      { id: "c", text: "by only for people" },
      { id: "d", text: "on" }
    ],
    answerId: "d",
    explanation: "\"On\" shows contact with a surface: on the table. 'in' tempts because the book is placed somewhere, but in means inside, as in a drawer.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q13",
    prompt: "Which is a complete sentence?",
    options: [
      { id: "a", text: "The rain stopped." },
      { id: "b", text: "When the rain stopped." },
      { id: "c", text: "Because the rain." },
      { id: "d", text: "Stopping the rain." }
    ],
    answerId: "a",
    explanation: "\"The rain stopped\" has a subject and a finite verb. 'When the rain stopped.' tempts because it has both too, but 'when' leaves it waiting for a main clause.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q14",
    prompt: "Choose the correct comparative: This rope is ____ than that one.",
    options: [
      { id: "a", text: "strong" },
      { id: "b", text: "stronger" },
      { id: "c", text: "strongest" },
      { id: "d", text: "more stronger" }
    ],
    answerId: "b",
    explanation: "Comparing two things → stronger (not more stronger).",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q15",
    prompt: "Choose the correct superlative: The cheetah is the ____ land animal.",
    options: [
      { id: "a", text: "fast" },
      { id: "b", text: "faster" },
      { id: "c", text: "fastest" },
      { id: "d", text: "most fastest" }
    ],
    answerId: "c",
    explanation: "Comparing one animal with all others needs the superlative: fastest. 'most fastest' doubles the superlative, which is wrong.",
    hints: ["The cheetah is compared with every other land animal.", "For a superlative, use the -est form, and never put most before it."]
  },
  {
    id: "g6-eng-gram-a-q16",
    prompt: "Direct to indirect: She said, “I am ready.” → She said that she ____ ready.",
    options: [
      { id: "a", text: "am" },
      { id: "b", text: "is" },
      { id: "c", text: "were" },
      { id: "d", text: "was" }
    ],
    answerId: "d",
    explanation: "After a past reporting verb, present am steps back to was. 'were' tempts because it is also a past form of be, but she is singular and takes was.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q17",
    prompt: "Choose the correct conjunction: I stayed home ____ it was raining.",
    options: [
      { id: "a", text: "because" },
      { id: "b", text: "and" },
      { id: "c", text: "but" },
      { id: "d", text: "or" }
    ],
    answerId: "a",
    explanation: "\"Because\" gives the reason for staying home. 'but' tempts because it joins two clauses, but it signals contrast, not reason.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q18",
    prompt: "Identify the subject: Across the field ran the foal.",
    options: [
      { id: "a", text: "Across" },
      { id: "b", text: "the foal" },
      { id: "c", text: "the field" },
      { id: "d", text: "ran" }
    ],
    answerId: "b",
    explanation: "The foal is who ran — the subject, even after the verb.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q19",
    prompt: "Choose the correct verb: Bread and butter ____ his breakfast.",
    options: [
      { id: "a", text: "are" },
      { id: "b", text: "were" },
      { id: "c", text: "is" },
      { id: "d", text: "be" }
    ],
    answerId: "c",
    explanation: "Bread and butter is treated as one dish, so it takes is. 'are' tempts because 'and' usually makes a plural, but here the pair names a single meal.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q20",
    prompt: "Which word is a collective noun?",
    options: [
      { id: "a", text: "player" },
      { id: "b", text: "run" },
      { id: "c", text: "quickly" },
      { id: "d", text: "team" }
    ],
    answerId: "d",
    explanation: "\"Team\" names a group as one unit. 'player' tempts because every team is made of players, but player names just one person.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q21",
    prompt: "Choose the correct form: The news ____ good today.",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "are" },
      { id: "c", text: "were" },
      { id: "d", text: "have" }
    ],
    answerId: "a",
    explanation: "\"News\" takes a singular verb: is. 'are' tempts because news ends in -s, but it is not a plural noun.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q22",
    prompt: "Identify the interjection: Wow! That catch was brilliant.",
    options: [
      { id: "a", text: "That" },
      { id: "b", text: "Wow" },
      { id: "c", text: "catch" },
      { id: "d", text: "brilliant" }
    ],
    answerId: "b",
    explanation: "\"Wow!\" expresses sudden feeling, so it is an interjection. 'brilliant' tempts because it shows strong feeling too, but it is an adjective describing the catch.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q23",
    prompt: "Choose the correct tense: She ____ her homework before dinner yesterday.",
    options: [
      { id: "a", text: "finishes" },
      { id: "b", text: "finish" },
      { id: "c", text: "finished" },
      { id: "d", text: "will finish" }
    ],
    answerId: "c",
    explanation: "\"Yesterday\" marks the past, so finished. 'will finish' tempts because 'before dinner' sounds like a plan, but yesterday is already over.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-a-q24",
    prompt: "Which sentence uses a possessive pronoun?",
    options: [
      { id: "a", text: "This book is her." },
      { id: "b", text: "This book is she." },
      { id: "c", text: "This book is him." },
      { id: "d", text: "This book is hers." }
    ],
    answerId: "d",
    explanation: "\"Hers\" is the possessive pronoun that can stand alone. 'This book is her.' tempts because her shows ownership before a noun, but alone it needs hers.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g6-eng-gram-b-q01",
    prompt: "Choose the correct verb: My friends ____ here.",
    options: [
      { id: "a", text: "live" },
      { id: "b", text: "lives" },
      { id: "c", text: "living" },
      { id: "d", text: "is living" }
    ],
    answerId: "a",
    explanation: "\"Friends\" is plural, so the verb is live. 'lives' tempts because most present verbs with -s look right, but -s is for one person.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q02",
    prompt: "Choose the correct verb: Either Rina or her brothers ____ coming.",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "are" },
      { id: "c", text: "am" },
      { id: "d", text: "be" }
    ],
    answerId: "b",
    explanation: "With either…or, the verb agrees with the nearer subject, brothers: are. 'is' tempts because Rina is singular, but she is not nearest the verb.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q03",
    prompt: "Identify the verb: The mangroves protect the coast.",
    options: [
      { id: "a", text: "mangroves" },
      { id: "b", text: "the" },
      { id: "c", text: "protect" },
      { id: "d", text: "coast" }
    ],
    answerId: "c",
    explanation: "Protect is the action the mangroves do, so it is the verb. 'coast' tempts because the action is done to it, but coast names a place, so it is a noun.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q04",
    prompt: "Choose the correct article: He is ____ honest man.",
    options: [
      { id: "a", text: "a" },
      { id: "b", text: "the only" },
      { id: "c", text: "no article" },
      { id: "d", text: "an" }
    ],
    answerId: "d",
    explanation: "Honest is said with an o sound at the start, so it takes 'an'. 'a' tempts because the word is spelt with h, but that h is silent.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q05",
    prompt: "Past participle of eat is —",
    options: [
      { id: "a", text: "eaten" },
      { id: "b", text: "ate" },
      { id: "c", text: "eated" },
      { id: "d", text: "eating" }
    ],
    answerId: "a",
    explanation: "Eat → ate → eaten.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q06",
    prompt: "Choose the correct pronoun: Let ____ help you.",
    options: [
      { id: "a", text: "I" },
      { id: "b", text: "me" },
      { id: "c", text: "mine" },
      { id: "d", text: "myself" }
    ],
    answerId: "b",
    explanation: "After let, use the object form: let me. 'I' tempts because the speaker is the one helping, but let takes an object pronoun.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q07",
    prompt: "Which sentence is in the present continuous?",
    options: [
      { id: "a", text: "She writes a letter." },
      { id: "b", text: "She wrote a letter." },
      { id: "c", text: "She is writing a letter." },
      { id: "d", text: "She will write a letter." }
    ],
    answerId: "c",
    explanation: "\"Is writing\" shows an action in progress. 'She writes a letter.' tempts because it is present too, but it shows a habit, not an ongoing action.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q08",
    prompt: "Choose the correct preposition: Divide the sweets ____ the two sisters.",
    options: [
      { id: "a", text: "among" },
      { id: "b", text: "in" },
      { id: "c", text: "into only for liquids" },
      { id: "d", text: "between" }
    ],
    answerId: "d",
    explanation: "Between is used for two; among for more than two.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q09",
    prompt: "Identify the conjunction: Hurry up, or we will miss the bus.",
    options: [
      { id: "a", text: "or" },
      { id: "b", text: "Hurry" },
      { id: "c", text: "up" },
      { id: "d", text: "bus" }
    ],
    answerId: "a",
    explanation: "\"Or\" joins the two choices: hurry, or miss the bus. 'Hurry' tempts because it opens the sentence, but it is a verb, not a joining word.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q10",
    prompt: "Choose the correct comparative: Iron is ____ than wood.",
    options: [
      { id: "a", text: "heavy" },
      { id: "b", text: "heavier" },
      { id: "c", text: "heaviest" },
      { id: "d", text: "more heavier" }
    ],
    answerId: "b",
    explanation: "\"Than\" compares two materials, so we need heavier. 'more heavier' tempts because 'more' also compares, but heavier already includes it, so using both is wrong.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q11",
    prompt: "Change to plural: The child is sleeping.",
    options: [
      { id: "a", text: "The childs is sleeping." },
      { id: "b", text: "The childrens is sleeping." },
      { id: "c", text: "The children are sleeping." },
      { id: "d", text: "The child are sleeping." }
    ],
    answerId: "c",
    explanation: "Child becomes children, and the verb becomes are. 'The childrens is sleeping.' tempts because plurals often add -s, but children is already plural.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q12",
    prompt: "Which is an interrogative sentence?",
    options: [
      { id: "a", text: "Close the door." },
      { id: "b", text: "What a catch!" },
      { id: "c", text: "The bat is new." },
      { id: "d", text: "Where is my bat?" }
    ],
    answerId: "d",
    explanation: "\"Where is my bat?\" asks a question. 'What a catch!' tempts because it starts with a question word, but it is an exclamation, not a question.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q13",
    prompt: "Choose the correct form: She has ____ the letter.",
    options: [
      { id: "a", text: "written" },
      { id: "b", text: "wrote" },
      { id: "c", text: "write" },
      { id: "d", text: "writing" }
    ],
    answerId: "a",
    explanation: "\"Has\" takes the past participle: written. 'wrote' tempts because it is a past form, but it cannot follow has.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q14",
    prompt: "Identify the object: Kabir borrowed a magazine.",
    options: [
      { id: "a", text: "Kabir" },
      { id: "b", text: "a magazine" },
      { id: "c", text: "borrowed" },
      { id: "d", text: "None" }
    ],
    answerId: "b",
    explanation: "A magazine receives the action of borrowing, so it is the object. 'Kabir' tempts because he is the important noun, but he does the borrowing, so he is the subject.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q15",
    prompt: "Choose the correct determiner: There isn’t ____ milk left.",
    options: [
      { id: "a", text: "many" },
      { id: "b", text: "few" },
      { id: "c", text: "much" },
      { id: "d", text: "several" }
    ],
    answerId: "c",
    explanation: "Milk is uncountable, so it takes much. 'many' tempts because it also means a large amount, but it goes with countable nouns like bottles.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q16",
    prompt: "Which sentence is imperative?",
    options: [
      { id: "a", text: "The books are new." },
      { id: "b", text: "Are the books new?" },
      { id: "c", text: "What useful books!" },
      { id: "d", text: "Please return the books in ten days." }
    ],
    answerId: "d",
    explanation: "\"Please return…\" gives a polite command, so it is imperative. 'Are the books new?' tempts because it speaks to someone directly, but it asks a question instead of telling them to act.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q17",
    prompt: "Choose the correct relative pronoun: The girl ____ planted trees is Meera’s heroine.",
    options: [
      { id: "a", text: "who" },
      { id: "b", text: "which" },
      { id: "c", text: "whose" },
      { id: "d", text: "what" }
    ],
    answerId: "a",
    explanation: "\"Who\" refers to people, like the girl. 'which' tempts because it is also a relative pronoun, but it refers to things and animals.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q18",
    prompt: "Active to passive: The coach moved practice indoors. → Practice ____ indoors by the coach.",
    options: [
      { id: "a", text: "moved" },
      { id: "b", text: "was moved" },
      { id: "c", text: "is moving" },
      { id: "d", text: "were move" }
    ],
    answerId: "b",
    explanation: "Past active moved → was moved in passive.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q19",
    prompt: "Choose the correct verb: The committee ____ decided the date.",
    options: [
      { id: "a", text: "have" },
      { id: "b", text: "are" },
      { id: "c", text: "has" },
      { id: "d", text: "were" }
    ],
    answerId: "c",
    explanation: "The committee acts as one body, so it takes has. 'have' tempts because a committee has many members, but here they decide as one unit.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q20",
    prompt: "Identify the abstract noun: Her kindness won every heart.",
    options: [
      { id: "a", text: "won" },
      { id: "b", text: "every" },
      { id: "c", text: "heart" },
      { id: "d", text: "kindness" }
    ],
    answerId: "d",
    explanation: "Kindness is a quality you cannot see or touch, so it is an abstract noun. 'heart' is a concrete noun (a body part), even in this expression.",
    hints: ["An abstract noun names a quality you cannot touch.", "\"heart\" names a body part; which word names a good quality?"]
  },
  {
    id: "g6-eng-gram-b-q21",
    prompt: "Choose the correct form: If it rains, we ____ indoors.",
    options: [
      { id: "a", text: "will practise" },
      { id: "b", text: "practise" },
      { id: "c", text: "practised" },
      { id: "d", text: "practising" }
    ],
    answerId: "a",
    explanation: "First conditional: if with the present, then will with a verb. 'practise' tempts because it matches the present 'rains', but the result clause needs will.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q22",
    prompt: "Which word is a synonym connector meaning ‘but’?",
    options: [
      { id: "a", text: "and" },
      { id: "b", text: "however" },
      { id: "c", text: "because" },
      { id: "d", text: "therefore" }
    ],
    answerId: "b",
    explanation: "\"However\" introduces a contrast, like but. 'therefore' tempts because it is also a linking word, but it shows a result, not a contrast.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q23",
    prompt: "Choose the correct order: (a) a red (b) she bought (c) ribbon",
    options: [
      { id: "a", text: "a-b-c" },
      { id: "b", text: "c-b-a" },
      { id: "c", text: "b-a-c" },
      { id: "d", text: "a-c-b" }
    ],
    answerId: "c",
    explanation: "She bought a red ribbon: subject and verb, then the article and adjective, then the noun. 'a-b-c' tempts because it keeps the given order, but it opens with 'a red'.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  },
  {
    id: "g6-eng-gram-b-q24",
    prompt: "Which sentence has correct punctuation?",
    options: [
      { id: "a", text: "Wow that catch was brilliant" },
      { id: "b", text: "Wow. that catch was brilliant" },
      { id: "c", text: "Wow that catch was brilliant?" },
      { id: "d", text: "Wow! That catch was brilliant." }
    ],
    answerId: "d",
    explanation: "An interjection takes '!', and the next sentence starts with a capital. 'Wow. that catch was brilliant' tempts because it separates Wow, but it uses a full stop and a small letter.",
    hints: ["Read carefully.", "Eliminate impossible options first."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "✏️",
    title: "Grammar",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Grammar helps sentences stick together clearly.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Subject–verb", reveal: "Singular and plural must match", emoji: "🔗" },
      { label: "Tense", reveal: "Past, present, future time clues", emoji: "⏱️" },
      { label: "Pronouns", reveal: "Stand in for nouns clearly", emoji: "👤" },
      { label: "Articles", reveal: "a, an, the — choose with care", emoji: "🅰️" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "They ____ to school every day.",
    options: [
        { id: "a", text: "goes" },
        { id: "b", text: "go" },
        { id: "c", text: "going" },
        { id: "d", text: "gone" }
    ],
    answerId: "b",
    why: "They is plural → go.",
    visual: "sentence",
    speak: "They ____ to school every day.",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Review the key ideas", "Watch tricky options", "Sets ready whenever you are"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g6EnglishGrammar: ChapterDef = {
  id: "grammar",
  title: "Grammar",
  emoji: "✏️",
  blurb: "Tenses, agreement and sentence sense",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "grammar",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "grammar",
      questions: SET_B,
    },
  ],
  paperTopics: ["grammar", "vocabulary"],
};

export const g6EnglishGrammarQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
