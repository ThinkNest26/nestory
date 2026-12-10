/* =====================================================================
   NESTORY · NATIONAL CURRICULUM OBJECTIVES
   English programmes of study (National Curriculum in England, 2014),
   Years 1–6, plus the EYFS early learning goals for FS2. Contains public
   sector information licensed under the Open Government Licence v3.0.

   Codes: Y4-RC-11 = Year 4, Reading comprehension, objective 11.
          FS-WR-2  = FS2 (early learning goal), Word reading, objective 2.
   IMPORTANT: codes are saved against children. Never reorder or delete an
   objective; add new ones at the END of a list so existing codes stay the same.

   Evidence links (ev):
     sk: reading skills from questions in texts and the reading test
     gq: grammar quiz topic ids (grammar.js)
     wu: writing genres from marked compositions ("all" = any genre)
   Objectives with no link are teacher judgement only.
   ===================================================================== */

const OBJ_STRANDS = {
  SL: "Spoken language", WR: "Word reading", RC: "Reading comprehension", SP: "Spelling",
  HW: "Handwriting", WC: "Writing composition", GP: "Grammar and punctuation"
};
const OBJ_STRAND_ORDER = ["SL", "WR", "RC", "SP", "HW", "WC", "GP"];
const OBJ_YEAR_NAME = y => y === 0 ? "FS2 (KG1)" : `Year ${y} (${y === 1 ? "KG2" : "Grade " + (y - 1)})`;

// Spoken language is the same for Years 1–6
const OBJ_SL = [
  "Listen and respond appropriately to adults and their peers.",
  "Ask relevant questions to extend their understanding and knowledge.",
  "Use relevant strategies to build their vocabulary.",
  "Articulate and justify answers, arguments and opinions.",
  "Give well-structured descriptions, explanations and narratives for different purposes, including for expressing feelings.",
  "Maintain attention and participate actively in collaborative conversations, staying on topic and initiating and responding to comments.",
  "Use spoken language to develop understanding through speculating, hypothesising, imagining and exploring ideas.",
  "Speak audibly and fluently with an increasing command of Standard English.",
  "Participate in discussions, presentations, performances, role play, improvisations and debates.",
  "Gain, maintain and monitor the interest of the listener(s).",
  "Consider and evaluate different viewpoints, attending to and building on the contributions of others.",
  "Select and use appropriate registers for effective communication."
].map(t => [t]);

// Non-narrative genres used in the Writing section
const OBJ_NONFICTION = ["report", "explanation", "news", "biography", "persuasive", "instructions", "discussion", "speech", "review", "letter", "interview"];

// Lower Key Stage 2 (Years 3 and 4 share these statements)
const OBJ_LKS2 = {
  WR: [
    ["Apply their growing knowledge of root words, prefixes and suffixes (etymology and morphology), both to read aloud and to understand the meaning of new words they meet.", { sk: ["vocabulary"] }],
    ["Read further exception words, noting the unusual correspondences between spelling and sound, and where these occur in the word."]],
  RC: [
    ["Listen to and discuss a wide range of fiction, poetry, plays, non-fiction and reference books or textbooks."],
    ["Read books that are structured in different ways and read for a range of purposes.", { sk: ["structure"] }],
    ["Use dictionaries to check the meaning of words that they have read."],
    ["Increase their familiarity with a wide range of books, including fairy stories, myths and legends, and retell some of these orally."],
    ["Identify themes and conventions in a wide range of books."],
    ["Prepare poems and play scripts to read aloud and to perform, showing understanding through intonation, tone, volume and action."],
    ["Discuss words and phrases that capture the reader's interest and imagination.", { sk: ["language"] }],
    ["Recognise some different forms of poetry (for example, free verse, narrative poetry)."],
    ["Check that the text makes sense to them, discussing their understanding and explaining the meaning of words in context.", { sk: ["vocabulary"] }],
    ["Ask questions to improve their understanding of a text."],
    ["Draw inferences such as inferring characters' feelings, thoughts and motives from their actions, and justify inferences with evidence.", { sk: ["inference"] }],
    ["Predict what might happen from details stated and implied.", { sk: ["prediction"] }],
    ["Identify main ideas drawn from more than one paragraph and summarise these.", { sk: ["summarising"] }],
    ["Identify how language, structure and presentation contribute to meaning.", { sk: ["language", "structure"] }],
    ["Retrieve and record information from non-fiction.", { sk: ["retrieval"] }],
    ["Participate in discussion about both books that are read to them and those they can read for themselves, taking turns and listening to what others say."]],
  SP: [
    ["Use further prefixes and suffixes and understand how to add them.", { gq: ["y3-prefix"] }],
    ["Spell further homophones."],
    ["Spell words that are often misspelt."],
    ["Place the possessive apostrophe accurately in words with regular plurals (girls', boys') and in words with irregular plurals (children's).", { gq: ["y4-poss"] }],
    ["Use the first two or three letters of a word to check its spelling in a dictionary."],
    ["Write from memory simple sentences, dictated by the teacher, that include words and punctuation taught so far."]],
  HW: [
    ["Use the diagonal and horizontal strokes that are needed to join letters and understand which letters, when adjacent to one another, are best left unjoined."],
    ["Increase the legibility, consistency and quality of their handwriting (downstrokes parallel and equidistant; ascenders and descenders do not touch)."]],
  WC: [
    ["Plan: discuss writing similar to that which they are planning to write in order to understand and learn from its structure, vocabulary and grammar.", { wu: "all" }],
    ["Plan: discuss and record ideas.", { wu: "all" }],
    ["Draft: compose and rehearse sentences orally (including dialogue), progressively building a varied and rich vocabulary and an increasing range of sentence structures."],
    ["Draft: organise paragraphs around a theme.", { wu: "all" }],
    ["Draft: in narratives, create settings, characters and plot.", { wu: ["narrative", "playscript", "description"] }],
    ["Draft: in non-narrative material, use simple organisational devices (for example, headings and sub-headings).", { wu: OBJ_NONFICTION }],
    ["Evaluate: assess the effectiveness of their own and others' writing and suggest improvements."],
    ["Edit: propose changes to grammar and vocabulary to improve consistency, including the accurate use of pronouns in sentences."],
    ["Proof-read for spelling and punctuation errors."],
    ["Read aloud their own writing, to a group or the whole class, using appropriate intonation and controlling the tone and volume so that the meaning is clear."]]
};

