/* =====================================================================
   NESTORY WRITING
   Composition tasks after reading, deeper comprehension questions, the
   writing checklist for each band and the teacher's 1–7 marking scale.
   Shared by read.html (children) and app.html (teachers).
   ===================================================================== */

// The 7 attainment levels used on report cards
const W_LEVELS = [null,
  ["1", "Beginning", "Needs a lot of adult help; ideas are not yet clear."],
  ["2", "Emerging", "Some ideas are clear; basic sentence punctuation is starting to appear."],
  ["3", "Developing", "Ideas are mostly in order; uses some of the features of this kind of writing."],
  ["4", "Approaching", "Clear ideas in order; uses most features and the band's grammar with some errors."],
  ["5", "Meeting", "Writing fits its purpose and reader; uses the features and grammar for this band accurately."],
  ["6", "Secure", "Confident, well-organised writing; chooses words and sentences for effect."],
  ["7", "Exceeding", "Ambitious, polished writing that goes beyond the band's expectations."]];
const W_ANS = { 2: ["✅", "Correct"], 1: ["🟡", "Partly"], 0: ["🔁", "Not yet"] };

// Stage from band: early (FS), ks1 (Y1–Y2), lks2 (Y3–Y4), uks2 (Y5–Y6 and stretch)
const wStage = b => b <= 4 ? "early" : b <= 10 ? "ks1" : b <= 14 ? "lks2" : "uks2";
const wTarget = b => b <= 2 ? 6 : b <= 4 ? 20 : b <= 7 ? 40 : b <= 10 ? 80 : b <= 12 ? 150 : b <= 14 ? 200 : b <= 16 ? 300 : 400;

// What kind of writing goes with each kind of text
const W_TYPE = { "Story": "narrative", "Fable": "narrative", "Folk tale": "narrative", "Picture book": "narrative", "Caption book": "caption",
  "Recount": "recount", "Diary": "diary", "Biography": "biography", "News report": "news",
  "Information": "report", "Report": "report", "Description": "description", "Instructions": "instructions", "Rules": "instructions",
  "Explanation": "explanation", "Letter": "letter", "Letters": "letter", "Persuasive": "persuasive", "Advert": "persuasive", "Speech": "speech",
  "Notice": "persuasive", "Notices": "persuasive", "Review": "review", "Reviews": "review", "Discussion": "discussion", "Argument": "discussion",
  "Poem": "poem", "Playscript": "playscript", "Interview": "interview" };

