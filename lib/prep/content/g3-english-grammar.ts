import type { ChapterDef, PrepQuestion } from "../types";

/** Grammar Basics — authored Grade 3 English content (original). */

const SET_A: PrepQuestion[] = [
  {
    id: "g3-eng-grammar-a-q01",
    prompt: "Which word in this sentence is a NOUN? \"My sister paints beautiful pictures.\"",
    options: [
      { id: "a", text: "sister" },
      { id: "b", text: "paints" },
      { id: "c", text: "beautiful" },
      { id: "d", text: "my" }
    ],
    answerId: "a",
    explanation: "Sister names a person, so it is a noun. 'paints' is an action word (a verb), not a naming word.",
    hints: ["To test for a noun, swap each choice for 'brother' and read the whole sentence again.", "Beautiful tells what the pictures are like, so it is not the noun here."]
  },
  {
    id: "g3-eng-grammar-a-q02",
    prompt: "Riya packed her bag for school. Which word is the noun?",
    options: [
      { id: "a", text: "packed" },
      { id: "b", text: "bag" },
      { id: "c", text: "her" },
      { id: "d", text: "for" }
    ],
    answerId: "b",
    explanation: "\"Bag\" names a thing. Packed is a verb (action).",
    hints: ["Point to each choice and check whether Riya could hold it in her hands.", "Packed tells what Riya did, so packed is an action word, not a noun."]
  },
  {
    id: "g3-eng-grammar-a-q03",
    prompt: "Which word is a PROPER noun (a special name)?",
    options: [
      { id: "a", text: "city" },
      { id: "b", text: "river" },
      { id: "c", text: "Delhi" },
      { id: "d", text: "girl" }
    ],
    answerId: "c",
    explanation: "\"Delhi\" is the special name of a city, so it is a proper noun and starts with a capital letter.",
    hints: ["Proper nouns are special names of people or places.", "City and river are common nouns."]
  },
  {
    id: "g3-eng-grammar-a-q04",
    prompt: "One man, many ____.",
    options: [
      { id: "a", text: "mans" },
      { id: "b", text: "manes" },
      { id: "c", text: "mens" },
      { id: "d", text: "men" }
    ],
    answerId: "d",
    explanation: "Man has a special plural: men. 'mens' adds an extra s to a word that is already plural.",
    hints: ["Man does not take -s to make more than one.", "\"mans\" is not a word; the vowel in man changes."]
  },
  {
    id: "g3-eng-grammar-a-q05",
    prompt: "Which word is a VERB (an action word)?",
    options: [
      { id: "a", text: "clap" },
      { id: "b", text: "table" },
      { id: "c", text: "blue" },
      { id: "d", text: "soft" }
    ],
    answerId: "a",
    explanation: "Clap is something you can do with your hands, so it is a verb. 'soft' describes how something feels; it is not an action.",
    hints: ["A verb is something you can do with your body.", "A verb can be something your hands do after a show."]
  },
  {
    id: "g3-eng-grammar-a-q06",
    prompt: "The birds ____ in the sky.",
    options: [
      { id: "a", text: "sky" },
      { id: "b", text: "fly" },
      { id: "c", text: "pretty" },
      { id: "d", text: "tree" }
    ],
    answerId: "b",
    explanation: "\"Fly\" is the action the birds do. Sky and tree are nouns.",
    hints: ["Choose the action word that fits the blank.", "Sky names a place, not an action."]
  },
  {
    id: "g3-eng-grammar-a-q07",
    prompt: "Kabir ____ his teeth every morning.",
    options: [
      { id: "a", text: "brush" },
      { id: "b", text: "brushing" },
      { id: "c", text: "brushes" },
      { id: "d", text: "brushed" }
    ],
    answerId: "c",
    explanation: "Kabir is one person, so the present-tense verb takes -es: brushes. 'brush' tempts because it is the base word, but one person needs the -es ending.",
    hints: ["Kabir = he (one person).", "With he/she/it in the present, many verbs add -es or -s."]
  },
  {
    id: "g3-eng-grammar-a-q08",
    prompt: "My friends ____ at the gate.",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "am" },
      { id: "c", text: "be" },
      { id: "d", text: "are" }
    ],
    answerId: "d",
    explanation: "'My friends' means more than one, so we use 'are'. 'is' is for one friend.",
    hints: ["\"My friends\" means more than one friend.", "Many friends need the verb for more than one, not is or am."]
  },
  {
    id: "g3-eng-grammar-a-q09",
    prompt: "Which word is an ADJECTIVE (a describing word)?",
    options: [
      { id: "a", text: "fluffy" },
      { id: "b", text: "cat" },
      { id: "c", text: "run" },
      { id: "d", text: "and" }
    ],
    answerId: "a",
    explanation: "\"Fluffy\" describes how something feels or looks. Cat is a noun; run is a verb.",
    hints: ["An adjective tells more about a noun.", "Cat names an animal; fluffy describes it."]
  },
  {
    id: "g3-eng-grammar-a-q10",
    prompt: "Meena saw a tall tree. Which word is the adjective?",
    options: [
      { id: "a", text: "Meena" },
      { id: "b", text: "tall" },
      { id: "c", text: "saw" },
      { id: "d", text: "tree" }
    ],
    answerId: "b",
    explanation: "\"Tall\" describes the tree. Tree is the noun being described.",
    hints: ["Hide each choice, one at a time. Only one leaves Meena's sentence still making sense.", "Saw tells an action, and action words are not adjectives."]
  },
  {
    id: "g3-eng-grammar-a-q11",
    prompt: "Choose the adjective that fits: The ____ mango is sweet.",
    options: [
      { id: "a", text: "eat" },
      { id: "b", text: "quickly" },
      { id: "c", text: "yellow" },
      { id: "d", text: "under" }
    ],
    answerId: "c",
    explanation: "\"Yellow\" describes the mango's colour. Eat is a verb; quickly tells how.",
    hints: ["Pick a word that describes the mango.", "Eat is an action, not a describing word."]
  },
  {
    id: "g3-eng-grammar-a-q12",
    prompt: "Which sentence uses an adjective?",
    options: [
      { id: "a", text: "Ravi runs." },
      { id: "b", text: "She and I." },
      { id: "c", text: "On the table." },
      { id: "d", text: "The loud drum woke us." }
    ],
    answerId: "d",
    explanation: "'Loud' describes the drum, so that sentence has an adjective. 'Ravi runs.' tempts because it is a full sentence, but it has only a name and an action word.",
    hints: ["Look for a word that describes a noun.", "Loud tells what kind of drum."]
  },
  {
    id: "g3-eng-grammar-a-q13",
    prompt: "Choose the correct article: ____ apple fell from the tree.",
    options: [
      { id: "a", text: "An" },
      { id: "b", text: "A" },
      { id: "c", text: "Many" },
      { id: "d", text: "\u2014 (none)" }
    ],
    answerId: "a",
    explanation: "Apple begins with a vowel sound, so we say 'an apple'. 'A' is tempting because it is the usual article, but before a vowel sound we use 'an'.",
    hints: ["Fill the gap with each choice and read the whole sentence about the tree out loud, slowly.", "Read it with the gap left empty: 'Apple fell from the tree.' Something is missing."]
  },
  {
    id: "g3-eng-grammar-a-q14",
    prompt: "Choose the correct article: ____ book is on the shelf.",
    options: [
      { id: "a", text: "An" },
      { id: "b", text: "A" },
      { id: "c", text: "\u2014 (none)" },
      { id: "d", text: "Them" }
    ],
    answerId: "b",
    explanation: "Book begins with a consonant sound, so we use 'a'. 'An' tempts because it is also an article, but 'an' goes before vowel sounds, like 'an egg'.",
    hints: ["Book begins with a consonant sound.", "Use a before consonant sounds; an before vowel sounds."]
  },
  {
    id: "g3-eng-grammar-a-q15",
    prompt: "Sana wants ____ ice cream.",
    options: [
      { id: "a", text: "a" },
      { id: "b", text: "two" },
      { id: "c", text: "an" },
      { id: "d", text: "many" }
    ],
    answerId: "c",
    explanation: "\"Ice\" begins with a vowel sound, so we say an ice cream. 'a' tempts because we say a cake, but a goes before consonant sounds.",
    hints: ["Check the first sound of ice.", "Ice starts with i \u2014 a vowel sound."]
  },
  {
    id: "g3-eng-grammar-a-q16",
    prompt: "We use \"the\" when we mean ____.",
    options: [
      { id: "a", text: "any one thing" },
      { id: "b", text: "only plural nouns" },
      { id: "c", text: "only verbs" },
      { id: "d", text: "a special or known thing" }
    ],
    answerId: "d",
    explanation: "'The' points to a special or known thing, like the sun. 'any one thing' tempts because 'the' comes before one thing, but any one thing takes 'a' or 'an'.",
    hints: ["The often means that one we both know.", "A/an mean any one; the means a known one."]
  },
  {
    id: "g3-eng-grammar-a-q17",
    prompt: "Last night, Dad ____ a story to us.",
    options: [
      { id: "a", text: "told" },
      { id: "b", text: "tell" },
      { id: "c", text: "tells" },
      { id: "d", text: "telling" }
    ],
    answerId: "a",
    explanation: "'Last night' shows the past, so the past form 'told' is correct. 'tells' is present tense.",
    hints: ["\"Last night\" tells us when it happened.", "Last night is finished time, so the verb needs its past form."]
  },
  {
    id: "g3-eng-grammar-a-q18",
    prompt: "Every day, the sun ____ in the east.",
    options: [
      { id: "a", text: "rise" },
      { id: "b", text: "rises" },
      { id: "c", text: "rose" },
      { id: "d", text: "rising" }
    ],
    answerId: "b",
    explanation: "'Every day' shows a habit, and the sun is one thing, so we say rises. 'rise' tempts because it is the present form, but one sun needs the -s: rises.",
    hints: ["Every day = present habit.", "Rose is past; rising needs a helping verb."]
  },
  {
    id: "g3-eng-grammar-a-q19",
    prompt: "Which sentence is in the PAST tense?",
    options: [
      { id: "a", text: "I play cricket." },
      { id: "b", text: "I am playing cricket." },
      { id: "c", text: "I played cricket." },
      { id: "d", text: "I will play cricket." }
    ],
    answerId: "c",
    explanation: "'Played' shows the action already happened. 'I play cricket.' tempts because it is the same action, but \"Yesterday, I play cricket\" sounds wrong.",
    hints: ["Past tense means the action already happened.", "Look for the -ed form or a past word like played."]
  },
  {
    id: "g3-eng-grammar-a-q20",
    prompt: "Right now, the baby ____.",
    options: [
      { id: "a", text: "sleep" },
      { id: "b", text: "sleeps" },
      { id: "c", text: "slept" },
      { id: "d", text: "is sleeping" }
    ],
    answerId: "d",
    explanation: "'Right now' needs an action going on at this moment: is sleeping. 'sleeps' tempts because it is present, but it tells what the baby does every day, not now.",
    hints: ["Right now = happening at this moment.", "Is + verb-ing shows an action in progress."]
  },
  {
    id: "g3-eng-grammar-a-q21",
    prompt: "Which sentence is written correctly?",
    options: [
      { id: "a", text: "Where is my pencil?" },
      { id: "b", text: "where is my pencil" },
      { id: "c", text: "where is my pencil?" },
      { id: "d", text: "Where is my pencil" }
    ],
    answerId: "a",
    explanation: "A question starts with a capital letter and ends with a question mark. 'where is my pencil?' tempts with its question mark, but starts with a small letter.",
    hints: ["Questions need a capital and a ?", "Where should start with a capital W."]
  },
  {
    id: "g3-eng-grammar-a-q22",
    prompt: "Choose the correct end mark: What a lovely day___",
    options: [
      { id: "a", text: "." },
      { id: "b", text: "!" },
      { id: "c", text: "?" },
      { id: "d", text: "," }
    ],
    answerId: "b",
    explanation: "'What a lovely day' shows strong feeling, so it ends with an exclamation mark. A question mark tempts because the sentence starts with 'What', but it asks nothing.",
    hints: ["Does the sentence show strong feeling?", "What a\u2026 often ends with !"]
  },
  {
    id: "g3-eng-grammar-a-q23",
    prompt: "Which word should start with a capital letter?",
    options: [
      { id: "a", text: "the bird sang." },
      { id: "b", text: "we ate lunch." },
      { id: "c", text: "my name is kabir." },
      { id: "d", text: "she ran home." }
    ],
    answerId: "c",
    explanation: "Kabir is a person's name, so it needs a capital letter. 'the bird sang.' tempts because its first word is small too, but it has no name in it.",
    hints: ["People's names need capitals.", "Kabir is a name."]
  },
  {
    id: "g3-eng-grammar-a-q24",
    prompt: "Fix the sentence: ravi likes mangoes",
    options: [
      { id: "a", text: "ravi likes mangoes." },
      { id: "b", text: "Ravi likes mangoes" },
      { id: "c", text: "ravi Likes Mangoes." },
      { id: "d", text: "Ravi likes mangoes." }
    ],
    answerId: "d",
    explanation: "Start with a capital (Ravi) and end with a full stop. 'Ravi likes mangoes' tempts because the capital is right, but it has no full stop at the end.",
    hints: ["Sentences start with a capital and usually end with a full stop.", "Ravi is a name, so it needs a capital."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g3-eng-grammar-b-q01",
    prompt: "Which word is a NOUN?",
    options: [
      { id: "a", text: "garden" },
      { id: "b", text: "sing" },
      { id: "c", text: "bright" },
      { id: "d", text: "slowly" }
    ],
    answerId: "a",
    explanation: "\"Garden\" names a place. Sing is a verb; bright describes; slowly tells how.",
    hints: ["A noun names a person, place, or thing.", "Sing is an action word."]
  },
  {
    id: "g3-eng-grammar-b-q02",
    prompt: "Which word in this sentence is a COMMON noun? \"Asha fed the cow.\"",
    options: [
      { id: "a", text: "Asha" },
      { id: "b", text: "cow" },
      { id: "c", text: "fed" },
      { id: "d", text: "the" }
    ],
    answerId: "b",
    explanation: "\"Cow\" is a common noun (any cow). Asha is a proper noun. Fed is a verb.",
    hints: ["Common nouns are general names, not special names.", "Asha is a special name (proper noun)."]
  },
  {
    id: "g3-eng-grammar-b-q03",
    prompt: "Which word is a PROPER noun?",
    options: [
      { id: "a", text: "teacher" },
      { id: "b", text: "school" },
      { id: "c", text: "Monday" },
      { id: "d", text: "pencil" }
    ],
    answerId: "c",
    explanation: "'Monday' is the special name of one day, so it is a proper noun. 'school' tempts because it is a place, but it names no special school.",
    hints: ["Proper nouns are special names.", "Teacher and school are common nouns."]
  },
  {
    id: "g3-eng-grammar-b-q04",
    prompt: "One box, two ____.",
    options: [
      { id: "a", text: "boxs" },
      { id: "b", text: "boxies" },
      { id: "c", text: "boxen" },
      { id: "d", text: "boxes" }
    ],
    answerId: "d",
    explanation: "Words ending in x add -es, so box becomes boxes. 'boxs' tempts because most words just add -s, but after x we add -es.",
    hints: ["Words ending in x, s, sh, or ch often add -es.", "Box + es = boxes."]
  },
  {
    id: "g3-eng-grammar-b-q05",
    prompt: "Which word is a VERB?",
    options: [
      { id: "a", text: "write" },
      { id: "b", text: "happy" },
      { id: "c", text: "green" },
      { id: "d", text: "desk" }
    ],
    answerId: "a",
    explanation: "\"Write\" is an action. Happy and green describe; desk names a thing.",
    hints: ["A verb tells what someone does.", "Desk is a noun."]
  },
  {
    id: "g3-eng-grammar-b-q06",
    prompt: "The children ____ a song.",
    options: [
      { id: "a", text: "song" },
      { id: "b", text: "sing" },
      { id: "c", text: "loud" },
      { id: "d", text: "stage" }
    ],
    answerId: "b",
    explanation: "\"Sing\" is the action. Song and stage are nouns.",
    hints: ["Choose the action that fits.", "Song names a thing, not an action."]
  },
  {
    id: "g3-eng-grammar-b-q07",
    prompt: "Ravi ____ his bicycle to school.",
    options: [
      { id: "a", text: "ride" },
      { id: "b", text: "riding" },
      { id: "c", text: "rides" },
      { id: "d", text: "to ride" }
    ],
    answerId: "c",
    explanation: "Ravi is one person and this is something he does every day, so the verb takes -s: rides. 'ride' is used with I, you, we or they.",
    hints: ["Ravi is one boy, and this is his daily habit.", "With one person, the verb needs an ending, like \"she sings\"."]
  },
  {
    id: "g3-eng-grammar-b-q08",
    prompt: "I ____ eight years old.",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "are" },
      { id: "c", text: "be" },
      { id: "d", text: "am" }
    ],
    answerId: "d",
    explanation: "With 'I' we always use 'am': I am eight years old. 'is' goes with he, she or it.",
    hints: ["The sentence starts with \"I\".", "\"I\" has its own helper word; \"I is\" and \"I are\" are wrong."]
  },
  {
    id: "g3-eng-grammar-b-q09",
    prompt: "Which word is an ADJECTIVE?",
    options: [
      { id: "a", text: "noisy" },
      { id: "b", text: "dog" },
      { id: "c", text: "bark" },
      { id: "d", text: "into" }
    ],
    answerId: "a",
    explanation: "\"Noisy\" describes a sound or thing. Dog is a noun; bark can be a verb.",
    hints: ["An adjective describes a noun.", "Noisy tells what kind of sound or place."]
  },
  {
    id: "g3-eng-grammar-b-q10",
    prompt: "We ate a sweet ladoo. Which word is the adjective?",
    options: [
      { id: "a", text: "We" },
      { id: "b", text: "sweet" },
      { id: "c", text: "ate" },
      { id: "d", text: "ladoo" }
    ],
    answerId: "b",
    explanation: "\"Sweet\" describes the ladoo. Ladoo is the noun.",
    hints: ["Change each choice to 'hot' and read again. Only one swap keeps the ladoo sentence sounding right.", "Ladoo names the food, so it is not the adjective here."]
  },
  {
    id: "g3-eng-grammar-b-q11",
    prompt: "Choose the adjective: The ____ puppy wagged its tail.",
    options: [
      { id: "a", text: "ran" },
      { id: "b", text: "quickly" },
      { id: "c", text: "tiny" },
      { id: "d", text: "under" }
    ],
    answerId: "c",
    explanation: "'Tiny' tells us the puppy's size, so it is the adjective. 'quickly' tempts because it is a describing word too, but it describes how something is done, not the puppy.",
    hints: ["Pick a word that describes the puppy.", "Ran is a verb; quickly tells how."]
  },
  {
    id: "g3-eng-grammar-b-q12",
    prompt: "In \"a cold drink\", the adjective is ____.",
    options: [
      { id: "a", text: "a" },
      { id: "b", text: "drink" },
      { id: "c", text: "none" },
      { id: "d", text: "cold" }
    ],
    answerId: "d",
    explanation: "\"Cold\" describes the drink.",
    hints: ["The adjective tells what kind of drink.", "Drink is the noun."]
  },
  {
    id: "g3-eng-grammar-b-q13",
    prompt: "Choose the correct article: ____ eagle flew over the hill.",
    options: [
      { id: "a", text: "An" },
      { id: "b", text: "A" },
      { id: "c", text: "Two" },
      { id: "d", text: "Many" }
    ],
    answerId: "a",
    explanation: "Eagle starts with a vowel sound, so 'An eagle' is correct. 'A' is used only before consonant sounds.",
    hints: ["Say \"eagle\" aloud and listen to its first sound.", "One eagle flew; pick the article used before a vowel sound."]
  },
  {
    id: "g3-eng-grammar-b-q14",
    prompt: "Choose the correct article: ____ dog barked loudly.",
    options: [
      { id: "a", text: "An" },
      { id: "b", text: "A" },
      { id: "c", text: "\u2014 (none)" },
      { id: "d", text: "Them" }
    ],
    answerId: "b",
    explanation: "Dog begins with a consonant sound, so we use 'a'. 'An' tempts because it is an article too, but it goes before vowel sounds, as in 'an egg'.",
    hints: ["Dog begins with d \u2014 a consonant.", "Use a before consonant sounds."]
  },
  {
    id: "g3-eng-grammar-b-q15",
    prompt: "Please pass me ____ orange.",
    options: [
      { id: "a", text: "a" },
      { id: "b", text: "two" },
      { id: "c", text: "an" },
      { id: "d", text: "many" }
    ],
    answerId: "c",
    explanation: "Orange begins with a vowel sound, so we say an orange. 'a' tempts because it is the usual word for one thing, but before the o sound we need an.",
    hints: ["Orange starts with o \u2014 a vowel sound.", "Use an before vowel sounds."]
  },
  {
    id: "g3-eng-grammar-b-q16",
    prompt: "____ moon looks bright tonight.",
    options: [
      { id: "a", text: "A" },
      { id: "b", text: "An" },
      { id: "c", text: "Some" },
      { id: "d", text: "The" }
    ],
    answerId: "d",
    explanation: "There is only one moon we all know, so we say 'the moon'. 'A' tempts because there is one moon, but 'a' means any one, not the only one.",
    hints: ["The is used for something unique or already known.", "We say the sun and the moon."]
  },
  {
    id: "g3-eng-grammar-b-q17",
    prompt: "Last week, we ____ a movie.",
    options: [
      { id: "a", text: "watched" },
      { id: "b", text: "watch" },
      { id: "c", text: "watches" },
      { id: "d", text: "watching" }
    ],
    answerId: "a",
    explanation: "'Last week' means the past, so we use watched. 'watch' tempts because it is the base word, but it does not show the past.",
    hints: ["Last week = past time.", "Watch/watches are present forms."]
  },
  {
    id: "g3-eng-grammar-b-q18",
    prompt: "Every morning, Appa ____ tea.",
    options: [
      { id: "a", text: "make" },
      { id: "b", text: "makes" },
      { id: "c", text: "made" },
      { id: "d", text: "making" }
    ],
    answerId: "b",
    explanation: "'Every morning' shows a habit, so Appa makes tea. 'make' tempts because it is the plain present form, but with one person like Appa we add -s.",
    hints: ["Every morning = present habit.", "Made is past."]
  },
  {
    id: "g3-eng-grammar-b-q19",
    prompt: "Which sentence is in the PRESENT tense?",
    options: [
      { id: "a", text: "She baked a cake." },
      { id: "b", text: "She will bake a cake." },
      { id: "c", text: "She bakes a cake." },
      { id: "d", text: "She was baking." }
    ],
    answerId: "c",
    explanation: "'Bakes' shows a present habit. 'She was baking.' tempts because the -ing form feels like now, but 'was' puts it in the past.",
    hints: ["Present tense is happening now or as a habit.", "Baked already happened."]
  },
  {
    id: "g3-eng-grammar-b-q20",
    prompt: "Look! It ____ outside.",
    options: [
      { id: "a", text: "rain" },
      { id: "b", text: "rains" },
      { id: "c", text: "rained" },
      { id: "d", text: "is raining" }
    ],
    answerId: "d",
    explanation: "'Look!' means it is happening right now, so we use is raining. 'rains' tempts because it is present, but it fits sentences like \"It rains in July.\"",
    hints: ["Look! points to something happening now.", "Is + verb-ing = action in progress."]
  },
  {
    id: "g3-eng-grammar-b-q21",
    prompt: "Riya wants to ask her new friend's age. Which sentence is written correctly?",
    options: [
      { id: "a", text: "How old are you?" },
      { id: "b", text: "how old are you" },
      { id: "c", text: "how old are you?" },
      { id: "d", text: "How old are you" }
    ],
    answerId: "a",
    explanation: "A question needs a capital at the start and a question mark at the end. 'How old are you' tempts with its capital, but the question mark is missing.",
    hints: ["A question begins with a capital letter and ends with a question mark.", "Check both the first letter and the last mark."]
  },
  {
    id: "g3-eng-grammar-b-q22",
    prompt: "Choose the correct end mark: Stop___",
    options: [
      { id: "a", text: "." },
      { id: "b", text: "!" },
      { id: "c", text: "?" },
      { id: "d", text: "," }
    ],
    answerId: "b",
    explanation: "Stop! is a strong command, so we use an exclamation mark.",
    hints: ["Strong commands or feelings often use !", "Stop shows urgency."]
  },
  {
    id: "g3-eng-grammar-b-q23",
    prompt: "Which sentence uses capital letters correctly?",
    options: [
      { id: "a", text: "i live in mumbai." },
      { id: "b", text: "i Live In Mumbai." },
      { id: "c", text: "I live in Mumbai." },
      { id: "d", text: "I live in mumbai." }
    ],
    answerId: "c",
    explanation: "'I' and 'Mumbai' both need capitals. 'I live in mumbai.' tempts because it starts correctly, but Mumbai is a place name and needs a capital too.",
    hints: ["The word I and place names need capitals.", "Mumbai is a proper noun."]
  },
  {
    id: "g3-eng-grammar-b-q24",
    prompt: "Fix the sentence: when is the test",
    options: [
      { id: "a", text: "when is the test?" },
      { id: "b", text: "When is the test." },
      { id: "c", text: "when is the test." },
      { id: "d", text: "When is the test?" }
    ],
    answerId: "d",
    explanation: "A question starts with a capital and ends with a question mark. 'When is the test.' tempts with its capital, but a question cannot end with a full stop.",
    hints: ["This asks something \u2014 use a question mark.", "Start with a capital letter."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "✏️",
    title: "Word jobs",
    body: [
      "Every word in a sentence has a job — naming, doing, or describing.",
      "Grammar helps those jobs fit together. Tap, try, then check!",
    ],
    cta: "Meet the jobs!",
    visual: "sentence",
    speak: "Every word in a sentence has a job. Grammar helps them fit together.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Tap the job",
    lead: "Reveal what each kind of word does.",
    visual: "sentence",
    speak: "Tap each card to reveal the word job.",
    cards: [
      { label: "noun", reveal: "names a person, place, or thing", emoji: "📛" },
      { label: "verb", reveal: "shows an action", emoji: "🏃" },
      { label: "adjective", reveal: "describes a noun", emoji: "🎨" },
      { label: "a / an / the", reveal: "little helpers before nouns", emoji: "🔤" },
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Read the jobs",
    visual: "sentence",
    speak: "The fluffy cat jumps. Cat is a noun. Fluffy is an adjective. Jumps is a verb.",
    steps: [
      "Sentence: The fluffy cat jumps.",
      "cat = noun (names the animal)",
      "fluffy = adjective (describes the cat)",
      "jumps = verb (the action)",
    ],
    punchline: "Name it, describe it, do it — that is grammar glue!",
  },
  {
    id: "t1",
    type: "try",
    title: "Fill it",
    prompt: "They ____ playing outside.",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "are" },
      { id: "c", text: "am" },
      { id: "d", text: "be" },
    ],
    answerId: "b",
    why: "They is plural, so we use are.",
    visual: "sentence",
    speak: "They blank playing outside. Which verb?",
  },
  {
    id: "c1",
    type: "check",
    title: "Quick check",
    visual: "sentence",
    speak: "Which word is a noun?",
    question: {
      id: "g3-eng-grammar-check",
      prompt: "Which word is a noun?",
      options: [
        { id: "a", text: "run" },
        { id: "b", text: "school" },
        { id: "c", text: "happy" },
        { id: "d", text: "quickly" },
      ],
      answerId: "b",
      explanation: "School names a place. Run is a verb; happy describes; quickly tells how.",
      hints: ["A noun names a person, place, or thing.", "Run tells an action, not a name."],
    },
  },
  {
    id: "w",
    type: "wrap",
    emoji: "✅",
    title: "Sentence sorted!",
    bullets: [
      "Nouns name · verbs do · adjectives describe",
      "a / an / the help before nouns",
      "Match the verb to the time (yesterday → past)",
      "Capitals + end marks finish the job",
      "Set A and Set B — 24 questions each",
    ],
    cta: "Back to chapter",
    speak: "You know the word jobs. You are ready for the practice sets.",
  },
];

export const g3EnglishGrammar: ChapterDef = {
  id: "grammar",
  title: "Grammar Basics",
  emoji: "✏️",
  blurb: "Word jobs & sentences",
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

export const g3EnglishGrammarQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