// Upper Key Stage 2 (Years 5 and 6 share these statements)
const OBJ_UKS2 = {
  WR: [
    ["Apply their growing knowledge of root words, prefixes and suffixes (morphology and etymology), both to read aloud and to understand the meaning of new words that they meet.", { sk: ["vocabulary"] }]],
  RC: [
    ["Continue to read and discuss an increasingly wide range of fiction, poetry, plays, non-fiction and reference books or textbooks."],
    ["Read books that are structured in different ways and read for a range of purposes.", { sk: ["structure"] }],
    ["Increase their familiarity with a wide range of books, including myths, legends and traditional stories, modern fiction, fiction from our literary heritage, and books from other cultures and traditions."],
    ["Recommend books that they have read to their peers, giving reasons for their choices."],
    ["Identify and discuss themes and conventions in and across a wide range of writing."],
    ["Make comparisons within and across books."],
    ["Learn a wider range of poetry by heart."],
    ["Prepare poems and plays to read aloud and to perform, showing understanding through intonation, tone and volume so that the meaning is clear to an audience."],
    ["Check that the book makes sense to them, discussing their understanding and exploring the meaning of words in context.", { sk: ["vocabulary"] }],
    ["Ask questions to improve their understanding."],
    ["Draw inferences such as inferring characters' feelings, thoughts and motives from their actions, and justify inferences with evidence.", { sk: ["inference"] }],
    ["Predict what might happen from details stated and implied.", { sk: ["prediction"] }],
    ["Summarise the main ideas drawn from more than one paragraph, identifying key details that support the main ideas.", { sk: ["summarising"] }],
    ["Identify how language, structure and presentation contribute to meaning.", { sk: ["language", "structure"] }],
    ["Discuss and evaluate how authors use language, including figurative language, considering the impact on the reader.", { sk: ["language"] }],
    ["Distinguish between statements of fact and opinion."],
    ["Retrieve, record and present information from non-fiction.", { sk: ["retrieval"] }],
    ["Participate in discussions about books, building on their own and others' ideas and challenging views courteously."],
    ["Explain and discuss their understanding of what they have read, including through formal presentations and debates, maintaining a focus on the topic and using notes where necessary."],
    ["Provide reasoned justifications for their views."]],
  SP: [
    ["Use further prefixes and suffixes and understand the guidance for adding them.", { gq: ["y5-verbs"] }],
    ["Spell some words with 'silent' letters (for example, knight, psalm, solemn)."],
    ["Continue to distinguish between homophones and other words which are often confused."],
    ["Use knowledge of morphology and etymology in spelling and understand that the spelling of some words needs to be learnt specifically."],
    ["Use dictionaries to check the spelling and meaning of words."],
    ["Use the first three or four letters of a word to check spelling, meaning or both in a dictionary."],
    ["Use a thesaurus.", { gq: ["y6-syn"] }]],
  HW: [
    ["Write legibly, fluently and with increasing speed, choosing which shape of a letter to use when given choices and deciding whether or not to join specific letters."],
    ["Choose the writing implement that is best suited for a task."]],
  WC: [
    ["Plan: identify the audience for and purpose of the writing, selecting the appropriate form and using other similar writing as models for their own.", { wu: "all" }],
    ["Plan: note and develop initial ideas, drawing on reading and research where necessary.", { wu: "all" }],
    ["Plan: in narratives, consider how authors have developed characters and settings in what they have read, listened to or seen performed.", { wu: ["narrative", "description"] }],
    ["Draft: select appropriate grammar and vocabulary, understanding how such choices can change and enhance meaning.", { wu: "all" }],
    ["Draft: in narratives, describe settings, characters and atmosphere and integrate dialogue to convey character and advance the action.", { wu: ["narrative", "description", "playscript"] }],
    ["Draft: précis longer passages."],
    ["Draft: use a wide range of devices to build cohesion within and across paragraphs.", { wu: "all", gq: ["y5-cohesion"] }],
    ["Draft: use further organisational and presentational devices to structure text and to guide the reader (for example, headings, bullet points, underlining).", { wu: OBJ_NONFICTION }],
    ["Evaluate: assess the effectiveness of their own and others' writing."],
    ["Edit: propose changes to vocabulary, grammar and punctuation to enhance effects and clarify meaning."],
    ["Edit: ensure the consistent and correct use of tense throughout a piece of writing.", { wu: "all" }],
    ["Edit: ensure correct subject and verb agreement; distinguish between the language of speech and writing and choose the appropriate register.", { wu: ["letter", "speech", "discussion", "news"], gq: ["y6-formal"] }],
    ["Proof-read for spelling and punctuation errors."],
    ["Perform their own compositions, using appropriate intonation, volume and movement so that meaning is clear."]]
};

