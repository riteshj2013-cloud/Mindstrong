import type { ChapterDef, PrepQuestion } from "../types";

/** Word Builders - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g5-eng-ch02-a-q01",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. \"Right now, Kabir is squeezing lemons.\" Which tense is this sentence in?",
    options: [
      { id: "a", text: "Present continuous" },
      { id: "b", text: "Simple present" },
      { id: "c", text: "Simple past" },
      { id: "d", text: "Simple future" }
    ],
    answerId: "a",
    explanation: "\"Is squeezing\" shows an action happening at this moment, and \"Right now\" confirms it. 'Simple present' tempts because 'is' is a present word, but the -ing form makes it continuous.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q02",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. Which sentence from the passage talks about the FUTURE?",
    options: [
      { id: "a", text: "\"We painted a bright yellow sign.\"" },
      { id: "b", text: "\"She grows them in pots on her balcony.\"" },
      { id: "c", text: "\"Our cousin Zoya will bring mint leaves tomorrow morning.\"" },
      { id: "d", text: "\"I am counting paper cups.\"" }
    ],
    answerId: "c",
    explanation: "\"Will bring\" and \"tomorrow\" show an action that has not happened yet. '\"I am counting paper cups.\"' tempts because it is going on, but it is happening now.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q03",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. \"Uncle Joseph's kulfi stall is always the busiest one.\" The word \"busiest\" is in which degree of comparison?",
    options: [
      { id: "a", text: "Positive" },
      { id: "b", text: "Superlative" },
      { id: "c", text: "Comparative" },
      { id: "d", text: "It is not an adjective." }
    ],
    answerId: "b",
    explanation: "\"Busiest\" compares his stall with every stall at the mela, so it is superlative. 'Comparative' tempts because it compares, but comparatives compare only two, using -er.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q04",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. Which word from the passage is a proper noun?",
    options: [
      { id: "a", text: "park" },
      { id: "b", text: "lemons" },
      { id: "c", text: "colony" },
      { id: "d", text: "Zoya" }
    ],
    answerId: "d",
    explanation: "Zoya is the special name of one person and begins with a capital letter. 'colony' tempts because it is a place, but it names no particular colony.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q05",
    prompt: "**Guide:** Look carefully, children. That heron is standing very still.\n**Neha:** Why is it so quiet?\n**Guide:** It is waiting for a fish. Herons hunt patiently.\n**Sam:** Those ducks are much noisier than the heron!\n**Guide:** Yes, and the geese are the noisiest birds here. Each goose honks loudly when someone comes near.\n**Neha:** Who feeds them?\n**Guide:** Nobody feeds them. They find their own food in the lake.\n**Sam:** I will draw the heron in my notebook tonight.\n**Neha:** And I am going to write a poem about the geese!\n\nRead the dialogue. The guide says, \"Each goose honks loudly.\" What is the plural of \"goose\"?",
    options: [
      { id: "a", text: "gooses" },
      { id: "b", text: "goose" },
      { id: "c", text: "geese" },
      { id: "d", text: "geeses" }
    ],
    answerId: "c",
    explanation: "Some nouns change their vowels in the plural instead of adding -s. Goose becomes geese, just as tooth becomes teeth.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q06",
    prompt: "**Guide:** Look carefully, children. That heron is standing very still.\n**Neha:** Why is it so quiet?\n**Guide:** It is waiting for a fish. Herons hunt patiently.\n**Sam:** Those ducks are much noisier than the heron!\n**Guide:** Yes, and the geese are the noisiest birds here. Each goose honks loudly when someone comes near.\n**Neha:** Who feeds them?\n**Guide:** Nobody feeds them. They find their own food in the lake.\n**Sam:** I will draw the heron in my notebook tonight.\n**Neha:** And I am going to write a poem about the geese!\n\nRead the dialogue. \"Herons hunt patiently.\" What does the adverb \"patiently\" tell us?",
    options: [
      { id: "a", text: "How herons hunt" },
      { id: "b", text: "When herons hunt" },
      { id: "c", text: "Where herons hunt" },
      { id: "d", text: "How many herons hunt" }
    ],
    answerId: "a",
    explanation: "\"Patiently\" answers How?: herons hunt by waiting calmly. 'When herons hunt' tempts because hunting takes time, but the word describes the manner, not the time.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q07",
    prompt: "Grandpa's bicycle is older than my father. It has a rusty bell, a wide leather seat and a basket that once carried vegetables from the market every day. Yesterday, Grandpa and I cleaned it together. He oiled the chain carefully while I polished the handlebars. \"This bicycle took me to my first job,\" he said proudly. \"It carried your grandmother to her school, where she taught for thirty years.\" I tried to ride it, but my feet barely touched the pedals. Grandpa laughed gently. \"You will grow into it,\" he promised. Today, the bicycle stands in the courtyard, shining like new. It is the most beautiful thing in our house.\n\nRead the passage. \"It carried your grandmother to her school,\" he said. What does the pronoun \"It\" refer to?",
    options: [
      { id: "a", text: "The first job" },
      { id: "b", text: "The market" },
      { id: "c", text: "The basket" },
      { id: "d", text: "The bicycle" }
    ],
    answerId: "d",
    explanation: "Grandpa has just said \"This bicycle took me to my first job,\" so \"It\" is the bicycle. 'The first job' tempts because it comes just before, but a job cannot carry anyone.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q08",
    prompt: "Which of these is a collective noun?",
    options: [
      { id: "a", text: "happiness" },
      { id: "b", text: "flock" },
      { id: "c", text: "river" },
      { id: "d", text: "Mumbai" }
    ],
    answerId: "b",
    explanation: "A collective noun names a group as one unit, like a flock of birds. 'river' tempts because a river holds lots of water, but it is a single thing, not a group.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q09",
    prompt: "What is the masculine form of \"niece\"?",
    options: [
      { id: "a", text: "uncle" },
      { id: "b", text: "nephew" },
      { id: "c", text: "cousin" },
      { id: "d", text: "son" }
    ],
    answerId: "b",
    explanation: "Niece and nephew are a pair. They are the daughter and son of your brother or sister.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q10",
    prompt: "Which of these is an abstract noun?",
    options: [
      { id: "a", text: "table" },
      { id: "b", text: "Priya" },
      { id: "c", text: "crowd" },
      { id: "d", text: "honesty" }
    ],
    answerId: "d",
    explanation: "An abstract noun names a quality you cannot touch, like honesty. 'crowd' tempts because you cannot hold a crowd, but you can see it, so it is a collective noun.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q11",
    prompt: "Choose the correct pronoun.\n\"The red notebook on the desk is ___. I wrote my name inside it.\"",
    options: [
      { id: "a", text: "mine" },
      { id: "b", text: "me" },
      { id: "c", text: "my" },
      { id: "d", text: "I" }
    ],
    answerId: "a",
    explanation: "\"Mine\" is a possessive pronoun that stands alone. \"My\" needs a noun after it, as in \"my notebook.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q12",
    prompt: "Choose the correct word.\n\"The little boy tied his shoelaces all by ___.\"",
    options: [
      { id: "a", text: "him" },
      { id: "b", text: "his" },
      { id: "c", text: "himself" },
      { id: "d", text: "hisself" }
    ],
    answerId: "c",
    explanation: "Reflexive pronouns end in -self or -selves. \"Hisself\" is a common mistake; the correct word is \"himself.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q13",
    prompt: "Fill in the blank.\n\"Mount Everest is the ___ mountain in the world.\"",
    options: [
      { id: "a", text: "high" },
      { id: "b", text: "higher" },
      { id: "c", text: "more high" },
      { id: "d", text: "highest" }
    ],
    answerId: "d",
    explanation: "\"In the world\" compares Everest with all others, so we need highest. 'higher' tempts because it compares, but it compares only two things.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q14",
    prompt: "Fill in the blank.\n\"Riya's handwriting is good, but Meera's is even ___.\"",
    options: [
      { id: "a", text: "gooder" },
      { id: "b", text: "better" },
      { id: "c", text: "more good" },
      { id: "d", text: "best" }
    ],
    answerId: "b",
    explanation: "\"Good\" is irregular: good, better, best. Two people are compared here, so the comparative \"better\" fits.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q15",
    prompt: "Fill in the blank.\n\"This painting is ___ than that one.\"",
    options: [
      { id: "a", text: "beautifuller" },
      { id: "b", text: "most beautiful" },
      { id: "c", text: "more beautiful" },
      { id: "d", text: "beautifullest" }
    ],
    answerId: "c",
    explanation: "Long adjectives use \"more\", and \"than\" compares two things. 'most beautiful' tempts because it uses the long-word pattern, but 'most' is for three or more.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q16",
    prompt: "Choose the correct verb.\n\"Last week, our class ___ to the science museum.\"",
    options: [
      { id: "a", text: "went" },
      { id: "b", text: "go" },
      { id: "c", text: "goed" },
      { id: "d", text: "gone" }
    ],
    answerId: "a",
    explanation: "\"Last week\" signals the simple past. \"Go\" is irregular, and its past form is \"went,\" not \"goed.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q17",
    prompt: "Choose the correct verb.\n\"I ___ my homework when the lights went out.\"",
    options: [
      { id: "a", text: "was doing" },
      { id: "b", text: "am doing" },
      { id: "c", text: "did" },
      { id: "d", text: "do" }
    ],
    answerId: "a",
    explanation: "\"Was doing\" shows an action in progress when the lights went out. 'did' tempts because it is past, but it shows a finished action, not one in progress.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q18",
    prompt: "Fill in the blank.\n\"Look at those dark clouds! It ___ rain.\"",
    options: [
      { id: "a", text: "rained" },
      { id: "b", text: "rains" },
      { id: "c", text: "was raining" },
      { id: "d", text: "is going to" }
    ],
    answerId: "d",
    explanation: "We use \"going to\" when clues show something is about to happen; the dark clouds are the clue. 'rains' tempts because it is about rain, but it shows a habit, not a prediction.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q19",
    prompt: "Choose the correct verb.\n\"Each of the students ___ a library card.\"",
    options: [
      { id: "a", text: "have" },
      { id: "b", text: "has" },
      { id: "c", text: "are having" },
      { id: "d", text: "were have" }
    ],
    answerId: "b",
    explanation: "\"Each\" means every single one, so it takes has. 'have' tempts because students comes just before the verb, but the subject is each.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q20",
    prompt: "Choose the correct verb.\n\"My brother and my sister ___ to school by bus.\"",
    options: [
      { id: "a", text: "goes" },
      { id: "b", text: "is going" },
      { id: "c", text: "go" },
      { id: "d", text: "has go" }
    ],
    answerId: "c",
    explanation: "Two subjects joined by \"and\" make a plural, so the verb is go. 'goes' tempts because sister sits next to the verb, but brother and sister together are plural.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q21",
    prompt: "The sentence is split into four parts. Which part has an error?\n\"Yesterday / my friends / goes / to the market.\"",
    options: [
      { id: "a", text: "Yesterday" },
      { id: "b", text: "my friends" },
      { id: "c", text: "goes" },
      { id: "d", text: "to the market" }
    ],
    answerId: "c",
    explanation: "\"Yesterday\" needs the past tense. The correct sentence is \"Yesterday my friends went to the market.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q22",
    prompt: "\"We will meet at the gate tomorrow.\"\nThe word \"tomorrow\" is an adverb of \u2014",
    options: [
      { id: "a", text: "time" },
      { id: "b", text: "place" },
      { id: "c", text: "manner" },
      { id: "d", text: "frequency" }
    ],
    answerId: "a",
    explanation: "Adverbs of time answer When?, and tomorrow says when. 'place' tempts because the sentence also says at the gate, but that phrase gives the place, not tomorrow.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q23",
    prompt: "Which sentence is grammatically correct?",
    options: [
      { id: "a", text: "She don't like spicy food." },
      { id: "b", text: "He have two puppies." },
      { id: "c", text: "They was late for school." },
      { id: "d", text: "The dog wags its tail happily." }
    ],
    answerId: "d",
    explanation: "Each subject must match its verb, and only the dog sentence does. 'She don't like spicy food.' tempts because people say it, but she needs doesn't.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-a-q24",
    prompt: "\"Kabir runs fast.\"\nIn this sentence, the word \"fast\" is \u2014",
    options: [
      { id: "a", text: "an adjective" },
      { id: "b", text: "an adverb" },
      { id: "c", text: "a noun" },
      { id: "d", text: "a verb" }
    ],
    answerId: "b",
    explanation: "\"Fast\" tells how Kabir runs, so it describes the verb and is an adverb. In \"a fast car,\" it would be an adjective.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g5-eng-ch02-b-q01",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. \"We borrowed six glass jars from Mrs. Iyer.\" Which word in this sentence is a plural noun?",
    options: [
      { id: "a", text: "Mrs. Iyer" },
      { id: "b", text: "jars" },
      { id: "c", text: "borrowed" },
      { id: "d", text: "six" }
    ],
    answerId: "b",
    explanation: "A plural noun names more than one thing. \"Jars\" adds -s to show there are many. \"Six\" tells how many but is not a noun here.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q02",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. \"She grows them in pots on her balcony.\" What does \"them\" refer to?",
    options: [
      { id: "a", text: "The pots" },
      { id: "b", text: "The paper cups" },
      { id: "c", text: "The lemons" },
      { id: "d", text: "The mint leaves" }
    ],
    answerId: "d",
    explanation: "The sentence before says Zoya will bring mint leaves, so \"them\" means the mint leaves. 'The pots' tempts because pots are in the same sentence, but you grow plants, not pots.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q03",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. \"Still, we are going to try our best.\" What does this sentence show?",
    options: [
      { id: "a", text: "A plan for the future" },
      { id: "b", text: "A daily habit" },
      { id: "c", text: "An action that is already finished" },
      { id: "d", text: "Someone walking somewhere right now" }
    ],
    answerId: "a",
    explanation: "\"Are going to\" with a verb shows a plan for the future. 'Someone walking somewhere right now' tempts because of the word going, but here it means will, not moving.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q04",
    prompt: "Every year, our colony holds a small mela in the park behind the post office. This year, my brother Kabir and I are running a lemonade stall. Last Sunday, we painted a bright yellow sign and borrowed six glass jars from Mrs. Iyer. Right now, Kabir is squeezing lemons, and I am counting paper cups. Our cousin Zoya will bring mint leaves tomorrow morning. She grows them in pots on her balcony. Kabir thinks our lemonade is the tastiest in the whole colony. I am not so sure, because Uncle Joseph's kulfi stall is always the busiest one! Still, we are going to try our best. The mela begins at four o'clock sharp.\n\nRead the passage. Fill in the blank with the correct form of the verb.\n\"The mela ___ at four o'clock sharp.\"",
    options: [
      { id: "a", text: "begin" },
      { id: "b", text: "beginning" },
      { id: "c", text: "begins" },
      { id: "d", text: "are beginning" }
    ],
    answerId: "c",
    explanation: "\"The mela\" is one thing, so the simple present verb ends in -s. 'are beginning' tempts because a mela has many people, but the subject is one mela.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q05",
    prompt: "**Guide:** Look carefully, children. That heron is standing very still.\n**Neha:** Why is it so quiet?\n**Guide:** It is waiting for a fish. Herons hunt patiently.\n**Sam:** Those ducks are much noisier than the heron!\n**Guide:** Yes, and the geese are the noisiest birds here. Each goose honks loudly when someone comes near.\n**Neha:** Who feeds them?\n**Guide:** Nobody feeds them. They find their own food in the lake.\n**Sam:** I will draw the heron in my notebook tonight.\n**Neha:** And I am going to write a poem about the geese!\n\nRead the dialogue. Which form of \"noisy\" from the dialogue is in the COMPARATIVE degree?",
    options: [
      { id: "a", text: "noisier" },
      { id: "b", text: "noisy" },
      { id: "c", text: "noisiest" },
      { id: "d", text: "noise" }
    ],
    answerId: "a",
    explanation: "The comparative compares two things: the ducks are noisier than the heron. 'noisiest' tempts because it is also a comparing form, but it compares three or more.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q06",
    prompt: "**Guide:** Look carefully, children. That heron is standing very still.\n**Neha:** Why is it so quiet?\n**Guide:** It is waiting for a fish. Herons hunt patiently.\n**Sam:** Those ducks are much noisier than the heron!\n**Guide:** Yes, and the geese are the noisiest birds here. Each goose honks loudly when someone comes near.\n**Neha:** Who feeds them?\n**Guide:** Nobody feeds them. They find their own food in the lake.\n**Sam:** I will draw the heron in my notebook tonight.\n**Neha:** And I am going to write a poem about the geese!\n\nRead the dialogue. Neha asks, \"Who feeds them?\" Who does \"them\" refer to?",
    options: [
      { id: "a", text: "The children" },
      { id: "b", text: "The fish" },
      { id: "c", text: "The guides" },
      { id: "d", text: "The geese" }
    ],
    answerId: "d",
    explanation: "The guide has just talked about the geese honking, so \"them\" means the geese. 'The children' tempts because they are also in the dialogue, but Neha is asking about birds.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q07",
    prompt: "**Guide:** Look carefully, children. That heron is standing very still.\n**Neha:** Why is it so quiet?\n**Guide:** It is waiting for a fish. Herons hunt patiently.\n**Sam:** Those ducks are much noisier than the heron!\n**Guide:** Yes, and the geese are the noisiest birds here. Each goose honks loudly when someone comes near.\n**Neha:** Who feeds them?\n**Guide:** Nobody feeds them. They find their own food in the lake.\n**Sam:** I will draw the heron in my notebook tonight.\n**Neha:** And I am going to write a poem about the geese!\n\nRead the dialogue. \"I will draw the heron in my notebook tonight.\" Which tense is used?",
    options: [
      { id: "a", text: "Simple past" },
      { id: "b", text: "Simple future" },
      { id: "c", text: "Present continuous" },
      { id: "d", text: "Past continuous" }
    ],
    answerId: "b",
    explanation: "\"Will\" with a base verb forms the simple future, and \"tonight\" confirms it. 'Present continuous' tempts because the plan is being made now, but no -ing form is used.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q08",
    prompt: "Grandpa's bicycle is older than my father. It has a rusty bell, a wide leather seat and a basket that once carried vegetables from the market every day. Yesterday, Grandpa and I cleaned it together. He oiled the chain carefully while I polished the handlebars. \"This bicycle took me to my first job,\" he said proudly. \"It carried your grandmother to her school, where she taught for thirty years.\" I tried to ride it, but my feet barely touched the pedals. Grandpa laughed gently. \"You will grow into it,\" he promised. Today, the bicycle stands in the courtyard, shining like new. It is the most beautiful thing in our house.\n\nRead the passage. Which verb from the passage is in the simple past tense?",
    options: [
      { id: "a", text: "stands" },
      { id: "b", text: "will grow" },
      { id: "c", text: "cleaned" },
      { id: "d", text: "is" }
    ],
    answerId: "c",
    explanation: "\"Yesterday, Grandpa and I cleaned it\" uses -ed for the past. 'stands' tempts because it describes the bicycle too, but it is present tense.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q09",
    prompt: "Choose the adverb that best completes the sentence.\n\"The baby slept ___ in her cradle.\"",
    options: [
      { id: "a", text: "peaceful" },
      { id: "b", text: "peace" },
      { id: "c", text: "peaceable" },
      { id: "d", text: "peacefully" }
    ],
    answerId: "d",
    explanation: "We need a word that tells how the baby slept. Adding -ly to the adjective \"peaceful\" makes the adverb \"peacefully.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q10",
    prompt: "\"My cousin lives near the river yamuna.\" Which word should begin with a capital letter?",
    options: [
      { id: "a", text: "yamuna" },
      { id: "b", text: "cousin" },
      { id: "c", text: "river" },
      { id: "d", text: "near" }
    ],
    answerId: "a",
    explanation: "Yamuna is the name of one particular river, so it is a proper noun and needs a capital: Yamuna. \"river\" is tempting, but it is a common noun, a general name for any river.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q11",
    prompt: "What is the plural of \"knife\"?",
    options: [
      { id: "a", text: "knifes" },
      { id: "b", text: "knive" },
      { id: "c", text: "knives" },
      { id: "d", text: "knifs" }
    ],
    answerId: "c",
    explanation: "Many nouns ending in -fe change to -ves: knife becomes knives. 'knifes' tempts because most plurals just add -s, but -fe words usually change.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q12",
    prompt: "What is the feminine form of \"lion\"? Choose the correct spelling.",
    options: [
      { id: "a", text: "lionness" },
      { id: "b", text: "lioness" },
      { id: "c", text: "lionee" },
      { id: "d", text: "lionest" }
    ],
    answerId: "b",
    explanation: "Add -ess to lion with one n: lioness. 'lionness' tempts because it keeps all of lion, but the extra n is a spelling mistake.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q13",
    prompt: "Choose the correct pronoun.\n\"Is this your umbrella or ___?\"",
    options: [
      { id: "a", text: "theirs" },
      { id: "b", text: "their" },
      { id: "c", text: "them" },
      { id: "d", text: "they" }
    ],
    answerId: "a",
    explanation: "The blank stands alone with no noun after it, so we need a possessive pronoun: theirs. \"Their\" must be followed by a noun.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q14",
    prompt: "Choose the correct pronoun.\n\"Mother gave the sweets to Arjun and ___.\"",
    options: [
      { id: "a", text: "I" },
      { id: "b", text: "mine" },
      { id: "c", text: "me" },
      { id: "d", text: "myself" }
    ],
    answerId: "c",
    explanation: "Remove \"Arjun and\": Mother gave the sweets to me. 'I' tempts because \"Arjun and I\" sounds polite, but after to we need the object pronoun.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q15",
    prompt: "Fill in the blank with the correct form of \"hot.\"\n\"Today is the ___ day of the year so far.\"",
    options: [
      { id: "a", text: "hotest" },
      { id: "b", text: "more hot" },
      { id: "c", text: "hotter" },
      { id: "d", text: "hottest" }
    ],
    answerId: "d",
    explanation: "\"The ___ of the year\" needs the superlative. Short words ending in one vowel and one consonant double the consonant: hot, hotter, hottest.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q16",
    prompt: "Fill in the blank.\n\"My cold is ___ today than it was yesterday.\"",
    options: [
      { id: "a", text: "badder" },
      { id: "b", text: "worse" },
      { id: "c", text: "worst" },
      { id: "d", text: "more bad" }
    ],
    answerId: "b",
    explanation: "\"Bad\" is irregular: bad, worse, worst. \"Than\" means we are comparing two days, so we use the comparative \"worse.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q17",
    prompt: "Choose the correct verb.\n\"Water ___ at 100 °C.\"",
    options: [
      { id: "a", text: "boiling" },
      { id: "b", text: "boiled" },
      { id: "c", text: "boils" },
      { id: "d", text: "is boil" }
    ],
    answerId: "c",
    explanation: "A scientific fact is always true, so we use the simple present: water boils at 100 °C. 'boiled' is past tense and suggests it happened only once.",
    hints: ["This sentence states a fact about water that is true every time.", "General truths use the simple present, and \"water\" is singular."]
  },
  {
    id: "g5-eng-ch02-b-q18",
    prompt: "Choose the correct verb.\n\"While we ___ dinner, the doorbell rang.\"",
    options: [
      { id: "a", text: "eat" },
      { id: "b", text: "were eating" },
      { id: "c", text: "are eating" },
      { id: "d", text: "will eat" }
    ],
    answerId: "b",
    explanation: "Dinner was in progress when the bell rang, so we need were eating. 'eat' tempts because it is the base verb, but it does not show the past or an ongoing action.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q19",
    prompt: "Fill in the blank.\n\"I'm so thirsty!\" \"Sit down, I ___ get you some water.\"",
    options: [
      { id: "a", text: "will" },
      { id: "b", text: "was" },
      { id: "c", text: "did" },
      { id: "d", text: "am" }
    ],
    answerId: "a",
    explanation: "\"Will\" shows an offer decided while speaking. 'am' tempts because the offer happens now, but 'I am get' is not correct English.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q20",
    prompt: "Choose the correct verb.\n\"The bunch of bananas ___ on the kitchen table.\"",
    options: [
      { id: "a", text: "are" },
      { id: "b", text: "were" },
      { id: "c", text: "have" },
      { id: "d", text: "is" }
    ],
    answerId: "d",
    explanation: "The subject is \"bunch\", one group, so it takes is. 'are' tempts because bananas sits next to the verb, but bananas is not the subject.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q21",
    prompt: "The sentence is split into four parts. Which part has an error?\n\"The tortoise / walked / across the road / very slow.\"",
    options: [
      { id: "a", text: "The tortoise" },
      { id: "b", text: "walked" },
      { id: "c", text: "across the road" },
      { id: "d", text: "very slow" }
    ],
    answerId: "d",
    explanation: "To describe how it walked, we need an adverb: \"very slowly.\" \"Slow\" is an adjective, as in \"a slow tortoise.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q22",
    prompt: "Choose the adverb that fits the meaning.\n\"Ravi ___ forgets his lunchbox. He is very careful.\"",
    options: [
      { id: "a", text: "always" },
      { id: "b", text: "often" },
      { id: "c", text: "never" },
      { id: "d", text: "usually" }
    ],
    answerId: "c",
    explanation: "A very careful boy would not forget things, so never fits. 'often' tempts because forgetting lunch is common, but it clashes with \"He is very careful.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q23",
    prompt: "Which sentence about the children is correct?",
    options: [
      { id: "a", text: "The childrens are singing." },
      { id: "b", text: "The children are singing." },
      { id: "c", text: "The children is singing." },
      { id: "d", text: "The childs are singing." }
    ],
    answerId: "b",
    explanation: "\"Children\" is already plural and takes are. 'The childrens are singing.' tempts because plurals often add -s, but children never takes an extra -s.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g5-eng-ch02-b-q24",
    prompt: "In which sentence is the word \"light\" used as an ADJECTIVE?",
    options: [
      { id: "a", text: "Please carry this light bag for me." },
      { id: "b", text: "Please light the lamp before evening." },
      { id: "c", text: "The light in the room is too bright." },
      { id: "d", text: "Light travels faster than sound." }
    ],
    answerId: "a",
    explanation: "An adjective describes a noun. In \"this light bag\", \"light\" describes the bag, so it is an adjective. In \"light the lamp\" it is a verb (an action), and in \"The light in the room\" and \"Light travels\" it is a noun (a thing).",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83e\uddf1",
    title: "Word builders",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Every word has a job: nouns, pronouns, adjectives, verbs and adverbs.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Nouns", reveal: "Name people, places, ideas", emoji: "\ud83d\udcdb" },
      { label: "Pronouns", reveal: "Stand in for nouns", emoji: "\ud83d\udd01" },
      { label: "Adjectives", reveal: "Describe nouns", emoji: "\ud83c\udfa8" },
      { label: "Verbs and adverbs", reveal: "Action plus how/when/where", emoji: "\u26a1" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "In \"Mira quickly packed,\" which is an adverb?",
    options: [
        { id: "a", text: "Mira" },
        { id: "b", text: "quickly" },
        { id: "c", text: "packed" },
        { id: "d", text: "bag" }
    ],
    answerId: "b",
    why: "Quickly tells how she packed.",
    visual: "sentence",
    speak: "In \"Mira quickly packed,\" which is an adverb?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Know each word job", "Subject-verb agree", "Compare carefully", "Sets ready"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g5EnglishGrammar: ChapterDef = {
  id: "word-builders",
  title: "Word Builders",
  emoji: "\ud83e\uddf1",
  blurb: "Grammar comes alive",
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

export const g5EnglishGrammarQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
