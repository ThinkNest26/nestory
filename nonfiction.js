/* =====================================================================
   NON-FICTION PICTURE PROMPTS (from "10 Non-Fiction Picture Prompts
   for Writing"): a photo, a kind of writing, three questions to think
   about, and the writing task. The questions become the plan boxes.
   [key, kind, title, questions, task, genre used for the checklist, icon]
   ===================================================================== */
const NF_INTRO = "Ten pictures. Ten true stories to tell. Look closely, ask questions, find out more, then write what is real.";
const NF_RAW = [
 ["bee", "Explain", "One small insect, a huge job", ["What is the bee doing in this photo?", "What is pollination, and why do plants need it?", "Which foods on your table would disappear without bees?"], "Write an explanation, 1 to 2 paragraphs", "explanation", "🐝"],
 ["volcano", "News report", "Breaking news from the crater", ["Who, what, where, when and why: can you answer all five?", "What causes a volcano to erupt?", "How do people nearby stay safe?"], "Write a news report with a headline", "news", "🌋"],
 ["recycling", "Persuade", "Convince your school to sort its waste", ["What is happening in this photo, and why does it matter?", "What is one fact that supports your argument?", "What would you ask every student to do?"], "Write a persuasive letter to your principal", "persuasive", "♻️"],
 ["astronaut", "Research and inform", "A day in orbit", ["What do astronauts eat, drink and wear?", "How do they sleep and exercise without gravity?", "Why is exercise so important in space?"], "Write an information text with subheadings", "report", "🚀"],
 ["reef", "Describe and explain", "Why a reef is called the rainforest of the sea", ["Which living things can you spot here?", "Who eats whom? Sketch a mini food chain.", "What threatens reefs, and what can help?"], "Write a descriptive explanation, 2 paragraphs", "explanation", "🐠"],
 ["desert", "Field guide", "Surviving the sand", ["How do desert plants and animals cope with heat and little water?", "How have people lived here for centuries?", "What would you pack for a desert trip, and why?"], "Write a field guide entry for one desert survivor", "report", "🏜️"],
 ["wind", "Compare", "Wind, oil or sun?", ["How do turbines turn moving air into electricity?", "Compare two energy sources: one benefit and one drawback each.", "Which would you choose for your country, and why?"], "Write a comparison, then give your recommendation", "discussion", "🌬️"],
 ["firefighter", "Profile", "A day on the job", ["What equipment can you see, and what does each piece do?", "What skills and training does this work need?", "Write five questions you would ask a firefighter."], "Write an interview or a short profile", "interview", "🚒"],
 ["farm", "Process", "From field to plate", ["What is happening in this photo?", "List the steps a crop takes before it reaches a shop.", "Who else helps along the way?"], "Write a how-it-gets-to-you sequence", "explanation", "🌾"],
 ["city", "Then and now", "How a city grows", ["Describe what you see: buildings, roads, light, space.", "What do you think this place looked like 100 years ago?", "What does a city need in order to grow?"], "Write a then-and-now comparison after some research", "report", "🏙️"]];
const NF = NF_RAW.map(([key, kind, title, qs, task, genre, icon], i) => ({ key, n: i + 1, kind, title, qs, task, genre, icon }));
const NF_BY = Object.fromEntries(NF.map(x => [x.key, x]));
function nfPic(key, cls){ const x = NF_BY[key]; return x ? `<img class="${cls || "scene"}" src="scenes/nf-${key}.jpg" alt="${x.title.replace(/"/g, "&quot;")}" loading="lazy" style="width:100%;height:auto;aspect-ratio:4/3;object-fit:cover">` : ""; }
function nfTask(key, y){ const x = NF_BY[key], band = WU_BAND[Math.max(0, Math.min(6, y))];
  return { kind: "unit", ref: "nf:" + key + ":" + y, band, genre: x.genre, nf: key, title: `${x.icon} ${x.kind}: ${x.title}`, prompt: x.task + ".", plan: x.qs.slice(), check: wChecklist(x.genre, band), target: wTarget(band) }; }