// [year, strand, [[text, evidence], …]]
const OBJ_RAW = [
  // ---------- FS2 · Early learning goals (Communication and language; Literacy) ----------
  [0, "SL", [
    ["Listen attentively and respond to what they hear with relevant questions, comments and actions when being read to and during whole class discussions and small group interactions."],
    ["Make comments about what they have heard and ask questions to clarify their understanding."],
    ["Hold conversation when engaged in back-and-forth exchanges with their teacher and peers."],
    ["Participate in small group, class and one-to-one discussions, offering their own ideas, using recently introduced vocabulary."],
    ["Offer explanations for why things might happen, making use of recently introduced vocabulary from stories, non-fiction, rhymes and poems when appropriate."],
    ["Express their ideas and feelings about their experiences using full sentences, including past, present and future tenses and conjunctions, with modelling and support from their teacher."]]],
  [0, "WR", [
    ["Say a sound for each letter in the alphabet and at least 10 digraphs."],
    ["Read words consistent with their phonic knowledge by sound-blending.", { sk: ["early"] }],
    ["Read aloud simple sentences and books that are consistent with their phonic knowledge, including some common exception words.", { sk: ["sentences"] }]]],
  [0, "RC", [
    ["Demonstrate understanding of what has been read to them by retelling stories and narratives using their own words and recently introduced vocabulary.", { sk: ["sequencing", "retrieval"] }],
    ["Anticipate, where appropriate, key events in stories.", { sk: ["prediction"] }],
    ["Use and understand recently introduced vocabulary during discussions about stories, non-fiction, rhymes and poems and during role-play.", { sk: ["vocabulary"] }]]],
  [0, "SP", [["Spell words by identifying sounds in them and representing the sounds with a letter or letters."]]],
  [0, "HW", [["Write recognisable letters, most of which are correctly formed."]]],
  [0, "WC", [["Write simple phrases and sentences that can be read by others.", { wu: "all" }]]],

  // ---------- Year 1 ----------
  [1, "SL", OBJ_SL],
  [1, "WR", [
    ["Apply phonic knowledge and skills as the route to decode words.", { sk: ["early"] }],
    ["Respond speedily with the correct sound to graphemes for all 40+ phonemes, including, where applicable, alternative sounds for graphemes."],
    ["Read accurately by blending sounds in unfamiliar words containing GPCs that have been taught."],
    ["Read common exception words, noting unusual correspondences between spelling and sound and where these occur in the word."],
    ["Read words containing taught GPCs and -s, -es, -ing, -ed, -er and -est endings."],
    ["Read other words of more than one syllable that contain taught GPCs."],
    ["Read words with contractions (for example, I'm, I'll, we'll) and understand that the apostrophe represents the omitted letter(s)."],
    ["Read aloud accurately books that are consistent with their developing phonic knowledge.", { sk: ["sentences"] }],
    ["Re-read these books to build up their fluency and confidence in word reading."]]],
  [1, "RC", [
    ["Listen to and discuss a wide range of poems, stories and non-fiction at a level beyond that at which they can read independently."],
    ["Link what they read or hear read to their own experiences."],
    ["Become very familiar with key stories, fairy stories and traditional tales, retelling them and considering their particular characteristics.", { sk: ["sequencing"] }],
    ["Recognise and join in with predictable phrases."],
    ["Learn to appreciate rhymes and poems, and recite some by heart."],
    ["Discuss word meanings, linking new meanings to those already known.", { sk: ["vocabulary"] }],
    ["Draw on what they already know or on background information and vocabulary provided by the teacher."],
    ["Check that the text makes sense to them as they read and correct inaccurate reading.", { sk: ["sentences"] }],
    ["Discuss the significance of the title and events.", { sk: ["retrieval"] }],
    ["Make inferences on the basis of what is being said and done.", { sk: ["inference"] }],
    ["Predict what might happen on the basis of what has been read so far.", { sk: ["prediction"] }],
    ["Participate in discussion about what is read to them, taking turns and listening to what others say."],
    ["Explain clearly their understanding of what is read to them."]]],
  [1, "SP", [
    ["Spell words containing each of the 40+ phonemes already taught."],
    ["Spell common exception words."],
    ["Spell the days of the week."],
    ["Name the letters of the alphabet in order."],
    ["Use letter names to distinguish between alternative spellings of the same sound."],
    ["Use the spelling rule for adding -s or -es as the plural marker for nouns and the third person singular marker for verbs.", { gq: ["y1-plural"] }],
    ["Use the prefix un-.", { gq: ["y1-un"] }],
    ["Use -ing, -ed, -er and -est where no change is needed in the spelling of root words.", { gq: ["y1-suffix"] }],
    ["Apply simple spelling rules and guidance."],
    ["Write from memory simple sentences dictated by the teacher that include words using the GPCs and common exception words taught so far."]]],
  [1, "HW", [
    ["Sit correctly at a table, holding a pencil comfortably and correctly."],
    ["Begin to form lower-case letters in the correct direction, starting and finishing in the right place."],
    ["Form capital letters."],
    ["Form digits 0–9."],
    ["Understand which letters belong to which handwriting 'families' and practise these."]]],
  [1, "WC", [
    ["Say out loud what they are going to write about."],
    ["Compose a sentence orally before writing it."],
    ["Sequence sentences to form short narratives.", { wu: ["narrative", "recount", "diary"] }],
    ["Re-read what they have written to check that it makes sense.", { wu: "all" }],
    ["Discuss what they have written with the teacher or other pupils."],
    ["Read aloud their writing clearly enough to be heard by their peers and the teacher."]]],
  [1, "GP", [
    ["Leave spaces between words."],
    ["Join words and join clauses using 'and'.", { gq: ["y1-and"] }],
    ["Begin to punctuate sentences using a capital letter and a full stop, question mark or exclamation mark.", { gq: ["y1-caps", "y1-qe"] }],
    ["Use a capital letter for names of people, places, the days of the week, and the personal pronoun 'I'.", { gq: ["y1-names"] }],
    ["Use regular plural noun suffixes -s or -es.", { gq: ["y1-plural"] }],
    ["Add suffixes to verbs where no change is needed to the root word (-ing, -ed, -er) and -er and -est to adjectives.", { gq: ["y1-suffix"] }],
    ["Understand how the prefix un- changes the meaning of verbs and adjectives.", { gq: ["y1-un"] }],
    ["Use the Year 1 grammatical terminology (letter, capital letter, word, singular, plural, sentence, punctuation, full stop, question mark, exclamation mark) in discussing their writing."]]],

  // ---------- Year 2 ----------
  [2, "SL", OBJ_SL],
  [2, "WR", [
    ["Continue to apply phonic knowledge and skills as the route to decode words until automatic decoding has become embedded and reading is fluent."],
    ["Read accurately by blending the sounds in words that contain the graphemes taught so far, especially recognising alternative sounds for graphemes."],
    ["Read accurately words of two or more syllables that contain the same graphemes as above."],
    ["Read words containing common suffixes."],
    ["Read further common exception words, noting unusual correspondences between spelling and sound and where these occur in the word."],
    ["Read most words quickly and accurately, without overt sounding and blending, when they have been frequently encountered."],
    ["Read aloud books closely matched to their improving phonic knowledge, sounding out unfamiliar words accurately, automatically and without undue hesitation.", { sk: ["sentences"] }],
    ["Re-read these books to build up their fluency and confidence in word reading."]]],
  [2, "RC", [
    ["Listen to, discuss and express views about a wide range of contemporary and classic poetry, stories and non-fiction at a level beyond that at which they can read independently."],
    ["Discuss the sequence of events in books and how items of information are related.", { sk: ["sequencing"] }],
    ["Become increasingly familiar with and retell a wider range of stories, fairy stories and traditional tales."],
    ["Be introduced to non-fiction books that are structured in different ways.", { sk: ["structure"] }],
    ["Recognise simple recurring literary language in stories and poetry.", { sk: ["language"] }],
    ["Discuss and clarify the meanings of words, linking new meanings to known vocabulary.", { sk: ["vocabulary"] }],
    ["Discuss their favourite words and phrases."],
    ["Continue to build up a repertoire of poems learnt by heart, appreciating these and reciting some with appropriate intonation to make the meaning clear."],
    ["Draw on what they already know or on background information and vocabulary provided by the teacher."],
    ["Check that the text makes sense to them as they read and correct inaccurate reading.", { sk: ["sentences"] }],
    ["Make inferences on the basis of what is being said and done.", { sk: ["inference"] }],
    ["Answer and ask questions.", { sk: ["retrieval"] }],
    ["Predict what might happen on the basis of what has been read so far.", { sk: ["prediction"] }],
    ["Participate in discussion about books, poems and other works, taking turns and listening to what others say."],
    ["Explain and discuss their understanding of books, poems and other material, both those that they listen to and those that they read for themselves.", { sk: ["summarising"] }]]],
  [2, "SP", [
    ["Segment spoken words into phonemes and represent these by graphemes, spelling many correctly."],
    ["Learn new ways of spelling phonemes for which one or more spellings are already known, including a few common homophones."],
    ["Learn to spell common exception words."],
    ["Learn to spell more words with contracted forms.", { gq: ["y2-apos"] }],
    ["Learn the possessive apostrophe (singular), for example, the girl's book.", { gq: ["y2-apos"] }],
    ["Distinguish between homophones and near-homophones."],
    ["Add suffixes to spell longer words, including -ment, -ness, -ful, -less, -ly.", { gq: ["y2-suffix"] }],
    ["Apply spelling rules and guidance."],
    ["Write from memory simple sentences dictated by the teacher that include words using the GPCs, common exception words and punctuation taught so far."]]],
  [2, "HW", [
    ["Form lower-case letters of the correct size relative to one another."],
    ["Start using some of the diagonal and horizontal strokes needed to join letters and understand which letters are best left unjoined."],
    ["Write capital letters and digits of the correct size, orientation and relationship to one another and to lower-case letters."],
    ["Use spacing between words that reflects the size of the letters."]]],
  [2, "WC", [
    ["Write narratives about personal experiences and those of others (real and fictional).", { wu: ["narrative", "recount", "diary", "letter"] }],
    ["Write about real events.", { wu: ["recount", "diary", "report", "news"] }],
    ["Write poetry.", { wu: ["poem"] }],
    ["Write for different purposes.", { wu: "all" }],
    ["Plan or say out loud what they are going to write about.", { wu: "all" }],
    ["Write down ideas and/or key words, including new vocabulary.", { wu: "all" }],
    ["Encapsulate what they want to say, sentence by sentence."],
    ["Evaluate their writing with the teacher and other pupils."],
    ["Re-read to check that their writing makes sense and that verbs to indicate time are used correctly and consistently, including verbs in the continuous form.", { wu: "all", gq: ["y2-tense"] }],
    ["Proof-read to check for errors in spelling, grammar and punctuation."],
    ["Read aloud what they have written with appropriate intonation to make the meaning clear."]]],
  [2, "GP", [
    ["Use sentences with different forms: statement, question, exclamation, command.", { gq: ["y2-types"] }],
    ["Use expanded noun phrases to describe and specify.", { gq: ["y2-enp"] }],
    ["Use the present and past tenses correctly and consistently, including the progressive form.", { gq: ["y2-tense"] }],
    ["Use subordination (when, if, that, because) and co-ordination (or, and, but).", { gq: ["y2-join"] }],
    ["Use capital letters, full stops, question marks and exclamation marks to demarcate sentences.", { gq: ["y2-types"] }],
    ["Use commas to separate items in a list.", { gq: ["y2-commas"] }],
    ["Use apostrophes to mark where letters are missing in spelling and to mark singular possession in nouns.", { gq: ["y2-apos"] }],
    ["Form nouns, adjectives and adverbs using suffixes (-ness, -er, -ful, -less, -ly) and compounding.", { gq: ["y2-suffix"] }],
    ["Use the Year 2 grammatical terminology (noun, noun phrase, statement, question, exclamation, command, compound, suffix, adjective, adverb, verb, tense, apostrophe, comma) in discussing their writing."]]],

  // ---------- Year 3 ----------
  [3, "SL", OBJ_SL],
  [3, "WR", OBJ_LKS2.WR], [3, "RC", OBJ_LKS2.RC], [3, "SP", OBJ_LKS2.SP], [3, "HW", OBJ_LKS2.HW], [3, "WC", OBJ_LKS2.WC],
  [3, "GP", [
    ["Use the forms 'a' or 'an' according to whether the next word begins with a consonant or a vowel.", { gq: ["y3-aan"] }],
    ["Understand word families based on common words, showing how words are related in form and meaning.", { gq: ["y3-family"] }],
    ["Form nouns using a range of prefixes (super-, anti-, auto-) and words with prefixes (un-, dis-, mis-, in-, re-, sub-, inter-).", { gq: ["y3-prefix"] }],
    ["Extend the range of sentences with more than one clause by using a wider range of conjunctions, including when, if, because, although.", { gq: ["y3-conj"] }],
    ["Use the present perfect form of verbs in contrast to the past tense.", { gq: ["y3-perf"] }],
    ["Express time, place and cause using conjunctions, adverbs and prepositions.", { gq: ["y3-conj", "y3-advprep"] }],
    ["Use paragraphs as a way to group related material."],
    ["Use headings and sub-headings to aid presentation."],
    ["Use inverted commas to punctuate direct speech.", { gq: ["y3-speech"] }],
    ["Use the Year 3 grammatical terminology (preposition, conjunction, word family, prefix, clause, subordinate clause, direct speech, consonant, vowel, inverted commas) in discussing their writing."]]],

  // ---------- Year 4 ----------
  [4, "SL", OBJ_SL],
  [4, "WR", OBJ_LKS2.WR], [4, "RC", OBJ_LKS2.RC], [4, "SP", OBJ_LKS2.SP], [4, "HW", OBJ_LKS2.HW], [4, "WC", OBJ_LKS2.WC],
  [4, "GP", [
    ["Understand the grammatical difference between plural and possessive -s.", { gq: ["y4-poss"] }],
    ["Use Standard English forms for verb inflections instead of local spoken forms (we were, not we was; I did, not I done).", { gq: ["y4-std"] }],
    ["Expand noun phrases by adding modifying adjectives, nouns and preposition phrases.", { gq: ["y4-enp"] }],
    ["Use fronted adverbials.", { gq: ["y4-front"] }],
    ["Use paragraphs to organise ideas around a theme."],
    ["Choose pronouns or nouns appropriately within and across sentences to aid cohesion and avoid repetition.", { gq: ["y4-pron"] }],
    ["Use inverted commas and other punctuation to indicate direct speech.", { gq: ["y4-speech"] }],
    ["Use apostrophes to mark plural possession.", { gq: ["y4-poss"] }],
    ["Use commas after fronted adverbials.", { gq: ["y4-front"] }],
    ["Use the Year 4 grammatical terminology (determiner, pronoun, possessive pronoun, adverbial) in discussing their writing."]]],

  // ---------- Year 5 ----------
  [5, "SL", OBJ_SL],
  [5, "WR", OBJ_UKS2.WR], [5, "RC", OBJ_UKS2.RC], [5, "SP", OBJ_UKS2.SP], [5, "HW", OBJ_UKS2.HW], [5, "WC", OBJ_UKS2.WC],
  [5, "GP", [
    ["Convert nouns or adjectives into verbs using suffixes (-ate, -ise, -ify) and use verb prefixes (dis-, de-, mis-, over-, re-).", { gq: ["y5-verbs"] }],
    ["Use relative clauses beginning with who, which, where, when, whose, that, or an omitted relative pronoun.", { gq: ["y5-rel"] }],
    ["Indicate degrees of possibility using adverbs (perhaps, surely) or modal verbs (might, should, will, must).", { gq: ["y5-modal"] }],
    ["Use devices to build cohesion within a paragraph (then, after that, this, firstly)."],
    ["Link ideas across paragraphs using adverbials of time, place and number or tense choices.", { gq: ["y5-cohesion"] }],
    ["Use brackets, dashes or commas to indicate parenthesis.", { gq: ["y5-paren"] }],
    ["Use commas to clarify meaning or avoid ambiguity.", { gq: ["y5-commas"] }],
    ["Use the Year 5 grammatical terminology (modal verb, relative pronoun, relative clause, parenthesis, bracket, dash, cohesion, ambiguity) in discussing their writing."]]],

  // ---------- Year 6 ----------
  [6, "SL", OBJ_SL],
  [6, "WR", OBJ_UKS2.WR], [6, "RC", OBJ_UKS2.RC], [6, "SP", OBJ_UKS2.SP], [6, "HW", OBJ_UKS2.HW], [6, "WC", OBJ_UKS2.WC],
  [6, "GP", [
    ["Recognise vocabulary and structures that are appropriate for formal speech and writing, compared with informal speech.", { gq: ["y6-formal"] }],
    ["Understand how words are related by meaning as synonyms and antonyms.", { gq: ["y6-syn"] }],
    ["Use the passive voice to affect the presentation of information in a sentence.", { gq: ["y6-passive"] }],
    ["Use subjunctive forms in formal writing.", { gq: ["y6-subj"] }],
    ["Link ideas across paragraphs using a wider range of cohesive devices: repetition of a word or phrase, grammatical connections and ellipsis."],
    ["Use layout devices such as headings, sub-headings, columns, bullets or tables to structure text.", { gq: ["y6-hyphen"] }],
    ["Use the semi-colon, colon and dash to mark the boundary between independent clauses.", { gq: ["y6-semi"] }],
    ["Use a colon to introduce a list and semi-colons within lists.", { gq: ["y6-semi"] }],
    ["Punctuate bullet points consistently.", { gq: ["y6-hyphen"] }],
    ["Use hyphens to avoid ambiguity.", { gq: ["y6-hyphen"] }],
    ["Use the Year 6 grammatical terminology (subject, object, active, passive, synonym, antonym, ellipsis, hyphen, colon, semi-colon, bullet points) in discussing their writing."]]]
];

