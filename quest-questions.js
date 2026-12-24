/* =====================================================================
   SAQR AND THE INK KING: one question bank for each reading level (1 Lilac to 20 Diamond).
   Each line: sentence with _ for the gap | right answer | wrong | wrong | why | (what the speaker reads, if different)
   ===================================================================== */
const QUEST_FOCUS = [null,"Rhymes and matching pictures","First letters of words","Reading words and full stops","Reading words and joining with and","Capital letters, names and I","Joining with and, and adding -s or -es","? and !, word endings and un-","Kinds of sentence and describing words","Past and present, and joining words","Joining words, apostrophes and word endings","Time words, cause words, and a or an","Word families, speech marks and has or have","Describing phrases and correct verb forms","Possessive s and pronouns","Relative clauses, modal verbs and brackets","Semi-colons, passive voice and formal words","Strong words and sentence shape","Complex sentences and formal tone","Linking ideas and rhetorical devices","Degrees of certainty, imagery and argument"];
const QUEST_BANK = {
1:`🐱 cat rhymes with _|🎩|⚽|🐟|Cat, hat. They rhyme|Cat rhymes with… hat, ball or fish?
🐝 bee rhymes with _|🌳|🚗|🌙|Bee, tree. They rhyme|Bee rhymes with… tree, car or moon?
🐸 frog rhymes with _|🐶|🐱|🐟|Frog, dog. They rhyme|Frog rhymes with… dog, cat or fish?
⭐ star rhymes with _|🚗|🐝|🎩|Star, car. They rhyme|Star rhymes with… car, bee or hat?
🐭 mouse rhymes with _|🏠|⚽|🐟|Mouse, house. They rhyme|Mouse rhymes with… house, ball or fish?
🌙 moon rhymes with _|🥄|🐶|🌳|Moon, spoon. They rhyme|Moon rhymes with… spoon, dog or tree?
🐻 bear rhymes with _|🍐|🚗|🎩|Bear, pear. They rhyme|Bear rhymes with… pear, car or hat?
🐟 I live in the _|🌊|🌳|🏠|A fish lives in the sea|A fish says: I live in the… sea, tree or house?
🐦 A bird sits in a _|🌳|🛁|🚗|A bird sits in a tree|A bird sits in a… tree, bath or car?
☔ It is wet. I need my _|☂️|🕶️|🎈|An umbrella keeps you dry|It is raining. I need my… umbrella, sunglasses or balloon?
😴 I sleep in a _|🛏️|🛁|🚗|We sleep in a bed|I sleep in a… bed, bath or car?
🐰 A rabbit eats a _|🥕|⚽|🎩|A rabbit eats a carrot|A rabbit eats a… carrot, ball or hat?
🍎 I can eat an _|🍎|⚽|🎩|We can eat an apple|I can eat an… apple, ball or hat?
🐶 Find the same animal: _|🐶|🐱|🐟|It is a dog|Find the dog.`,
2:`🐱 _at|c|d|m|Cat starts with c|Cat. Which letter does cat start with?
🐶 _og|d|f|p|Dog starts with d|Dog. Which letter does dog start with?
☀️ _un|s|b|f|Sun starts with s|Sun. Which letter does sun start with?
🐷 _ig|p|d|b|Pig starts with p|Pig. Which letter does pig start with?
🚌 _us|b|p|g|Bus starts with b|Bus. Which letter does bus start with?
🎩 _at|h|c|b|Hat starts with h|Hat. Which letter does hat start with?
🛏️ _ed|b|r|t|Bed starts with b|Bed. Which letter does bed start with?
🐀 _at|r|h|m|Rat starts with r|Rat. Which letter does rat start with?
🐔 _en|h|p|t|Hen starts with h|Hen. Which letter does hen start with?
🥅 _et|n|p|w|Net starts with n|Net. Which letter does net start with?
🗺️ _ap|m|t|n|Map starts with m|Map. Which letter does map start with?
🔟 _en|t|h|p|Ten starts with t|Ten. Which letter does ten start with?
🐱 ca_|t|p|n|Cat ends with t|Cat. Which letter does cat end with?
☀️ su_|n|m|t|Sun ends with n|Sun. Which letter does sun end with?
🚌 bu_|s|t|n|Bus ends with s|Bus. Which letter does bus end with?`,
3:`🐟 The _ can swim.|fish|dish|shop|f-i-sh makes fish
🐑 The _ is in the pen.|sheep|ship|shop|sh-ee-p makes sheep
🌧️ It is wet in the _.|rain|ran|run|r-ai-n makes rain
🌙 I can see the _.|moon|man|mop|m-oo-n makes moon
🦆 The _ is on the pond.|duck|dock|dog|d-u-ck makes duck
👑 The _ has a big hat.|king|kick|ring|k-i-ng makes king
🐐 The _ has a nap.|goat|got|gap|g-oa-t makes goat
🌳 The cat is up a _.|tree|ten|top|t-r-ee makes tree
_ dog ran to me.|The|the|tHe|A sentence starts with a capital letter
_ can jump.|We|we|wE|A sentence starts with a capital letter
The hen is red_|.|?|a|A sentence ends with a full stop
I sat on the mat_|.|?|b|A sentence ends with a full stop
The bus _ big.|is|in|it|The bus is big
I _ to the shop.|go|get|got|I go to the shop
🛁 I am in the _.|bath|bat|back|b-a-th makes bath`,
4:`I ran _ I hid.|and|the|is|And joins two ideas
Mum _ Dad went out.|and|is|to|And joins Mum and Dad
The dog dug _ dug.|and|a|the|And joins the two words
I like jam _ toast.|and|my|was|And joins the two foods
🌟 I can see a _.|star|stop|step|s-t-ar makes star
🐸 The _ can jump.|frog|from|flag|f-r-o-g makes frog
🏕️ We slept in a _.|tent|test|ten|t-e-n-t makes tent
🍞 I had _ and jam.|bread|bed|red|b-r-ea-d makes bread
We _ in the park.|play|plays|playing|We play. She plays
_ went to the shop.|She|he|it|It is the first word, so it needs a capital letter
The frog sat on a log_|.|?|,|A sentence ends with a full stop
My hat _ too big.|was|saw|has|My hat was too big
_ is my best pal.|He|he|hE|A sentence starts with a capital letter
They _ sad.|were|where|when|They were sad
I _ a red hat.|have|having|haves|I have a red hat`,
5:`My friend is called _.|Sam|sam|sAm|A name starts with a capital letter
Mum and _ like to swim.|I|i|me|The word I is always a capital letter
We go to school on _.|Monday|monday|monDay|Days start with a capital letter
_ cat is black.|My|my|mY|A sentence starts with a capital letter
_ has a new bike.|Omar|omar|omAr|A name starts with a capital letter
I live in _.|London|london|lonDon|A place name starts with a capital letter
The sun is hot_|.|?|,|This tells us something, so it needs a full stop
We had fun at the zoo_|.|?|,|This tells us something, so it needs a full stop
Can _ come and play?|I|i|me|The word I is always a capital letter
_ is my sister.|Lina|lina|liNa|A name starts with a capital letter
My birthday is in _.|May|may|mAy|Months start with a capital letter
_ went to the park.|They|they|thEy|A sentence starts with a capital letter
We played football on _.|Friday|friday|friDay|Days start with a capital letter
The dog is asleep_|.|?|,|This tells us something, so it needs a full stop`,
6:`I washed my hands _ sat down.|and|is|the|And joins two things you did
One cat, two _.|cats|cat|cates|Add s for more than one cat
One box, two _.|boxes|boxs|box|Words ending in x add es
One bus, three _.|buses|buss|bus|Words ending in s add es
One dish, four _.|dishes|dishs|dish|Words ending in sh add es
One book, five _.|books|bookes|book|Add s for more than one book
The bird can sing _ fly.|and|the|an|And joins two things it can do
I have two _.|hands|hand|handes|Add s for more than one hand
Three _ sat on the wall.|birds|bird|birdes|Add s for more than one bird
She put on her hat _ her coat.|and|is|so|And joins the two things
Mum made two _.|wishes|wishs|wish|Words ending in sh add es
There are six _ in the pond.|ducks|duck|duckes|Add s for more than one duck
We ate our _ outside.|lunches|lunchs|lunchies|Words ending in ch add es
The frog jumped _ swam away.|and|the|an|And joins the two things it did`,
7:`Where is my hat_|?|.|,|Where asks a question
What a big dog_|!|?|,|It shows surprise, so it needs an exclamation mark
Who took my pen_|?|.|,|Who asks a question
I like red apples_|.|?|,|It tells us something, so it needs a full stop
Yesterday I _ in the garden.|played|playing|plays|Yesterday is the past, so add ed
She is _ a song.|singing|sing|sings|She is singing. It is happening now
A lion is _ than a cat.|bigger|big|biggest|Two animals: use bigger
Dad is the _ in our family.|tallest|taller|tall|Out of the whole family: use tallest
The door was locked, so we _ it.|unlocked|relocked|locked|Un means the opposite
It is not fair. It is _.|unfair|fairer|fairest|Un means not
He was sad. He was _.|unhappy|happier|happy|Un means not
Can you help me_|?|.|,|Can you… asks a question
We _ over the puddle.|jumped|jumping|jumper|It has happened, so add ed
My bag is _ than yours.|heavier|heavy|heaviest|Two bags: use heavier
How cold it is_|!|?|,|Nobody is asking. It shows a strong feeling`,
8:`What is your name_|?|.|!|It asks something: a question
Shut the door, please_|.|?|,|This is a command. It isn’t a question
What a lovely surprise it is_|!|?|,|It starts with What a: an exclamation
I bought eggs_ milk and bread.|,|.|?|Use a comma between things in a list
We saw lions_ tigers and bears.|,|.|!|Use a comma between things in a list
Mix the eggs and _ the flour.|add|adds|added|A command tells someone what to do
The _ dragon guarded the gold.|fierce|fiercely|quickly|Fierce describes the dragon
She wore a _ blue coat.|bright|brightly|softly|Bright describes the coat
How fast the horse runs_|!|?|,|It starts with How, but nobody is asking
Did you see the rainbow_|?|.|!|It asks something: a question
My _ is very soft.|pillow|quickly|sleepy|A noun names a person, place or thing
The _ kitten slept in the sun.|sleepy|sleep|slept|Sleepy describes the kitten
_ your hands before lunch.|Wash|Washed|Washes|A command tells someone what to do
A caterpillar has many legs_|.|?|,|It tells us something: a statement`,
9:`Last night we _ to the beach.|went|go|goes|Last night is the past
She is _ a letter now.|writing|wrote|write|It is happening now
They were _ when it rained.|playing|played|play|They were in the middle of playing
I was tired, _ I kept going.|but|or|that|But shows a surprise or a difference
Do you want milk _ juice?|or|but|so|Or gives a choice
He _ his bike every day.|rides|ride|riding|He rides. They ride
Yesterday Tom _ a new book.|bought|buys|buy|Yesterday is the past
We _ very happy last week.|were|was|are|We were. She was
The cat _ asleep on my bed.|is|are|were|One cat: is
I like apples, _ I don’t like pears.|but|or|if|But shows a difference
She ran fast _ won the race.|and|or|but|And joins two things that go together
The birds _ singing outside.|are|is|was|More than one bird: are
Two days ago I _ a fox.|saw|see|seen|Two days ago is the past
Hurry up, _ we will be late!|or|but|and|Or tells us what will happen if we don’t`,
10:`We stayed inside _ it was raining.|because|if|or|Because gives the reason
_ it stops raining, we can go out.|When|Or|But|When tells us the time
I _ like cold soup.|don’t|dont|do’nt|The apostrophe shows where the o was
This is _ coat.|Sara’s|Saras|Saras’|The coat belongs to Sara
The _ tail is long.|cat’s|cats|cats’s|One cat owns the tail
Be _ with that glass.|careful|careless|care|Full of care: careful
She sang _.|softly|soft|softness|Softly tells us how she sang
His _ helped everyone.|kindness|kind|kindly|Ness turns kind into a noun
You will be ill _ you eat it all.|if|but|or|If tells us what could happen
This is the toy _ I lost.|that|if|but|That tells us which toy
It was _. It had no colour.|colourless|colourful|coloured|Less means without
_ going to the park.|We’re|Were|Wer’e|We’re is short for we are
The boy walked _ to the door.|slowly|slow|slowness|Slowly tells us how he walked
_ raining again.|It’s|Its|Its’|It’s is short for it is`,
11:`Brush your teeth _ you go to bed.|before|after|because|Teeth come first, then bed
We saw _ elephant.|an|a|and|Elephant starts with a vowel sound
She waited for _ hour.|an|a|and|The h in hour is silent
He is reading _ useful book.|a|an|and|Useful starts with a y sound
It was cold, _ I wore a coat.|so|if|or|So shows the result
The cat hid _ the bed.|under|during|until|Under tells us the place
We ate popcorn _ the film.|during|under|between|During tells us when
He is crying _ he hurt his knee.|because|so|until|Because gives the cause
First we baked. _ we ate.|Then|Because|Under|Then tells us what came next
I sat _ Mia and Ben.|between|during|until|Between two people
Wait here _ I come back.|until|during|under|Until tells us how long
We were lost. _, we saw a light.|Suddenly|Because|During|Suddenly tells us how it happened
She found _ old map.|an|a|and|Old starts with a vowel sound
_ lunch, we washed the dishes.|After|Because|While|After tells us when
We left early because _ the storm.|of|off|so|Because of names the cause`,
12:`She has _ her homework.|finished|finish|finishing|Has finished: the present perfect
We _ been here before.|have|has|is|We have. She has
He _ lost his key.|has|have|is|He has. They have
“Come here!” _ Dad.|shouted|shouting|shout|Dad shouted it
_Where are you?” asked Mia.|“|”|,|Speech marks open before the words spoken
“I’m hungry,_ said Omar.|”|“|?|Speech marks close after the words spoken
Magic, magician, _: one word family.|magical|imagine|music|They all share the word magic
Sign, signal, _: one word family.|signature|single|singing|They all share the word sign
Which is related to help: _?|helpful|held|shelf|Helpful comes from help
They have _ a new song.|written|wrote|write|Have written: the present perfect
I have _ my lunch.|eaten|ate|eat|Have eaten: the present perfect
Which is related to act: _?|actor|acre|ache|An actor is someone who acts
“Sit down_” said the teacher.|,|“|:|A comma goes before the closing speech marks
Solve, solution, _: one family.|solving|sold|sofa|They all share solve
She _ never seen snow.|has|have|is|She has. They have`,
13:`_ the storm, the sea was calm.|After|Although|Because|After the storm is a fronted adverbial
Later that day_ we went home.|,|.|;|A comma follows a fronted adverbial
We _ going to the museum.|were|was|is|We were. I was
I _ my homework last night.|did|done|does|I did it. I have done it
The boy _ the red cap waved.|with|from|of|With the red cap tells us which boy
They _ it yesterday.|did|done|do|They did it. They have done it
The castle _ the hill looked empty.|on|of|off|On the hill tells us which castle
She _ the best film last week.|saw|seen|see|She saw it. She has seen it
In the distance_ a bell rang.|,|.|:|A comma follows a fronted adverbial
He should _ asked me.|have|of|had|Should have is correct, never should of
We _ given a prize.|were|was|is|We were. She was
A _ silk scarf lay on the chair.|delicate|delicately|delicacy|Delicate describes the scarf
_, the door creaked open.|Slowly|Slow|Slowness|An adverb can open a sentence
I _ any money.|haven’t|ain’t|hasn’t|I haven’t. She hasn’t
The girl _ long hair is my cousin.|with|of|by|With long hair tells us which girl`,
14:`The two _ bags were wet.|girls’|girl’s|girls|More than one girl: the apostrophe goes after s
The _ toys were everywhere.|children’s|childrens’|childrens|Children is already plural, so add ’s
One _ wing was broken.|bird’s|birds’|birds|One bird: apostrophe before s
The _ are asleep.|babies|baby’s|babies’|It is only a plural, so there is no apostrophe
Tom lost his bag. _ was upset.|He|It|They|He stands for Tom
The dogs barked. _ were hungry.|They|It|He|They stands for the dogs
All the _ desks are new.|teachers’|teacher’s|teachers|More than one teacher: s’
My _ car is red.|parents’|parents|parents’s|It belongs to both parents
I like _ with jam.|scones|scone’s|scones’|It is only a plural, so there is no apostrophe
The box broke when Mia dropped _.|it|them|her|It stands for the box
Ali and Sam lost _ way.|their|his|its|Their refers back to Ali and Sam
The _ coats hung in a row.|men’s|mens’|mens|Men is already plural, so add ’s
That book is not yours. It is _.|mine|my|me|Mine stands for my book
The oak _ leaves had fallen.|tree’s|trees|trees’s|The leaves belong to one tree
We saw three _ at the farm.|ponies|pony’s|ponies’|It is only a plural, so there is no apostrophe`,
15:`The man _ lives here is kind.|who|which|whose|Use who for people
The key _ I found is rusty.|that|who|whose|That gives information about the key
The girl _ dog barked said sorry.|whose|who|which|Whose shows that the dog is hers
This is the town _ I was born.|where|which|who|Where refers to a place
It _ rain later; take a coat.|might|must|won’t|Might means it is possible
You _ wear a seat belt. It’s the law.|must|might|could|Must means you have to
Lions, the largest African cats_ hunt.|,|.|:|A pair of commas adds extra information
The race (held in May_ was cancelled.|)|,|(|Brackets come in pairs
My aunt – a pilot _ flew us home.|–|,|)|Dashes come in pairs here
The film, _ was long, made us laugh.|which|who|whose|Which adds information about the film
The team _ won last year is back.|that|whose|where|That tells us which team
She will _ win; nobody is faster.|certainly|hardly|perhaps|Certainly shows that you are sure
I _ help you if I had time.|would|will|must|If I had… I would
Summer is the time _ we swim.|when|which|who|When refers to a time
_ he will come, but I’m not sure.|Perhaps|Definitely|Certainly|Perhaps shows doubt`,
16:`It was late_ we went home.|;|,|?|A semi-colon joins two complete sentences
Bring these_ a torch, a map and water.|:|;|,|A colon introduces a list
The cake _ eaten by the dog.|was|has|did|Passive: the cake was eaten
The window was broken _ the ball.|by|of|from|By shows who or what did it
We _ to inform you of a delay.|regret|are gutted|feel bad|Regret is formal
Please _ if you need help.|enquire|shout|holler|Enquire is formal
The letters _ sent yesterday.|were|was|had|Passive: more than one letter, so were
Some like tea_ others prefer coffee.|;|,|?|A semi-colon joins two balanced sentences
One thing was clear_ we were lost.|:|,|?|A colon introduces the explanation
The bridge _ built in 1890.|was|did|has|Passive: the bridge was built
We must _ more information.|obtain|get hold of|grab|Obtain is formal
The door creaked _ then silence.|–|)|?|A dash creates a dramatic pause
The thief _ caught by the police.|was|has|did|Passive: the thief was caught
You are _ to remain seated.|requested|told off|begged|Requested is formal and polite
We saw a man_eating shark.|-|;|,|A hyphen shows that the shark eats people`,
17:`The room was dark. Then _: a scream.|it came|coming it|it come|A short clause builds tension
She did not walk; she _ in silence.|crept|shouted|sat|Crept is a precise verb for quiet movement
The wind _ through the trees.|howled|howling|howl|Howled creates a sound and a mood
_ by the noise, she ran.|Terrified|Terrify|Terror|An -ed opening varies the sentence
_ quietly, he opened the box.|Breathing|Breathed|Breathe|An -ing opening varies the sentence
Not a sound. Not a _.|whisper|whispered|loudly|Repeating the pattern builds tension
He was _; he could not go on.|exhausted|energetic|relaxed|Exhausted is a precise word for very tired
The crowd _ in shock.|gasped|yawned|napped|Gasped shows their shock
Silence. That is a _ sentence.|minor|passive|compound|A minor sentence has no main verb
Rain fell_ thunder rolled.|;|?|(|A semi-colon balances two images
Waves _ against the rocks.|crashed|tiptoed|yawned|Crashed is vivid and precise
A sentence with one clause is _.|simple|complex|compound|One main clause makes a simple sentence
I came, I saw, I _.|conquered|conquering|conquer|Three past-tense verbs make a pattern
_ and trembling, he stood up.|Pale|Palely|Paleness|Two adjectives can open a sentence`,
18:`_ it was raining, the match went on.|Although|Because|Unless|Although introduces a contrast
_ you hurry, you will miss the train.|Unless|Because|Although|Unless means if you do not
I suggest that he _ a doctor.|see|sees|seen|After suggest that, use the subjunctive
If I _ you, I would wait.|were|am|be|If I were you: the subjunctive
The report was _ in tone.|formal|formally|formality|An adjective describes the report
We would be _ for a reply.|grateful|chuffed|buzzing|Grateful is formal
_ having studied, she felt unprepared.|Despite|Although|Because|Despite is followed by having studied
It is vital that she _ on time.|be|is being|been|It is vital that… be: the subjunctive
The results were most _.|pleasing|cool|wicked|Pleasing is formal
He left early _ he could rest.|so that|unless|whereas|So that shows purpose
_ the evidence, we agree.|Considering|Considerate|Considers|Considering means taking into account
We _ your complaint.|acknowledge|get|are on|Acknowledge is formal
_ no one was watching, he smiled.|Since|Unless|Whether|Here, since means because
Kindly _ from smoking.|refrain|pack in|quit it|Refrain is formal`,
19:`It was expensive. _, it broke at once.|However|Therefore|Similarly|However introduces a contrast
Sales fell. _, the shop closed.|As a result|However|Similarly|As a result shows the effect
Trees give shade. _, they clean the air.|Furthermore|However|Instead|Furthermore adds another point
“Who doesn’t want peace?” is a _ question.|rhetorical|closed|literal|It expects no answer
“Faster, higher, stronger” is a rule of _.|three|two|four|Three ideas in a row are memorable
“We will fight. We will win.” uses _.|repetition|simile|rhyme|We will is repeated
Some agree. Others, _, do not.|however|therefore|moreover|However shows the opposite view
_ some disagree, most support it.|While|Therefore|Moreover|While introduces an opposing view
To _, the plan has many benefits.|conclude|conclusion|concluded|To conclude sums up an argument
Cats are quiet; dogs, by _, are noisy.|contrast|result|addition|By contrast shows a difference
“Peter Piper picked” is an example of _.|alliteration|hyperbole|irony|The same sound is repeated
“I’ve told you a million times” is _.|hyperbole|a simile|a rhyme|It is a deliberate exaggeration
Tom left. _ absence was noted.|His|Its|Their own|His refers back to Tom
The first plan failed; the _ worked.|latter|former|first|Latter means the second of two`,
20:`The evidence _ that he is right.|suggests|guesses|asks|Suggests is cautious and precise
It is _ certain, though not proven.|almost|never|barely|Almost leaves room for doubt
The city was a _ of noise.|sea|like|loudly|A metaphor says one thing is another
Hope _ in her chest like a bird.|fluttered|existed|occurred|Fluttered extends the bird image
Critics _ that the plan is costly.|argue|argument|arguable|Critics argue: subject and verb
This claim is _ by three studies.|supported|supporting|supportive|Passive: it is supported by studies
_, there are two sides to this.|Admittedly|Undoubtable|Admitted|Admittedly accepts a point against you
The wind whispered. It is being _.|personified|rhymed|listed|The wind acts like a person
The results _ show a trend; it is unclear.|may|must|do|May shows caution
The opposing view has _ too.|merit|merits it|meriting|Merit means value or worth
“Time is a thief” is a _.|metaphor|simile|rhyme|It says time is a thief, without like or as
To _ this point, consider Rome.|illustrate|illustration|illustrated|To illustrate means to give an example
The proof is _: it cannot be denied.|conclusive|doubtful|tentative|Conclusive leaves no doubt
One could _ that rules help us.|argue|argues|arguing|After could, use the plain verb`
};
function questList(band){ return (QUEST_BANK[band] || "").split("\n").map(l => { const [q, a, b, c, why, say] = l.split("|"); return { q, ans: a, opts: [a, b, c], why, say: say || "", band }; }); }
if(typeof module !== "undefined") module.exports = { QUEST_BANK, QUEST_FOCUS, questList };