// name, icon, prompt (title of the text read), plan boxes by stage, features by stage
const GENRES = {
  caption: { name: "Captions", icon: "🏷️", prompt: t => `Draw a picture and write a caption for it, like the pages in “${t}”.`,
    plan: { early: ["What is in my picture?"] }, feat: { early: ["My caption says what is in the picture"] } },
  narrative: { name: "Story", icon: "📖", prompt: t => `Write your own story inspired by “${t}”. You could change the main character, the place or the ending.`,
    plan: { early: ["Who is in my story?", "What happens?"], ks1: ["Who is in my story?", "Where is it set?", "Beginning: what happens first?", "Middle: what goes wrong?", "End: how is it sorted out?"],
      lks2: ["Characters (what are they like?)", "Setting (what can you see, hear and feel?)", "Opening", "Build-up", "Problem", "Resolution", "Ending"],
      uks2: ["Characters and how they change", "Setting and atmosphere", "Opening hook", "Build-up", "Problem / climax", "Resolution", "Ending that links back to the start"] },
    feat: { early: ["My story has a character"], ks1: ["My story has a beginning, a middle and an end", "I used words to describe the characters or the place", "I wrote in the past tense"],
      lks2: ["I used paragraphs for each part of the story", "I described the setting using my senses", "I used speech with inverted commas", "I used time openers (later, suddenly, after that)"],
      uks2: ["My opening hooks the reader", "I showed how characters feel through what they say and do", "I built up tension before the problem", "I varied my sentences for effect", "My paragraphs link together"] } },
  recount: { name: "Recount", icon: "🗓️", prompt: t => `Write a recount of something you did or saw, like “${t}”. Tell the events in the order they happened.`,
    plan: { early: ["What did I do?"], ks1: ["Who, where and when?", "First…", "Next…", "Then…", "Finally… and how I felt"], lks2: ["Opening: who, what, where, when", "Event 1", "Event 2", "Event 3", "Closing: how I felt and why"], uks2: ["Orientation", "Events in order", "Key moment", "Reflection: what it meant to me"] },
    feat: { early: ["I said what I did"], ks1: ["I wrote events in order", "I used time words (first, next, then, finally)", "I wrote in the past tense", "I said how I felt"],
      lks2: ["My opening tells who, what, where and when", "I used paragraphs for each event", "I used fronted adverbials of time", "My ending reflects on the events"],
      uks2: ["My opening orientates the reader", "I chose the most important details", "I used a range of time adverbials", "I mixed facts with my thoughts and feelings", "My ending reflects on the experience"] } },
  diary: { name: "Diary entry", icon: "📔", prompt: t => `Write a diary entry about an exciting or important day, like “${t}”.`,
    plan: { early: ["What happened today?"], ks1: ["Dear Diary… what day is it?", "What happened first?", "What happened next?", "How did I feel?"], lks2: ["Date and greeting", "Events of the day", "My thoughts and feelings", "What I hope for tomorrow"], uks2: ["Date and greeting", "Events of the day", "Thoughts, feelings and worries", "Reflection and looking ahead"] },
    feat: { early: ["I said what happened"], ks1: ["I wrote in the first person (I, we)", "I wrote in the past tense", "I said how I felt"], lks2: ["I wrote in the first person", "I shared my thoughts and feelings", "I used time openers"], uks2: ["My voice sounds personal and informal", "I showed my thoughts and feelings", "I reflected on why the day mattered"] } },
  biography: { name: "Biography", icon: "👤", prompt: t => `Write a short biography of a person you admire, like “${t}”.`,
    plan: { ks1: ["Who is the person?", "When were they born?", "What did they do?", "Why are they important?"], lks2: ["Introduction: who and why", "Early life", "Main achievements", "Later life", "Why we remember them"], uks2: ["Introduction: who and why they matter", "Early life", "Turning point", "Achievements", "Legacy"], early: ["Who is the person?"] },
    feat: { early: ["I named the person"], ks1: ["I wrote in the third person (he, she, they)", "I wrote events in order", "I used the past tense"], lks2: ["I used paragraphs in time order", "I included dates", "I explained why the person is important"], uks2: ["I selected the most important events", "I used a formal tone", "I explained the person's legacy", "I linked paragraphs with adverbials"] } },
  news: { name: "News report", icon: "📰", prompt: t => `Write a news report about a real or imaginary event, like “${t}”.`,
    plan: { ks1: ["Headline", "What happened?", "Who and where?", "What did someone say?"], lks2: ["Headline", "Opening: who, what, where, when, why", "More details", "A quote from a witness", "What happens next"], uks2: ["Headline", "Lead paragraph (5 Ws)", "Details in order of importance", "Quotes", "Closing: what next"], early: ["What happened?"] },
    feat: { early: ["I said what happened"], ks1: ["I wrote a headline", "I said who, what and where"], lks2: ["My headline grabs attention", "My first paragraph answers who, what, where, when and why", "I included a quote", "I wrote in the past tense"], uks2: ["I used a formal, factual tone", "I included direct and reported speech", "I put the most important facts first", "I used the passive voice where it fits"] } },
  report: { name: "Information text", icon: "📚", prompt: t => `Write an information text about a topic you know well (an animal, a place or a hobby), like “${t}”.`,
    plan: { early: ["What is my topic?", "One fact"], ks1: ["Title", "What is it?", "Fact 1", "Fact 2", "Fact 3"], lks2: ["Title", "Introduction", "Subheading 1 and facts", "Subheading 2 and facts", "Subheading 3 and facts", "Interesting ending"], uks2: ["Title", "Introduction", "Section 1", "Section 2", "Section 3", "Conclusion / did you know?"] },
    feat: { early: ["I wrote a fact"], ks1: ["I wrote a title", "I wrote facts, not a story", "I wrote in the present tense"], lks2: ["I used subheadings", "I grouped facts in paragraphs", "I used technical words", "I wrote in the present tense"], uks2: ["My introduction tells the reader what the text is about", "I organised facts under subheadings", "I used technical vocabulary and explained it", "I used a formal, impersonal tone"] } },
  description: { name: "Description", icon: "🎨", prompt: t => `Write a description of a place or a character, like “${t}”. Help your reader picture it.`,
    plan: { early: ["What am I describing?"], ks1: ["What can I see?", "What can I hear?", "What can I smell or feel?", "How does it make me feel?"], lks2: ["What can I see? (near and far)", "Sounds", "Smells and textures", "Mood and feelings"], uks2: ["Overall impression", "Close-up details", "Sounds, smells and textures", "Mood / atmosphere", "Final image"] },
    feat: { early: ["I said what it looks like"], ks1: ["I used adjectives", "I used my senses"], lks2: ["I used expanded noun phrases", "I used my senses", "I used a simile"], uks2: ["I used figurative language (simile, metaphor, personification)", "I created an atmosphere", "I chose precise vocabulary", "I varied sentence length for effect"] } },
  instructions: { name: "Instructions", icon: "🧾", prompt: t => `Write instructions for something you know how to do, like “${t}”.`,
    plan: { early: ["What am I making or doing?", "First step"], ks1: ["Title: How to…", "What you need", "Step 1", "Step 2", "Step 3", "Last step"], lks2: ["Title: How to…", "Introduction", "What you need", "Numbered steps", "Tip or warning"], uks2: ["Title", "Purpose", "Equipment list", "Method steps", "Tips and warnings", "Final check"] },
    feat: { early: ["I said what to do"], ks1: ["I wrote a title", "I listed what you need", "I numbered the steps", "I started steps with bossy verbs (cut, mix, put)"], lks2: ["I used command verbs", "I used time words or numbers", "I added adverbs (carefully, slowly)", "I gave a tip"], uks2: ["Every step is clear and in order", "I used imperative verbs", "I added detail with adverbials", "I spoke directly to the reader"] } },
  explanation: { name: "Explanation", icon: "⚙️", prompt: t => `Write an explanation of how or why something happens (for example, how a plant grows), like “${t}”.`,
    plan: { ks1: ["What am I explaining?", "First…", "This makes…", "Finally…"], lks2: ["Title (How / Why…?)", "Introduction", "Step 1 and why", "Step 2 and why", "Step 3 and why", "Summary"], uks2: ["Title", "Introduction", "Cause and effect paragraphs", "Diagram label ideas", "Summary"], early: ["What am I explaining?"] },
    feat: { early: ["I explained something"], ks1: ["I wrote steps in order", "I used because"], lks2: ["I used cause words (because, so, as a result)", "I wrote in the present tense", "I used technical words"], uks2: ["I explained causes and effects clearly", "I used conjunctions and adverbials for cause", "I used the passive voice", "I wrote a summary"] } },
  letter: { name: "Letter", icon: "✉️", prompt: t => `Write a letter to someone, like “${t}”. Say why you are writing.`,
    plan: { early: ["Who am I writing to?", "What do I want to say?"], ks1: ["Dear…", "Why I am writing", "What I want to tell them", "Love from / From…"], lks2: ["Address and date", "Greeting", "Reason for writing", "Main points (paragraphs)", "Closing and sign-off"], uks2: ["Address and date", "Greeting", "Opening: purpose", "Main points", "Closing and polite sign-off"] },
    feat: { early: ["I wrote Dear…"], ks1: ["I started with Dear…", "I said why I am writing", "I signed my name"], lks2: ["I set out the letter correctly", "I used paragraphs", "I used the right tone for my reader"], uks2: ["The layout is correct", "My tone fits my reader (formal or informal)", "My paragraphs each have one main point", "My closing matches my greeting"] } },
  persuasive: { name: "Persuasive writing", icon: "📣", prompt: t => `Write to persuade your reader, like “${t}”. Choose something you believe in.`,
    plan: { ks1: ["What do I want?", "Reason 1", "Reason 2", "Ending"], lks2: ["Title / slogan", "My opinion", "Reason 1 + evidence", "Reason 2 + evidence", "Reason 3 + evidence", "Call to action"], uks2: ["Headline / slogan", "Opening statement", "Point + evidence + explanation", "Point + evidence + explanation", "Answer the other side", "Strong conclusion"], early: ["What do I want?"] },
    feat: { early: ["I said what I want"], ks1: ["I said what I think", "I gave reasons using because"], lks2: ["I gave at least three reasons", "I used persuasive words (amazing, must, everyone)", "I asked the reader a question", "I ended with a call to action"], uks2: ["I used rhetorical questions", "I used facts and evidence", "I answered an opposing view", "I used modal verbs (should, must)", "My conclusion is powerful"] } },
  speech: { name: "Speech", icon: "🎤", prompt: t => `Write a speech to give to your class, like “${t}”. What do you want your audience to think or do?`,
    plan: { ks1: ["What is my speech about?", "Point 1", "Point 2", "Thank you"], lks2: ["Greeting", "Main message", "Point 1", "Point 2", "Point 3", "Ending"], uks2: ["Hook to grab the audience", "Main message", "Point 1", "Point 2", "Point 3", "Memorable ending"], early: ["What is my speech about?"] },
    feat: { early: ["I said my idea"], ks1: ["I spoke to my audience", "I gave reasons"], lks2: ["I spoke directly to my audience (you, we)", "I gave reasons", "I ended clearly"], uks2: ["I hooked my audience", "I used rhetorical devices (questions, groups of three, repetition)", "My message is clear", "My ending is memorable"] } },
  review: { name: "Review", icon: "⭐", prompt: t => `Write a review of a book, film or game you know, like “${t}”.`,
    plan: { ks1: ["What is it called?", "What is it about?", "What I liked", "Stars out of 5"], lks2: ["Title and author", "What it is about (no spoilers!)", "What I liked", "What could be better", "Who would enjoy it"], uks2: ["Introduction", "Summary without spoilers", "Strengths", "Weaknesses", "Recommendation and rating"], early: ["What is it called?"] },
    feat: { early: ["I said what I liked"], ks1: ["I said what it is about", "I gave my opinion", "I gave a reason"], lks2: ["I didn't give away the ending", "I gave my opinion with reasons", "I said who would enjoy it"], uks2: ["I balanced strengths and weaknesses", "I used evidence from the book, film or game", "My recommendation is clear"] } },
  discussion: { name: "Discussion", icon: "⚖️", prompt: t => `Write a discussion about a question with two sides, like “${t}”. Give both sides, then your own view.`,
    plan: { ks1: ["The question", "Some people think…", "Other people think…", "I think…"], lks2: ["Introduction: the question", "Arguments for", "Arguments against", "My conclusion"], uks2: ["Introduction: the issue", "Arguments for + evidence", "Arguments against + evidence", "Balanced conclusion and my view"], early: ["The question"] },
    feat: { early: ["I said what I think"], ks1: ["I gave both sides", "I said what I think"], lks2: ["I wrote arguments for and against", "I used linking words (however, on the other hand)", "I gave my view at the end"], uks2: ["I stayed balanced until the conclusion", "I used evidence", "I used formal language", "I used adverbials of contrast (however, nevertheless)"] } },
  poem: { name: "Poem", icon: "🎵", prompt: t => `Write your own poem, like “${t}”. Choose a subject you can picture clearly.`,
    plan: { early: ["What is my poem about?", "Rhyming words"], ks1: ["My subject", "Words for what I see", "Words for what I hear", "Rhyming pairs"], lks2: ["My subject", "Sense words", "A simile", "Pattern or rhyme"], uks2: ["Subject and feeling", "Images (simile, metaphor)", "Sound (rhyme, alliteration)", "Structure (verses, repetition)"] },
    feat: { early: ["My poem has a rhyme or a pattern"], ks1: ["I used describing words", "I used rhyme or repetition"], lks2: ["I used a simile", "I used interesting verbs", "I set it out in lines and verses"], uks2: ["I used imagery (simile, metaphor, personification)", "I used sound effects (alliteration, rhyme, rhythm)", "Every word was chosen carefully"] } },
  playscript: { name: "Playscript", icon: "🎭", prompt: t => `Write a short playscript scene with two or three characters, like “${t}”.`,
    plan: { ks1: ["Characters", "Where are they?", "What happens?"], lks2: ["Cast list", "Setting", "What happens (beginning, middle, end)", "Stage directions"], uks2: ["Cast list", "Scene setting", "Conflict", "How it is resolved", "Stage directions for mood"], early: ["Who is in it?"] },
    feat: { early: ["I named the characters"], ks1: ["I wrote the character's name before they speak"], lks2: ["I set out the cast list and the setting", "I wrote names on the left and no inverted commas", "I added stage directions in brackets"], uks2: ["The dialogue shows each character's personality", "Stage directions are in the present tense", "The scene has a clear conflict"] } },
  interview: { name: "Interview", icon: "🎙️", prompt: t => `Write an interview with someone interesting (real or imaginary), like “${t}”.`,
    plan: { ks1: ["Who am I interviewing?", "Question 1 and answer", "Question 2 and answer"], lks2: ["Introduction", "Questions and answers", "Thank you"], uks2: ["Introduction to the person", "Open questions and answers", "Follow-up question", "Closing"], early: ["Who am I talking to?"] },
    feat: { early: ["I asked a question"], ks1: ["My questions end with a question mark"], lks2: ["I used open questions (how, why, what)", "I set out questions and answers clearly"], uks2: ["I introduced the person", "I used open and follow-up questions", "The answers sound like the person speaking"] } }
};

