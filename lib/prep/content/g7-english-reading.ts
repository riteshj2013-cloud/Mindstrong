import type { ChapterDef, PrepQuestion } from "../types";

/** Reading Smart - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g7-eng-reading-a-q01",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhat is the main setting of the passage?",
    options: [
      { id: "a", text: "A community garden behind a library" },
      { id: "b", text: "A rooftop caf\u00e9" },
      { id: "c", text: "A busy highway" },
      { id: "d", text: "A school classroom" }
    ],
    answerId: "a",
    explanation: "Ananya goes to the community garden behind the library. 'A school classroom' tempts because Ananya is a student, but the passage takes place in the garden.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q02",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhat does Mr. Fernandes mean by \u201cYou cannot hurry a root\u201d?",
    options: [
      { id: "a", text: "Roots should be pulled quickly" },
      { id: "b", text: "Growth takes time and cannot be rushed" },
      { id: "c", text: "Gardens need no water" },
      { id: "d", text: "Bicycles damage plants" }
    ],
    answerId: "b",
    explanation: "He is teaching patience: plants grow at their own pace. 'Roots should be pulled quickly' tempts because hurry and root are both mentioned, but he warns against rushing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q03",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhich detail best supports that Ananya cares about green spaces?",
    options: [
      { id: "a", text: "She drinks chai" },
      { id: "b", text: "Sparrows hop" },
      { id: "c", text: "She leaves feeling the city still has green worth protecting" },
      { id: "d", text: "It rained at night" }
    ],
    answerId: "c",
    explanation: "Her closing feeling, that the city still has green worth protecting, shows she values green spaces. 'Sparrows hop' tempts because it is a green detail, but it says nothing about Ananya's feelings.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q04",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nThe word \u201cneat\u201d in \u201cneat rows\u201d most nearly means\u2026",
    options: [
      { id: "a", text: "Messy" },
      { id: "b", text: "Hidden" },
      { id: "c", text: "Expensive" },
      { id: "d", text: "Orderly" }
    ],
    answerId: "d",
    explanation: "Neat rows are tidy and carefully arranged. 'Hidden' tempts if you picture seedlings tucked into soil, but neat describes order, not concealment.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q05",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhy do Ananya and Mr. Fernandes share chai?",
    options: [
      { id: "a", text: "They take a break together after working" },
      { id: "b", text: "They are lost" },
      { id: "c", text: "The library closed" },
      { id: "d", text: "It begins to snow" }
    ],
    answerId: "a",
    explanation: "After planting and watering, they share chai as the sun climbs, a break together. 'The library closed' tempts because the garden is behind a library, but nothing says it closed.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q06",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhat is the central problem described?",
    options: [
      { id: "a", text: "Too many bridges" },
      { id: "b", text: "Light aimed upward wastes energy and harms wildlife" },
      { id: "c", text: "Lack of chai shops" },
      { id: "d", text: "Missing libraries" }
    ],
    answerId: "b",
    explanation: "The volunteers tackle light aimed upward, which wastes energy and harms wildlife. 'Too many bridges' tempts because it sounds like a city problem, but the passage never mentions bridges.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q07",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhat simple fix do volunteers suggest?",
    options: [
      { id: "a", text: "Switch off streetlights for the whole night" },
      { id: "b", text: "Ban bicycles" },
      { id: "c", text: "Aim outdoor lamps at the pavement, not the sky" },
      { id: "d", text: "Plant only spinach" }
    ],
    answerId: "c",
    explanation: "Volunteers suggest aiming outdoor lamps at the pavement, not the sky. 'Switch off streetlights for the whole night' tempts because darkness is the goal, but the fix keeps lamps on and points them down.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q08",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhich result followed the changes?",
    options: [
      { id: "a", text: "Birds disappeared" },
      { id: "b", text: "Shops closed" },
      { id: "c", text: "Rain stopped" },
      { id: "d", text: "Residents saw more stars from rooftops" }
    ],
    answerId: "d",
    explanation: "Residents saw more stars once lights were adjusted. 'Birds disappeared' tempts because birds are mentioned, but the changes help birds rather than drive them away.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q09",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\n\u201cWashed out\u201d in this passage suggests the sky looked\u2026",
    options: [
      { id: "a", text: "Faded and pale because of excess light" },
      { id: "b", text: "Cleaned with soap" },
      { id: "c", text: "Covered in paint" },
      { id: "d", text: "Full of storms" }
    ],
    answerId: "a",
    explanation: "Bright city light made the night sky look faded and pale. 'Cleaned with soap' tempts if washed is read literally, but the sky was not cleaned; its colour was drowned out.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q10",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nThe author\u2019s tone is best described as\u2026",
    options: [
      { id: "a", text: "Angry and hopeless" },
      { id: "b", text: "Hopeful and practical" },
      { id: "c", text: "Comic only" },
      { id: "d", text: "Indifferent" }
    ],
    answerId: "b",
    explanation: "The piece names a problem but stresses simple, workable fixes, so it is hopeful and practical. 'Angry and hopeless' tempts because harm to wildlife is described, but the fixes give hope.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q11",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhy do fishermen prefer the ferry?",
    options: [
      { id: "a", text: "It is made of gold" },
      { id: "b", text: "It is faster than the bridge" },
      { id: "c", text: "It leaves them closer to their nets" },
      { id: "d", text: "It has no captain" }
    ],
    answerId: "c",
    explanation: "The passage states the ferry leaves fishermen closer to their nets. 'It is faster than the bridge' tempts because speed is discussed, but the bridge is the faster crossing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q12",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhy do school children prefer the bridge?",
    options: [
      { id: "a", text: "It tells stories" },
      { id: "b", text: "It polishes railings" },
      { id: "c", text: "It catches fish" },
      { id: "d", text: "It is faster" }
    ],
    answerId: "d",
    explanation: "Children prefer the bridge because it is faster. 'It tells stories' tempts because stories are in the passage, but Captain Leela tells them on the ferry.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q13",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nCaptain Leela\u2019s attitude toward the two groups is\u2026",
    options: [
      { id: "a", text: "Calm and accepting" },
      { id: "b", text: "Angry at fishermen" },
      { id: "c", text: "Dismissive of children" },
      { id: "d", text: "Confused" }
    ],
    answerId: "a",
    explanation: "She never argues; she keeps the timetable and tells stories, so she is calm and accepting. 'Dismissive of children' tempts because children choose the bridge, but she does not mind.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q14",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\n\u201cA ferry is a conversation with water\u201d is an example of\u2026",
    options: [
      { id: "a", text: "Literal measurement" },
      { id: "b", text: "Metaphor" },
      { id: "c", text: "A timetable" },
      { id: "d", text: "A weather report" }
    ],
    answerId: "b",
    explanation: "A ferry is not literally a conversation, so the line is a metaphor. 'Literal measurement' tempts because a ferry is a real object, but the sentence describes it figuratively.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q15",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhat does the contrast between bridge and ferry mainly highlight?",
    options: [
      { id: "a", text: "That ferries are faster than bridges" },
      { id: "b", text: "That ferries are unsafe" },
      { id: "c", text: "Speed versus a slower, relational journey" },
      { id: "d", text: "That children dislike water" }
    ],
    answerId: "c",
    explanation: "The bridge stands for speed and the ferry for a slower, relational journey. 'That ferries are faster than bridges' tempts because the ferry is praised, but children choose the bridge because it is faster.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q16",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhich inference is best supported?",
    options: [
      { id: "a", text: "Ananya hates cities" },
      { id: "b", text: "Mr. Fernandes dislikes plants" },
      { id: "c", text: "The library banned gardens" },
      { id: "d", text: "Ananya values both work and quiet appreciation of nature" }
    ],
    answerId: "d",
    explanation: "She works carefully and leaves with a quiet, protective feeling. 'Ananya hates cities' tempts because she loves the garden, but she finds green worth protecting in the city.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q17",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWho is mapping the brightest blocks?",
    options: [
      { id: "a", text: "Volunteers" },
      { id: "b", text: "Migrating birds" },
      { id: "c", text: "Shopkeepers" },
      { id: "d", text: "Ferry captains" }
    ],
    answerId: "a",
    explanation: "Volunteers map the brightest blocks and then ask shops to adjust their lamps. 'Shopkeepers' tempts because they are asked to change their lamps, but the volunteers do the mapping.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q18",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhat does Captain Leela keep doing regardless of preferences?",
    options: [
      { id: "a", text: "Building a new bridge" },
      { id: "b", text: "Keeping the timetable and caring for the ferry" },
      { id: "c", text: "Closing the river" },
      { id: "d", text: "Arguing daily" }
    ],
    answerId: "b",
    explanation: "She keeps the timetable, polishes railings and tells stories. 'Arguing daily' tempts because the groups disagree, but the passage says she never argues.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q19",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nThe sparrows mainly add\u2026",
    options: [
      { id: "a", text: "A warning about danger" },
      { id: "b", text: "A reason to leave" },
      { id: "c", text: "A lively natural detail to the scene" },
      { id: "d", text: "A maths problem" }
    ],
    answerId: "c",
    explanation: "Sparrows hopping among bean poles add a lively natural detail. 'A warning about danger' tempts because birds can signal danger, but nothing threatens the garden.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q20",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhich cause\u2013effect pair is accurate?",
    options: [
      { id: "a", text: "More stars \u2192 more light pollution" },
      { id: "b", text: "Birds confuse lamps \u2192 more chai" },
      { id: "c", text: "Mapping blocks \u2192 fewer bridges" },
      { id: "d", text: "Shielded lamps \u2192 more visible stars" }
    ],
    answerId: "d",
    explanation: "Shielded lamps reduce upward glare, so more stars become visible. 'More stars → more light pollution' tempts because both are linked, but it reverses the real cause and effect.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q21",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nThe new bridge stands\u2026",
    options: [
      { id: "a", text: "Nearby, as an alternative crossing" },
      { id: "b", text: "On the ferry deck" },
      { id: "c", text: "Inside the library" },
      { id: "d", text: "Under the garden" }
    ],
    answerId: "a",
    explanation: "A new bridge stood nearby while the ferry still crossed at dawn. 'On the ferry deck' tempts because both are crossings, but a bridge cannot stand on a boat.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q22",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhat did Ananya plant?",
    options: [
      { id: "a", text: "Spinach" },
      { id: "b", text: "Tomato seedlings" },
      { id: "c", text: "Bean poles made of steel" },
      { id: "d", text: "Sparrows" }
    ],
    answerId: "b",
    explanation: "She planted tomato seedlings in neat rows. 'Spinach' tempts because spinach grows in the garden, but Mr. Fernandes waters it; Ananya plants tomatoes.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q23",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nThe phrase \u201creopen a window to the night\u201d suggests\u2026",
    options: [
      { id: "a", text: "Building glass windows" },
      { id: "b", text: "Closing shops" },
      { id: "c", text: "Restoring access to a dark, starry sky" },
      { id: "d", text: "Stopping rain" }
    ],
    answerId: "c",
    explanation: "It figuratively means people can see the starry night sky again. 'Building glass windows' tempts if read literally, but no windows are built.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-a-q24",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhich theme fits best?",
    options: [
      { id: "a", text: "Old ways are better than new ones" },
      { id: "b", text: "Stories are useless" },
      { id: "c", text: "Bridges erase rivers" },
      { id: "d", text: "Different journeys can serve different needs" }
    ],
    answerId: "d",
    explanation: "Fishermen and children choose differently, and both needs are met. 'Old ways are better than new ones' tempts because the old ferry still runs, but the children rightly use the new bridge.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g7-eng-reading-b-q01",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhich word best describes the mood at the end?",
    options: [
      { id: "a", text: "Quietly hopeful" },
      { id: "b", text: "Terrified" },
      { id: "c", text: "Furious" },
      { id: "d", text: "Bored" }
    ],
    answerId: "a",
    explanation: "Muddy shoes and a quiet, protective feeling create a calm, hopeful mood. 'Bored' tempts because the scene is quiet, but quiet here is peaceful, not dull.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q02",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nMr. Fernandes\u2019s role in the garden is mainly to\u2026",
    options: [
      { id: "a", text: "Sell bicycles" },
      { id: "b", text: "Water the spinach and share wisdom" },
      { id: "c", text: "Close the library" },
      { id: "d", text: "Chase sparrows" }
    ],
    answerId: "b",
    explanation: "He waters the spinach and remarks on patience. 'Chase sparrows' tempts because sparrows are in the garden, but he leaves them hopping freely.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q03",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhat makes the soil \u201cdark and soft\u201d?",
    options: [
      { id: "a", text: "Chai spills" },
      { id: "b", text: "Steel flasks" },
      { id: "c", text: "The night\u2019s rain" },
      { id: "d", text: "Bean poles" }
    ],
    answerId: "c",
    explanation: "The soil was dark and soft after the night’s rain. 'Bean poles' tempts because they stand in the soil, but they do not soften it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q04",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nLight pollution wastes electricity when lamps\u2026",
    options: [
      { id: "a", text: "Are shielded toward the ground" },
      { id: "b", text: "Are turned off" },
      { id: "c", text: "Use timers correctly" },
      { id: "d", text: "Shine upward uselessly" }
    ],
    answerId: "d",
    explanation: "Upward-shining lamps waste electricity on the sky. 'Are shielded toward the ground' tempts because it mentions lamps, but shielding is the fix, not the waste.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q05",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nMigrating birds are harmed because they\u2026",
    options: [
      { id: "a", text: "Become confused by upward light" },
      { id: "b", text: "Prefer chai" },
      { id: "c", text: "Are blinded by the bright light" },
      { id: "d", text: "Eat steel" }
    ],
    answerId: "a",
    explanation: "The passage says upward light confuses migrating birds. 'Are blinded by the bright light' tempts because the light is strong, but the passage describes confusion, not blindness.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q06",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nThe passage suggests change is possible because\u2026",
    options: [
      { id: "a", text: "Stars cannot return" },
      { id: "b", text: "Fixes are often simple and local" },
      { id: "c", text: "Cities must switch off every light" },
      { id: "d", text: "Mapping is impossible" }
    ],
    answerId: "b",
    explanation: "Simple lamp adjustments across a neighbourhood made a difference within weeks. 'Cities must switch off every light' tempts because darkness helps the stars, but the passage asks only for small changes.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q07",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\n\u201cA bridge is a line\u201d most nearly suggests the bridge is\u2026",
    options: [
      { id: "a", text: "A talking captain" },
      { id: "b", text: "A fishing net" },
      { id: "c", text: "A direct, efficient path" },
      { id: "d", text: "A muddy garden" }
    ],
    answerId: "c",
    explanation: "Set against the ferry’s “conversation”, a line suggests a direct, efficient path. 'A fishing net' tempts because nets are made of lines, but the image is about straightness.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q08",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhen does the ferry cross?",
    options: [
      { id: "a", text: "Only at midnight" },
      { id: "b", text: "Never" },
      { id: "c", text: "After the library closes" },
      { id: "d", text: "At dawn" }
    ],
    answerId: "d",
    explanation: "The first sentence says the ferry crossed the river at dawn. 'Only at midnight' tempts because it also names a time of day, but the passage gives dawn.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q09",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhich detail shows Captain Leela\u2019s care for the boat?",
    options: [
      { id: "a", text: "She polished the railings" },
      { id: "b", text: "She closed the bridge" },
      { id: "c", text: "She banned children" },
      { id: "d", text: "She removed the timetable" }
    ],
    answerId: "a",
    explanation: "Polishing the railings shows steady care for the boat. 'She removed the timetable' tempts because the timetable is mentioned, but she keeps it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q10",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nAnanya arrives by\u2026",
    options: [
      { id: "a", text: "Ferry" },
      { id: "b", text: "Bicycle" },
      { id: "c", text: "Bridge only" },
      { id: "d", text: "Submarine" }
    ],
    answerId: "b",
    explanation: "She wheeled her bicycle to the garden. 'Ferry' tempts because it is also a way to travel, but wheeled shows she pushed a bicycle.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q11",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhich audience is the passage most trying to persuade?",
    options: [
      { id: "a", text: "Only deep-sea divers" },
      { id: "b", text: "People without electricity" },
      { id: "c", text: "City residents and shop owners who can adjust lights" },
      { id: "d", text: "Ferry passengers only" }
    ],
    answerId: "c",
    explanation: "It asks shops to tilt lamps and notes neighbourhood habits. 'People without electricity' tempts because energy is discussed, but they have no lamps to adjust.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q12",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nWhich statement is an opinion expressed in the passage?",
    options: [
      { id: "a", text: "Ananya planted tomatoes" },
      { id: "b", text: "It rained at night" },
      { id: "c", text: "They shared chai" },
      { id: "d", text: "Plants teach patience" }
    ],
    answerId: "d",
    explanation: "\"Plants teach patience\" is a judgment, not a checkable fact. 'It rained at night' tempts because it is said in passing, but it is a fact the scene confirms.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q13",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\n\u201cMultiplied across a neighbourhood\u201d means\u2026",
    options: [
      { id: "a", text: "Many people repeating small good habits" },
      { id: "b", text: "Doing maths homework" },
      { id: "c", text: "Building more towers" },
      { id: "d", text: "Turning lights brighter" }
    ],
    answerId: "a",
    explanation: "Many people repeating small good habits add up to a large effect. 'Doing maths homework' tempts because multiplied is a maths word, but here it is figurative.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q14",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhat remains true despite the new bridge?",
    options: [
      { id: "a", text: "Fishermen hate nets" },
      { id: "b", text: "The ferry still runs at dawn" },
      { id: "c", text: "Children fear bridges" },
      { id: "d", text: "The river disappeared" }
    ],
    answerId: "b",
    explanation: "Though a bridge stood nearby, the ferry still crossed at dawn. 'Children fear bridges' tempts because children appear, but they prefer the bridge.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q15",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nThe steel flask mainly shows\u2026",
    options: [
      { id: "a", text: "That metal grows tomatoes" },
      { id: "b", text: "A safety warning" },
      { id: "c", text: "A realistic detail of their shared break" },
      { id: "d", text: "A bus ticket" }
    ],
    answerId: "c",
    explanation: "Sharing chai from a steel flask is a realistic detail of their break. 'A safety warning' tempts because steel sounds sturdy, but the flask warns of nothing.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q16",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhich title best fits the passage?",
    options: [
      { id: "a", text: "How to Build a Bridge" },
      { id: "b", text: "Tomato Tips" },
      { id: "c", text: "Ferry Timetables" },
      { id: "d", text: "Reclaiming the Night Sky" }
    ],
    answerId: "d",
    explanation: "The passage is about cutting light pollution so stars can be seen again. 'How to Build a Bridge' tempts because the passage gives a how-to fix, but the fix is for lamps, not bridges.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q17",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nThe captain\u2019s stories are about\u2026",
    options: [
      { id: "a", text: "The river\u2019s moods" },
      { id: "b", text: "Library rules" },
      { id: "c", text: "Tomato prices" },
      { id: "d", text: "The fishermen's nets" }
    ],
    answerId: "a",
    explanation: "She told stories about the river’s moods. 'The fishermen's nets' tempts because fishermen ride her ferry to reach their nets, but her stories are about the river.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q18",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nSequence: which happens last?",
    options: [
      { id: "a", text: "Night rain" },
      { id: "b", text: "Ananya leaves with muddy shoes" },
      { id: "c", text: "Planting seedlings" },
      { id: "d", text: "Sharing chai" }
    ],
    answerId: "b",
    explanation: "Leaving with muddy shoes closes the scene. 'Sharing chai' tempts because it comes late, but she leaves after the chai.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q19",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nWhich evidence shows the problem can reverse quickly?",
    options: [
      { id: "a", text: "Birds never migrate" },
      { id: "b", text: "Lamps cannot tilt" },
      { id: "c", text: "Residents saw more stars within weeks" },
      { id: "d", text: "Mapping takes centuries" }
    ],
    answerId: "c",
    explanation: "Residents saw more stars within weeks of the adjustments. 'Mapping takes centuries' tempts because mapping is part of the work, but the passage shows quick results, not slow ones.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q20",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nThe author\u2019s purpose is mainly to\u2026",
    options: [
      { id: "a", text: "Teach multiplication" },
      { id: "b", text: "Ban ferries" },
      { id: "c", text: "Sell bridges" },
      { id: "d", text: "Show how different crossings serve different human needs" }
    ],
    answerId: "d",
    explanation: "The piece contrasts bridge and ferry without calling either worthless. 'Ban ferries' tempts because the new bridge is faster, but the passage shows the ferry still serving fishermen.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q21",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\n\u201cPockets of green\u201d refers to\u2026",
    options: [
      { id: "a", text: "Small remaining natural spaces in the city" },
      { id: "b", text: "Money in a wallet" },
      { id: "c", text: "Paint colours only" },
      { id: "d", text: "Library books" }
    ],
    answerId: "a",
    explanation: "\"Pockets of green\" are the small natural spaces left in the city. 'Money in a wallet' tempts because pockets hold money and money can be called green, but here the phrase means gardens.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q22",
    prompt: "Light pollution is not only an astronomer\u2019s problem. Streetlights that shine upward waste electricity and confuse migrating birds. In several Indian cities, volunteers have begun mapping the brightest blocks and asking shops to tilt or shield outdoor lamps. The change is often simple: aim light at the pavement, not the sky. Within weeks, residents reported seeing more stars from rooftops that once looked washed out. Small habits, multiplied across a neighbourhood, can reopen a window to the night.\n\nAsking shops to shield lamps is an example of\u2026",
    options: [
      { id: "a", text: "Ignoring the problem" },
      { id: "b", text: "Community action" },
      { id: "c", text: "Increasing glare" },
      { id: "d", text: "Closing the night sky" }
    ],
    answerId: "b",
    explanation: "Volunteers working with local shops is community action. 'Increasing glare' tempts because the action is about lamps, but shielding them points light down and cuts glare.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q23",
    prompt: "The old ferry still crossed the river at dawn, though a new bridge stood nearby. Fishermen preferred the ferry because it left them closer to their nets. School children preferred the bridge because it was faster. Captain Leela never argued with either group. She simply kept the timetable, polished the railings, and told stories about the river\u2019s moods. \u201cA bridge is a line,\u201d she liked to say. \u201cA ferry is a conversation with water.\u201d\n\nWhich contrast is central?",
    options: [
      { id: "a", text: "Tomato vs spinach" },
      { id: "b", text: "Stars vs sparrows" },
      { id: "c", text: "Ferry vs bridge" },
      { id: "d", text: "Rain vs chai" }
    ],
    answerId: "c",
    explanation: "The passage keeps comparing the ferry with the bridge. 'Stars vs sparrows' tempts because it is also a pair of things, but the passage compares two ways to cross the river.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g7-eng-reading-b-q24",
    prompt: "Every Saturday morning, Ananya wheeled her bicycle to the community garden behind the library. The soil there was dark and soft after the night\u2019s rain. She planted tomato seedlings in neat rows while her neighbour, Mr. Fernandes, watered the spinach beds. \u201cPlants teach patience,\u201d he said. \u201cYou cannot hurry a root.\u201d When the sun climbed higher, they shared chai from a steel flask and watched sparrows hop between the bean poles. Ananya left with muddy shoes and a quiet feeling that the city still had pockets of green worth protecting.\n\nBest summary?",
    options: [
      { id: "a", text: "Ananya builds a bridge" },
      { id: "b", text: "Volunteers map streetlights" },
      { id: "c", text: "A captain polishes railings" },
      { id: "d", text: "Ananya and a neighbour tend a city garden and value patient green spaces" }
    ],
    answerId: "d",
    explanation: "The best summary covers the garden work and Ananya's feeling about green spaces. 'Ananya builds a bridge' tempts because it names Ananya, but she tends a garden, not a bridge.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83d\udd0e",
    title: "Reading Smart",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Answers hide in the passage. Hunt evidence before you choose.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Main idea", reveal: "What the whole text is about", emoji: "\ud83c\udfaf" },
      { label: "Evidence", reveal: "Quote or detail that supports an answer", emoji: "\ud83d\udcce" },
      { label: "Inference", reveal: "A conclusion the text supports", emoji: "\ud83e\udde0" },
      { label: "Tone", reveal: "The writer's attitude", emoji: "\ud83c\udfad" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "Best first step for a reading question?",
    options: [
        { id: "a", text: "Read the question, then scan for evidence" },
        { id: "b", text: "Guess without reading" },
        { id: "c", text: "Skip the passage" },
        { id: "d", text: "Pick the longest option" }
    ],
    answerId: "a",
    why: "Question first, then evidence from the text.",
    visual: "sentence",
    speak: "Best first step for a reading question?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Question \u2192 scan \u2192 evidence", "Don't invent extras", "Watch tone and theme", "Sets ready"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g7EnglishReading: ChapterDef = {
  id: "reading-smart",
  title: "Reading Smart",
  emoji: "\ud83d\udd0e",
  blurb: "Evidence, inference and main idea",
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

export const g7EnglishReadingQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