// Flat list: { code, y, s, n, t, ev }
const OBJECTIVES = [];
OBJ_RAW.forEach(([y, s, list]) => list.forEach(([t, ev], i) =>
  OBJECTIVES.push({ code: `${y === 0 ? "FS" : "Y" + y}-${s}-${i + 1}`, y, s, n: i + 1, t, ev: ev || null })));
const OBJ_BY_CODE = Object.fromEntries(OBJECTIVES.map(o => [o.code, o]));
const objOfYear = y => OBJECTIVES.filter(o => o.y === y);

/* ---------- Where each objective is taught in Nestory ---------- */

// Year group of a band (stretch bands count as Year 6)
const objBandYear = b => !b ? null : b <= 4 ? 0 : b <= 7 ? 1 : b <= 10 ? 2 : b <= 12 ? 3 : b <= 14 ? 4 : b === 15 ? 5 : 6;

// Writing pieces: [year (or list of years), genre] from the piece's ref
// Writing section units and their genre (kept in step with writing-units.js)
const OBJ_WU = {"fs-label":"caption", "fs-weekend":"recount", "y1-story":"narrative", "y1-recount":"recount", "y1-instr":"instructions", "y1-info":"report", "y1-poem":"poem", "y1-letter":"letter", "y2-story":"narrative", "y2-diary":"diary", "y2-instr":"instructions", "y2-report":"report", "y2-poem":"poem", "y2-letter":"letter", "y3-story":"narrative", "y3-play":"playscript", "y3-explain":"explanation", "y3-report":"report", "y3-advert":"persuasive", "y3-haiku":"poem", "y4-mystery":"narrative", "y4-news":"news", "y4-explain":"explanation", "y4-letter":"persuasive", "y4-bio":"biography", "y4-poem":"poem", "y5-suspense":"narrative", "y5-bio":"biography", "y5-discussion":"discussion", "y5-speech":"speech", "y5-explain":"explanation", "y5-poem":"poem", "y6-story":"narrative", "y6-formal":"letter", "y6-argument":"discussion", "y6-news":"news", "y6-review":"review", "y6-poem":"poem"};
function objWritingOf(w){
  const ref = String(w.ref || ""); let m;
  if(w.kind === "compose") return { years: [objBandYear(w.band)], genre: null };
  if((m = ref.match(/^g:(\w+):(\d)$/))) return { years: [+m[2]], genre: m[1] };
  if((m = ref.match(/^pic:(\w+):(\d)$/))) return { years: [+m[2]], genre: "description" };
  if((m = ref.match(/^(fs|y(\d))-/))) {
    const y = m[1] === "fs" ? 0 : +m[2];
    return { years: [y], genre: OBJ_WU[ref] || null };
  }
  return { years: [objBandYear(w.band)], genre: null };
}