// Grammar focus of the band (from BANDS) turned into checklist lines
function wBandGrammar(b){ if(typeof BANDS === "undefined" || !BANDS[b]) return []; return String(BANDS[b][6]).split(/;\s*/).filter(Boolean).map(s => "Grammar: " + s.charAt(0).toUpperCase() + s.slice(1)); }
const W_BASIC = {
  early: ["I left finger spaces", "I started with a capital letter", "I ended with a full stop", "I read it back to an adult"],
  ks1: ["Every sentence starts with a capital letter and ends with . ? or !", "I joined ideas with and, but, because", "I read my writing back to check it makes sense"],
  lks2: ["I used paragraphs", "I used a range of conjunctions", "I checked my spelling and punctuation"],
  uks2: ["My paragraphs link together", "I varied my sentences", "I edited and improved my vocabulary", "I proof-read for spelling and punctuation"] };
function wChecklist(genre, b){ const st = wStage(b), G = GENRES[genre] || GENRES.narrative; return [...new Set([...(G.feat[st] || G.feat.ks1 || []), ...wBandGrammar(b).slice(0, 2), ...W_BASIC[st]])]; }
function wPlan(genre, b){ const st = wStage(b), G = GENRES[genre] || GENRES.narrative; return G.plan[st] || G.plan.ks1 || G.plan.early; }
function writeTaskFor(t){ const genre = W_TYPE[t.type] || "narrative", G = GENRES[genre] || GENRES.narrative;
  return { kind: "compose", ref: t.id, band: t.band, genre, title: `${G.icon} ${G.name}: like “${t.title}”`, prompt: G.prompt(t.title), plan: wPlan(genre, t.band), check: wChecklist(genre, t.band), target: wTarget(t.band) }; }

