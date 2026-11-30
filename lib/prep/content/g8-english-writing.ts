import type { ChapterDef, PrepQuestion } from "../types";

/** Writing That Works - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g8-eng-ch05-a-q01",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. Who has issued the notice?",
    options: [
      { id: "a", text: "Kabir Sen, Cultural Secretary" },
      { id: "b", text: "The Principal alone, with no name shown" },
      { id: "c", text: "Class 9 monitors only" },
      { id: "d", text: "The House Captains" }
    ],
    answerId: "a",
    explanation: "A notice ends with the issuer's name and designation: Kabir Sen, Cultural Secretary. 'The House Captains' tempts because names go to them, but they only collect entries.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q02",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. What is the last date to submit names?",
    options: [
      { id: "a", text: "5 November" },
      { id: "b", text: "12 November" },
      { id: "c", text: "18 November" },
      { id: "d", text: "20 November" }
    ],
    answerId: "b",
    explanation: "5 November is the issue date, 18 November is the audition, and 12 November is the deadline for names.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q03",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. Which detail is essential for a student who wants to take part?",
    options: [
      { id: "a", text: "The school's founding year" },
      { id: "b", text: "The colour of the Activity Hall curtains" },
      { id: "c", text: "Time and place of the auditions" },
      { id: "d", text: "Kabir Sen's favourite play" }
    ],
    answerId: "c",
    explanation: "Notices must say what, when and where so readers can act. 'The school's founding year' tempts because it is a fact about the school, but it does not help anyone take part.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q04",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. Which sentence could be cut without removing an essential instruction?",
    options: [
      { id: "a", text: "\"Auditions\u2026 will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m.\"" },
      { id: "b", text: "\"Interested students must submit their names to their House Captains by 12 November.\"" },
      { id: "c", text: "\"Props, if any, should be simple and safe.\"" },
      { id: "d", text: "None of these three — each gives a usable rule or fact for participants" }
    ],
    answerId: "d",
    explanation: "The time and place, the deadline and the safety rule all tell participants what to do. '\"Props, if any, should be simple and safe.\"' tempts because it sounds optional, but it is a rule participants must follow.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q05",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. Why is the subject line effective?",
    options: [
      { id: "a", text: "It states the request and the topic briefly" },
      { id: "b", text: "It contains only the word \"Hi\"" },
      { id: "c", text: "It lists every book title" },
      { id: "d", text: "It is vague on purpose" }
    ],
    answerId: "a",
    explanation: "A strong subject names the purpose, extending the return date, and the topic, Class 8 project books. 'It lists every book title' tempts because it is detailed, but subject lines should be brief.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q06",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. Why does Nisha close with \"Yours sincerely\"?",
    options: [
      { id: "a", text: "Emails never use a closing" },
      { id: "b", text: "She addressed a named person, Ms. Iyer" },
      { id: "c", text: "She does not know the librarian at all" },
      { id: "d", text: "\"Yours sincerely\" is used only with \"Dear Sir/Madam\"" }
    ],
    answerId: "b",
    explanation: "A named salutation pairs with \"Yours sincerely\". '\"Yours sincerely\" is used only with \"Dear Sir/Madam\"' tempts because both are formal, but Sir/Madam pairs with faithfully.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q07",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. What clear request does Nisha make?",
    options: [
      { id: "a", text: "To change her class section" },
      { id: "b", text: "To ban the Science Fair" },
      { id: "c", text: "A one-week extension for returning project books" },
      { id: "d", text: "To close the library" }
    ],
    answerId: "c",
    explanation: "The opening paragraph requests a one-week extension. 'To close the library' tempts because the librarian is addressed, but Nisha only wants more time with the books.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q08",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. Which best describes the tone?",
    options: [
      { id: "a", text: "Joking and slangy" },
      { id: "b", text: "Angry and threatening" },
      { id: "c", text: "Rude and demanding" },
      { id: "d", text: "Polite, specific and purposeful" }
    ],
    answerId: "d",
    explanation: "She explains the need, offers a return date and thanks the librarian in advance. 'Rude and demanding' tempts because she makes a request, but her wording is polite.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q09",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. Where does the sender's address appear?",
    options: [
      { id: "a", text: "At the top, before the date" },
      { id: "b", text: "In the subject line" },
      { id: "c", text: "Nowhere" },
      { id: "d", text: "Just below the receiver's address" }
    ],
    answerId: "a",
    explanation: "In this letter the sender's address comes first, followed by the date. 'Just below the receiver's address' tempts because both are address blocks, but the receiver's comes after the date.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q10",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. Why is \"Yours faithfully\" the correct closing?",
    options: [
      { id: "a", text: "The letter is informal" },
      { id: "b", text: "The reader is addressed as Sir/Madam, not by name" },
      { id: "c", text: "The writer knows the editor personally by first name in the salutation" },
      { id: "d", text: "All letters to newspapers must use it" }
    ],
    answerId: "b",
    explanation: "Unnamed salutations like Sir/Madam take \"Yours faithfully\". 'All letters to newspapers must use it' tempts because this letter goes to an editor, but the greeting, not the newspaper, decides.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q11",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. What is the writer's main purpose?",
    options: [
      { id: "a", text: "To resign from school" },
      { id: "b", text: "To complain about canteen food" },
      { id: "c", text: "To highlight an unsafe crossing and urge action" },
      { id: "d", text: "To advertise a scooter brand" }
    ],
    answerId: "c",
    explanation: "The subject and body focus on the faded crossing and a request for safety measures. 'To advertise a scooter brand' tempts because traffic is involved, but nothing is advertised.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q12",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. Which element is correctly placed for a formal letter to an editor?",
    options: [
      { id: "a", text: "Subject line after \"Yours faithfully\"" },
      { id: "b", text: "No subject line at all" },
      { id: "c", text: "Receiver's address missing on purpose" },
      { id: "d", text: "Subject line before the salutation" }
    ],
    answerId: "d",
    explanation: "Formal letters place the subject after the receiver's details and before \"Dear…\". 'Subject line after \"Yours faithfully\"' tempts because it is a formal element, but it belongs before the body.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q13",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. What is the heading?",
    options: [
      { id: "a", text: "When the Playground Went Quiet" },
      { id: "b", text: "Student Council Minutes" },
      { id: "c", text: "NOTICE" },
      { id: "d", text: "By Meera Joseph, Class 8" }
    ],
    answerId: "a",
    explanation: "The heading is the bold line naming the piece; the byline names the writer. 'By Meera Joseph, Class 8' tempts because it sits near the top, but it is the byline.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q14",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. The line \"By Meera Joseph, Class 8\" is called the —",
    options: [
      { id: "a", text: "salutation" },
      { id: "b", text: "byline" },
      { id: "c", text: "complimentary close" },
      { id: "d", text: "agenda" }
    ],
    answerId: "b",
    explanation: "A byline identifies the author of an article. 'salutation' tempts because it is an opening line, but salutations greet a reader in letters.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q15",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. What problem does the writer describe?",
    options: [
      { id: "a", text: "Corridors were widened too much" },
      { id: "b", text: "The canteen closed forever" },
      { id: "c", text: "Building work removed the play space students used at break" },
      { id: "d", text: "Cricket was banned nationwide" }
    ],
    answerId: "c",
    explanation: "Diggers turned the pitch into a construction site, so break-time play was lost. 'Cricket was banned nationwide' tempts because cricket stopped, but only this school's pitch was lost.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q16",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. What solution does the Student Council propose?",
    options: [
      { id: "a", text: "Longer exams" },
      { id: "b", text: "Closing the canteen" },
      { id: "c", text: "Stop all construction" },
      { id: "d", text: "A temporary games zone on the front lawn with soft balls only" }
    ],
    answerId: "d",
    explanation: "The article reports a temporary games zone on the front lawn until the block opens. 'Stop all construction' tempts because building caused the problem, but the Council works around it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q17",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. Which sentence best states the writer's viewpoint?",
    options: [
      { id: "a", text: "\"Progress need not silence play.\"" },
      { id: "b", text: "\"In three days the pitch became a trench\u2026\"" },
      { id: "c", text: "\"By Meera Joseph, Class 8\"" },
      { id: "d", text: "\"The diggers came.\"" }
    ],
    answerId: "a",
    explanation: "The closing line gives the opinion: building and play can coexist. '\"In three days the pitch became a trench…\"' tempts because it is vivid, but it reports facts, not a view.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q18",
    prompt: "Which format is best for informing all Classes 7\u20139 about audition times on a school board?",
    options: [
      { id: "a", text: "A private diary entry" },
      { id: "b", text: "A notice" },
      { id: "c", text: "An email to each class teacher" },
      { id: "d", text: "A poem with no dates" }
    ],
    answerId: "b",
    explanation: "Notices are the standard public format for school events and deadlines. 'An email to each class teacher' tempts because it reaches the classes, but it cannot be pinned on a board.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q19",
    prompt: "Which format is best for a short opinion piece in the school magazine?",
    options: [
      { id: "a", text: "Math formula sheet" },
      { id: "b", text: "Formal letter to a city newspaper's editor" },
      { id: "c", text: "Article" },
      { id: "d", text: "Bank cheque" }
    ],
    answerId: "c",
    explanation: "Magazine opinion pieces use article format with a heading and byline. 'Formal letter to a city newspaper's editor' tempts because it also shares an opinion, but it goes to a newspaper, not the school magazine.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q20",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. Who is the intended primary reader?",
    options: [
      { id: "a", text: "The canteen staff" },
      { id: "b", text: "A pen friend abroad" },
      { id: "c", text: "The traffic authorities" },
      { id: "d", text: "The Editor of The City Herald" }
    ],
    answerId: "d",
    explanation: "The receiver's address and salutation are for the Editor of The City Herald. 'The traffic authorities' tempts because the letter wants them to act, but it asks the editor to urge them.",
    hints: ["A formal letter has the receiver's address block below the sender's address and date.", "Read the three lines after \"10 November 2026\" in the formal letter."]
  },
  {
    id: "g8-eng-ch05-a-q21",
    prompt: "A student writes a formal letter that begins \"Hey Editor!\" and ends \"See ya.\" The main problem is \u2014",
    options: [
      { id: "a", text: "language far too casual for a formal letter" },
      { id: "b", text: "missing paper size" },
      { id: "c", text: "too many facts" },
      { id: "d", text: "using a subject line" }
    ],
    answerId: "a",
    explanation: "Formal letters need a formal greeting and close; chat language mismatches the genre. 'using a subject line' tempts because it is a format choice, but subject lines are correct in formal letters.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q22",
    prompt: "Which subject line is weakest for a permission request?",
    options: [
      { id: "a", text: "\"Request for permission to use the AV room on 12 November\"" },
      { id: "b", text: "\"Hello\"" },
      { id: "c", text: "\"AV room booking request \u2014 Class 8 science presentation\"" },
      { id: "d", text: "\"Permission needed: AV room, 12 Nov, 2\u20133 p.m.\"" }
    ],
    answerId: "b",
    explanation: "\"Hello\" gives no purpose; the others name the request clearly. '\"Permission needed: AV room, 12 Nov, 2–3 p.m.\"' tempts because it is short and abbreviated, but it still states the purpose.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q23",
    prompt: "In a school notice, the word NOTICE usually appears \u2014",
    options: [
      { id: "a", text: "nowhere" },
      { id: "b", text: "just above the writer's name" },
      { id: "c", text: "as a clear centred heading near the top" },
      { id: "d", text: "inside the signature only" }
    ],
    answerId: "c",
    explanation: "NOTICE usually appears as a clear centred heading near the top. 'just above the writer's name' tempts because the name sits at the end, but NOTICE opens the page.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-a-q24",
    prompt: "Match the pair that belongs together.",
    options: [
      { id: "a", text: "Dear Rohan → Yours faithfully" },
      { id: "b", text: "Dear Sir/Madam \u2192 Yours sincerely" },
      { id: "c", text: "Dear Ms. Iyer \u2192 Yours faithfully" },
      { id: "d", text: "Dear Sir/Madam \u2192 Yours faithfully" }
    ],
    answerId: "d",
    explanation: "Unnamed formal salutations such as Dear Sir/Madam take 'Yours faithfully'; named ones take 'Yours sincerely'. 'Dear Sir/Madam → Yours sincerely' is tempting because it is also a formal close, but sincerely goes with a named person. 'Dear Rohan' starts a letter to a friend, which does not end with 'Yours faithfully'.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g8-eng-ch05-b-q01",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. Where will the auditions be held?",
    options: [
      { id: "a", text: "The Activity Hall" },
      { id: "b", text: "The cricket pitch" },
      { id: "c", text: "The school auditorium" },
      { id: "d", text: "The city stadium" }
    ],
    answerId: "a",
    explanation: "The notice gives the Activity Hall as the venue. 'The school auditorium' tempts because it sounds like a stage for a play, but the notice names the Activity Hall.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q02",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. How many participants may each House send?",
    options: [
      { id: "a", text: "Two" },
      { id: "b", text: "Up to eight" },
      { id: "c", text: "Five" },
      { id: "d", text: "Unlimited" }
    ],
    answerId: "b",
    explanation: "The notice says, \"Each House may send up to eight participants.\" 'Unlimited' tempts because the auditions are open to all, but each House has a limit.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q03",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. What should interested students bring?",
    options: [
      { id: "a", text: "Expensive stage lights" },
      { id: "b", text: "Nothing" },
      { id: "c", text: "A short prepared piece (1–2 minutes)" },
      { id: "d", text: "Only a cricket bat" }
    ],
    answerId: "c",
    explanation: "The notice asks for a short prepared piece of one to two minutes. 'Expensive stage lights' tempts because it is a stage event, but props must be simple and safe.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q04",
    prompt: "**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nRead the notice. The phrase \"are hereby informed\" mainly creates —",
    options: [
      { id: "a", text: "a joking tone" },
      { id: "b", text: "a poetic rhythm" },
      { id: "c", text: "a threat" },
      { id: "d", text: "an official, formal tone" }
    ],
    answerId: "d",
    explanation: "\"Hereby\" and the passive \"are informed\" mark formal notice language. 'a threat' tempts because the wording sounds stern, but it simply gives official information.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q05",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. Who is the email written to?",
    options: [
      { id: "a", text: "Ms. Iyer, the librarian" },
      { id: "b", text: "The sports coach" },
      { id: "c", text: "The editor of a newspaper" },
      { id: "d", text: "The whole school on a notice board" }
    ],
    answerId: "a",
    explanation: "The To-field and the greeting \"Dear Ms. Iyer\" address the librarian. 'The whole school on a notice board' tempts because the request is formal, but the greeting names one person.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q06",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. By which date does Nisha promise to return the books?",
    options: [
      { id: "a", text: "Last Monday" },
      { id: "b", text: "22 November" },
      { id: "c", text: "20 November" },
      { id: "d", text: "8 November" }
    ],
    answerId: "b",
    explanation: "She says all titles will be returned by 22 November. '20 November' tempts because it appears in the email, but that is the Science Fair date.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q07",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. Which sentence best shows supporting detail for the request?",
    options: [
      { id: "a", text: "\"Yours sincerely,\"" },
      { id: "b", text: "\"Class 8B\"" },
      { id: "c", text: "\"Our group is completing a display on water conservation for the Science Fair on 20 November…\"" },
      { id: "d", text: "\"Dear Ms. Iyer,\"" }
    ],
    answerId: "c",
    explanation: "Explaining the Science Fair display gives the librarian a concrete reason for the extension. '\"Dear Ms. Iyer,\"' tempts because it opens politely, but a greeting gives no detail.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q08",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. What is the subject of the letter?",
    options: [
      { id: "a", text: "Library book fines" },
      { id: "b", text: "Street play auditions" },
      { id: "c", text: "Canteen menu changes" },
      { id: "d", text: "Concern over unsafe crossing near Green Park School" }
    ],
    answerId: "d",
    explanation: "The subject line states concern over the unsafe crossing near Green Park School. 'Street play auditions' tempts because the letter mentions students and a school, but its subject line names the crossing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q09",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. Which action does Aarav request from the newspaper?",
    options: [
      { id: "a", text: "Publish a report and urge authorities to improve safety" },
      { id: "b", text: "Give him a free subscription only" },
      { id: "c", text: "Ban all scooters in India" },
      { id: "d", text: "Hire him as editor immediately" }
    ],
    answerId: "a",
    explanation: "He asks for a report and for pressure on authorities to repaint and marshal the crossing. 'Ban all scooters in India' tempts because a scooter was involved, but he wants safety, not a ban.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q10",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. Which detail makes the complaint more persuasive?",
    options: [
      { id: "a", text: "Vague anger without examples" },
      { id: "b", text: "A specific recent incident of students leaping back from a scooter" },
      { id: "c", text: "Insults aimed at drivers" },
      { id: "d", text: "No date on the letter" }
    ],
    answerId: "b",
    explanation: "A concrete incident gives editors and authorities something factual to investigate. 'Vague anger without examples' tempts because anger shows feeling, but it does not persuade.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q11",
    prompt: "Which order is correct for a formal letter?",
    options: [
      { id: "a", text: "Closing → Body → Subject → Sender's address" },
      { id: "b", text: "Body only, with no addresses" },
      { id: "c", text: "Sender's address → Date → Receiver's address → Subject → Salutation → Body → Closing → Signature" },
      { id: "d", text: "Sender's address → Receiver's address → Date → Subject → Salutation → Body → Closing → Signature" }
    ],
    answerId: "c",
    explanation: "The sender's address and date come first, then the receiver's address. 'Sender's address → Receiver's address → Date → Subject → Salutation → Body → Closing → Signature' tempts because every part is there, but the date is misplaced.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q12",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. Where did students used to play cricket?",
    options: [
      { id: "a", text: "On the roof" },
      { id: "b", text: "In the library" },
      { id: "c", text: "At the bus stop only" },
      { id: "d", text: "Behind the canteen" }
    ],
    answerId: "d",
    explanation: "The opening says the ground behind the canteen rang with cricket scores. 'On the roof' tempts because the article talks of buildings rising, but the cricket pitch was the scrap of ground behind the canteen.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q13",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. Why do teachers spend minutes at break asking students to keep the way clear?",
    options: [
      { id: "a", text: "Students now crowd the corridors because the play space is gone" },
      { id: "b", text: "The lawn is too large" },
      { id: "c", text: "The library is closed" },
      { id: "d", text: "Exams were cancelled" }
    ],
    answerId: "a",
    explanation: "With the pitch gone, students crowd the corridors at break, blocking the way. 'The lawn is too large' tempts because the lawn is mentioned, but it is the later solution.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q14",
    prompt: "The school notice\n\n**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nThe school magazine article\n\n**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. Compared with the school notice, the article is more likely to —",
    options: [
      { id: "a", text: "list only a deadline and venue with no opinion" },
      { id: "b", text: "develop a viewpoint with description and a proposed compromise" },
      { id: "c", text: "use \"Yours faithfully\" as its heading" },
      { id: "d", text: "hide the writer's name forever" }
    ],
    answerId: "b",
    explanation: "The article describes the lost pitch, shares Meera's view and proposes a games zone. \"list only a deadline and venue with no opinion\" describes the notice instead; it tempts if you mix up which text is meant.",
    hints: ["Meera's article reports no audition date or hall; think about what she adds that Kabir Sen's notice never tries to do."]
  },
  {
    id: "g8-eng-ch05-b-q15",
    prompt: "**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the article. \"Progress need not silence play\" is best described as —",
    options: [
      { id: "a", text: "a complimentary close like \"Yours sincerely\"" },
      { id: "b", text: "a receiver's address" },
      { id: "c", text: "a concise concluding opinion" },
      { id: "d", text: "a notice heading" }
    ],
    answerId: "c",
    explanation: "It wraps up the article with a clear, memorable stance. 'a complimentary close like \"Yours sincerely\"' tempts because it is the last line, but articles do not use letter closings.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q16",
    prompt: "You need the traffic police to act and also want public attention. Which pair of formats fits best?",
    options: [
      { id: "a", text: "Only a private joke shared in class" },
      { id: "b", text: "A notice about street-play auditions" },
      { id: "c", text: "A byline without any body text" },
      { id: "d", text: "A formal letter to the editor plus follow-up emails to officials" }
    ],
    answerId: "d",
    explanation: "A letter to the editor raises public concern, and emails reach officials directly. 'A notice about street-play auditions' is tempting because notices are public, but it is about auditions and asks nothing of the traffic police.",
    hints: ["List the two groups you must reach, the traffic police and the public, then check how far each option reaches."]
  },
  {
    id: "g8-eng-ch05-b-q17",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nRead the email. The primary purpose is to —",
    options: [
      { id: "a", text: "request a practical favour with reasons and a clear deadline" },
      { id: "b", text: "entertain with a funny story" },
      { id: "c", text: "announce auditions to the whole school" },
      { id: "d", text: "argue a newspaper editorial" }
    ],
    answerId: "a",
    explanation: "The email asks for an extension, explains why and proposes a return date. 'announce auditions to the whole school' tempts because the email is formal and about school, but it has one reader, Ms. Iyer.",
    hints: ["Is the email mainly entertaining, announcing, editorialising, or requesting?"]
  },
  {
    id: "g8-eng-ch05-b-q18",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nWhich opening is most suitable for the formal letter's purpose?",
    options: [
      { id: "a", text: "\"Yo, listen up!\"" },
      { id: "b", text: "\"I wish to draw your attention to…\"" },
      { id: "c", text: "\"Guess what happened!!!\"" },
      { id: "d", text: "\"Sup, editor?\"" }
    ],
    answerId: "b",
    explanation: "Formal complaint letters use measured openings like \"I wish to draw your attention to…\". '\"Guess what happened!!!\"' tempts because it hooks the reader, but it is far too casual.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q19",
    prompt: "A notice is missing the date and the issuer's designation. What should be fixed?",
    options: [
      { id: "a", text: "Add more jokes only" },
      { id: "b", text: "Remove the heading NOTICE" },
      { id: "c", text: "Add both the date and the name with designation" },
      { id: "d", text: "Replace all facts with opinions" }
    ],
    answerId: "c",
    explanation: "Dates and issuer details are core notice elements readers rely on. 'Remove the heading NOTICE' tempts as a tidy-up, but the heading is also essential.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q20",
    prompt: "**From:** nisha.k@example.com\n**To:** librarian@peakview.edu.in\n**Date:** 8 November 2026\n**Subject:** Request to extend library return date for Class 8 project books\nDear Ms. Iyer,\nI am writing to request a one-week extension for returning the Class 8 project reference books issued last Monday. Our group is completing a display on water conservation for the Science Fair on 20 November, and we still need the books for captions and diagrams.\nWe will ensure that all titles are returned by 22 November and kept in good condition. I would be grateful if you could approve this extension.\nYours sincerely,\nNisha Kapoor\nClass 8B\n\nWhich closing pair is correct for the email's salutation \"Dear Ms. Iyer\"?",
    options: [
      { id: "a", text: "Yours faithfully" },
      { id: "b", text: "Love," },
      { id: "c", text: "SEE YA!!!" },
      { id: "d", text: "Yours sincerely" }
    ],
    answerId: "d",
    explanation: "Named formal readers take \"Yours sincerely\". 'Yours faithfully' tempts because it is also a formal closing, but it pairs with Sir/Madam.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q21",
    prompt: "Which piece must usually include a byline?",
    options: [
      { id: "a", text: "A magazine article" },
      { id: "b", text: "A standard school notice" },
      { id: "c", text: "A maths times table" },
      { id: "d", text: "A blank attendance sheet" }
    ],
    answerId: "a",
    explanation: "Articles name the writer in a byline; notices give name and designation at the end. 'A standard school notice' tempts because notices name their writer too, but not in a byline.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q22",
    prompt: "The school notice\n\n**PEAKVIEW PUBLIC SCHOOL, PUNE**\n**NOTICE**\n5 November 2026\n**AUDITIONS: INTER-HOUSE STREET PLAY**\nStudents of Classes 7 to 9 are hereby informed that auditions for the Inter-House Street Play will be held on 18 November 2026 in the Activity Hall from 3:00 p.m. to 5:00 p.m. Each House may send up to eight participants. Interested students must submit their names to their House Captains by 12 November. Please bring a short prepared piece (1–2 minutes). Props, if any, should be simple and safe.\nKabir Sen\nCultural Secretary\n\nThe school magazine article\n\n**When the Playground Went Quiet**\nBy Meera Joseph, Class 8\nFor years, the scrap of ground behind our canteen rang with cricket scores and laughter. Then the diggers came. In three days the pitch became a trench, and the trench became the skeleton of a new block.\nNobody argues that classrooms matter. What students miss is a place to breathe between bells. During break we now crowd the corridors, and teachers spend precious minutes asking us to keep the way clear.\nThe Student Council has proposed a simple fix: mark a temporary games zone on the front lawn until the block opens, with soft balls only. Small compromises keep school life human while buildings rise. Progress need not silence play.\n\nRead the school notice and the article. Which statement is true?",
    options: [
      { id: "a", text: "Both are mainly meant to entertain with fiction" },
      { id: "b", text: "The notice mainly informs and instructs; the article mainly reflects and persuades" },
      { id: "c", text: "The article is a formal letter to an editor" },
      { id: "d", text: "The notice needs a byline like a magazine feature" }
    ],
    answerId: "b",
    explanation: "The notice gives a date, venue and steps; the article reflects on the lost playground and argues for a games zone. \"The article is a formal letter to an editor\" tempts because it voices opinion, yet it lacks a salutation.",
    hints: ["Look at what each text asks its reader to do or feel, and judge every option against both the notice and the article."]
  },
  {
    id: "g8-eng-ch05-b-q23",
    prompt: "14 Lake Road\nIndore – 452001\n10 November 2026\nThe Editor\nThe City Herald\nIndore\nSubject: Concern over unsafe crossing near Green Park School\nDear Sir/Madam,\nI wish to draw your attention to the zebra crossing outside Green Park School, which has faded badly and is ignored by many drivers during morning drop-off. Last week two students had to leap back onto the pavement when a scooter did not slow down.\nI request you to publish a report on this hazard and urge the traffic authorities to repaint the crossing and place a temporary marshal during school hours. Prompt action could prevent a serious accident.\nYours faithfully,\nAarav Malhotra\nResident, Lake Road\n\nRead the formal letter. After the body, the correct sequence is —",
    options: [
      { id: "a", text: "Signature, then \"Yours faithfully,\" then subject" },
      { id: "b", text: "Subject line repeated twice" },
      { id: "c", text: "\"Yours faithfully,\" then name (and details)" },
      { id: "d", text: "Receiver's address again" }
    ],
    answerId: "c",
    explanation: "The complimentary close comes before the written name. 'Signature, then \"Yours faithfully,\" then subject' tempts because it has the right parts, but the order is reversed.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g8-eng-ch05-b-q24",
    prompt: "A classmate's \"article\" has no heading, no byline, starts with \"Dear Sir,\" and ends \"Yours faithfully.\" It is really closer to \u2014",
    options: [
      { id: "a", text: "a perfect magazine article" },
      { id: "b", text: "a notice with NOTICE centred" },
      { id: "c", text: "an email subject line alone" },
      { id: "d", text: "a formal letter format than an article format" }
    ],
    answerId: "d",
    explanation: "A salutation and \"Yours faithfully\" belong to letters; articles use a heading and byline. 'a perfect magazine article' tempts because the classmate called it one, but it lacks both features.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83d\udcdd",
    title: "Formats readers expect",
    body: ["A notice, letter, article and email each have a pattern.", "Ask: who is my reader, and what should they do?", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Today we practise the formats readers expect: formal letters, notices, articles and emails.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Four formats",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card: notice, formal letter, article and email.",
    cards: [
      { label: "Notice", reveal: "Body, NOTICE, date, heading, details, name & designation", emoji: "\ud83d\udccb" },
      { label: "Formal letter", reveal: "Addresses, date, subject, salutation, body, close, signature", emoji: "\u2709\ufe0f" },
      { label: "Article", reveal: "Heading, byline, opening, body, memorable close", emoji: "\ud83d\udcf0" },
      { label: "Email", reveal: "Precise subject, greeting, clear ask, suitable close", emoji: "\ud83d\udcbb" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Subject line upgrade",
    visual: "sentence",
    speak: "Weak subject: Hello. Strong subject: Request for permission to use the AV room on 12 November. Name the purpose before they open the message.",
    steps: ["Weak subject: Hello.", "Reader learns nothing until they open it.", "Strong: Request for permission to use the AV room on 12 November.", "Purpose and details up front"],
    punchline: "Dear Sir/Madam \u2192 Yours faithfully \u00b7 Named reader \u2192 Yours sincerely",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "Dear Sir/Madam should be followed by which closing?",
    options: [
      { id: "a", text: "Yours sincerely" },
      { id: "b", text: "Yours faithfully" },
      { id: "c", text: "Love," },
      { id: "d", text: "See ya" }
    ],
    answerId: "b",
    why: "An unnamed formal salutation pairs with Yours faithfully.",
    visual: "sentence",
    speak: "Dear Sir/Madam should be followed by which closing?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Format pro!",
    bullets: ["Match purpose to genre", "Notices = brief facts; articles = viewpoint", "Closings follow the salutation rule", "Set A and Set B ready \u2014 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Format pro! You are ready for the practice sets.",
  },
];

export const g8EnglishWriting: ChapterDef = {
  id: "writing-that-works",
  title: "Writing That Works",
  emoji: "\ud83d\udcdd",
  blurb: "Letters, notices, articles & emails",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "writing",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "writing",
      questions: SET_B,
    },
  ],
  paperTopics: ["comprehension", "vocabulary"],
};

export const g8EnglishWritingQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
