import type { ChapterDef, PrepQuestion } from "../types";

/** Speak Up: Dialogue & Debate - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g8-eng-ch04-a-q01",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Which side of the debate is Rohan on?",
    options: [
      { id: "a", text: "Proposition" },
      { id: "b", text: "Judge" },
      { id: "c", text: "Neutral chairperson" },
      { id: "d", text: "Opposition" }
    ],
    answerId: "a",
    explanation: "Rohan says he is on the proposition, arguing that social media does more harm than good. 'Opposition' tempts because he answers Anya's points, but Anya is the one opposing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q02",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Rohan's words \"Firstly… Secondly… Finally…\" mainly help him —",
    options: [
      { id: "a", text: "apologise for being late" },
      { id: "b", text: "organise his arguments in clear order" },
      { id: "c", text: "change the motion of the debate" },
      { id: "d", text: "interrupt Anya" }
    ],
    answerId: "b",
    explanation: "Sequencing markers signal the order of points so listeners can follow. 'interrupt Anya' tempts because he speaks at length, but the markers order his own points.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q03",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Anya begins, \"On the other hand…\" This phrase signals that she will —",
    options: [
      { id: "a", text: "repeat Rohan's exact words" },
      { id: "b", text: "end the conversation" },
      { id: "c", text: "present a contrasting point of view" },
      { id: "d", text: "ask for a dictionary" }
    ],
    answerId: "c",
    explanation: "\"On the other hand\" introduces a contrasting idea: benefits against Rohan's harms. 'end the conversation' tempts because it can open a final point, but it leads into a new argument.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q04",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Which line is the most polite request?",
    options: [
      { id: "a", text: "\"Please don't use 'like' every second word in the hall.\"" },
      { id: "b", text: "\"Point taken. Formal register it is.\"" },
      { id: "c", text: "\"Have you finished your opening speech for tomorrow?\"" },
      { id: "d", text: "\"Would you mind if we practise for ten minutes after lunch?\"" }
    ],
    answerId: "d",
    explanation: "\"Would you mind if…\" is a classic softener for a polite request. '\"Please don't use 'like' every second word in the hall.\"' tempts because it says please, but it is advice, not a request.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q05",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Why does Rohan want Anya to prepare a rebuttal for his \"study time\" point?",
    options: [
      { id: "a", text: "Judges notice when speakers answer the other side's arguments" },
      { id: "b", text: "Rebuttals replace the need for an opening speech" },
      { id: "c", text: "Rebuttals are only used by the chairperson" },
      { id: "d", text: "He wants her to copy his speech word for word" }
    ],
    answerId: "a",
    explanation: "Rohan says judges notice when you answer the other side, the purpose of a rebuttal. 'Rebuttals replace the need for an opening speech' tempts because both are prepared, but Anya still needs her opening.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q06",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Rohan warns Anya not to use \"like\" every second word in the hall because —",
    options: [
      { id: "a", text: "the word \"like\" is grammatically illegal" },
      { id: "b", text: "debate English needs a more formal spoken register" },
      { id: "c", text: "judges forbid all comparisons" },
      { id: "d", text: "Anya is on the proposition" }
    ],
    answerId: "b",
    explanation: "Casual fillers suit chat with friends; a debate hall expects formal spoken English. 'the word \"like\" is grammatically illegal' tempts because he warns against it, but the word is correct, just informal.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q07",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. \"Let's get cracking\" means —",
    options: [
      { id: "a", text: "let's cancel the debate" },
      { id: "b", text: "let's whisper" },
      { id: "c", text: "let's start working immediately" },
      { id: "d", text: "let's break something" }
    ],
    answerId: "c",
    explanation: "\"Get cracking\" is an informal idiom meaning to begin a task without delay. 'let's break something' tempts because cracking sounds like breaking, but nothing is broken.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q08",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. \"Point taken\" shows that Anya —",
    options: [
      { id: "a", text: "changes the debate motion" },
      { id: "b", text: "asks for more time" },
      { id: "c", text: "rejects Rohan's advice" },
      { id: "d", text: "accepts Rohan's advice" }
    ],
    answerId: "d",
    explanation: "\"Point taken\" means she acknowledges and accepts what he said. 'rejects Rohan's advice' tempts because she answers briefly, but she then agrees to a formal register.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q09",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. What is the motion being debated?",
    options: [
      { id: "a", text: "Homework should be limited to one hour on school nights" },
      { id: "b", text: "Sport should replace all homework" },
      { id: "c", text: "Students should never study at home" },
      { id: "d", text: "Social media should be banned in schools" }
    ],
    answerId: "a",
    explanation: "The speaker states the motion in the opening: homework limited to one hour on school nights. 'Social media should be banned in schools' tempts because it was debated in the dialogue, but that is a different debate.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q10",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. Which side is the speaker on?",
    options: [
      { id: "a", text: "Opposition" },
      { id: "b", text: "Proposition" },
      { id: "c", text: "Undecided audience" },
      { id: "d", text: "Timekeeper only" }
    ],
    answerId: "b",
    explanation: "The speaker says \"We on the proposition firmly support this motion.\" 'Opposition' tempts because the speech answers critics, but answering critics is part of the proposition's case.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q11",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. The phrase \"To sum up\" signals that the speaker is about to —",
    options: [
      { id: "a", text: "introduce a brand-new unrelated topic" },
      { id: "b", text: "ask the opposition to speak first" },
      { id: "c", text: "restate the main case before closing" },
      { id: "d", text: "apologise for speaking" }
    ],
    answerId: "c",
    explanation: "\"To sum up\" is a concluding marker before a closing restatement of the case. 'ask the opposition to speak first' tempts because turns follow, but the phrase signals the speaker's own ending.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q12",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. How does the speaker handle a possible counter-argument?",
    options: [
      { id: "a", text: "By asking the judges to invent evidence" },
      { id: "b", text: "By changing the motion mid-speech" },
      { id: "c", text: "By ignoring critics completely" },
      { id: "d", text: "By naming a likely claim (\"less homework means less learning\") and answering it" }
    ],
    answerId: "d",
    explanation: "The speaker names a likely claim, \"less homework means less learning\", and answers it. 'By ignoring critics completely' tempts because the speech stays on its own case, but it addresses that critic directly.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q13",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. Which claim is supported with a reason about concentration?",
    options: [
      { id: "a", text: "After about sixty minutes, concentration falls for most adolescents" },
      { id: "b", text: "Homework should last four hours" },
      { id: "c", text: "Sport replaces all learning" },
      { id: "d", text: "Family meals are unnecessary" }
    ],
    answerId: "a",
    explanation: "The first point links the one-hour limit to concentration falling after about sixty minutes. 'Homework should last four hours' tempts because a length of time is involved, but no one claims four hours.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q14",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. The speaker's main purpose is to —",
    options: [
      { id: "a", text: "support the one-hour homework limit" },
      { id: "b", text: "argue against a blanket one-hour limit" },
      { id: "c", text: "cancel the debate" },
      { id: "d", text: "praise the proposition without changes" }
    ],
    answerId: "b",
    explanation: "The opposition rejects a blanket limit and asks the house to oppose the motion. 'support the one-hour homework limit' tempts because the speaker agrees homework matters, but not with a fixed cap.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q15",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. Which line best shows a rebuttal (answering the other side)?",
    options: [
      { id: "a", text: "\"Moreover, 'one hour' is not equal for everyone\u2026\"" },
      { id: "b", text: "\"Thank you.\"" },
      { id: "c", text: "\"The proposition painted a neat picture, but it skips an important fact.\"" },
      { id: "d", text: "\"I ask the house to oppose the motion.\"" }
    ],
    answerId: "c",
    explanation: "Saying the proposition's neat picture skips a fact directly challenges the other side. '\"Moreover, 'one hour' is not equal for everyone…\"' tempts because it argues against the cap, but it adds a new point rather than answering theirs.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q16",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. \"Moreover\" is used to —",
    options: [
      { id: "a", text: "withdraw the previous sentence" },
      { id: "b", text: "greet the judges" },
      { id: "c", text: "change sides mid-debate" },
      { id: "d", text: "add a further supporting point" }
    ],
    answerId: "d",
    explanation: "\"Moreover\" adds another reason on the same side of the argument. 'withdraw the previous sentence' tempts because it starts a new sentence, but it builds on the last one.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q17",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. What alternative does the opposition propose instead of a rigid cap?",
    options: [
      { id: "a", text: "Clearer guidelines and better-designed tasks" },
      { id: "b", text: "Four hours of homework nightly" },
      { id: "c", text: "No sport until exams end" },
      { id: "d", text: "A two-hour cap instead of one" }
    ],
    answerId: "a",
    explanation: "The speaker proposes clearer guidelines and better-designed tasks. 'A two-hour cap instead of one' tempts because it sounds like a compromise, but the speaker rejects any blanket limit.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q18",
    prompt: "Good morning, everyone. May I have your attention, please? The Literary Club invites all Classes 7 and 8 students to a Spoken English workshop this Saturday from 10 a.m. to noon in Room 12. Please bring a notebook and a pencil. Those interested should give their names to the Club Secretary by Thursday. Thank you.\n\nRead the assembly announcement. The speaker begins with \"May I have your attention, please?\" This is mainly —",
    options: [
      { id: "a", text: "a rude command" },
      { id: "b", text: "a polite way to open a public spoken message" },
      { id: "c", text: "a debate rebuttal" },
      { id: "d", text: "a written notice heading" }
    ],
    answerId: "b",
    explanation: "The phrase politely gathers listeners before an announcement. 'a rude command' tempts because it demands attention, but please and may make it polite.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q19",
    prompt: "Good morning, everyone. May I have your attention, please? The Literary Club invites all Classes 7 and 8 students to a Spoken English workshop this Saturday from 10 a.m. to noon in Room 12. Please bring a notebook and a pencil. Those interested should give their names to the Club Secretary by Thursday. Thank you.\n\nRead the assembly announcement. Who is invited?",
    options: [
      { id: "a", text: "Parents only" },
      { id: "b", text: "Only teachers" },
      { id: "c", text: "Classes 7 and 8 students" },
      { id: "d", text: "All students of the school" }
    ],
    answerId: "c",
    explanation: "The announcement invites Classes 7 and 8 students to the workshop. 'All students of the school' tempts because it is read out in assembly, but only two classes are invited.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q20",
    prompt: "Good morning, everyone. May I have your attention, please? The Literary Club invites all Classes 7 and 8 students to a Spoken English workshop this Saturday from 10 a.m. to noon in Room 12. Please bring a notebook and a pencil. Those interested should give their names to the Club Secretary by Thursday. Thank you.\n\nRead the assembly announcement. By when must interested students give their names?",
    options: [
      { id: "a", text: "Monday morning" },
      { id: "b", text: "After the workshop" },
      { id: "c", text: "Saturday noon" },
      { id: "d", text: "Thursday" }
    ],
    answerId: "d",
    explanation: "Names go to the Club Secretary by Thursday. 'Saturday noon' tempts because another time appears in the announcement, but Thursday is the deadline for names.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q21",
    prompt: "Which reply disagrees politely with \"Homework should be banned completely\"?",
    options: [
      { id: "a", text: "\"I see your concern about stress, but a complete ban may hurt practice in maths.\"" },
      { id: "b", text: "\"You are wrong, full stop.\"" },
      { id: "c", text: "\"Whatever.\"" },
      { id: "d", text: "\"That's nonsense.\"" }
    ],
    answerId: "a",
    explanation: "Acknowledging the other person's concern, then giving a reason, is respectful disagreement. '\"You are wrong, full stop.\"' tempts because it clearly disagrees, but it is blunt, not polite.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q22",
    prompt: "In a formal debate, if your opponent is still speaking, the best action is to \u2014",
    options: [
      { id: "a", text: "shout your next point over them" },
      { id: "b", text: "wait for your turn or raise a point of information if the rules allow" },
      { id: "c", text: "leave the hall" },
      { id: "d", text: "change the motion without permission" }
    ],
    answerId: "b",
    explanation: "Turn-taking and debate rules keep discussion fair. 'shout your next point over them' tempts when you are eager to reply, but shouting breaks the rules.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q23",
    prompt: "Which sentence is most suitable for a school debate opening?",
    options: [
      { id: "a", text: "\"My mom says stuff about this.\"" },
      { id: "b", text: "\"Yo, homework sucks, right?\"" },
      { id: "c", text: "\"Honourable judges, we stand firmly for the motion that\u2026\"" },
      { id: "d", text: "\"Um, like, I guess homework is, you know, bad?\"" }
    ],
    answerId: "c",
    explanation: "Debate openings use formal address and a clear stance. '\"Um, like, I guess homework is, you know, bad?\"' tempts because it states a view, but the fillers weaken the register.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-a-q24",
    prompt: "Choose the best marker to introduce a contrasting idea in a spoken argument.",
    options: [
      { id: "a", text: "\"Firstly\"" },
      { id: "b", text: "\"For example\"" },
      { id: "c", text: "\"In conclusion\"" },
      { id: "d", text: "\"However\"" }
    ],
    answerId: "d",
    explanation: "\"However\" signals contrast. \"For example\" illustrates, \"In conclusion\" closes, and \"Firstly\" sequences.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g8-eng-ch04-b-q01",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Anya is on the opposition. That means she will argue that —",
    options: [
      { id: "a", text: "the motion is false or overstated \u2014 social media also helps" },
      { id: "b", text: "debates should be cancelled" },
      { id: "c", text: "only judges may speak" },
      { id: "d", text: "social media does more harm than good" }
    ],
    answerId: "a",
    explanation: "The opposition argues against the motion; Anya stresses campaigns and study groups. 'social media does more harm than good' tempts because it is the motion's wording, but that is Rohan's side.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q02",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. What does Anya ask about Rohan's case?",
    options: [
      { id: "a", text: "Whether lunch is vegetarian" },
      { id: "b", text: "His strongest point" },
      { id: "c", text: "The judges' names" },
      { id: "d", text: "The bus timetable" }
    ],
    answerId: "b",
    explanation: "She asks, \"What's your strongest point?\" to understand his case. 'The judges' names' tempts because judges are mentioned, but Rohan mentions them, not Anya.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q03",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. \"May I suggest you prepare a rebuttal…\" is an example of —",
    options: [
      { id: "a", text: "a poem" },
      { id: "b", text: "an order shouted at a junior" },
      { id: "c", text: "a polite suggestion" },
      { id: "d", text: "a written notice heading" }
    ],
    answerId: "c",
    explanation: "\"May I suggest…\" softens advice into a polite suggestion. 'an order shouted at a junior' tempts because it tells Anya what to do, but the wording is gentle.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q04",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. \"Formal register it is\" means Anya will —",
    options: [
      { id: "a", text: "write only in capital letters" },
      { id: "b", text: "refuse to debate" },
      { id: "c", text: "use more slang on purpose" },
      { id: "d", text: "speak more carefully and formally in the debate hall" }
    ],
    answerId: "d",
    explanation: "Register means matching tone to the situation; she agrees to speak formally. 'use more slang on purpose' tempts if register is misread, but she accepts the formal advice.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q05",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. Which marker begins the speaker's first main reason?",
    options: [
      { id: "a", text: "\"Firstly\"" },
      { id: "b", text: "\"To sum up\"" },
      { id: "c", text: "\"However\"" },
      { id: "d", text: "\"Secondly\"" }
    ],
    answerId: "a",
    explanation: "The first reason is introduced with \"Firstly\". '\"Secondly\"' tempts because it is also a sequence marker, but it introduces the next point.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q06",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. Besides study time, which needs does the speaker mention?",
    options: [
      { id: "a", text: "Only video games" },
      { id: "b", text: "Sport, family meals and rest" },
      { id: "c", text: "Longer school days" },
      { id: "d", text: "More exams every week" }
    ],
    answerId: "b",
    explanation: "The second point lists sport, family meals and rest as necessary, not luxuries. 'Longer school days' tempts because school time is discussed, but the speaker wants more free time.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q07",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. The closing line \"I urge you to vote for the motion\" is meant to —",
    options: [
      { id: "a", text: "change the topic to sport only" },
      { id: "b", text: "confuse the judges" },
      { id: "c", text: "persuade the house to support the proposition" },
      { id: "d", text: "surrender the debate" }
    ],
    answerId: "c",
    explanation: "A closing appeal asks listeners to vote with the speaker's side. 'surrender the debate' tempts because it is the last line, but urging a vote is not giving up.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q08",
    prompt: "Speech 1: Opening speech by the proposition\n\nHonourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nSpeech 2: Rebuttal by the opposition\n\nThank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead Speech 1 and Speech 2. Which statement is accurate?",
    options: [
      { id: "a", text: "Neither speaker mentions homework" },
      { id: "b", text: "The rebuttal agrees completely with the opening speech" },
      { id: "c", text: "Both speakers support a rigid one-hour homework cap" },
      { id: "d", text: "The opening speech supports the cap; the rebuttal rejects a blanket one-hour limit" }
    ],
    answerId: "d",
    explanation: "The opening speech urges a vote for the one-hour limit; the rebuttal rejects \"a blanket limit\" and proposes guidelines. \"Both speakers support a rigid one-hour homework cap\" tempts readers who spot \"one hour\" in both speeches.",
    hints: ["Underline the line where each speech asks the house to vote, then hold every option up against those two lines."]
  },
  {
    id: "g8-eng-ch04-b-q09",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. Why does the speaker say \"'one hour' is not equal for everyone\"?",
    options: [
      { id: "a", text: "Because home study conditions differ (for example, quiet desk vs crowded room)" },
      { id: "b", text: "Because one hour equals sixty minutes everywhere in the same way for fairness only" },
      { id: "c", text: "Because judges refuse stopwatches" },
      { id: "d", text: "Because clocks are broken in schools" }
    ],
    answerId: "a",
    explanation: "The speaker contrasts a quiet desk with a crowded shared room to show unequal conditions. 'Because clocks are broken in schools' tempts because time is the topic, but the inequality is about homes.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q10",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. \"Instead\" signals that the speaker will —",
    options: [
      { id: "a", text: "repeat the proposition's exact plan" },
      { id: "b", text: "offer an alternative proposal" },
      { id: "c", text: "end without a proposal" },
      { id: "d", text: "thank only the timekeeper" }
    ],
    answerId: "b",
    explanation: "\"Instead\" introduces a different course of action: guidelines and better tasks. 'repeat the proposition's exact plan' tempts because it follows their plan, but it replaces it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q11",
    prompt: "Good morning, everyone. May I have your attention, please? The Literary Club invites all Classes 7 and 8 students to a Spoken English workshop this Saturday from 10 a.m. to noon in Room 12. Please bring a notebook and a pencil. Those interested should give their names to the Club Secretary by Thursday. Thank you.\n\nRead the assembly announcement. What should students bring?",
    options: [
      { id: "a", text: "Nothing at all" },
      { id: "b", text: "A cricket bat" },
      { id: "c", text: "A notebook and a pencil" },
      { id: "d", text: "Lunch for the teachers" }
    ],
    answerId: "c",
    explanation: "The announcement asks them to bring a notebook and a pencil. 'Nothing at all' tempts because workshops often provide materials, but this one names items.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q12",
    prompt: "Good morning, everyone. May I have your attention, please? The Literary Club invites all Classes 7 and 8 students to a Spoken English workshop this Saturday from 10 a.m. to noon in Room 12. Please bring a notebook and a pencil. Those interested should give their names to the Club Secretary by Thursday. Thank you.\n\nRead the assembly announcement. Where will the workshop be held?",
    options: [
      { id: "a", text: "The city library" },
      { id: "b", text: "The principal's office" },
      { id: "c", text: "The playground" },
      { id: "d", text: "Room 12" }
    ],
    answerId: "d",
    explanation: "The spoken notice places the workshop in Room 12. 'The city library' tempts because workshops are sometimes held there, but this one is in school.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q13",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Which behaviour shows good conversational turn-taking?",
    options: [
      { id: "a", text: "Anya asks a question, Rohan answers, then she responds" },
      { id: "b", text: "Both speak at full volume over each other" },
      { id: "c", text: "Rohan ignores every question" },
      { id: "d", text: "Anya leaves before Rohan finishes a sentence every time" }
    ],
    answerId: "a",
    explanation: "Alternating questions and answers is cooperative turn-taking. 'Rohan ignores every question' tempts because he does talk at length, but he answers Anya each time.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q14",
    prompt: "A teammate says, \"Your speech is too long and confusing.\" Which reply is firm but respectful?",
    options: [
      { id: "a", text: "\"You're just jealous.\"" },
      { id: "b", text: "\"I hear you \u2014 I'll cut the third example and tighten the conclusion.\"" },
      { id: "c", text: "\"Don't talk to me.\"" },
      { id: "d", text: "\"Whatever, I don't care.\"" }
    ],
    answerId: "b",
    explanation: "Acknowledging feedback and naming a concrete fix keeps the exchange constructive. '\"Whatever, I don't care.\"' tempts because it sounds calm, but it dismisses the feedback.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q15",
    prompt: "In debate terms, a \"motion\" is \u2014",
    options: [
      { id: "a", text: "a type of homework diary" },
      { id: "b", text: "the judge's lunch order" },
      { id: "c", text: "the statement being argued for or against" },
      { id: "d", text: "the name of the school bus" }
    ],
    answerId: "c",
    explanation: "The motion is the claim under debate, for example that homework should be limited. 'a type of homework diary' tempts because the sample motion is about homework, but a motion is a statement.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q16",
    prompt: "Which pair correctly matches marker to job?",
    options: [
      { id: "a", text: "\"To sum up\" = example; \"For instance\" = conclusion" },
      { id: "b", text: "\"Moreover\" = apology; \"Please\" = evidence" },
      { id: "c", text: "\"Firstly\" = contrast; \"However\" = sequence" },
      { id: "d", text: "\"Firstly\" = sequence; \"However\" = contrast" }
    ],
    answerId: "d",
    explanation: "\"Firstly\" orders points; \"However\" introduces contrast. '\"Firstly\" = contrast; \"However\" = sequence' tempts because it uses the right two markers, but it swaps their jobs.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q17",
    prompt: "Which line fits a friendly chat better than a formal debate?",
    options: [
      { id: "a", text: "\"Yeah, that point was kinda wild, ngl.\"" },
      { id: "b", text: "\"Moreover, weaker students need spaced practice.\"" },
      { id: "c", text: "\"Honourable judges, we reject the motion.\"" },
      { id: "d", text: "\"To sum up, the evidence favours the opposition.\"" }
    ],
    answerId: "a",
    explanation: "Heavy slang and chat abbreviations suit friends, not a debate floor. '\"Moreover, weaker students need spaced practice.\"' tempts because it is casual in length, but moreover is formal.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q18",
    prompt: "**Anya:** Have you finished your opening speech for tomorrow?\n**Rohan:** Almost. The motion is \"Social media does more harm than good for teenagers.\" I'm on the proposition.\n**Anya:** So you argue that it harms more than it helps. What's your strongest point?\n**Rohan:** Firstly, endless scrolling steals study time. Secondly, comparison culture damages self-esteem. Finally, cyberbullying is hard to escape.\n**Anya:** That's clear. I'm opposition. On the other hand, social media helps students organise campaigns and find reliable study groups.\n**Rohan:** Fair enough. May I suggest you prepare a rebuttal for my \"study time\" point? Judges notice when you answer the other side.\n**Anya:** Would you mind if we practise for ten minutes after lunch?\n**Rohan:** Not at all. Let's get cracking — and please don't use \"like\" every second word in the hall.\n**Anya:** Point taken. Formal register it is.\n\nRead the dialogue. Rohan's three harms include scrolling, comparison culture and —",
    options: [
      { id: "a", text: "free libraries" },
      { id: "b", text: "cyberbullying" },
      { id: "c", text: "school gardens" },
      { id: "d", text: "morning assembly" }
    ],
    answerId: "b",
    explanation: "His third point is that cyberbullying is hard to escape. 'free libraries' tempts because the debate mentions study, but libraries are not one of the harms.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q19",
    prompt: "Thank you. The proposition painted a neat picture, but it skips an important fact. Many subjects — mathematics and languages especially — need spaced practice beyond a single hour. If we cap homework rigidly, weaker students lose the extra support they need at home. Moreover, \"one hour\" is not equal for everyone: a quiet desk at home is not the same as a crowded shared room. We on the opposition therefore reject a blanket limit. Instead, we propose clearer guidelines and better-designed tasks, not a one-size-fits-all clock. I ask the house to oppose the motion.\n\nRead the opposition rebuttal. Which subject areas does the speaker say especially need practice beyond one hour?",
    options: [
      { id: "a", text: "Cooking alone" },
      { id: "b", text: "Science and mathematics" },
      { id: "c", text: "Mathematics and languages" },
      { id: "d", text: "Only physical education" }
    ],
    answerId: "c",
    explanation: "The rebuttal names mathematics and languages as needing spaced practice. 'Science and mathematics' tempts because mathematics is right, but science is never named.",
    hints: ["Which two subject areas does the opposition rebuttal name for extra practice?"]
  },
  {
    id: "g8-eng-ch04-b-q20",
    prompt: "Choose the most polite way to ask someone to speak more slowly.",
    options: [
      { id: "a", text: "\"You're too fast. Fix it.\"" },
      { id: "b", text: "\"Blah blah, hurry up.\"" },
      { id: "c", text: "\"Slow down, will you?\"" },
      { id: "d", text: "\"Could you please speak a little more slowly?\"" }
    ],
    answerId: "d",
    explanation: "\"Could you please…\" is a standard polite request form. '\"Slow down, will you?\"' tempts because the tag sounds like a question, but it is still a command.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q21",
    prompt: "Honourable judges, teachers and friends: the motion before us today is that homework should be limited to one hour on school nights. We on the proposition firmly support this motion. Firstly, research shows that after about sixty minutes of focused work, concentration falls sharply for most adolescents. Secondly, students need time for sport, family meals and rest — none of which are luxuries. Critics may claim that less homework means less learning, but we argue that shorter, well-designed tasks teach more than long, rushed ones. To sum up, limiting homework protects health without lowering standards. I urge you to vote for the motion.\n\nRead the opening speech. The speaker claims shorter, well-designed tasks —",
    options: [
      { id: "a", text: "teach more than long, rushed ones" },
      { id: "b", text: "are useless" },
      { id: "c", text: "must last four hours" },
      { id: "d", text: "replace teachers" }
    ],
    answerId: "a",
    explanation: "The speech argues that shorter, well-designed tasks teach more than long, rushed ones. 'must last four hours' tempts because length is discussed, but the speaker wants shorter tasks.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q22",
    prompt: "Which phrase best softens disagreement in spoken English?",
    options: [
      { id: "a", text: "\"No way, ever.\"" },
      { id: "b", text: "\"I see your point, but\u2026\"" },
      { id: "c", text: "\"Wrong again.\"" },
      { id: "d", text: "\"As if!\"" }
    ],
    answerId: "b",
    explanation: "Softeners acknowledge the other person before giving a different view. '\"As if!\"' tempts because it is short and casual, but it mocks rather than softens.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q23",
    prompt: "A strong debate point usually contains \u2014",
    options: [
      { id: "a", text: "silence" },
      { id: "b", text: "only insults" },
      { id: "c", text: "a claim plus a reason or evidence" },
      { id: "d", text: "a strong opinion said loudly" }
    ],
    answerId: "c",
    explanation: "A persuasive debate point links a clear claim to a reason or evidence. 'a strong opinion said loudly' tempts because a strong point sounds forceful, but loudness proves nothing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch04-b-q24",
    prompt: "Good morning, everyone. May I have your attention, please? The Literary Club invites all Classes 7 and 8 students to a Spoken English workshop this Saturday from 10 a.m. to noon in Room 12. Please bring a notebook and a pencil. Those interested should give their names to the Club Secretary by Thursday. Thank you.\n\nRead the assembly announcement. After giving details, the speaker ends with \"Thank you.\" This mainly —",
    options: [
      { id: "a", text: "cancels the workshop" },
      { id: "b", text: "replaces the need for a date" },
      { id: "c", text: "opens a new debate motion" },
      { id: "d", text: "closes the spoken announcement politely" }
    ],
    answerId: "d",
    explanation: "\"Thank you\" is a polite closing for a public announcement. 'opens a new debate motion' tempts because it follows the debate texts, but here it simply ends the message.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83d\udde3\ufe0f",
    title: "Speak so listeners can follow",
    body: ["Good speaking is turn-taking, clear points and polite disagreement.", "Discourse markers are road signs: firstly, however, to sum up.", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Today we practise spoken English the way it appears in dialogues, debates and real conversations.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Talk toolkit",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card: discourse markers, debate roles, rebuttal and register.",
    cards: [
      { label: "Discourse markers", reveal: "Firstly / on the other hand / to sum up \u2014 guide the listener", emoji: "\ud83e\udded" },
      { label: "Proposition & opposition", reveal: "For the motion vs against the motion", emoji: "\u2696\ufe0f" },
      { label: "Rebuttal", reveal: "Answer their strongest point \u2014 don't only repeat yours", emoji: "\ud83d\udd01" },
      { label: "Register", reveal: "Chat allows fillers; debate needs clearer formal speech", emoji: "\ud83c\udf9a\ufe0f" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Upgrade a weak opening",
    visual: "sentence",
    speak: "Weak: Uniforms are boring and I hate them. Stronger: Uniforms limit self-expression without improving learning. The second version states a claim listeners can test.",
    steps: ["Motion: School uniforms should be optional.", "Weak: Uniforms are boring and I hate them.", "Stronger: Uniforms limit self-expression without improving learning.", "Debate language = a claim listeners can test"],
    punchline: "Would you mind if\u2026 keeps disagreement respectful.",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "Which marker best introduces a contrasting idea?",
    options: [
      { id: "a", text: "Firstly" },
      { id: "b", text: "For example" },
      { id: "c", text: "However" },
      { id: "d", text: "To sum up" }
    ],
    answerId: "c",
    why: "However signals contrast. Firstly sequences; for example illustrates; to sum up concludes.",
    visual: "sentence",
    speak: "Which marker best introduces a contrasting idea?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Debate ready!",
    bullets: ["Claim + reason beats slogans", "Answer the other side in rebuttal", "Match register to the hall, not the corridor", "Set A and Set B ready \u2014 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Debate ready! You are ready for the practice sets.",
  },
];

export const g8EnglishSpoken: ChapterDef = {
  id: "speak-up-debate",
  title: "Speak Up: Dialogue & Debate",
  emoji: "\ud83d\udde3\ufe0f",
  blurb: "Discourse markers, rebuttals & polite speech",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "spoken-english",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "spoken-english",
      questions: SET_B,
    },
  ],
  paperTopics: ["comprehension", "vocabulary", "grammar"],
};

export const g8EnglishSpokenQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
