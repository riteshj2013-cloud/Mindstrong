import type { ChapterDef, PrepQuestion } from "../types";

/** Reading Comprehension - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g6-eng-comp-a-q01",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nWhere do Kabir and Meera go every Sunday?",
    options: [
      { id: "a", text: "The neighbourhood library" },
      { id: "b", text: "The market" },
      { id: "c", text: "The mangrove forest" },
      { id: "d", text: "Mrs Rao’s house" }
    ],
    answerId: "a",
    explanation: "The first sentence says they visit the neighbourhood library every Sunday. 'Mrs Rao’s house' tempts because Mrs Rao appears in the passage, but she is the librarian they meet there.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q02",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nWhat kind of reading does Kabir prefer?",
    options: [
      { id: "a", text: "Folk tales" },
      { id: "b", text: "Science magazines" },
      { id: "c", text: "Comic books" },
      { id: "d", text: "Poetry only" }
    ],
    answerId: "b",
    explanation: "The passage says Kabir chooses science magazines. 'Folk tales' tempts because folk tales are mentioned, but that is Meera's kind of reading, not Kabir's.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q03",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nWho showed them the new shelf?",
    options: [
      { id: "a", text: "Meera" },
      { id: "b", text: "Kabir" },
      { id: "c", text: "Mrs Rao" },
      { id: "d", text: "An Indian author" }
    ],
    answerId: "c",
    explanation: "Mrs Rao, the librarian, showed them the new shelf. 'An Indian author' tempts because the shelf holds books by Indian authors, but authors did not show it.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q04",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nWhat was Meera’s borrowed story about?",
    options: [
      { id: "a", text: "Mangroves in storms" },
      { id: "b", text: "How to run a library" },
      { id: "c", text: "A coastal lighthouse" },
      { id: "d", text: "A girl who plants trees by a dry river" }
    ],
    answerId: "d",
    explanation: "Meera borrowed a story about a girl who plants trees along a dry river. 'Mangroves in storms' tempts because trees are involved, but that is Kabir's science article.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q05",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nAccording to Kabir’s article, mangroves —",
    options: [
      { id: "a", text: "protect the coast during storms" },
      { id: "b", text: "harm the coast" },
      { id: "c", text: "grow only in deserts" },
      { id: "d", text: "are folk tales" }
    ],
    answerId: "a",
    explanation: "The article said mangroves protect the coast during storms. 'harm the coast' tempts if you link storms with damage, but the mangroves are what stop the damage.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q06",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nHow soon must they return the books?",
    options: [
      { id: "a", text: "In two days" },
      { id: "b", text: "In ten days" },
      { id: "c", text: "In a month" },
      { id: "d", text: "Never" }
    ],
    answerId: "b",
    explanation: "They promised to return the books in ten days. 'In two days' tempts because the numbers sound alike when skimmed, but the passage says ten.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q07",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nFrom whom does Amma buy vegetables?",
    options: [
      { id: "a", text: "Mrs Rao" },
      { id: "b", text: "Kabir" },
      { id: "c", text: "Uncle Raju" },
      { id: "d", text: "Mr Das" }
    ],
    answerId: "c",
    explanation: "She buys from Uncle Raju’s stall. 'Mr Das' tempts because he appears in the next passage, but he is the science teacher, not a vendor.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q08",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nWhat quality of Uncle Raju is highlighted?",
    options: [
      { id: "a", text: "He rushes customers" },
      { id: "b", text: "He offers the lowest prices in the market" },
      { id: "c", text: "He ignores Amma" },
      { id: "d", text: "He weighs carefully and never rushes" }
    ],
    answerId: "d",
    explanation: "He weighs the tomatoes carefully and never rushes. 'He offers the lowest prices in the market' tempts because Amma calls him an honest trader, but prices are never compared.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q09",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nHow much coriander did Amma ask for?",
    options: [
      { id: "a", text: "A bunch" },
      { id: "b", text: "Two kilos" },
      { id: "c", text: "A bag of seeds" },
      { id: "d", text: "None" }
    ],
    answerId: "a",
    explanation: "She asked for a bunch of coriander. 'Two kilos' tempts because vegetables are weighed in kilos, but herbs like coriander come in bunches.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q10",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nWhere was the coriander from?",
    options: [
      { id: "a", text: "A factory" },
      { id: "b", text: "Uncle Raju’s brother’s farm" },
      { id: "c", text: "The library" },
      { id: "d", text: "The school club" }
    ],
    answerId: "b",
    explanation: "Uncle Raju said it was fresh from his brother’s farm. 'A factory' tempts because shops sell factory goods, but fresh coriander comes from a farm.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q11",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nHow much did Amma pay?",
    options: [
      { id: "a", text: "₹19" },
      { id: "b", text: "₹900" },
      { id: "c", text: "₹90" },
      { id: "d", text: "₹9" }
    ],
    answerId: "c",
    explanation: "Amma paid ₹90. '₹9' tempts because it uses the same digit, but the passage gives ninety rupees.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q12",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nWhat did Amma tell her son on the walk home?",
    options: [
      { id: "a", text: "Markets are boring" },
      { id: "b", text: "Never buy tomatoes" },
      { id: "c", text: "Coriander is expensive" },
      { id: "d", text: "Honest traders make shopping a pleasure" }
    ],
    answerId: "d",
    explanation: "She said honest traders make shopping a pleasure. 'Coriander is expensive' tempts because she paid money, but she praises the trader, not the price.",
    hints: ["Read the closing sentence of the passage, on the walk home.", "Find what Amma says about honest traders."]
  },
  {
    id: "g6-eng-comp-a-q13",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nWhen did the science club meet?",
    options: [
      { id: "a", text: "After lunch" },
      { id: "b", text: "Before breakfast" },
      { id: "c", text: "At midnight" },
      { id: "d", text: "After school" }
    ],
    answerId: "a",
    explanation: "The first sentence says the club met after lunch. 'After school' tempts because it also starts with after, but the passage says lunch, not school.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q14",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nWhat did Ananya say recycling paper does?",
    options: [
      { id: "a", text: "Wastes water" },
      { id: "b", text: "Saves trees" },
      { id: "c", text: "Blocks drains" },
      { id: "d", text: "Makes plastic" }
    ],
    answerId: "b",
    explanation: "Ananya said recycling paper saves trees. 'Blocks drains' tempts because drains are mentioned, but Rohan spoke about drains and plastic.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q15",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nAccording to Rohan, sorting plastic from kitchen waste —",
    options: [
      { id: "a", text: "grows mangroves" },
      { id: "b", text: "mends bat grips" },
      { id: "c", text: "keeps drains cleaner" },
      { id: "d", text: "buys tomatoes" }
    ],
    answerId: "c",
    explanation: "Rohan said sorting plastic from kitchen waste keeps drains cleaner. 'grows mangroves' tempts because Ananya links recycling with saving trees, but that is her point about paper.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q16",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nWhat did Mr Das ask members to bring?",
    options: [
      { id: "a", text: "Lunch boxes" },
      { id: "b", text: "Mangrove plants" },
      { id: "c", text: "₹90 each" },
      { id: "d", text: "One idea for the annual fair" }
    ],
    answerId: "d",
    explanation: "He asked each member to bring one idea for the annual fair. 'Lunch boxes' tempts because the club met after lunch, but he asked for ideas.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q17",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nAnanya’s fair idea was a stall about —",
    options: [
      { id: "a", text: "Making seed balls" },
      { id: "b", text: "A demo on composting" },
      { id: "c", text: "Selling tomatoes" },
      { id: "d", text: "Indoor cricket" }
    ],
    answerId: "a",
    explanation: "Ananya suggested a stall showing how to make seed balls. 'A demo on composting' tempts because it is also a fair idea, but it was Rohan's, not Ananya's.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q18",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nHow did Mr Das respond to both ideas?",
    options: [
      { id: "a", text: "He rejected both" },
      { id: "b", text: "He said both could share one corner" },
      { id: "c", text: "He chose only Rohan’s idea" },
      { id: "d", text: "He cancelled the fair" }
    ],
    answerId: "b",
    explanation: "He said both ideas could share one corner of the hall. 'He chose only Rohan’s idea' tempts if you expect one winner, but he kept both ideas.",
    hints: ["Read the last sentence of the passage, about the annual fair.", "Everyone clapped when Mr Das decided about the two stalls — what did he say?"]
  },
  {
    id: "g6-eng-comp-a-q19",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhy does the cricket ground become hard to use in the monsoon?",
    options: [
      { id: "a", text: "It becomes too dry" },
      { id: "b", text: "It is locked forever" },
      { id: "c", text: "It turns muddy" },
      { id: "d", text: "It has no coach" }
    ],
    answerId: "c",
    explanation: "The ground turns muddy during the monsoon. 'It becomes too dry' tempts because grounds can crack in summer, but monsoon rain makes it muddy.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q20",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhere does the coach move practice on rainy evenings?",
    options: [
      { id: "a", text: "To the beach" },
      { id: "b", text: "To the library" },
      { id: "c", text: "To Uncle Raju’s stall" },
      { id: "d", text: "To the indoor hall" }
    ],
    answerId: "d",
    explanation: "The coach moves practice to the indoor hall on rainy evenings. 'To the library' tempts because it is also an indoor room, but the passage names the indoor hall.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q21",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhat happened last Tuesday?",
    options: [
      { id: "a", text: "Lightning flashed and practice was cut short" },
      { id: "b", text: "They played until dusk outdoors" },
      { id: "c", text: "Priya bought tomatoes" },
      { id: "d", text: "Mr Das cancelled science club" }
    ],
    answerId: "a",
    explanation: "Lightning flashed and practice was cut short. 'They played until dusk outdoors' tempts because that happens in the passage, but it was Wednesday, not Tuesday.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q22",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nHow did Priya use the extra time?",
    options: [
      { id: "a", text: "She slept" },
      { id: "b", text: "She mended her bat grip" },
      { id: "c", text: "She wrote a folk tale" },
      { id: "d", text: "She sorted plastic" }
    ],
    answerId: "b",
    explanation: "She used the time to mend her bat grip. 'She slept' tempts because rainy evenings feel sleepy, but she used the time to fix her bat.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q23",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhat lesson did Priya share with her friend?",
    options: [
      { id: "a", text: "Speed matters most" },
      { id: "b", text: "Never practise indoors" },
      { id: "c", text: "Patience is part of becoming a better player" },
      { id: "d", text: "Mud is good for batting" }
    ],
    answerId: "c",
    explanation: "She said patience is part of becoming a better player. 'Speed matters most' tempts because cricket rewards speed, but the rain taught her to wait.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-a-q24",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhat did the team do on Wednesday?",
    options: [
      { id: "a", text: "Stayed home" },
      { id: "b", text: "Visited the library" },
      { id: "c", text: "Made seed balls" },
      { id: "d", text: "Practised fielding until dusk" }
    ],
    answerId: "d",
    explanation: "With the sun back, they practised fielding until dusk. 'Stayed home' tempts after Tuesday's storm, but Wednesday was sunny.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g6-eng-comp-b-q01",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nMeera is Kabir’s —",
    options: [
      { id: "a", text: "sister" },
      { id: "b", text: "librarian" },
      { id: "c", text: "coach" },
      { id: "d", text: "vendor" }
    ],
    answerId: "a",
    explanation: "The opening calls Meera his sister. 'librarian' tempts because they go to the library together, but Mrs Rao is the librarian.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q02",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nThe new shelf held books by —",
    options: [
      { id: "a", text: "Meera and Kabir" },
      { id: "b", text: "Indian authors" },
      { id: "c", text: "Mrs Rao alone" },
      { id: "d", text: "scientists only" }
    ],
    answerId: "b",
    explanation: "Mrs Rao showed a new shelf of books by Indian authors. 'Meera and Kabir' tempts because they borrow from the library, but they are readers, not writers.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q03",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nWhich word best describes Mrs Rao in this passage?",
    options: [
      { id: "a", text: "Unhelpful" },
      { id: "b", text: "Angry" },
      { id: "c", text: "Helpful" },
      { id: "d", text: "Absent" }
    ],
    answerId: "c",
    explanation: "She showed them a new shelf, a helpful action. 'Unhelpful' tempts if you misread her role, but she points them to books they like.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q04",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nKabir’s article topic is closest to —",
    options: [
      { id: "a", text: "indoor cricket" },
      { id: "b", text: "market prices" },
      { id: "c", text: "folk dances" },
      { id: "d", text: "coastal protection" }
    ],
    answerId: "d",
    explanation: "An article on mangroves protecting the coast is about coastal protection. 'market prices' tempts because the next passage is set in a market, but Kabir's article is about mangroves.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q05",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nThe main purpose of the visit was —",
    options: [
      { id: "a", text: "to borrow or explore books" },
      { id: "b", text: "to buy tomatoes" },
      { id: "c", text: "to plant mangroves" },
      { id: "d", text: "to mend a bat" }
    ],
    answerId: "a",
    explanation: "They go to the library to find and borrow books. 'to plant mangroves' tempts because Kabir reads about mangroves, but the visit is for reading, not planting.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q06",
    prompt: "Every Sunday, Kabir and his sister Meera visit the neighbourhood library. Kabir chooses science magazines, while Meera looks for folk tales. Last week, the librarian, Mrs Rao, showed them a new shelf of books written by Indian authors. Meera borrowed a story about a girl who plants trees along a dry river. Kabir found an article on how mangroves protect the coast during storms. Before leaving, they promised to return the books in ten days.\n\nWhich detail is NOT in the passage?",
    options: [
      { id: "a", text: "They visit every Sunday" },
      { id: "b", text: "Kabir bought a cricket bat" },
      { id: "c", text: "Meera likes folk tales" },
      { id: "d", text: "They will return books in ten days" }
    ],
    answerId: "b",
    explanation: "No cricket bat is mentioned for Kabir. 'Meera likes folk tales' tempts if you misremember who reads what, but the passage does say Meera enjoys folk tales.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q07",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nAmma buys from the same stall —",
    options: [
      { id: "a", text: "once a year" },
      { id: "b", text: "never" },
      { id: "c", text: "each week" },
      { id: "d", text: "every day" }
    ],
    answerId: "c",
    explanation: "The first sentence says she buys from the same stall each week. 'every day' tempts because it is also a regular habit, but the passage names a week.",
    hints: ["Read the first sentence of the passage for how often Amma visits.", "Look at the time phrase right after \"from the same stall\"."]
  },
  {
    id: "g6-eng-comp-b-q08",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nWhat did Amma buy besides coriander?",
    options: [
      { id: "a", text: "Science magazines" },
      { id: "b", text: "Seed balls" },
      { id: "c", text: "A cricket bat" },
      { id: "d", text: "Two kilos of tomatoes" }
    ],
    answerId: "d",
    explanation: "She asked for two kilos of tomatoes and a bunch of coriander. 'Seed balls' tempts because they appear in the fair passage, but they are not sold at the stall.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q09",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nUncle Raju’s smile suggests he is —",
    options: [
      { id: "a", text: "friendly" },
      { id: "b", text: "rude" },
      { id: "c", text: "afraid" },
      { id: "d", text: "busy" }
    ],
    answerId: "a",
    explanation: "Smiling while chatting with Amma about fresh coriander suggests he is friendly. 'busy' tempts because he works carefully at his stall, but a smile shows warmth, not hurry.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q10",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nThe money amount uses which currency symbol in the passage?",
    options: [
      { id: "a", text: "$" },
      { id: "b", text: "₹" },
      { id: "c", text: "€" },
      { id: "d", text: "£" }
    ],
    answerId: "b",
    explanation: "Amma paid ₹90, the rupee symbol. '$' tempts because it is the most familiar money sign worldwide, but Indian prices use ₹.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q11",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nWho walked home with Amma?",
    options: [
      { id: "a", text: "Uncle Raju" },
      { id: "b", text: "Mrs Rao" },
      { id: "c", text: "Her son" },
      { id: "d", text: "Mr Das" }
    ],
    answerId: "c",
    explanation: "She spoke to her son on the walk home. 'Uncle Raju' tempts because he is in the same passage, but he stays at his stall.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q12",
    prompt: "On market day, Amma buys vegetables from the same stall each week. The vendor, Uncle Raju, always weighs the tomatoes carefully and never rushes. Yesterday Amma asked for two kilos of tomatoes and a bunch of coriander. Uncle Raju smiled and said the coriander was fresh from his brother’s farm. Amma paid ₹90 and thanked him. On the walk home, she told her son that honest traders make shopping a pleasure.\n\nThe passage’s closing message praises —",
    options: [
      { id: "a", text: "rushing" },
      { id: "b", text: "ignoring vendors" },
      { id: "c", text: "high prices" },
      { id: "d", text: "honesty in trade" }
    ],
    answerId: "d",
    explanation: "Amma says honest traders make shopping a pleasure. 'high prices' tempts because she pays money, but the passage praises honesty, not cost.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q13",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nWho explained that recycling paper saves trees?",
    options: [
      { id: "a", text: "Ananya" },
      { id: "b", text: "Rohan" },
      { id: "c", text: "Mr Das" },
      { id: "d", text: "Uncle Raju" }
    ],
    answerId: "a",
    explanation: "Ananya explained that recycling paper saves trees. 'Rohan' tempts because he speaks just after her, but his point was about plastic and drains.",
    hints: ["Find the sentence about recycling paper in the passage.", "Two students speak in that sentence; check who spoke first, before \"Rohan added\"."]
  },
  {
    id: "g6-eng-comp-b-q14",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nRohan’s fair idea was about —",
    options: [
      { id: "a", text: "seed balls" },
      { id: "b", text: "composting" },
      { id: "c", text: "folk tales" },
      { id: "d", text: "mangroves" }
    ],
    answerId: "b",
    explanation: "Rohan wanted a demo on composting. 'seed balls' tempts because it is the other fair idea, but that was Ananya's.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q15",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nMr Das is the students’ —",
    options: [
      { id: "a", text: "vendor" },
      { id: "b", text: "coach" },
      { id: "c", text: "teacher" },
      { id: "d", text: "librarian" }
    ],
    answerId: "c",
    explanation: "The passage calls Mr Das their teacher. 'coach' tempts because a coach appears in the cricket passage, but Mr Das runs the science club.",
    hints: ["Find how Mr Das is introduced in the passage.", "Look at the words just before \"Mr Das\": \"Their ___\"."]
  },
  {
    id: "g6-eng-comp-b-q16",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nHow did the group react when Mr Das approved sharing a corner?",
    options: [
      { id: "a", text: "They cried" },
      { id: "b", text: "They left silently" },
      { id: "c", text: "They cancelled recycling" },
      { id: "d", text: "Everyone clapped" }
    ],
    answerId: "d",
    explanation: "Everyone clapped. 'They left silently' tempts if you expect disappointment at sharing a corner, but the group was pleased.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q17",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nThe annual fair ideas are mainly about —",
    options: [
      { id: "a", text: "caring for the environment" },
      { id: "b", text: "sports scores" },
      { id: "c", text: "buying tomatoes" },
      { id: "d", text: "library fines" }
    ],
    answerId: "a",
    explanation: "Seed balls and composting both care for the environment. 'sports scores' tempts because a sports passage follows, but the fair ideas are about nature.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q18",
    prompt: "The school science club met after lunch. Ananya explained that recycling paper saves trees, and Rohan added that sorting plastic from kitchen waste keeps drains cleaner. Their teacher, Mr Das, asked each member to bring one idea for the annual fair. Ananya suggested a stall that shows how to make seed balls. Rohan wanted a demo on composting. Everyone clapped when Mr Das said both ideas could share one corner of the hall.\n\nWhich statement is true?",
    options: [
      { id: "a", text: "Rohan's idea needs a separate corner" },
      { id: "b", text: "Both ideas can share one corner" },
      { id: "c", text: "Mr Das forbade recycling talk" },
      { id: "d", text: "The club met before breakfast" }
    ],
    answerId: "b",
    explanation: "Mr Das said both ideas could share one corner. 'Rohan's idea needs a separate corner' tempts because the two ideas are different, but Mr Das put them together.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q19",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nPriya’s coach changes the venue when —",
    options: [
      { id: "a", text: "it is sunny" },
      { id: "b", text: "the library opens" },
      { id: "c", text: "evenings are rainy" },
      { id: "d", text: "tomatoes are cheap" }
    ],
    answerId: "c",
    explanation: "On rainy evenings practice moves indoors. 'it is sunny' tempts because the venue changes with weather, but sun brings them back outside.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q20",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhy was Tuesday’s practice cut short?",
    options: [
      { id: "a", text: "Priya was late" },
      { id: "b", text: "The bat was perfect" },
      { id: "c", text: "The hall was closed forever" },
      { id: "d", text: "Lightning flashed" }
    ],
    answerId: "d",
    explanation: "Lightning led to practice being cut short. 'Priya was late' tempts because a late player can delay practice, but the passage blames the lightning.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q21",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\n“Patience is part of becoming a better player” is —",
    options: [
      { id: "a", text: "Priya’s belief" },
      { id: "b", text: "Uncle Raju’s price list" },
      { id: "c", text: "Mrs Rao’s library rule" },
      { id: "d", text: "A mangrove fact" }
    ],
    answerId: "a",
    explanation: "Priya tells her friend this idea as her own view, so it is her belief. 'Mrs Rao’s library rule' tempts because the sentence sounds like advice, but no rule is given; Priya is speaking.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q22",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nOn Wednesday the team practised —",
    options: [
      { id: "a", text: "batting in the rain" },
      { id: "b", text: "fielding until dusk" },
      { id: "c", text: "sewing" },
      { id: "d", text: "recycling paper" }
    ],
    answerId: "b",
    explanation: "On Wednesday the sun returned and the team practised fielding until dusk. 'batting in the rain' tempts because rain cut practice short earlier, but Wednesday was sunny.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q23",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nThe passage suggests Priya is —",
    options: [
      { id: "a", text: "giving up cricket" },
      { id: "b", text: "afraid of the sun" },
      { id: "c", text: "using setbacks to improve" },
      { id: "d", text: "a librarian" }
    ],
    answerId: "c",
    explanation: "She mends her grip and values patience, improving through setbacks. 'giving up cricket' tempts after the cancelled practice, but she keeps working at her game.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  },
  {
    id: "g6-eng-comp-b-q24",
    prompt: "During the monsoon, the cricket ground near Priya’s house turns muddy. Priya’s coach moves practice to the indoor hall on rainy evenings. Last Tuesday, lightning flashed and practice was cut short. Priya used the extra time to mend her bat grip. She told her friend that patience is part of becoming a better player. On Wednesday the sun returned, and the team practised fielding until dusk.\n\nWhich title best fits the passage?",
    options: [
      { id: "a", text: "Market Day Bargains" },
      { id: "b", text: "Mangroves at War" },
      { id: "c", text: "Library Sundays" },
      { id: "d", text: "Rain, Practice and Patience" }
    ],
    answerId: "d",
    explanation: "The passage is about rainy practice, patience and the team's return to the ground. 'Mangroves at War' tempts because the passage has a stormy, wet setting, but it is about cricket practice.",
    hints: ["Look for clues in the text.", "Eliminate unsupported answers."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "🔎",
    title: "Reading Comprehension",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "sentence",
    speak: "Answers hide in the passage — hunt the evidence.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "sentence",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Question first", reveal: "Know what you are hunting", emoji: "❓" },
      { label: "Scan for clues", reveal: "Match key words in the text", emoji: "🔍" },
      { label: "Evidence only", reveal: "Do not invent extras", emoji: "📜" },
      { label: "Infer carefully", reveal: "Read between the lines when asked", emoji: "💡" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "“Asha watered the tulsi because the soil was dry.” Why did she water it?",
    options: [
        { id: "a", text: "The soil was dry" },
        { id: "b", text: "It was raining" },
        { id: "c", text: "She was bored" },
        { id: "d", text: "The plant was fake" }
    ],
    answerId: "a",
    why: "The passage says because the soil was dry.",
    visual: "sentence",
    speak: "“Asha watered the tulsi because the soil was dry.” Why did she water it?",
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

export const g6EnglishComprehension: ChapterDef = {
  id: "comprehension",
  title: "Reading Comprehension",
  emoji: "🔎",
  blurb: "Find evidence in the passage",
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

export const g6EnglishComprehensionQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