// Short description of where the evidence comes from
function objSources(o){
  const ev = o.ev || {}, out = [], st = objTextsFor(o.code);
  if(st.length) out.push(["📚", `In ${st.length} ${st.length === 1 ? "story" : "stories"}`]);
  if(ev.sk) out.push(["📖", "Reading questions: " + ev.sk.map(s => (typeof SKILL_NAMES !== "undefined" && SKILL_NAMES[s]) || s).join(", ")]);
  if(ev.gq) out.push(["✏️", "Grammar quiz: " + ev.gq.map(id => { const t = (typeof GQ_TOPICS !== "undefined" ? GQ_TOPICS : []).find(x => x.id === id); return t ? t.title : id; }).join(", ")]);
  if(ev.wu) out.push(["✍️", ev.wu === "all" ? "Marked writing (any genre)" : "Marked writing: " + ev.wu.join(", ")]);
  return out;
}

// Objective codes linked to a grammar quiz topic (shown on the Grammar tab)
const objCodesForTopic = id => OBJECTIVES.filter(o => o.ev && o.ev.gq && o.ev.gq.includes(id) && o.s === "GP").map(o => o.code);

/* ---------- Objectives in each story ----------
   Each story teaches the reading objectives for its band's year that match the skills in its
   questions, plus the objectives for its grammar focus (below).  */