/* ---------- deeper questions made from each text ----------
   The same text always gives the same questions (seeded by its id).
   kinds: vocab (pick the meaning), copy (find and copy a word), order (put events in order), write (short written answer for the teacher) */
function wSeed(s){ let h = 2166136261; for(const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
const W_ORDERED = new Set(["Story", "Fable", "Folk tale", "Recount", "Diary", "Biography", "Instructions", "News report"]);
const W_WRITE_Q = {
  ks1: { story: ["How do you think the main character felt at the end? How do you know?", "What was your favourite part? Why?", "What do you think might happen next? Why?"],
         info: ["What is the most interesting fact you learned? Why?", "Write one question you would still like to ask about this topic.", "Why do you think the writer wrote this text?"],
         poem: ["Which line of the poem did you like best? Why?", "How does the poem make you feel? Why?"] },
  lks2: { story: ["How does the main character change from the beginning to the end? Use the text to explain.", "Why do you think the character acted the way they did? Give evidence.", "Predict what might happen next. Use clues from the text."],
         info: ["Summarise the main idea of this text in one or two sentences.", "Why has the writer organised the text in this way?", "Which fact surprised you most? Explain why."],
         poem: ["What is the poem mostly about? Use words from the poem to explain.", "Find a word the poet chose carefully. Why is it a good choice?"] },
  uks2: { story: ["How does the writer build tension or atmosphere? Refer to the text.", "What impression do you get of the main character? Use evidence from the text.", "Summarise the most important events in no more than three sentences."],
         info: ["What is the writer's purpose, and how do you know?", "Summarise the key points of this text in three sentences.", "Is this text fact, opinion or both? Explain with examples."],
         poem: ["What is the main theme of the poem? Explain using quotations.", "Choose an image from the poem. What does it make you think or feel, and why?"] } };
function deepQs(t, poolVocab){
  const R = wSeed(t.id), pick = a => a[Math.floor(R() * a.length)], out = [], b = t.band, st = wStage(b);
  if(b <= 2) return out;
  const vocab = Object.entries(t.vocab || {});
  // order events (stories, recounts, instructions)
  if(b >= 3 && W_ORDERED.has(t.type) && t.text.length >= 4){
    const n = b <= 8 ? 3 : 4, step = (t.text.length - 1) / (n - 1), idx = [...new Set(Array.from({ length: n }, (_, k) => Math.round(k * step)))];
    const items = idx.map(i => { const s = t.text[i].split(/(?<=[.!?])\s+/)[0]; return s.length > 110 ? s.slice(0, 107) + "…" : s; });
    if(new Set(items).size === items.length) out.push({ kind: "order", q: b <= 8 ? "Put these in the order they happen in the text." : "Number these events in the order they happen.", items, skill: "sequencing" });
  }
  if(b >= 5 && vocab.length){
    const [w, m] = pick(vocab);
    const others = (poolVocab || []).filter(([x, d]) => x.toLowerCase() !== w.toLowerCase() && d !== m);
    if(b >= 8 && R() < .5){ out.push({ kind: "copy", q: `Find and copy one word from the text that means: “${m}”.`, a: w, skill: "vocabulary" }); }
    else if(others.length >= 2){ const o = []; while(o.length < 2){ const x = pick(others)[1]; if(!o.includes(x)) o.push(x); } out.push({ kind: "vocab", q: `What does “${w}” mean in this text?`, opts: [m, ...o], a: 0, skill: "vocabulary" }); }
  }
  if(b >= 5){ const kind = t.type === "Poem" ? "poem" : W_ORDERED.has(t.type) || t.type === "Playscript" ? "story" : "info", S = W_WRITE_Q[st === "early" ? "ks1" : st] || W_WRITE_Q.ks1;
    out.push({ kind: "write", q: pick(S[kind]), skill: kind === "info" ? "summarising" : "inference" }); }
  return out;
}
const wWords = s => (String(s || "").trim().match(/[A-Za-z0-9’']+/g) || []).length;
