import type { ChapterDef, PrepQuestion } from "../types";

/** Literature MCQ - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g9-eng-ch01-a-q01",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nWhy does Riya pause at the library door?",
    options: [
      { id: "a", text: "She feels conflicted about returning the journal" },
      { id: "b", text: "She is lost" },
      { id: "c", text: "She is angry at the librarian" },
      { id: "d", text: "She forgot her keys" }
    ],
    answerId: "a",
    explanation: "Her fingers tighten on the cover even though she promised to return it, showing conflict. 'She is lost' tempts because she stops at the door, but she knows where she is.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q02",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe dust motes in the light mainly create a sense of…",
    options: [
      { id: "a", text: "danger" },
      { id: "b", text: "atmosphere / mood" },
      { id: "c", text: "humour" },
      { id: "d", text: "anger" }
    ],
    answerId: "b",
    explanation: "Dust motes in the light set a quiet, reflective atmosphere rather than advancing the plot. 'danger' tempts because dust can suggest neglect, but nothing threatens Riya.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q03",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe librarian’s line “Some stories wait for the right reader” suggests…",
    options: [
      { id: "a", text: "books expire quickly" },
      { id: "b", text: "librarians dislike children" },
      { id: "c", text: "meaning depends on who is ready to receive it" },
      { id: "d", text: "Riya should throw the letter away" }
    ],
    answerId: "c",
    explanation: "The line implies that timing and readiness shape a story's impact. 'books expire quickly' tempts because of the word wait, but stories wait rather than expire.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q04",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nWhat is inside the journal besides recipes?",
    options: [
      { id: "a", text: "A map" },
      { id: "b", text: "Money" },
      { id: "c", text: "A train ticket" },
      { id: "d", text: "A never-sent letter" }
    ],
    answerId: "d",
    explanation: "The passage explicitly mentions a letter that was never sent. 'A train ticket' tempts because old journals often hold keepsakes, but only the letter is named.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q05",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nRiya’s final decision shows she…",
    options: [
      { id: "a", text: "chooses to engage with the story herself" },
      { id: "b", text: "rejects her grandmother" },
      { id: "c", text: "returns the journal immediately without thought" },
      { id: "d", text: "leaves the library forever" }
    ],
    answerId: "a",
    explanation: "She decides she might be the right reader herself. 'returns the journal immediately without thought' tempts because she promised to return it, but she thinks again.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q06",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe phrase “worn cover” implies the journal is…",
    options: [
      { id: "a", text: "brand new" },
      { id: "b", text: "well used / old" },
      { id: "c", text: "waterproof" },
      { id: "d", text: "empty" }
    ],
    answerId: "b",
    explanation: "\"Worn\" signals long use and age. 'empty' tempts because an old book can feel bare, but the journal holds recipes and a letter.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q07",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nWhich best states a theme of the passage?",
    options: [
      { id: "a", text: "Cooking is difficult" },
      { id: "b", text: "Libraries are dusty" },
      { id: "c", text: "Personal history can wait until someone is ready to face it" },
      { id: "d", text: "Promises never matter" }
    ],
    answerId: "c",
    explanation: "The delayed letter and \"right reader\" point to readiness to face family stories. 'Cooking is difficult' tempts because the journal holds recipes, but they are not the point.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q08",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe narrator’s tone toward Riya is mainly…",
    options: [
      { id: "a", text: "mocking" },
      { id: "b", text: "furious" },
      { id: "c", text: "indifferent" },
      { id: "d", text: "sympathetic / gentle" }
    ],
    answerId: "d",
    explanation: "Close attention to her hesitation and sensory world feels gentle, not mocking.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q09",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nWhy does Arjun turn sideways on the path?",
    options: [
      { id: "a", text: "The path has become very narrow" },
      { id: "b", text: "He is dancing" },
      { id: "c", text: "He sees a train" },
      { id: "d", text: "He dropped his bottle" }
    ],
    answerId: "a",
    explanation: "The path \"narrowed until Arjun had to turn sideways\". 'He dropped his bottle' tempts because a water bottle is mentioned, but it stays with him.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q10",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\n“The valley looked like a crumpled green map” is an example of…",
    options: [
      { id: "a", text: "metaphor" },
      { id: "b", text: "simile" },
      { id: "c", text: "alliteration" },
      { id: "d", text: "hyperbole" }
    ],
    answerId: "b",
    explanation: "\"Like\" signals a simile comparing the valley to a map. 'metaphor' tempts because it is a comparison, but a metaphor would not use like.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q11",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nArjun’s sister’s dare mainly adds…",
    options: [
      { id: "a", text: "a weather report" },
      { id: "b", text: "a villain" },
      { id: "c", text: "a goal and motivation" },
      { id: "d", text: "a recipe" }
    ],
    answerId: "c",
    explanation: "The noon deadline gives the climb a purpose. 'a villain' tempts because the sister sets a challenge, but she is not an enemy.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q12",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nThe goat’s calm eyes, “as if it owned the cliff,” suggest…",
    options: [
      { id: "a", text: "the goat is dangerous" },
      { id: "b", text: "Arjun should go home" },
      { id: "c", text: "the cliff is artificial" },
      { id: "d", text: "humorous confidence / quiet mastery of the place" }
    ],
    answerId: "d",
    explanation: "The playful personification makes the goat seem serenely in charge. 'the goat is dangerous' tempts because it blocks a cliff path, but its eyes are calm.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q13",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nArjun laughs “surprising himself,” which shows…",
    options: [
      { id: "a", text: "he is usually solemn under pressure" },
      { id: "b", text: "he thinks the goat is silly" },
      { id: "c", text: "he fears goats" },
      { id: "d", text: "he finished the climb" }
    ],
    answerId: "a",
    explanation: "Surprise at his own laugh implies laughing is unusual for him under pressure. 'he thinks the goat is silly' tempts because he laughs as the goat watches, but the phrase is about Arjun himself.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q14",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nWhich detail shows risk without stating “danger” directly?",
    options: [
      { id: "a", text: "Half-full water bottle" },
      { id: "b", text: "Narrow path and wind on a cliff" },
      { id: "c", text: "Green map" },
      { id: "d", text: "Noon dare alone" }
    ],
    answerId: "b",
    explanation: "A narrow cliff path and wind imply peril through the setting. 'Noon dare alone' tempts because a dare suggests risk, but it sets the goal, not the danger.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q15",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nThe overall mood of the climb passage is…",
    options: [
      { id: "a", text: "purely comic" },
      { id: "b", text: "hopeless" },
      { id: "c", text: "tense but determined" },
      { id: "d", text: "sleepy" }
    ],
    answerId: "c",
    explanation: "Wind, a narrow path and a dare create tension; the laugh and next step show resolve. 'purely comic' tempts because of the goat and the laugh, but the danger is real.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q16",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nArjun’s next step at the end emphasises…",
    options: [
      { id: "a", text: "giving up" },
      { id: "b", text: "returning the goat" },
      { id: "c", text: "reading a map" },
      { id: "d", text: "continuing despite difficulty" }
    ],
    answerId: "d",
    explanation: "After laughing, he takes the next step, showing persistence. 'giving up' tempts because the path is hard, but he moves forward.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q17",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nMira’s marigold is called “stubborn,” which suggests…",
    options: [
      { id: "a", text: "it has been hard to keep going" },
      { id: "b", text: "it grows easily" },
      { id: "c", text: "it is artificial" },
      { id: "d", text: "judges dislike flowers" }
    ],
    answerId: "a",
    explanation: "\"Stubborn\" personifies the plant's hard struggle to survive and grow. 'it grows easily' tempts because stubborn things persist, but the word shows effort, not ease.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q18",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\n“Cheers rising like bright balloons” is…",
    options: [
      { id: "a", text: "metaphor" },
      { id: "b", text: "simile" },
      { id: "c", text: "irony" },
      { id: "d", text: "pun" }
    ],
    answerId: "b",
    explanation: "\"Like\" compares cheers to balloons, so it is a simile. 'metaphor' tempts because a comparison is made, but a metaphor would not use like.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q19",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nWhy do the curling edges of Mira’s board matter?",
    options: [
      { id: "a", text: "They prove she cheated" },
      { id: "b", text: "They show rain inside" },
      { id: "c", text: "They hint at nervousness / imperfect preparation under pressure" },
      { id: "d", text: "They are unrelated decoration" }
    ],
    answerId: "c",
    explanation: "Curling edges are a small imperfect detail that humanises her stress. 'They are unrelated decoration' tempts because the detail is tiny, but writers choose such details for a reason.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q20",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nThe new petal is described as “a small, quiet vote of confidence.” This is mainly…",
    options: [
      { id: "a", text: "literal election news" },
      { id: "b", text: "a judge’s scorecard" },
      { id: "c", text: "a football chant" },
      { id: "d", text: "figurative encouragement from the plant’s progress" }
    ],
    answerId: "d",
    explanation: "The plant cannot vote; the image figuratively reassures Mira. 'a judge’s scorecard' tempts because judging is coming, but the petal is not a score.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q21",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nContrast between Mira and her classmates highlights…",
    options: [
      { id: "a", text: "she prefers quiet, patient work to the noisy rush of the field" },
      { id: "b", text: "she hates sports" },
      { id: "c", text: "nobody likes science" },
      { id: "d", text: "the courtyard is empty" }
    ],
    answerId: "a",
    explanation: "Classmates rush to football while she tends her plant and project: different energies. 'she hates sports' tempts because she stays behind, but the text shows preference, not hatred.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q22",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nSix weeks of measuring plant growth shows Mira is…",
    options: [
      { id: "a", text: "impatient" },
      { id: "b", text: "persistent and methodical" },
      { id: "c", text: "uninterested" },
      { id: "d", text: "afraid of judges" }
    ],
    answerId: "b",
    explanation: "Six weeks of careful measurement signal persistence. 'afraid of judges' tempts because she is nervous, but the measuring shows method, not fear.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q23",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nA reasonable theme is…",
    options: [
      { id: "a", text: "Football is better than science" },
      { id: "b", text: "Flowers never bloom" },
      { id: "c", text: "Quiet dedication can be its own kind of courage" },
      { id: "d", text: "Judges are always unfair" }
    ],
    answerId: "c",
    explanation: "Her steady care and the petal's \"vote\" support quiet courage. 'Football is better than science' tempts because of the contrast, but the passage honours Mira's choice.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-a-q24",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nThe author’s purpose is mainly to…",
    options: [
      { id: "a", text: "list science fair rules" },
      { id: "b", text: "teach photosynthesis formulas" },
      { id: "c", text: "advertise football" },
      { id: "d", text: "portray a character’s quiet resolve before judgment" }
    ],
    answerId: "d",
    explanation: "The narrative centres on Mira's feelings and resolve, not rules. 'teach photosynthesis formulas' tempts because it is a plant project, but no science is explained.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g9-eng-ch01-b-q01",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nWhich sensory detail appears in the library scene?",
    options: [
      { id: "a", text: "The smell of paper" },
      { id: "b", text: "The taste of salt" },
      { id: "c", text: "A siren" },
      { id: "d", text: "Falling snow" }
    ],
    answerId: "a",
    explanation: "Riya \"breathed in the smell of paper\". 'Falling snow' tempts because dust motes float like flakes, but no snow is described.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q02",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe journal mainly symbolises…",
    options: [
      { id: "a", text: "a school textbook" },
      { id: "b", text: "forgotten family connection / unfinished communication" },
      { id: "c", text: "money problems" },
      { id: "d", text: "a sports trophy" }
    ],
    answerId: "b",
    explanation: "Recipes plus an unsent letter point to family memory and unfinished words. 'a school textbook' tempts because the scene is a library, but the journal is personal.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q03",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nRiya’s tightened fingers are an example of…",
    options: [
      { id: "a", text: "a simile" },
      { id: "b", text: "direct definition of fear" },
      { id: "c", text: "showing emotion through action (show, don’t tell)" },
      { id: "d", text: "comic relief" }
    ],
    answerId: "c",
    explanation: "Tightened fingers show conflict through body language without naming it. 'direct definition of fear' tempts because the gesture suggests feeling, but nothing is defined.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q04",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\n“Late light” most nearly suggests…",
    options: [
      { id: "a", text: "early morning" },
      { id: "b", text: "midnight" },
      { id: "c", text: "neon signs" },
      { id: "d", text: "end of day / fading afternoon" }
    ],
    answerId: "d",
    explanation: "Late light implies the end of the day. 'early morning' tempts because soft light comes at dawn too, but late points to evening.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q05",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe passage is written in…",
    options: [
      { id: "a", text: "third person limited around Riya" },
      { id: "b", text: "first person (“I”)" },
      { id: "c", text: "second person (“you”)" },
      { id: "d", text: "only dialogue" }
    ],
    answerId: "a",
    explanation: "The narration follows Riya's actions and thoughts from outside using \"she\". 'first person (“I”)' tempts because we share her thoughts, but she never narrates.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q06",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nWhich inference is best supported?",
    options: [
      { id: "a", text: "Riya plans to send the letter herself" },
      { id: "b", text: "The letter may matter emotionally to Riya’s family story" },
      { id: "c", text: "The librarian stole the journal" },
      { id: "d", text: "The library is closing forever" }
    ],
    answerId: "b",
    explanation: "An unsent letter kept with recipes suggests it matters to the family story. 'Riya plans to send the letter herself' tempts because she may be the right reader, but reading is not sending.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q07",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nThe crumpled green map image primarily helps the reader…",
    options: [
      { id: "a", text: "learn cartography" },
      { id: "b", text: "meet Arjun’s sister" },
      { id: "c", text: "see the valley’s textured distance from above" },
      { id: "d", text: "count goats" }
    ],
    answerId: "c",
    explanation: "The simile makes the textured valley vivid from the height of the path. 'learn cartography' tempts because of the word map, but the image is descriptive.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q08",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nHalf-full water is a detail that…",
    options: [
      { id: "a", text: "proves he will fail" },
      { id: "b", text: "means he just started" },
      { id: "c", text: "is only about thirst advertising" },
      { id: "d", text: "quietly marks limited resources on the climb" }
    ],
    answerId: "d",
    explanation: "Half-full water quietly notes a limit on resources without melodrama. 'proves he will fail' tempts because it hints at strain, but it proves nothing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q09",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nArjun’s laugh functions as…",
    options: [
      { id: "a", text: "a release of tension" },
      { id: "b", text: "proof he quit" },
      { id: "c", text: "anger at the goat" },
      { id: "d", text: "the noon signal" }
    ],
    answerId: "a",
    explanation: "Laughing on a hard path suggests tension easing into courage. 'anger at the goat' tempts because the goat blocks him, but the laugh is light, not angry.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q10",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nThe dare to reach the ridge before noon is an example of…",
    options: [
      { id: "a", text: "flashback" },
      { id: "b", text: "external motivation / goal" },
      { id: "c", text: "metaphor for sleep" },
      { id: "d", text: "alliteration" }
    ],
    answerId: "b",
    explanation: "A time-bound challenge from someone else drives Arjun to act. 'flashback' tempts because the dare was set earlier, but it is not replayed as a past scene.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q11",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nWhich word best describes the goat’s role?",
    options: [
      { id: "a", text: "antagonist villain" },
      { id: "b", text: "narrator" },
      { id: "c", text: "brief comic witness" },
      { id: "d", text: "mapmaker" }
    ],
    answerId: "c",
    explanation: "The goat appears in one line, watching \"as if it owned the cliff\", and makes Arjun laugh. 'antagonist villain' tempts because it seems to guard the cliff, but it only watches calmly.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q12",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\n“Wind tugged at his jacket” personifies the wind by…",
    options: [
      { id: "a", text: "measuring speed" },
      { id: "b", text: "naming a storm" },
      { id: "c", text: "using a simile with “like”" },
      { id: "d", text: "giving it a human-like action (tugging)" }
    ],
    answerId: "d",
    explanation: "Wind cannot literally tug as a person does; the verb personifies it. 'using a simile with “like”' tempts because it is figurative, but no like appears.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q13",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nMira’s project duration (six weeks) contrasts with…",
    options: [
      { id: "a", text: "the classmates’ momentary rush to the field" },
      { id: "b", text: "the judges’ absence" },
      { id: "c", text: "the marigold’s colour only" },
      { id: "d", text: "a football rulebook" }
    ],
    answerId: "a",
    explanation: "Six weeks of patience contrast with the classmates' quick rush. 'the marigold’s colour only' tempts because the flower is central, but colour is not about time.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q14",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nThe curling board edges mainly make Mira seem…",
    options: [
      { id: "a", text: "perfectly polished" },
      { id: "b", text: "human and a little vulnerable" },
      { id: "c", text: "dishonest" },
      { id: "d", text: "finished years ago" }
    ],
    answerId: "b",
    explanation: "Imperfection under pressure makes Mira human and invites empathy. 'dishonest' tempts because flaws can suggest corner-cutting, but nothing hints at cheating.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q15",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nCalling cheers “bright balloons” appeals mainly to…",
    options: [
      { id: "a", text: "taste" },
      { id: "b", text: "touch" },
      { id: "c", text: "sound transformed into a visual image" },
      { id: "d", text: "smell" }
    ],
    answerId: "c",
    explanation: "We hear cheers, but the writer shows them as bright balloons we can see. 'touch' tempts because balloons are soft and rubbery, but nothing in the image is felt.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q16",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nThe marigold’s new petal overnight suggests…",
    options: [
      { id: "a", text: "failure of the experiment" },
      { id: "b", text: "judges cancelled" },
      { id: "c", text: "Mira stopped watering" },
      { id: "d", text: "incremental progress worth noticing" }
    ],
    answerId: "d",
    explanation: "One new petal is small growth, progress worth noticing. 'failure of the experiment' tempts because one petal seems little, but it shows growth.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q17",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nMira’s attitude is best described as…",
    options: [
      { id: "a", text: "quietly hopeful" },
      { id: "b", text: "boastful" },
      { id: "c", text: "furious" },
      { id: "d", text: "indifferent" }
    ],
    answerId: "a",
    explanation: "Careful work plus reading the petal as confidence shows quiet hope. 'indifferent' tempts because she is calm, but she cares deeply.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q18",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nWhich title best fits the Mira passage?",
    options: [
      { id: "a", text: "The Loudest Cheer" },
      { id: "b", text: "A Quiet Petal Before the Judges" },
      { id: "c", text: "Football Rules" },
      { id: "d", text: "How to Build a Board Overnight" }
    ],
    answerId: "b",
    explanation: "It centres the soft plant image and the coming judgment. 'The Loudest Cheer' tempts because cheers are described, but they belong to others.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q19",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nThe word “motes” in “dust motes” most nearly means…",
    options: [
      { id: "a", text: "large stones" },
      { id: "b", text: "books" },
      { id: "c", text: "tiny particles" },
      { id: "d", text: "windows" }
    ],
    answerId: "c",
    explanation: "Dust motes are tiny floating particles. 'large stones' tempts because motes sounds solid, but they float in light.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q20",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nThe phrase “crumpled green map” emphasises the valley’s…",
    options: [
      { id: "a", text: "smooth flatness" },
      { id: "b", text: "exact road names" },
      { id: "c", text: "lack of colour" },
      { id: "d", text: "folded, uneven green expanse from above" }
    ],
    answerId: "d",
    explanation: "Crumpled suggests uneven folds, and green paints the vegetation. 'smooth flatness' tempts because maps are flat, but crumpled means folded.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q21",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nThe science fair board “leaned against the wall” suggests Mira is…",
    options: [
      { id: "a", text: "still waiting / not yet presenting" },
      { id: "b", text: "already gone home" },
      { id: "c", text: "playing football" },
      { id: "d", text: "hiding the board forever" }
    ],
    answerId: "a",
    explanation: "The board waits with her; she is not yet in front of judges. 'already gone home' tempts because the board is left leaning, but Mira is still there.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q22",
    prompt: "Read:\n\n\"Riya paused at the old library door. Dust motes swam in a shaft of late light. She had promised herself she would return the borrowed journal, yet her fingers tightened on its worn cover. Inside were her grandmother’s recipes — and a letter never sent. “Some stories,” the librarian had once said, “wait for the right reader.” Riya breathed in the smell of paper and decided the right reader might be her.\"\n\nWhich claim is NOT supported by the text?",
    options: [
      { id: "a", text: "Riya holds a journal with family material" },
      { id: "b", text: "Riya’s grandmother emailed her that morning" },
      { id: "c", text: "A librarian once spoke about stories and readers" },
      { id: "d", text: "Riya notices the smell of paper" }
    ],
    answerId: "b",
    explanation: "No email is mentioned; the letter is unsent and inside the journal. 'A librarian once spoke about stories and readers' tempts because it sounds invented, but the passage does include it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q23",
    prompt: "Read:\n\n\"The mountain path narrowed until Arjun had to turn sideways. Wind tugged at his jacket. Below, the valley looked like a crumpled green map. He checked his water bottle — half full — and thought of his sister’s dare: reach the ridge before noon. A goat watched him with calm eyes, as if it owned the cliff. Arjun laughed, surprising himself, and took the next step.\"\n\nArjun’s water bottle being half full is an example of…",
    options: [
      { id: "a", text: "foreshadowing certain death" },
      { id: "b", text: "a metaphor for maps" },
      { id: "c", text: "a concrete detail that grounds the scene" },
      { id: "d", text: "hyperbole" }
    ],
    answerId: "c",
    explanation: "It is a literal detail that grounds the scene. 'foreshadowing certain death' tempts because limited water hints at risk, but nothing so dark is signalled.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g9-eng-ch01-b-q24",
    prompt: "Read:\n\n\"In the school courtyard, Mira watered a stubborn marigold. Classmates rushed past toward the football field, their cheers rising like bright balloons. Mira’s science fair board leaned against the wall, edges curling. She had measured plant growth for six weeks. Today the judges would come. The marigold, she noticed, had opened one new petal overnight — a small, quiet vote of confidence.\"\n\nThe passage invites the reader to value…",
    options: [
      { id: "a", text: "competition and winning" },
      { id: "b", text: "ignoring plants" },
      { id: "c", text: "rushing always" },
      { id: "d", text: "patience and careful observation" }
    ],
    answerId: "d",
    explanation: "Six weeks of measuring and noticing one new petal celebrate patience. 'competition and winning' tempts because the judges are coming, but the writer lingers on the plant, not the prize.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "📖",
    title: "Read like a critic",
    body: ["Plot is the surface; theme, tone and craft sit underneath.", "Every answer should point back to a line in the passage.", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Today we practise literature multiple choice with evidence.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Theme", reveal: "Big idea built from evidence", emoji: "💡" },
      { label: "Tone", reveal: "Writer’s attitude in word choice", emoji: "🎚️" },
      { label: "Inference", reveal: "Logical reading between the lines", emoji: "🔎" },
      { label: "Figurative language", reveal: "Simile, metaphor, personification", emoji: "✨" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Evidence first",
    visual: "sentence",
    speak: "Read the question, scan for a matching line, then choose.",
    steps: ["Read the question stem", "Underline a key phrase in the passage", "Eliminate options the text does not support", "Pick the best-supported answer"],
    punchline: "Evidence beats guesswork.",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "“Her smile was a lighthouse.” This is a…",
    options: [
        { id: "a", text: "simile" },
        { id: "b", text: "metaphor" },
        { id: "c", text: "alliteration" },
        { id: "d", text: "irony" }
    ],
    answerId: "b",
    why: "Was (without like/as) signals metaphor.",
    visual: "sentence",
    speak: "“Her smile was a lighthouse.” This is a…",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Evidence reader!",
    bullets: ["Quote the line in your head", "Tone lives in diction", "Theme ≠ one detail", "Set A and Set B ready — 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Evidence reader! You are ready for the practice sets.",
  },
];

export const g9EnglishLiterature: ChapterDef = {
  id: "literature-mcq",
  title: "Literature MCQ",
  emoji: "📖",
  blurb: "Theme, tone, inference & craft",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "comprehension",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "comprehension",
      questions: SET_B,
    },
  ],
  paperTopics: ["comprehension", "vocabulary"],
};

export const g9EnglishLiteratureQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