const OBJ_FOCUS = {
  "Talking in sentences": ["FS-SL-6"],
  "Words and spaces": ["FS-WR-3", "Y1-GP-1"],
  "Capital letters and full stops": ["Y1-GP-3", "FS-WC-1"],
  "Joining ideas with 'and'": ["Y1-GP-2", "FS-SL-6"],
  "Capital letters for names and I": ["Y1-GP-4"],
  "Joining with 'and'": ["Y1-GP-2"],
  "Plurals: -s and -es": ["Y1-GP-5", "Y1-SP-6"],
  "The prefix un-": ["Y1-GP-7", "Y1-SP-7"],
  "Adding -ing, -ed, -er and -est": ["Y1-GP-6", "Y1-SP-8"],
  "Question marks and exclamation marks": ["Y1-GP-3"],
  "Four kinds of sentence": ["Y2-GP-1", "Y2-GP-5"],
  "Expanded noun phrases": { 8: ["Y2-GP-2"], 13: ["Y4-GP-3"] },
  "Commas in lists": ["Y2-GP-6"],
  "Joining with and, but, or": ["Y2-GP-4"],
  "Progressive tense (-ing)": ["Y2-GP-3"],
  "Past tense": ["Y2-GP-3"],
  "Present tense": ["Y2-GP-3"],
  "Apostrophes": ["Y2-GP-7", "Y2-SP-4", "Y2-SP-5"],
  "Joining with when, if, that and because": ["Y2-GP-4"],
  "Suffixes -ness, -ful, -less and -ly": ["Y2-GP-8", "Y2-SP-7"],
  "Conjunctions for time and cause": ["Y3-GP-4", "Y3-GP-6"],
  "Adverbs and prepositions for time and cause": ["Y3-GP-6"],
  "A or an": ["Y3-GP-1"],
  "Present perfect tense": ["Y3-GP-5"],
  "Inverted commas for speech": ["Y3-GP-9"],
  "Word families": ["Y3-GP-2"],
  "Fronted adverbials": ["Y4-GP-4", "Y4-GP-9"],
  "Standard English verb forms": ["Y4-GP-2"],
  "Plural and possessive -s": ["Y4-GP-1", "Y4-GP-8", "Y4-SP-4"],
  "Pronouns and nouns for cohesion": ["Y4-GP-6"],
  "Relative clauses · parenthesis · modal verbs": ["Y5-GP-2", "Y5-GP-6", "Y5-GP-3"],
  "Parenthesis: brackets, dashes and commas": ["Y5-GP-6"],
  "Modal verbs": ["Y5-GP-3"],
  "Relative clauses": ["Y5-GP-2"],
  "Brackets and dashes in a playscript": ["Y5-GP-6"],
  "Semi-colons, colons and dashes": ["Y6-GP-7", "Y6-GP-8"],
  "The passive voice": ["Y6-GP-3"],
  "Formal and informal language": ["Y6-GP-1"],
  "Short sentences for impact": ["Y6-WC-4", "Y6-RC-14"],
  "Long sentences for description and flow": ["Y6-WC-4", "Y6-RC-14"],
  "Varying sentence structure": ["Y6-WC-4", "Y6-RC-14"],
  "Complex sentences": ["Y6-WC-4"],
  "Register and tone": ["Y6-WC-12", "Y6-GP-1"],
  "The subjunctive in formal writing": ["Y6-GP-4"],
  "Cohesion across a longer text": ["Y6-GP-5", "Y6-WC-7"],
  "Rhetorical devices": ["Y6-RC-15"],
  "Degrees of certainty": ["Y5-GP-3"],
  "Figurative language and imagery": ["Y6-RC-15"],
  "Building an argument": ["Y6-WC-1", "Y6-RC-20"]
};
function objFocusCodes(focus, band){
  const m = OBJ_FOCUS[focus]; if(!m) return [];
  return (Array.isArray(m) ? m : (m[band] || Object.values(m)[0])).filter(c => OBJ_BY_CODE[c]);
}
// { reading: [codes], grammar: [codes] } for a story
function objTextCodes(t){
  const y = objBandYear(t.band), sk = new Set((t.questions || []).map(q => q[3]).filter(Boolean));
  const reading = objOfYear(y).filter(o => (o.s === "RC" || o.s === "WR") && o.ev && o.ev.sk && o.ev.sk.some(k => sk.has(k))).map(o => o.code);
  const grammar = t.grammar && t.grammar.focus ? objFocusCodes(t.grammar.focus, t.band) : [];
  return { reading, grammar };
}
// Every objective code for a grammar quiz topic (grammar, plus spelling and writing links)
const objCodesForTopicAll = id => OBJECTIVES.filter(o => o.ev && o.ev.gq && o.ev.gq.includes(id)).map(o => o.code);
// Stories that teach a code (built once)
let OBJ_TEXT_INDEX = null;
function objTextsFor(code){
  if(!OBJ_TEXT_INDEX){ OBJ_TEXT_INDEX = {};
    (typeof TEXTS !== "undefined" ? TEXTS : []).forEach(t => { const c = objTextCodes(t); [...c.reading, ...c.grammar].forEach(k => (OBJ_TEXT_INDEX[k] = OBJ_TEXT_INDEX[k] || []).push(t)); }); }
  return OBJ_TEXT_INDEX[code] || [];
}
const objTextById = id => (typeof TEXTS !== "undefined" ? TEXTS : []).find(t => t.id === id);
// HTML list of objectives (used on the children's and teachers' pages)
const objListHTML = codes => codes.map(c => OBJ_BY_CODE[c]).filter(Boolean).map(o => `<li><b class="ocode">${o.code}</b> ${o.t.replace(/[&<>]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[x]))}</li>`).join("");

