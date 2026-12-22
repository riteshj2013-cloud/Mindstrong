import type { ChapterDef, PrepQuestion } from "../types";

/** Word Workshop - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g4-eng-ch02-a-q01",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. Which word from the passage is a PROPER noun?",
    options: [
      { id: "a", text: "zoo" },
      { id: "b", text: "Mysuru" },
      { id: "c", text: "tiger" },
      { id: "d", text: "tree" }
    ],
    answerId: "b",
    explanation: "Mysuru is the special name of a city, so it is a proper noun. 'tiger' tempts because it is an important animal, but it names no particular tiger.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q02",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. \"The monkeys were jumping from branch to branch.\" When was this happening?",
    options: [
      { id: "a", text: "Every day" },
      { id: "b", text: "Tomorrow" },
      { id: "c", text: "Right now" },
      { id: "d", text: "In the past, for some time" }
    ],
    answerId: "d",
    explanation: "\"Were jumping\" shows an action going on in the past, on last Sunday's visit. 'Right now' tempts because -ing feels like now, but 'were' puts it in the past.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q03",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. \"His aunt bought him an ice cream.\" Why do we use \"an\" before \"ice cream\"?",
    options: [
      { id: "a", text: "\"Ice\" begins with a vowel sound." },
      { id: "b", text: "The ice cream was very big." },
      { id: "c", text: "There were many ice creams." },
      { id: "d", text: "We always use \"an\" before food." }
    ],
    answerId: "a",
    explanation: "We use 'an' before a vowel sound, and \"ice\" begins with one. 'We always use \"an\" before food.' tempts because ice cream is food, but we say a banana.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q04",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. \"Ravi has a new notebook.\" Why does the passage use \"has\" and not \"have\"?",
    options: [
      { id: "a", text: "Ravi has many notebooks." },
      { id: "b", text: "It happened yesterday." },
      { id: "c", text: "Ravi is one person, so we say \"he has.\"" },
      { id: "d", text: "It is a question." }
    ],
    answerId: "c",
    explanation: "We use \"has\" with one person, like Ravi. 'Ravi has many notebooks.' tempts because has sounds like having a lot, but it shows one person, not many things.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q05",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. \"They saw a big tiger.\" Which word is the ADJECTIVE?",
    options: [
      { id: "a", text: "big" },
      { id: "b", text: "a" },
      { id: "c", text: "tiger" },
      { id: "d", text: "saw" }
    ],
    answerId: "a",
    explanation: "An adjective describes a noun. \"Big\" tells us what the tiger was like.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q06",
    prompt: "**Meena:** Mummy, are these mangoes sweet?\n**Mother:** Yes, they are. The shopkeeper says they are from Ratnagiri.\n**Meena:** I want an apple too.\n**Mother:** We have apples at home. Let's buy bananas instead.\n**Meena:** Okay! I am carrying the bag.\n**Mother:** Thank you, beta. It is heavy, so hold it with both hands.\n**Shopkeeper:** Here are six bananas. They are fresh and yellow.\n**Mother:** Thank you. How much are they?\n**Shopkeeper:** Forty rupees, please.\n\nRead the dialogue. Mother says, \"Yes, they are.\" Who or what does \"they\" mean here?",
    options: [
      { id: "a", text: "The bananas" },
      { id: "b", text: "The apples" },
      { id: "c", text: "The bags" },
      { id: "d", text: "The mangoes" }
    ],
    answerId: "d",
    explanation: "Meena asked, \"Are these mangoes sweet?\" so \"they\" stands for the mangoes. 'The apples' tempts because apples come up later, but Mother is answering the mango question.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q07",
    prompt: "Our new classroom is on the first floor. There is a big window next to my desk. A neem tree stands outside the window. Every morning, a bird sits on its branch and sings. Our teacher, Ms. Lata, keeps a globe on her table. The books are in the cupboard behind the door. We have a small garden in front of the classroom. The guard locks the room at five o'clock every evening.\n\nRead the passage. Where are the books kept?",
    options: [
      { id: "a", text: "On the table" },
      { id: "b", text: "In the cupboard" },
      { id: "c", text: "Under the desk" },
      { id: "d", text: "Outside the window" }
    ],
    answerId: "b",
    explanation: "\"The books are in the cupboard behind the door.\" 'Under the desk' tempts because the desk is mentioned too, but the passage puts the books in the cupboard.",
    hints: ["Find the line in the passage that mentions the books.", "Check the sentence \"The books are in the ___ behind the door.\""]
  },
  {
    id: "g4-eng-ch02-a-q08",
    prompt: "Our new classroom is on the first floor. There is a big window next to my desk. A neem tree stands outside the window. Every morning, a bird sits on its branch and sings. Our teacher, Ms. Lata, keeps a globe on her table. The books are in the cupboard behind the door. We have a small garden in front of the classroom. The guard locks the room at five o'clock every evening.\n\nRead the passage. \"Every morning, a bird sits on its branch and sings.\" What does \"its\" refer to?",
    options: [
      { id: "a", text: "The bird" },
      { id: "b", text: "The window" },
      { id: "c", text: "The neem tree" },
      { id: "d", text: "The desk" }
    ],
    answerId: "c",
    explanation: "Look at the sentence before: \"A neem tree stands outside the window.\" The branch belongs to the tree.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q09",
    prompt: "Look at the picture. Fill in the blank.\n\"One foot, two ___.\"",
    options: [
      { id: "a", text: "foots" },
      { id: "b", text: "feets" },
      { id: "c", text: "footes" },
      { id: "d", text: "feet" }
    ],
    answerId: "d",
    explanation: "Foot has a special plural: feet. 'feets' adds -s to a word that is already plural.",
    hints: ["Look at the picture: one footprint on the left, two on the right.", "Foot changes its vowel sound for the plural instead of adding -s."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Two panels: the left shows one footprint, and the right shows two footprints with a question mark label.\"><title>One foot and two ?</title><desc>Two panels: the left shows a single bare footprint; the right shows a pair of footprints.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"10\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#eaf4f4\" stroke=\"#5e9ea0\" stroke-width=\"2\"/><rect x=\"205\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#fff1e6\" stroke=\"#e29578\" stroke-width=\"2\"/><text x=\"297\" y=\"232\" font-family=\"sans-serif\" font-size=\"22\" text-anchor=\"middle\" fill=\"#7a4b2a\">?</text><ellipse cx=\"102\" cy=\"140\" rx=\"16.0\" ry=\"28.0\" fill=\"#8d6e63\"/><circle cx=\"88.0\" cy=\"112.0\" r=\"4.5\" fill=\"#8d6e63\"/><circle cx=\"95.0\" cy=\"109.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"102.0\" cy=\"106.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"109.0\" cy=\"109.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"116.0\" cy=\"112.0\" r=\"3.5\" fill=\"#8d6e63\"/><ellipse cx=\"270\" cy=\"150\" rx=\"16.0\" ry=\"28.0\" fill=\"#8d6e63\"/><circle cx=\"256.0\" cy=\"122.0\" r=\"4.5\" fill=\"#8d6e63\"/><circle cx=\"263.0\" cy=\"119.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"270.0\" cy=\"116.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"277.0\" cy=\"119.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"284.0\" cy=\"122.0\" r=\"3.5\" fill=\"#8d6e63\"/><ellipse cx=\"325\" cy=\"130\" rx=\"16.0\" ry=\"28.0\" fill=\"#8d6e63\"/><circle cx=\"311.0\" cy=\"102.0\" r=\"4.5\" fill=\"#8d6e63\"/><circle cx=\"318.0\" cy=\"99.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"325.0\" cy=\"96.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"332.0\" cy=\"99.0\" r=\"3.5\" fill=\"#8d6e63\"/><circle cx=\"339.0\" cy=\"102.0\" r=\"3.5\" fill=\"#8d6e63\"/></svg>", "alt": "Two panels: one footprint on the left and two footprints on the right, with a question mark."}
  },
  {
    id: "g4-eng-ch02-a-q10",
    prompt: "Look at the picture. Fill in the blank.\n\"One glass, three ___.\"",
    options: [
      { id: "a", text: "glasses" },
      { id: "b", text: "glasss" },
      { id: "c", text: "glassen" },
      { id: "d", text: "glassies" }
    ],
    answerId: "a",
    explanation: "Words ending in -ss add -es: glass becomes glasses. 'glasss' just adds -s, which gives three s's in a row.",
    hints: ["Look at the picture: one glass, then three.", "Words ending in s, x or ch add two letters for the plural."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Two panels: the left shows one drinking glass, and the right shows three drinking glasses with a question mark label.\"><title>One glass and three ?</title><desc>Two panels: the left shows a single glass of water; the right shows three glasses of water.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"10\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#eaf4f4\" stroke=\"#5e9ea0\" stroke-width=\"2\"/><rect x=\"205\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#fff1e6\" stroke=\"#e29578\" stroke-width=\"2\"/><text x=\"297\" y=\"232\" font-family=\"sans-serif\" font-size=\"22\" text-anchor=\"middle\" fill=\"#7a4b2a\">?</text><path d=\"M82.0,100.0 h40.0 l-5.0,62.0 h-30.0 z\" fill=\"#e3f2fd\" stroke=\"#64b5f6\" stroke-width=\"2\"/><path d=\"M84.5,122.0 h35.0 l-3.2,40.0 h-28.6 z\" fill=\"#90caf9\"/><path d=\"M222.0,110.0 h32.0 l-4.0,49.6 h-24.0 z\" fill=\"#e3f2fd\" stroke=\"#64b5f6\" stroke-width=\"2\"/><path d=\"M224.0,127.6 h28.0 l-2.6,32.0 h-22.9 z\" fill=\"#90caf9\"/><path d=\"M275.0,110.0 h32.0 l-4.0,49.6 h-24.0 z\" fill=\"#e3f2fd\" stroke=\"#64b5f6\" stroke-width=\"2\"/><path d=\"M277.0,127.6 h28.0 l-2.6,32.0 h-22.9 z\" fill=\"#90caf9\"/><path d=\"M328.0,110.0 h32.0 l-4.0,49.6 h-24.0 z\" fill=\"#e3f2fd\" stroke=\"#64b5f6\" stroke-width=\"2\"/><path d=\"M330.0,127.6 h28.0 l-2.6,32.0 h-22.9 z\" fill=\"#90caf9\"/></svg>", "alt": "Two panels: one glass of water on the left and three glasses on the right, with a question mark."}
  },
  {
    id: "g4-eng-ch02-a-q11",
    prompt: "Look at the picture. The king is standing next to the ___.",
    options: [
      { id: "a", text: "prince" },
      { id: "b", text: "man" },
      { id: "c", text: "queen" },
      { id: "d", text: "princess" }
    ],
    answerId: "c",
    explanation: "The woman is a grown-up and wears a crown. A king's partner is a queen. A prince and a princess are young.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A king with a crown stands next to a grown-up woman wearing a crown, who is labelled with a question mark.\"><title>A king and a woman at the palace</title><desc>A grown-up king with a crown and beard stands next to a grown-up woman who also wears a crown; she is labelled with a question mark.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"60\" rx=\"0\" fill=\"#f1e3c8\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"140\" y=\"8\" width=\"120\" height=\"28\" rx=\"6\" fill=\"#ffffff\" stroke=\"#bbb\" stroke-width=\"1\"/><text x=\"200\" y=\"28\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">The palace</text><line x1=\"119.5\" y1=\"156.2\" x2=\"117.4\" y2=\"215\" stroke=\"#3d405b\" stroke-width=\"9.8\" stroke-linecap=\"round\"/><line x1=\"140.5\" y1=\"156.2\" x2=\"142.6\" y2=\"215\" stroke=\"#3d405b\" stroke-width=\"9.8\" stroke-linecap=\"round\"/><line x1=\"109.0\" y1=\"115.6\" x2=\"97.8\" y2=\"157.6\" stroke=\"#c68642\" stroke-width=\"8.4\" stroke-linecap=\"round\"/><line x1=\"151.0\" y1=\"115.6\" x2=\"162.2\" y2=\"157.6\" stroke=\"#c68642\" stroke-width=\"8.4\" stroke-linecap=\"round\"/><rect x=\"109.0\" y=\"108.6\" width=\"42.0\" height=\"47.5\" rx=\"5.6\" fill=\"#9b2226\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"130\" cy=\"91.8\" r=\"16.8\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M113.2,90.1 a16.8,16.8 0 0 1 33.6,0 z\" fill=\"#3e2723\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"125.2\" cy=\"92.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"134.7\" cy=\"92.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M125.2,98.3 q4.7,4.0 9.4,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M116.5,96.8 q13.4,23.5 26.8,0 z\" fill=\"#3e2723\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"113.2,76.6 113.2,63.2 121.6,70.8 130,59.8 138.4,70.8 146.8,63.2 146.8,76.6\" fill=\"#f5c518\" stroke=\"#b8860b\" stroke-width=\"1.5\"/><line x1=\"259.5\" y1=\"156.2\" x2=\"257.4\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"9.8\" stroke-linecap=\"round\"/><line x1=\"280.5\" y1=\"156.2\" x2=\"282.6\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"9.8\" stroke-linecap=\"round\"/><line x1=\"249.0\" y1=\"115.6\" x2=\"237.8\" y2=\"157.6\" stroke=\"#c68642\" stroke-width=\"8.4\" stroke-linecap=\"round\"/><line x1=\"291.0\" y1=\"115.6\" x2=\"302.2\" y2=\"157.6\" stroke=\"#c68642\" stroke-width=\"8.4\" stroke-linecap=\"round\"/><polygon points=\"251.1,108.6 288.9,108.6 301.5,173.0 238.5,173.0\" fill=\"#7b2cbf\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"251.1\" y=\"88.4\" width=\"8.4\" height=\"26.8\" rx=\"4.2\" fill=\"#3e2723\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"280.4\" y=\"88.4\" width=\"8.4\" height=\"26.8\" rx=\"4.2\" fill=\"#3e2723\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"270\" cy=\"91.8\" r=\"16.8\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M253.2,90.1 a16.8,16.8 0 0 1 33.6,0 z\" fill=\"#3e2723\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"265.2\" cy=\"92.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"274.7\" cy=\"92.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M265.2,98.3 q4.7,4.0 9.4,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><polygon points=\"253.2,76.6 253.2,63.2 261.6,70.8 270,59.8 278.4,70.8 286.8,63.2 286.8,76.6\" fill=\"#f5c518\" stroke=\"#b8860b\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"222\" width=\"60\" height=\"24\" rx=\"5\" fill=\"#fff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"130\" y=\"240\" font-family=\"sans-serif\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">king</text><rect x=\"250\" y=\"222\" width=\"40\" height=\"24\" rx=\"5\" fill=\"#fff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"270\" y=\"240\" font-family=\"sans-serif\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">?</text></svg>", "alt": "A king with a crown stands next to a grown-up woman wearing a crown, who is labelled with a question mark."}
  },
  {
    id: "g4-eng-ch02-a-q12",
    prompt: "Which of these is a COMMON noun?",
    options: [
      { id: "a", text: "Delhi" },
      { id: "b", text: "river" },
      { id: "c", text: "Raju" },
      { id: "d", text: "Sunday" }
    ],
    answerId: "b",
    explanation: "A common noun is a general name, like river, city or boy. Delhi, Raju and Sunday are special names, so they are proper nouns.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q13",
    prompt: "Look at the picture. Ravi points to his friend. Which word fills the blank in his speech bubble?",
    options: [
      { id: "a", text: "She" },
      { id: "b", text: "He" },
      { id: "c", text: "It" },
      { id: "d", text: "They" }
    ],
    answerId: "a",
    explanation: "Ravi is pointing at Sita, a girl, so we use 'she'. 'They' tempts because Ravi is with friends, but he points at only one girl.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A boy named Ravi points at his friend Sita and says a sentence with a missing word.\"><title>Ravi points at his friend</title><desc>A boy named Ravi points at a girl named Sita and says a sentence with a missing word in a speech bubble.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#d8f3dc\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"80.2\" y1=\"160.4\" x2=\"78.3\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"9.1\" stroke-linecap=\"round\"/><line x1=\"99.7\" y1=\"160.4\" x2=\"101.7\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"9.1\" stroke-linecap=\"round\"/><line x1=\"70.5\" y1=\"122.6\" x2=\"60.1\" y2=\"161.7\" stroke=\"#c68642\" stroke-width=\"7.8\" stroke-linecap=\"round\"/><line x1=\"109.5\" y1=\"122.6\" x2=\"151.1\" y2=\"125.2\" stroke=\"#c68642\" stroke-width=\"7.8\" stroke-linecap=\"round\"/><rect x=\"70.5\" y=\"116.1\" width=\"39.0\" height=\"44.2\" rx=\"5.2\" fill=\"#1e6fd9\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"90\" cy=\"100.6\" r=\"15.6\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M74.4,99.0 a15.6,15.6 0 0 1 31.2,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"85.6\" cy=\"101.6\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"94.3\" cy=\"101.6\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M85.6,106.6 q4.3,3.7 8.7,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"65.6\" y=\"221\" width=\"48.8\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"90\" y=\"237\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Ravi</text><line x1=\"280.6\" y1=\"162.5\" x2=\"278.7\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"8.7\" stroke-linecap=\"round\"/><line x1=\"299.3\" y1=\"162.5\" x2=\"301.2\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"8.7\" stroke-linecap=\"round\"/><line x1=\"271.2\" y1=\"126.2\" x2=\"261.2\" y2=\"163.7\" stroke=\"#c68642\" stroke-width=\"7.5\" stroke-linecap=\"round\"/><line x1=\"308.7\" y1=\"126.2\" x2=\"318.7\" y2=\"163.7\" stroke=\"#c68642\" stroke-width=\"7.5\" stroke-linecap=\"round\"/><polygon points=\"273.1,120.0 306.8,120.0 318.1,177.5 261.8,177.5\" fill=\"#e63946\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"273.2\" y=\"102.0\" width=\"7.5\" height=\"24.0\" rx=\"3.7\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"299.3\" y=\"102.0\" width=\"7.5\" height=\"24.0\" rx=\"3.7\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"105.0\" r=\"15.0\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M275.0,103.5 a15.0,15.0 0 0 1 30.0,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"285.8\" cy=\"106.0\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"294.2\" cy=\"106.0\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M285.8,110.8 q4.1,3.5 8.3,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"265.6\" y=\"221\" width=\"48.8\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"290\" y=\"237\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Sita</text><rect x=\"20\" y=\"12\" width=\"230\" height=\"46\" rx=\"12\" fill=\"#ffffff\" stroke=\"#555\" stroke-width=\"2\"/><polygon points=\"70,57 90,57 80,88\" fill=\"#ffffff\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M70,58 L80,88 L90,58\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"135.0\" y=\"34\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">\"___ lives near my house.\"</text></svg>", "alt": "A boy named Ravi points at his friend Sita and says a sentence with a missing word."}
  },
  {
    id: "g4-eng-ch02-a-q14",
    prompt: "Look at the picture. Which word fills the blank in Anu's speech bubble?",
    options: [
      { id: "a", text: "They" },
      { id: "b", text: "He" },
      { id: "c", text: "We" },
      { id: "d", text: "You" }
    ],
    answerId: "c",
    explanation: "Anu is talking about Rahul and herself, so the pronoun is 'we'. 'They' tempts because two people are meant, but Anu is one of them.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Two children named Anu and Rahul share a desk, and Anu speaks a sentence with a missing word.\"><title>Anu and Rahul at their desk</title><desc>A girl named Anu and a boy named Rahul share one desk; Anu speaks in a speech bubble with a missing word.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#e9ecef\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"110\" y=\"160\" width=\"180\" height=\"14\" rx=\"3\" fill=\"#8d6e63\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"120\" y=\"174\" width=\"8\" height=\"45\" rx=\"0\" fill=\"#6d4c41\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"272\" y=\"174\" width=\"8\" height=\"45\" rx=\"0\" fill=\"#6d4c41\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"151.3\" y1=\"166.7\" x2=\"149.6\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"168.6\" y1=\"166.7\" x2=\"170.3\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"8.0\" stroke-linecap=\"round\"/><line x1=\"142.7\" y1=\"133.3\" x2=\"133.5\" y2=\"167.8\" stroke=\"#c68642\" stroke-width=\"6.8\" stroke-linecap=\"round\"/><line x1=\"177.2\" y1=\"133.3\" x2=\"186.4\" y2=\"167.8\" stroke=\"#c68642\" stroke-width=\"6.8\" stroke-linecap=\"round\"/><polygon points=\"144.4,127.6 175.5,127.6 185.8,180.5 134.1,180.5\" fill=\"#9b5de5\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"144.5\" y=\"111.0\" width=\"6.8\" height=\"22.0\" rx=\"3.4\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"168.5\" y=\"111.0\" width=\"6.8\" height=\"22.0\" rx=\"3.4\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"113.8\" r=\"13.7\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M146.2,112.4 a13.7,13.7 0 0 1 27.5,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"156.1\" cy=\"114.7\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"163.8\" cy=\"114.7\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M156.1,119.1 q3.8,3.3 7.7,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"140.2\" y=\"221\" width=\"39.5\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"160\" y=\"237\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Anu</text><line x1=\"236.1\" y1=\"165.4\" x2=\"234.3\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"8.2\" stroke-linecap=\"round\"/><line x1=\"253.8\" y1=\"165.4\" x2=\"255.6\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"8.2\" stroke-linecap=\"round\"/><line x1=\"227.3\" y1=\"131.2\" x2=\"217.8\" y2=\"166.6\" stroke=\"#c68642\" stroke-width=\"7.0\" stroke-linecap=\"round\"/><line x1=\"262.7\" y1=\"131.2\" x2=\"272.1\" y2=\"166.6\" stroke=\"#c68642\" stroke-width=\"7.0\" stroke-linecap=\"round\"/><rect x=\"227.3\" y=\"125.3\" width=\"35.4\" height=\"40.1\" rx=\"4.7\" fill=\"#2a9d8f\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"111.1\" r=\"14.1\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M230.8,109.7 a14.1,14.1 0 0 1 28.3,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"241.0\" cy=\"112.1\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"248.9\" cy=\"112.1\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M241.0,116.6 q3.9,3.3 7.9,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"216.0\" y=\"221\" width=\"58.0\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"245\" y=\"237\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Rahul</text><rect x=\"110\" y=\"150\" width=\"180\" height=\"12\" rx=\"3\" fill=\"#a1887f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"15\" y=\"8\" width=\"300\" height=\"66\" rx=\"12\" fill=\"#ffffff\" stroke=\"#555\" stroke-width=\"2\"/><polygon points=\"140,73 160,73 150,98\" fill=\"#ffffff\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M140,74 L150,98 L160,74\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"165.0\" y=\"30\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">\"Rahul and I are friends.</text><text x=\"165.0\" y=\"50\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">___ sit together in class.\"</text></svg>", "alt": "Two children named Anu and Rahul share a desk, and Anu speaks a sentence with a missing word."}
  },
  {
    id: "g4-eng-ch02-a-q15",
    prompt: "Which word is a VERB (a doing word)?",
    options: [
      { id: "a", text: "happy" },
      { id: "b", text: "chair" },
      { id: "c", text: "green" },
      { id: "d", text: "swim" }
    ],
    answerId: "d",
    explanation: "Swim is an action you can do. 'happy' describes a feeling, so it is an adjective, not a verb.",
    hints: ["A verb is a doing word: something you can do.", "Which doing word can you do in a pool?"]
  },
  {
    id: "g4-eng-ch02-a-q16",
    prompt: "Choose the correct verb.\n\"My father ___ to the office every day.\"",
    options: [
      { id: "a", text: "go" },
      { id: "b", text: "goes" },
      { id: "c", text: "going" },
      { id: "d", text: "gone" }
    ],
    answerId: "b",
    explanation: "'Every day' shows a habit, and my father is one person, so we use goes. 'go' tempts because it is the base word, but one person needs goes.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q17",
    prompt: "Choose the correct verb.\n\"Yesterday, I ___ a juicy mango.\"",
    options: [
      { id: "a", text: "eat" },
      { id: "b", text: "eats" },
      { id: "c", text: "ate" },
      { id: "d", text: "eating" }
    ],
    answerId: "c",
    explanation: "\"Yesterday\" tells us it is in the past. The past form of \"eat\" is \"ate.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q18",
    prompt: "Look at the picture. What is the baby doing right now?",
    options: [
      { id: "a", text: "The baby sleep." },
      { id: "b", text: "The baby is sleeping." },
      { id: "c", text: "The baby are sleeping." },
      { id: "d", text: "The baby is eating." }
    ],
    answerId: "b",
    explanation: "The closed eyes and \"Z z z\" show sleep happening now: is sleeping. 'The baby are sleeping.' tempts with its -ing, but one baby needs is.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A baby lying in a cradle with small letters floating above.\"><title>A baby in a cradle</title><desc>A baby lies in a cradle with eyes closed; small letters float above the baby.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#ffe5ec\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M110,150 Q200,250 290,150\" fill=\"#f8edeb\" stroke=\"#9d8189\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"90\" stroke=\"#9d8189\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"150\" x2=\"290\" y2=\"90\" stroke=\"#9d8189\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"90\" x2=\"290\" y2=\"90\" stroke=\"#9d8189\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"200\" cy=\"170\" rx=\"60\" ry=\"22\" fill=\"#a2d2ff\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"160\" r=\"20\" fill=\"#e0ac69\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M142.0,161.4 q2.4,2.4 4.8,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M153.2,161.4 q2.4,2.4 4.8,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M144.4,167.8 q5.6,4.8 11.2,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"195\" y=\"130\" font-family=\"sans-serif\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#5e60ce\">Z</text><text x=\"218\" y=\"112\" font-family=\"sans-serif\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#5e60ce\">z</text><text x=\"236\" y=\"98\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#5e60ce\">z</text><line x1=\"150\" y1=\"250\" x2=\"140\" y2=\"215\" stroke=\"#9d8189\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"250\" x2=\"260\" y2=\"215\" stroke=\"#9d8189\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>", "alt": "A baby lying in a cradle with small letters floating above."}
  },
  {
    id: "g4-eng-ch02-a-q19",
    prompt: "Fill in the blank.\n\"I ___ in Class 4.\"",
    options: [
      { id: "a", text: "am" },
      { id: "b", text: "is" },
      { id: "c", text: "are" },
      { id: "d", text: "be" }
    ],
    answerId: "a",
    explanation: "With \"I,\" we always use \"am.\" 'is' tempts because it is the most common form of be, but is goes with he, she or it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q20",
    prompt: "Fill in the blank.\n\"The children ___ at the park yesterday.\"",
    options: [
      { id: "a", text: "was" },
      { id: "b", text: "is" },
      { id: "c", text: "am" },
      { id: "d", text: "were" }
    ],
    answerId: "d",
    explanation: "\"Yesterday\" means the past, and \"children\" means many, so we use \"were.\" 'was' tempts because it is past too, but it goes with one person or thing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q21",
    prompt: "Fill in the blank.\n\"I saw ___ owl in the tree.\"",
    options: [
      { id: "a", text: "a" },
      { id: "b", text: "two" },
      { id: "c", text: "many" },
      { id: "d", text: "an" }
    ],
    answerId: "d",
    explanation: "\"Owl\" begins with a vowel sound, so we say \"an owl.\" \"Two\" and \"many\" need \"owls.\"",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q22",
    prompt: "Look at the clock. Fill in the blank.\n\"We have lunch ___.\"",
    options: [
      { id: "a", text: "in one o'clock" },
      { id: "b", text: "on one o'clock" },
      { id: "c", text: "at one o'clock" },
      { id: "d", text: "at three o'clock" }
    ],
    answerId: "c",
    explanation: "The hands show one o'clock, and clock times take 'at'. 'on one o'clock' tempts because we say on Monday, but 'on' is for days, not times.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A wall clock showing a time, next to a plate of food labelled Lunch.\"><title>A clock and a lunch plate</title><desc>A wall clock showing a time, next to a plate of food labelled Lunch.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"130\" r=\"95\" fill=\"#ffffff\" stroke=\"#264653\" stroke-width=\"5\"/><text x=\"159.5\" y=\"67.5\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">1</text><text x=\"188.4\" y=\"96.5\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">2</text><text x=\"199.0\" y=\"136.0\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">3</text><text x=\"188.4\" y=\"175.5\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">4</text><text x=\"159.5\" y=\"204.4\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">5</text><text x=\"120.0\" y=\"215.0\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">6</text><text x=\"80.5\" y=\"204.4\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">7</text><text x=\"51.5\" y=\"175.5\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">8</text><text x=\"41.0\" y=\"136.0\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">9</text><text x=\"51.5\" y=\"96.5\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">10</text><text x=\"80.4\" y=\"67.5\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">11</text><text x=\"119.9\" y=\"57.0\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">12</text><line x1=\"120\" y1=\"130\" x2=\"143.7\" y2=\"88.8\" stroke=\"#e63946\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"130\" x2=\"120.0\" y2=\"55.8\" stroke=\"#264653\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"130\" r=\"5\" fill=\"#264653\" stroke=\"none\" stroke-width=\"2\"/><ellipse cx=\"300\" cy=\"170\" rx=\"70\" ry=\"20\" fill=\"#ffffff\" stroke=\"#999\" stroke-width=\"2\"/><ellipse cx=\"300\" cy=\"165\" rx=\"50\" ry=\"12\" fill=\"#ffd166\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"280\" cy=\"160\" r=\"8\" fill=\"#06d6a0\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"315\" cy=\"160\" r=\"9\" fill=\"#ef476f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"250\" y=\"60\" width=\"100\" height=\"30\" rx=\"6\" fill=\"#ffffff\" stroke=\"#999\" stroke-width=\"1\"/><text x=\"300\" y=\"81\" font-family=\"sans-serif\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Lunch</text></svg>", "alt": "A wall clock showing a time, next to a plate of food labelled Lunch."}
  },
  {
    id: "g4-eng-ch02-a-q23",
    prompt: "Which sentence is correct?",
    options: [
      { id: "a", text: "She have a red bag." },
      { id: "b", text: "She has a red bag." },
      { id: "c", text: "She are a red bag." },
      { id: "d", text: "She having a red bag." }
    ],
    answerId: "b",
    explanation: "With 'she', we use has. 'She have a red bag.' tempts because we say 'I have', but she needs has.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-a-q24",
    prompt: "Look at the picture. Which sentence is TRUE?",
    options: [
      { id: "a", text: "The ball is under the table." },
      { id: "b", text: "The cat is under the table." },
      { id: "c", text: "The dog is on the table." },
      { id: "d", text: "The cat is beside the dog." }
    ],
    answerId: "a",
    explanation: "The red ball is under the table. 'The cat is under the table.' tempts because the cat is near the table, but it is on top of it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A room with a table, and a cat, a red ball and a dog in different places around it.\"><title>A cat, a ball and a dog with a table</title><desc>A room with a wooden table; a cat, a red ball and a dog are each in a different place around the table.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"225\" width=\"400\" height=\"35\" rx=\"0\" fill=\"#e9d8a6\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"110\" y=\"130\" width=\"170\" height=\"14\" rx=\"3\" fill=\"#8d6e63\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"120\" y=\"144\" width=\"10\" height=\"82\" rx=\"0\" fill=\"#6d4c41\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"260\" y=\"144\" width=\"10\" height=\"82\" rx=\"0\" fill=\"#6d4c41\" stroke=\"none\" stroke-width=\"2\"/><ellipse cx=\"185\" cy=\"116\" rx=\"22\" ry=\"14\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1.5\"/><circle cx=\"207\" cy=\"104\" r=\"10\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1.5\"/><polygon points=\"200,98 203,88 208,96\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1\"/><polygon points=\"208,96 213,88 215,99\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1\"/><circle cx=\"204\" cy=\"103\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"103\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M163,116 q-14,-4 -12,-20\" fill=\"none\" stroke=\"#6d4c41\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"195\" cy=\"208\" r=\"16\" fill=\"#e63946\" stroke=\"#9b2226\" stroke-width=\"2\"/><path d=\"M181,204 q14,8 28,0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"330\" cy=\"196\" rx=\"28\" ry=\"15\" fill=\"#a47148\" stroke=\"#5c3d2e\" stroke-width=\"1.5\"/><line x1=\"312\" y1=\"206\" x2=\"312\" y2=\"226\" stroke=\"#5c3d2e\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"322\" y1=\"206\" x2=\"322\" y2=\"226\" stroke=\"#5c3d2e\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"340\" y1=\"206\" x2=\"340\" y2=\"226\" stroke=\"#5c3d2e\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"206\" x2=\"350\" y2=\"226\" stroke=\"#5c3d2e\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"360\" cy=\"182\" r=\"13\" fill=\"#a47148\" stroke=\"#5c3d2e\" stroke-width=\"1.5\"/><ellipse cx=\"354\" cy=\"184\" rx=\"5\" ry=\"10\" fill=\"#5c3d2e\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"364\" cy=\"180\" r=\"1.8\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"372\" cy=\"184\" r=\"2.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M302,192 q-12,-10 -8,-22\" fill=\"none\" stroke=\"#5c3d2e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "alt": "A room with a table, and a cat, a red ball and a dog in different places around it."}
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g4-eng-ch02-b-q01",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. Which word from the passage is PLURAL (more than one)?",
    options: [
      { id: "a", text: "monkeys" },
      { id: "b", text: "tiger" },
      { id: "c", text: "aunt" },
      { id: "d", text: "tree" }
    ],
    answerId: "a",
    explanation: "The passage says \"three monkeys\"; the -s shows more than one. 'tiger' tempts because big animals feel like a lot, but it names just one.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q02",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. \"Ravi laughed loudly.\" The verb \"laughed\" tells us the action happened —",
    options: [
      { id: "a", text: "every day" },
      { id: "b", text: "tomorrow" },
      { id: "c", text: "in the past" },
      { id: "d", text: "right now" }
    ],
    answerId: "c",
    explanation: "Laugh becomes laughed to show the past, and the zoo trip was last Sunday. 'right now' tempts because the story feels lively, but -ed shows the past.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q03",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. \"He is drawing the animals in it.\" Who does \"He\" refer to?",
    options: [
      { id: "a", text: "The aunt" },
      { id: "b", text: "Ravi" },
      { id: "c", text: "The tiger" },
      { id: "d", text: "The elephant" }
    ],
    answerId: "b",
    explanation: "The sentence before is about Ravi's new notebook, so \"He\" means Ravi. 'The tiger' tempts because Ravi draws animals, but the tiger is what he draws, not who draws.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q04",
    prompt: "Last Sunday, Ravi and his aunt went to the zoo in Mysuru. They saw two elephants, three monkeys and a big tiger. The monkeys were jumping from branch to branch. A baby elephant was spraying water on its mother. Ravi laughed loudly. His aunt bought him an ice cream. At noon, they sat under a tree and ate their lunch. Today, Ravi has a new notebook. He is drawing the animals in it. He is very happy.\n\nRead the passage. Fill in the missing word: \"At noon, they sat ___ a tree and ate their lunch.\"",
    options: [
      { id: "a", text: "on" },
      { id: "b", text: "over" },
      { id: "c", text: "into" },
      { id: "d", text: "under" }
    ],
    answerId: "d",
    explanation: "People sit below a tree in its shade, so 'under' fits. 'on' tempts because we sit on things, but sitting on a tree means climbing it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q05",
    prompt: "**Meena:** Mummy, are these mangoes sweet?\n**Mother:** Yes, they are. The shopkeeper says they are from Ratnagiri.\n**Meena:** I want an apple too.\n**Mother:** We have apples at home. Let's buy bananas instead.\n**Meena:** Okay! I am carrying the bag.\n**Mother:** Thank you, beta. It is heavy, so hold it with both hands.\n**Shopkeeper:** Here are six bananas. They are fresh and yellow.\n**Mother:** Thank you. How much are they?\n**Shopkeeper:** Forty rupees, please.\n\nRead the dialogue. Meena says, \"I want an apple too.\" Why does she use \"an\"?",
    options: [
      { id: "a", text: "The apple is small." },
      { id: "b", text: "The apple is red." },
      { id: "c", text: "\"Apple\" begins with a vowel sound." },
      { id: "d", text: "There are many apples." }
    ],
    answerId: "c",
    explanation: "'Apple' begins with a vowel sound, so Meena says 'an'. 'The apple is small.' is tempting, but size never changes the article: a big apple is still 'an apple'.",
    hints: ["Say 'a apple' and 'an apple', then 'a banana' and 'an banana'. Notice which ones feel easy to say.", "Mother never says how big the apple is, so size cannot be Meena's reason."]
  },
  {
    id: "g4-eng-ch02-b-q06",
    prompt: "**Meena:** Mummy, are these mangoes sweet?\n**Mother:** Yes, they are. The shopkeeper says they are from Ratnagiri.\n**Meena:** I want an apple too.\n**Mother:** We have apples at home. Let's buy bananas instead.\n**Meena:** Okay! I am carrying the bag.\n**Mother:** Thank you, beta. It is heavy, so hold it with both hands.\n**Shopkeeper:** Here are six bananas. They are fresh and yellow.\n**Mother:** Thank you. How much are they?\n**Shopkeeper:** Forty rupees, please.\n\nRead the dialogue. \"We have apples at home.\" Why does Mother say \"have\" and not \"has\"?",
    options: [
      { id: "a", text: "\"We\" means more than one person." },
      { id: "b", text: "The apples are red." },
      { id: "c", text: "It happened in the past." },
      { id: "d", text: "It is a question." }
    ],
    answerId: "a",
    explanation: "We use 'have' with we, and \"we\" means more than one person. 'The apples are red.' tempts because apples are the topic, but colour never decides have or has.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q07",
    prompt: "**Meena:** Mummy, are these mangoes sweet?\n**Mother:** Yes, they are. The shopkeeper says they are from Ratnagiri.\n**Meena:** I want an apple too.\n**Mother:** We have apples at home. Let's buy bananas instead.\n**Meena:** Okay! I am carrying the bag.\n**Mother:** Thank you, beta. It is heavy, so hold it with both hands.\n**Shopkeeper:** Here are six bananas. They are fresh and yellow.\n**Mother:** Thank you. How much are they?\n**Shopkeeper:** Forty rupees, please.\n\nRead the dialogue. \"It is heavy, so hold it with both hands.\" Which word is an ADJECTIVE?",
    options: [
      { id: "a", text: "It" },
      { id: "b", text: "hold" },
      { id: "c", text: "hands" },
      { id: "d", text: "heavy" }
    ],
    answerId: "d",
    explanation: "\"Heavy\" describes the bag and tells us what it is like. \"Hold\" is a verb and \"hands\" is a noun.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q08",
    prompt: "Our new classroom is on the first floor. There is a big window next to my desk. A neem tree stands outside the window. Every morning, a bird sits on its branch and sings. Our teacher, Ms. Lata, keeps a globe on her table. The books are in the cupboard behind the door. We have a small garden in front of the classroom. The guard locks the room at five o'clock every evening.\n\nRead the passage. \"There is a big window next to my desk.\" Which words tell us WHERE the window is?",
    options: [
      { id: "a", text: "There is" },
      { id: "b", text: "next to" },
      { id: "c", text: "big" },
      { id: "d", text: "my" }
    ],
    answerId: "b",
    explanation: "\"Next to\" tells place: the window is beside the desk. 'big' tempts because it is near the window in the sentence, but it tells size, not where.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q09",
    prompt: "Look at the picture. Fill in the blank.\n\"One tooth, many ___.\"",
    options: [
      { id: "a", text: "tooths" },
      { id: "b", text: "teeth" },
      { id: "c", text: "teeths" },
      { id: "d", text: "toothes" }
    ],
    answerId: "b",
    explanation: "Tooth has a special plural: teeth. 'tooths' follows the add -s rule, but tooth is irregular.",
    hints: ["Look at the picture: one tooth, then a whole row.", "Tooth changes its middle vowels for the plural instead of adding -s."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Two panels: the left shows one tooth, and the right shows a row of many teeth with a question mark label.\"><title>One tooth and many ?</title><desc>Two panels: the left shows a single white tooth; the right shows a row of six teeth.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"10\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#eaf4f4\" stroke=\"#5e9ea0\" stroke-width=\"2\"/><rect x=\"205\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#fff1e6\" stroke=\"#e29578\" stroke-width=\"2\"/><text x=\"297\" y=\"232\" font-family=\"sans-serif\" font-size=\"22\" text-anchor=\"middle\" fill=\"#7a4b2a\">?</text><path d=\"M71.2,106.2 q30.8,-16.8 61.6,0 v26.2 l-7.0,28.6 l-8.4,-16.7 l-30.8,0 l-8.4,16.7 l-7.0,-28.6 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><path d=\"M219.9,120.7 q12.1,-6.6 24.2,0 v10.3 l-2.8,11.2 l-3.3,-6.5 l-12.1,0 l-3.3,6.5 l-2.8,-11.2 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><path d=\"M245.9,120.7 q12.1,-6.6 24.2,0 v10.3 l-2.8,11.2 l-3.3,-6.5 l-12.1,0 l-3.3,6.5 l-2.8,-11.2 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><path d=\"M271.9,120.7 q12.1,-6.6 24.2,0 v10.3 l-2.8,11.2 l-3.3,-6.5 l-12.1,0 l-3.3,6.5 l-2.8,-11.2 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><path d=\"M297.9,120.7 q12.1,-6.6 24.2,0 v10.3 l-2.8,11.2 l-3.3,-6.5 l-12.1,0 l-3.3,6.5 l-2.8,-11.2 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><path d=\"M323.9,120.7 q12.1,-6.6 24.2,0 v10.3 l-2.8,11.2 l-3.3,-6.5 l-12.1,0 l-3.3,6.5 l-2.8,-11.2 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><path d=\"M349.9,120.7 q12.1,-6.6 24.2,0 v10.3 l-2.8,11.2 l-3.3,-6.5 l-12.1,0 l-3.3,6.5 l-2.8,-11.2 z\" fill=\"#ffffff\" stroke=\"#9e9e9e\" stroke-width=\"2\"/></svg>", "alt": "Two panels: one tooth on the left and a row of many teeth on the right, with a question mark."}
  },
  {
    id: "g4-eng-ch02-b-q10",
    prompt: "Look at the picture. Fill in the blank.\n\"One baby, two ___.\"",
    options: [
      { id: "a", text: "babys" },
      { id: "b", text: "babyes" },
      { id: "c", text: "babyies" },
      { id: "d", text: "babies" }
    ],
    answerId: "d",
    explanation: "When a consonant comes before y, change y to i and add -es: babies. 'babys' tempts because most words just add -s, but a y after a consonant changes.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Two panels: one shows a single smiling baby, and the other shows a larger number of them with a question mark label.\"><title>One baby and two ?</title><desc>Two panels: the left shows one smiling baby in a bonnet; the right shows a larger number of the same.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"10\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#eaf4f4\" stroke=\"#5e9ea0\" stroke-width=\"2\"/><rect x=\"205\" y=\"10\" width=\"185\" height=\"240\" rx=\"12\" fill=\"#fff1e6\" stroke=\"#e29578\" stroke-width=\"2\"/><ellipse cx=\"102\" cy=\"149.0\" rx=\"33.8\" ry=\"39.0\" fill=\"#ffafcc\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"102\" cy=\"99.6\" r=\"26.0\" fill=\"#e0ac69\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M76.0,94.4 a26.0,26.0 0 0 1 52.0,0 z\" fill=\"#ffafcc\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"95.1\" cy=\"102.8\" r=\"1.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"108.8\" cy=\"102.8\" r=\"1.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M95.1,110.6 q6.8,5.8 13.6,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"255\" cy=\"143.0\" rx=\"28.6\" ry=\"33.0\" fill=\"#a2d2ff\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"255\" cy=\"101.2\" r=\"22.0\" fill=\"#e0ac69\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M233.0,96.8 a22.0,22.0 0 0 1 44.0,0 z\" fill=\"#a2d2ff\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"249.2\" cy=\"103.9\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"260.7\" cy=\"103.9\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M249.2,110.5 q5.7,4.9 11.5,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"340\" cy=\"143.0\" rx=\"28.6\" ry=\"33.0\" fill=\"#caffbf\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"340\" cy=\"101.2\" r=\"22.0\" fill=\"#e0ac69\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M318.0,96.8 a22.0,22.0 0 0 1 44.0,0 z\" fill=\"#caffbf\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"334.2\" cy=\"103.9\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"345.7\" cy=\"103.9\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M334.2,110.5 q5.7,4.9 11.5,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"102\" y=\"238\" font-family=\"sans-serif\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">one baby</text><text x=\"297\" y=\"238\" font-family=\"sans-serif\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">two ?</text></svg>", "alt": "Two panels: one shows a single smiling baby, and the other shows a larger number of them with a question mark label."}
  },
  {
    id: "g4-eng-ch02-b-q11",
    prompt: "Look at the picture. The woman is Uncle Raj's wife. She is Meena's ___.",
    options: [
      { id: "a", text: "aunt" },
      { id: "b", text: "niece" },
      { id: "c", text: "sister" },
      { id: "d", text: "mother" }
    ],
    answerId: "a",
    explanation: "An uncle's wife is your aunt. 'mother' tempts because she is a grown-up woman in the family, but Meena's mother is not Uncle Raj's wife.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A family picture of Uncle Raj, a grown-up woman labelled with a question mark, and a girl named Meena.\"><title>Meena's family picture</title><desc>A family picture showing a man labelled Uncle Raj, a grown-up woman labelled with a question mark, and a girl labelled Meena.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#fefae0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"110\" y=\"10\" width=\"180\" height=\"30\" rx=\"6\" fill=\"#ffffff\" stroke=\"#bbb\" stroke-width=\"1\"/><text x=\"200\" y=\"31\" font-family=\"sans-serif\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Meena's family</text><line x1=\"79.5\" y1=\"141.2\" x2=\"77.4\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"9.8\" stroke-linecap=\"round\"/><line x1=\"100.5\" y1=\"141.2\" x2=\"102.6\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"9.8\" stroke-linecap=\"round\"/><line x1=\"69.0\" y1=\"100.6\" x2=\"57.8\" y2=\"142.6\" stroke=\"#c68642\" stroke-width=\"8.4\" stroke-linecap=\"round\"/><line x1=\"111.0\" y1=\"100.6\" x2=\"122.2\" y2=\"142.6\" stroke=\"#c68642\" stroke-width=\"8.4\" stroke-linecap=\"round\"/><rect x=\"69.0\" y=\"93.6\" width=\"42.0\" height=\"47.5\" rx=\"5.6\" fill=\"#457b9d\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"90\" cy=\"76.8\" r=\"16.8\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M73.2,75.1 a16.8,16.8 0 0 1 33.6,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"85.2\" cy=\"77.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"94.7\" cy=\"77.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M85.2,83.3 q4.7,4.0 9.4,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M76.5,81.8 q13.4,23.5 26.8,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"42.6\" y=\"206\" width=\"94.8\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"90\" y=\"222\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Uncle Raj</text><line x1=\"189.8\" y1=\"143.3\" x2=\"187.8\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"9.4\" stroke-linecap=\"round\"/><line x1=\"210.1\" y1=\"143.3\" x2=\"212.1\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"9.4\" stroke-linecap=\"round\"/><line x1=\"179.7\" y1=\"104.1\" x2=\"168.9\" y2=\"144.6\" stroke=\"#c68642\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><line x1=\"220.2\" y1=\"104.1\" x2=\"231.0\" y2=\"144.6\" stroke=\"#c68642\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><polygon points=\"181.7,97.4 218.2,97.4 230.3,159.5 169.6,159.5\" fill=\"#e76f51\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"181.8\" y=\"77.9\" width=\"8.1\" height=\"25.9\" rx=\"4.0\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"210.0\" y=\"77.9\" width=\"8.1\" height=\"25.9\" rx=\"4.0\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"81.2\" r=\"16.2\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M183.8,79.5 a16.2,16.2 0 0 1 32.4,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"195.4\" cy=\"82.3\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"204.5\" cy=\"82.3\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M195.4,87.5 q4.5,3.8 9.0,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"189.4\" y=\"206\" width=\"21.2\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"200\" y=\"222\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">?</text><line x1=\"303.2\" y1=\"162.2\" x2=\"301.9\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"6.3\" stroke-linecap=\"round\"/><line x1=\"316.7\" y1=\"162.2\" x2=\"318.1\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"6.3\" stroke-linecap=\"round\"/><line x1=\"296.5\" y1=\"136.1\" x2=\"289.3\" y2=\"163.1\" stroke=\"#c68642\" stroke-width=\"5.3\" stroke-linecap=\"round\"/><line x1=\"323.5\" y1=\"136.1\" x2=\"330.7\" y2=\"163.1\" stroke=\"#c68642\" stroke-width=\"5.3\" stroke-linecap=\"round\"/><polygon points=\"297.8,131.6 322.1,131.6 330.2,173.0 289.7,173.0\" fill=\"#ffb703\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"297.9\" y=\"118.6\" width=\"5.3\" height=\"17.2\" rx=\"2.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"316.6\" y=\"118.6\" width=\"5.3\" height=\"17.2\" rx=\"2.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"120.8\" r=\"10.7\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M299.2,119.7 a10.7,10.7 0 0 1 21.5,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"306.9\" cy=\"121.5\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"313.0\" cy=\"121.5\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M306.9,125.0 q3.0,2.5 6.0,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"281.0\" y=\"206\" width=\"58.0\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"310\" y=\"222\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Meena</text></svg>", "alt": "A family picture of Uncle Raj, a grown-up woman labelled with a question mark, and a girl named Meena."}
  },
  {
    id: "g4-eng-ch02-b-q12",
    prompt: "Which of these is a PROPER noun?",
    options: [
      { id: "a", text: "city" },
      { id: "b", text: "girl" },
      { id: "c", text: "Ganga" },
      { id: "d", text: "book" }
    ],
    answerId: "c",
    explanation: "Ganga names one particular river, so it is a proper noun. 'city' tempts because it is a place, but it names no special city.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q13",
    prompt: "Choose the correct word.\n\"The dog wagged ___ tail.\"",
    options: [
      { id: "a", text: "it" },
      { id: "b", text: "they" },
      { id: "c", text: "them" },
      { id: "d", text: "its" }
    ],
    answerId: "d",
    explanation: "\"Its\" shows the tail belongs to the dog. 'it' tempts because it also stands for the dog, but it cannot show belonging.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q14",
    prompt: "Look at the picture. Kavya wants the book for herself. Which word fills the blank in her speech bubble?",
    options: [
      { id: "a", text: "I" },
      { id: "b", text: "me" },
      { id: "c", text: "we" },
      { id: "d", text: "she" }
    ],
    answerId: "b",
    explanation: "Kavya wants the book given to herself, so the object form fits, as in \"give it to me\". 'I' tempts because Kavya means herself, but it is the subject form.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A girl named Kavya speaks to her teacher, who is holding a book, and her sentence has a missing word.\"><title>A girl asks her teacher</title><desc>A girl named Kavya speaks to her teacher, who is holding a red book; the girl's speech bubble has a missing word.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#e9ecef\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"102.1\" y1=\"170.9\" x2=\"100.5\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"7.3\" stroke-linecap=\"round\"/><line x1=\"117.8\" y1=\"170.9\" x2=\"119.4\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"7.3\" stroke-linecap=\"round\"/><line x1=\"94.2\" y1=\"140.4\" x2=\"85.8\" y2=\"171.9\" stroke=\"#c68642\" stroke-width=\"6.3\" stroke-linecap=\"round\"/><line x1=\"125.7\" y1=\"140.4\" x2=\"159.3\" y2=\"142.5\" stroke=\"#c68642\" stroke-width=\"6.3\" stroke-linecap=\"round\"/><polygon points=\"95.8,135.2 124.1,135.2 133.6,183.5 86.3,183.5\" fill=\"#ffb703\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"95.8\" y=\"120.0\" width=\"6.3\" height=\"20.1\" rx=\"3.1\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"117.8\" y=\"120.0\" width=\"6.3\" height=\"20.1\" rx=\"3.1\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"122.6\" r=\"12.6\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M97.4,121.3 a12.6,12.6 0 0 1 25.2,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"106.4\" cy=\"123.4\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"113.5\" cy=\"123.4\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M106.4,127.5 q3.5,3.0 7.0,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"81.0\" y=\"221\" width=\"58.0\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#888\" stroke-width=\"1\"/><text x=\"110\" y=\"237\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2d2d2d\">Kavya</text><line x1=\"278.7\" y1=\"152.0\" x2=\"276.5\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"10.5\" stroke-linecap=\"round\"/><line x1=\"301.2\" y1=\"152.0\" x2=\"303.5\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"10.5\" stroke-linecap=\"round\"/><line x1=\"267.5\" y1=\"108.5\" x2=\"255.5\" y2=\"153.5\" stroke=\"#c68642\" stroke-width=\"9.0\" stroke-linecap=\"round\"/><line x1=\"312.5\" y1=\"108.5\" x2=\"342.5\" y2=\"141.5\" stroke=\"#c68642\" stroke-width=\"9.0\" stroke-linecap=\"round\"/><polygon points=\"269.7,101.0 310.2,101.0 323.7,170.0 256.2,170.0\" fill=\"#6a4c93\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"83.0\" r=\"18.0\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M272.0,81.2 a18.0,18.0 0 0 1 36.0,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"290\" cy=\"64.1\" r=\"8.1\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"284.9\" cy=\"84.2\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"295.0\" cy=\"84.2\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M284.9,90.0 q5.0,4.3 10.0,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"318\" y=\"140\" width=\"34\" height=\"26\" rx=\"3\" fill=\"#e63946\" stroke=\"#9b2226\" stroke-width=\"1.5\"/><line x1=\"335\" y1=\"140\" x2=\"335\" y2=\"166\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"10\" width=\"260\" height=\"46\" rx=\"12\" fill=\"#ffffff\" stroke=\"#555\" stroke-width=\"2\"/><polygon points=\"90,55 110,55 100,95\" fill=\"#ffffff\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M90,56 L100,95 L110,56\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"140.0\" y=\"32\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">\"Please give the book to ___.\"</text></svg>", "alt": "A girl named Kavya speaks to her teacher, who is holding a book, and her sentence has a missing word."}
  },
  {
    id: "g4-eng-ch02-b-q15",
    prompt: "Look at the picture. Fill in the blank with the correct describing word.\n\"The ___ boy is playing the drum.\"",
    options: [
      { id: "a", text: "short" },
      { id: "b", text: "sleepy" },
      { id: "c", text: "tall" },
      { id: "d", text: "sad" }
    ],
    answerId: "c",
    explanation: "The drummer is much taller than the flute player, so 'tall' fits. 'short' tempts if you look at the flute boy instead of the drummer.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Two boys of different heights make music, one with a drum and one with a flute.\"><title>Two boys making music</title><desc>Two boys play music outdoors: one boy is much taller than the other; one plays a drum and the other plays a flute.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#d8f3dc\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"97.2\" y1=\"143.6\" x2=\"94.7\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"11.9\" stroke-linecap=\"round\"/><line x1=\"122.7\" y1=\"143.6\" x2=\"125.3\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"11.9\" stroke-linecap=\"round\"/><line x1=\"84.5\" y1=\"94.3\" x2=\"70.9\" y2=\"145.3\" stroke=\"#c68642\" stroke-width=\"10.2\" stroke-linecap=\"round\"/><line x1=\"135.5\" y1=\"94.3\" x2=\"169.5\" y2=\"131.7\" stroke=\"#c68642\" stroke-width=\"10.2\" stroke-linecap=\"round\"/><rect x=\"84.5\" y=\"85.8\" width=\"51.0\" height=\"57.8\" rx=\"6.8\" fill=\"#2a9d8f\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"65.4\" r=\"20.4\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M89.6,63.3 a20.4,20.4 0 0 1 40.8,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"104.2\" cy=\"66.8\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"115.7\" cy=\"66.8\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M104.2,73.3 q5.7,4.8 11.4,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"128\" y=\"160\" width=\"48\" height=\"36\" rx=\"2\" fill=\"#e63946\" stroke=\"#9b2226\" stroke-width=\"2\"/><ellipse cx=\"152\" cy=\"160\" rx=\"24\" ry=\"8\" fill=\"#f1faee\" stroke=\"#9b2226\" stroke-width=\"2\"/><ellipse cx=\"152\" cy=\"196\" rx=\"24\" ry=\"7\" fill=\"#c1121f\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M130,165 L174,192 M174,165 L130,192\" fill=\"none\" stroke=\"#ffd166\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"150\" x2=\"166\" y2=\"128\" stroke=\"#6d4c41\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"282.5\" y1=\"173.0\" x2=\"281.0\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"7.0\" stroke-linecap=\"round\"/><line x1=\"297.5\" y1=\"173.0\" x2=\"299.0\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"7.0\" stroke-linecap=\"round\"/><line x1=\"275.0\" y1=\"144.0\" x2=\"267.0\" y2=\"174.0\" stroke=\"#c68642\" stroke-width=\"6.0\" stroke-linecap=\"round\"/><line x1=\"305.0\" y1=\"144.0\" x2=\"325.0\" y2=\"166.0\" stroke=\"#c68642\" stroke-width=\"6.0\" stroke-linecap=\"round\"/><rect x=\"275.0\" y=\"139.0\" width=\"30.0\" height=\"34.0\" rx=\"4.0\" fill=\"#f77f00\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"127.0\" r=\"12.0\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M278.0,125.8 a12.0,12.0 0 0 1 24.0,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"286.6\" cy=\"127.8\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"293.3\" cy=\"127.8\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M286.6,131.6 q3.3,2.8 6.7,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"150\" x2=\"345\" y2=\"140\" stroke=\"#8d6e63\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>", "alt": "Two boys of different heights make music, one with a drum and one with a flute."}
  },
  {
    id: "g4-eng-ch02-b-q16",
    prompt: "What is the past form of \"go\"?",
    options: [
      { id: "a", text: "went" },
      { id: "b", text: "goed" },
      { id: "c", text: "gone" },
      { id: "d", text: "going" }
    ],
    answerId: "a",
    explanation: "Go does not add -ed: today I go, yesterday I went. 'goed' tempts because many verbs add -ed, but go is irregular.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q17",
    prompt: "Look at the picture. Choose the sentence that correctly tells what the children are doing now.",
    options: [
      { id: "a", text: "They are playing cricket." },
      { id: "b", text: "They is playing cricket." },
      { id: "c", text: "They are playing football." },
      { id: "d", text: "They am playing cricket." }
    ],
    answerId: "a",
    explanation: "The bat, ball and wickets show cricket, and 'they' takes are with an -ing verb. 'They are playing football.' tempts with correct grammar, but the picture shows cricket.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"Three children play a game together in a green field.\"><title>Children in a field</title><desc>Three children are outdoors together in a green field, playing a game with sports equipment.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#cdeac0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"0\" width=\"400\" height=\"90\" rx=\"0\" fill=\"#cfe9ff\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"330\" y1=\"150\" x2=\"330\" y2=\"215\" stroke=\"#f1e3c8\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"340\" y1=\"150\" x2=\"340\" y2=\"215\" stroke=\"#f1e3c8\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"350\" y1=\"150\" x2=\"350\" y2=\"215\" stroke=\"#f1e3c8\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"328\" y1=\"150\" x2=\"352\" y2=\"150\" stroke=\"#f1e3c8\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"281.7\" y1=\"173.8\" x2=\"280.1\" y2=\"220\" stroke=\"#ffffff\" stroke-width=\"7.7\" stroke-linecap=\"round\"/><line x1=\"298.2\" y1=\"173.8\" x2=\"299.9\" y2=\"220\" stroke=\"#ffffff\" stroke-width=\"7.7\" stroke-linecap=\"round\"/><line x1=\"273.5\" y1=\"141.9\" x2=\"264.7\" y2=\"174.9\" stroke=\"#c68642\" stroke-width=\"6.6\" stroke-linecap=\"round\"/><line x1=\"306.5\" y1=\"141.9\" x2=\"328.5\" y2=\"166.1\" stroke=\"#c68642\" stroke-width=\"6.6\" stroke-linecap=\"round\"/><rect x=\"273.5\" y=\"136.4\" width=\"33.0\" height=\"37.4\" rx=\"4.4\" fill=\"#ffffff\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"123.2\" r=\"13.2\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M276.8,121.8 a13.2,13.2 0 0 1 26.4,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"286.3\" cy=\"124.1\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"293.6\" cy=\"124.1\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M286.3,128.3 q3.6,3.1 7.3,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M318,185 L340,230\" fill=\"none\" stroke=\"#a0522d\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><line x1=\"72.1\" y1=\"170.9\" x2=\"70.5\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"7.3\" stroke-linecap=\"round\"/><line x1=\"87.8\" y1=\"170.9\" x2=\"89.4\" y2=\"215\" stroke=\"#4d4d4d\" stroke-width=\"7.3\" stroke-linecap=\"round\"/><line x1=\"64.2\" y1=\"140.4\" x2=\"51.6\" y2=\"111.0\" stroke=\"#c68642\" stroke-width=\"6.3\" stroke-linecap=\"round\"/><line x1=\"95.7\" y1=\"140.4\" x2=\"108.3\" y2=\"111.0\" stroke=\"#c68642\" stroke-width=\"6.3\" stroke-linecap=\"round\"/><polygon points=\"65.8,135.2 94.1,135.2 103.6,183.5 56.3,183.5\" fill=\"#e63946\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"65.8\" y=\"120.0\" width=\"6.3\" height=\"20.1\" rx=\"3.1\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"87.8\" y=\"120.0\" width=\"6.3\" height=\"20.1\" rx=\"3.1\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"122.6\" r=\"12.6\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M67.4,121.3 a12.6,12.6 0 0 1 25.2,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"76.4\" cy=\"123.4\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"83.5\" cy=\"123.4\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M76.4,127.5 q3.5,3.0 7.0,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"120\" r=\"7\" fill=\"#c1121f\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"183.6\" y1=\"164.3\" x2=\"182.3\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"5.9\" stroke-linecap=\"round\"/><line x1=\"196.3\" y1=\"164.3\" x2=\"197.6\" y2=\"200\" stroke=\"#4d4d4d\" stroke-width=\"5.9\" stroke-linecap=\"round\"/><line x1=\"177.2\" y1=\"139.6\" x2=\"170.4\" y2=\"165.1\" stroke=\"#c68642\" stroke-width=\"5.1\" stroke-linecap=\"round\"/><line x1=\"202.7\" y1=\"139.6\" x2=\"209.5\" y2=\"165.1\" stroke=\"#c68642\" stroke-width=\"5.1\" stroke-linecap=\"round\"/><rect x=\"177.2\" y=\"135.4\" width=\"25.5\" height=\"28.9\" rx=\"3.4\" fill=\"#1e6fd9\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"190\" cy=\"125.2\" r=\"10.2\" fill=\"#c68642\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M179.8,124.1 a10.2,10.2 0 0 1 20.4,0 z\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"187.1\" cy=\"125.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"192.8\" cy=\"125.9\" r=\"1.5\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M187.1,129.1 q2.8,2.4 5.7,0\" fill=\"none\" stroke=\"#2d2d2d\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "alt": "Three children play a game together in a green field."}
  },
  {
    id: "g4-eng-ch02-b-q18",
    prompt: "Choose the correct verb.\n\"The moon ___ around the Earth.\"",
    options: [
      { id: "a", text: "move" },
      { id: "b", text: "moving" },
      { id: "c", text: "moved" },
      { id: "d", text: "moves" }
    ],
    answerId: "d",
    explanation: "This is a fact that is always true, so we use the simple present. 'The moon' is one thing, so the verb takes -s: moves. 'move' is for plural subjects.",
    hints: ["The moon going around the Earth is always true.", "For one thing in a general fact, the verb needs an -s ending."]
  },
  {
    id: "g4-eng-ch02-b-q19",
    prompt: "Fill in the blank.\n\"I ___ ill last week.\"",
    options: [
      { id: "a", text: "were" },
      { id: "b", text: "was" },
      { id: "c", text: "am" },
      { id: "d", text: "are" }
    ],
    answerId: "b",
    explanation: "\"Last week\" means the past. With \"I,\" use \"was.\" Use \"were\" with we, you and they.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q20",
    prompt: "Fill in the blank.\n\"They ___ a big garden.\"",
    options: [
      { id: "a", text: "has" },
      { id: "b", text: "is" },
      { id: "c", text: "have" },
      { id: "d", text: "am" }
    ],
    answerId: "c",
    explanation: "With \"they,\" use \"have.\" 'has' tempts because it is the form for one person, but they means more than one.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q21",
    prompt: "Fill in the blank.\n\"___ sun is very hot today.\"",
    options: [
      { id: "a", text: "A" },
      { id: "b", text: "An" },
      { id: "c", text: "The" },
      { id: "d", text: "Some" }
    ],
    answerId: "c",
    explanation: "There is only one sun, so we use 'the'. 'A' tempts because there is one sun, but 'a' means any one of many.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g4-eng-ch02-b-q22",
    prompt: "Look at the calendar. Riya circled her birthday. Fill in the blank.\n\"My birthday is ___.\"",
    options: [
      { id: "a", text: "in July" },
      { id: "b", text: "on July" },
      { id: "c", text: "at July" },
      { id: "d", text: "in June" }
    ],
    answerId: "a",
    explanation: "The calendar shows July, and months take 'in'. 'on July' tempts because we say on a date, but a whole month takes 'in'.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A one-month wall calendar with one date circled.\"><title>A calendar page with one date circled</title><desc>A one-month wall calendar with the month name at the top and one date circled in yellow.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"60\" y=\"10\" width=\"280\" height=\"240\" rx=\"10\" fill=\"#ffffff\" stroke=\"#264653\" stroke-width=\"3\"/><rect x=\"60\" y=\"10\" width=\"280\" height=\"40\" rx=\"10\" fill=\"#2a9d8f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"60\" y=\"35\" width=\"280\" height=\"15\" rx=\"0\" fill=\"#2a9d8f\" stroke=\"none\" stroke-width=\"2\"/><text x=\"200\" y=\"40\" font-family=\"sans-serif\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#ffffff\">JULY</text><text x=\"85\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">S</text><text x=\"123\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">M</text><text x=\"161\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">T</text><text x=\"199\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">W</text><text x=\"237\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">T</text><text x=\"275\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">F</text><text x=\"313\" y=\"70\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#2a9d8f\">S</text><text x=\"199\" y=\"96\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">1</text><text x=\"237\" y=\"96\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">2</text><text x=\"275\" y=\"96\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">3</text><text x=\"313\" y=\"96\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">4</text><text x=\"85\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">5</text><text x=\"123\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">6</text><text x=\"161\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">7</text><text x=\"199\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">8</text><text x=\"237\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">9</text><text x=\"275\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">10</text><text x=\"313\" y=\"126\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">11</text><text x=\"85\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">12</text><text x=\"123\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">13</text><circle cx=\"161\" cy=\"151\" r=\"14\" fill=\"#ffd166\" stroke=\"#e76f51\" stroke-width=\"2\"/><text x=\"161\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">14</text><text x=\"199\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">15</text><text x=\"237\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">16</text><text x=\"275\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">17</text><text x=\"313\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">18</text><text x=\"85\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">19</text><text x=\"123\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">20</text><text x=\"161\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">21</text><text x=\"199\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">22</text><text x=\"237\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">23</text><text x=\"275\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">24</text><text x=\"313\" y=\"186\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">25</text><text x=\"85\" y=\"216\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">26</text><text x=\"123\" y=\"216\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">27</text><text x=\"161\" y=\"216\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">28</text><text x=\"199\" y=\"216\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">29</text><text x=\"237\" y=\"216\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">30</text><text x=\"275\" y=\"216\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"normal\" fill=\"#2d2d2d\">31</text><circle cx=\"355\" cy=\"60\" r=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"250\" y=\"226\" width=\"82\" height=\"0\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"2\"/></svg>", "alt": "A one-month wall calendar with one date circled."}
  },
  {
    id: "g4-eng-ch02-b-q23",
    prompt: "Look at the picture. Fill in the blank.\n\"The cat is hiding ___ the bed.\"",
    options: [
      { id: "a", text: "on" },
      { id: "b", text: "beside" },
      { id: "c", text: "behind" },
      { id: "d", text: "under" }
    ],
    answerId: "d",
    explanation: "The cat is on the floor, below the bed and between its legs, so it is under. 'behind' tempts because the bed hides the cat, but it is below.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."],
    figure: {"type": "svg", "markup": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\" width=\"400\" height=\"260\" role=\"img\" aria-label=\"A bedroom with a bed on four legs and an orange cat hiding near it.\"><title>A cat and a bed</title><desc>A bedroom with a bed on four legs and an orange cat hiding somewhere near the bed.</desc><rect x=\"0\" y=\"0\" width=\"400\" height=\"260\" rx=\"0\" fill=\"#fffaf0\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"0\" y=\"215\" width=\"400\" height=\"45\" rx=\"0\" fill=\"#e0e1dd\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"70\" y=\"120\" width=\"260\" height=\"40\" rx=\"8\" fill=\"#a2d2ff\" stroke=\"#457b9d\" stroke-width=\"2\"/><rect x=\"60\" y=\"155\" width=\"280\" height=\"14\" rx=\"3\" fill=\"#8d6e63\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"64\" y=\"90\" width=\"16\" height=\"130\" rx=\"3\" fill=\"#6d4c41\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"320\" y=\"110\" width=\"16\" height=\"110\" rx=\"3\" fill=\"#6d4c41\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"80\" y=\"108\" width=\"60\" height=\"18\" rx=\"8\" fill=\"#ffffff\" stroke=\"#bbb\" stroke-width=\"1\"/><ellipse cx=\"190\" cy=\"200\" rx=\"26.4\" ry=\"16.8\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1.5\"/><circle cx=\"216.4\" cy=\"185.6\" r=\"12.0\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1.5\"/><polygon points=\"208.0,178.4 211.6,166.4 217.6,176.0\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1\"/><polygon points=\"217.6,176.0 223.6,166.4 226.0,179.6\" fill=\"#f4a261\" stroke=\"#6d4c41\" stroke-width=\"1\"/><circle cx=\"212.8\" cy=\"184.4\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><circle cx=\"221.2\" cy=\"184.4\" r=\"1.6\" fill=\"#222\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M163.6,200 q-14,-4 -12,-20\" fill=\"none\" stroke=\"#6d4c41\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "alt": "A bedroom with a bed on four legs and an orange cat hiding near it."}
  },
  {
    id: "g4-eng-ch02-b-q24",
    prompt: "Which sentence about the boys is correct?",
    options: [
      { id: "a", text: "The boys is playing." },
      { id: "b", text: "The boys are playing." },
      { id: "c", text: "The boy are playing." },
      { id: "d", text: "The boys am playing." }
    ],
    answerId: "b",
    explanation: "Boys means more than one, so use are. 'The boys is playing.' tempts because boys sounds like one group, but more than one boy needs are.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83d\udee0\ufe0f",
    title: "Welcome, word worker!",
    body: ["Every word has a job.", "Let's meet the team and build sentences together.", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Hello, word worker! Welcome to the Word Workshop, where we build sentences together. Every word has a job.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Meet the word team",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card: nouns, pronouns, adjectives, verbs and articles.",
    cards: [
      { label: "Nouns", reveal: "Naming words: Ravi, school, mango, Delhi", emoji: "\ud83d\udcdb" },
      { label: "Pronouns", reveal: "Take a noun's place: he, she, it, we, they", emoji: "\ud83d\udd01" },
      { label: "Adjectives", reveal: "Describing words: a big tiger, a sweet mango", emoji: "\ud83c\udfa8" },
      { label: "Verbs", reveal: "Doing words that tell when: eat, ate, am eating", emoji: "\ud83c\udfc3" },
      { label: "A, an, the", reveal: "Use \u201can\u201d before a vowel sound: an apple, an owl", emoji: "\ud83d\udd24" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Spot the jobs",
    visual: "sentence",
    speak: "Priya is eating an orange under the tree. Priya is a noun. Is eating is a verb happening right now. An orange, because orange begins with a vowel sound. Under tells us where.",
    steps: ["\u201cPriya is eating an orange under the tree.\u201d", "Priya \u2192 noun (a name)", "is eating \u2192 verb, happening right now", "an orange \u2192 vowel sound \u00b7 under \u2192 tells where"],
    punchline: "Ask: what job is this word doing?",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "Choose the right word: \u201cI saw ___ owl in the tree.\u201d",
    options: [
      { id: "a", text: "a" },
      { id: "b", text: "an" },
      { id: "c", text: "the two" },
      { id: "d", text: "some" }
    ],
    answerId: "b",
    why: "Owl begins with a vowel sound, so we use \u201can.\u201d",
    visual: "sentence",
    speak: "Choose the right word: \u201cI saw ___ owl in the tree.\u201d",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Word worker pro!",
    bullets: ["Nouns name, verbs do", "Adjectives describe; pronouns replace", "Say it aloud \u2014 the right answer sounds right", "Set A and Set B ready \u2014 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Word worker pro! You are ready for the practice sets.",
  },
];

export const g4EnglishGrammar: ChapterDef = {
  id: "word-workshop",
  title: "Word Workshop",
  emoji: "\ud83d\udee0\ufe0f",
  blurb: "Nouns, pronouns, adjectives & verbs",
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

export const g4EnglishGrammarQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