/* ---------- Evidence from children's work ----------
   data = { reads: [{band, answers}], tests: [{answers}], gram: [{topic, score}], writing: [{kind, ref, band, score, status}] }
   Returns { pct, n, from, level } or null when there is not enough evidence.
   level: "sec" 80%+ or writing level 5+, "wt" 60–79% or level 3–4, "not" below.  */
const OBJ_MIN_Q = 4;
function objEvidence(o, data){
  const ev = o.ev || {}, parts = [];
  if(!o.ev && !objTextsFor(o.code).length) return null;
  { let ok = 0, n = 0;   // grammar practice inside stories whose grammar focus teaches this objective
    (data.reads || []).forEach(r => { const t = objTextById(r.text_id); if(!t || !t.grammar || !objFocusCodes(t.grammar.focus, t.band).includes(o.code)) return;
      (r.answers || []).forEach(a => { if(a.part === "g"){ n++; if(a.ok) ok++; } }); });
    if(n >= OBJ_MIN_Q) parts.push({ pct: Math.round(ok / n * 100), n, from: `${ok}/${n} grammar practice in stories` }); }
  if(ev.sk){
    let ok = 0, n = 0;
    (data.reads || []).forEach(r => { if(objBandYear(r.band) !== o.y) return;
      (r.answers || []).forEach(a => { if(a.part === "q" && ev.sk.includes(a.skill)){ n++; if(a.ok) ok++; } }); });
    (data.tests || []).forEach(t => (t.answers || []).forEach(a => {
      if(a.part === "B" && objBandYear(a.band) === o.y && ev.sk.includes(a.skill)){ n++; if(a.ok) ok++; } }));
    if(n >= OBJ_MIN_Q) parts.push({ pct: Math.round(ok / n * 100), n, from: `${ok}/${n} reading questions` });
  }
  if(ev.gq){
    const best = ev.gq.map(id => { const s = (data.gram || []).filter(g => g.topic === id).map(g => g.score); return s.length ? Math.max(...s) : null; }).filter(v => v != null);
    if(best.length) parts.push({ pct: Math.round(best.reduce((a, b) => a + b, 0) / best.length), n: best.length, from: `grammar quiz best ${best.join("%, ")}%` });
  }
  if(ev.wu){
    const pieces = (data.writing || []).filter(w => w.status === "marked" && w.score && (w.kind === "unit" || w.kind === "compose")).filter(w => {
      const x = objWritingOf(w); if(!x.years.includes(o.y)) return false;
      return ev.wu === "all" || (x.genre && ev.wu.includes(x.genre)); }).slice(-3);
    if(pieces.length){ const avg = pieces.reduce((a, w) => a + w.score, 0) / pieces.length;
      parts.push({ pct: Math.round(avg / 7 * 100), lvl: Math.round(avg * 10) / 10, n: pieces.length, from: `writing level ${Math.round(avg * 10) / 10} (${pieces.length} ${pieces.length === 1 ? "piece" : "pieces"})` }); }
  }
  if(!parts.length) return null;
  const toLevel = p => p.lvl != null ? (p.lvl >= 5 ? 3 : p.lvl >= 3 ? 2 : 1) : (p.pct >= 80 ? 3 : p.pct >= 60 ? 2 : 1);
  const L = Math.min(...parts.map(toLevel));   // all evidence must agree before it counts as secure
  return { level: L === 3 ? "sec" : L === 2 ? "wt" : "not", from: parts.map(p => p.from).join("; "), n: parts.reduce((a, p) => a + p.n, 0) };
}

// Teacher judgements
const OBJ_STATUS = {
  not: ["Not yet", "#FBEDE7", "#9A4022"],
  wt: ["Working towards", "#FFF4DE", "#8A5A12"],
  sec: ["Secure", "#E2F1E8", "#2D6248"],
  gd: ["Greater depth", "#D9E6F7", "#2F4E7A"]
};
const OBJ_STATUS_ORDER = ["not", "wt", "sec", "gd"];
