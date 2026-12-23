/* =====================================================================
   NESTORY READING BUDDIES, ARABIC SIDE (رفيق القراءة)
   Works like buddies.js on the English side. The chosen buddy is shared by both sides;
   cards here are earned by finishing Arabic stories (one for every 5 different stories).
   Buddies never appear while a child is reading, or in any test, check, paper or quiz.
   ===================================================================== */
const NSBuddyAr = (() => {
const PER_CARD = 5;
// id, girl?, name, title, superpower, loves, finds tricky, what helps, saying. Same order as the English cards.
const TEAM = [
  ["aria",1,"آرْيَا","صَاحِبَةُ الْحُلُولِ الْهَادِئَةُ","مِثْلَ الْمَاءِ، تَجِدُ دَائِمًا طَرِيقًا حَوْلَ الْمُشْكِلَةِ.","قِرَاءَةَ الْقِصَصِ وَكِتَابَتَهَا","التَّحَدُّثُ أَمَامَ مَجْمُوعَةٍ كَبِيرَةٍ","تَتَدَرَّبُ مَعَ صَدِيقَةٍ وَاحِدَةٍ أَوَّلًا.","هُنَاكَ دَائِمًا طَرِيقٌ."],
  ["zeno",0,"زِينُو","الشَّرَارَةُ السَّرِيعَةُ","يَكْتَشِفُ أَنْمَاطَ الْأَعْدَادِ فِي لَمْحِ الْبَصَرِ.","الْحِسَابَ الذِّهْنِيَّ وَجَدَاوِلَ الضَّرْبِ","التَّمَهُّلُ لِمُرَاجَعَةِ عَمَلِهِ","يَعُدُّ إِلَى ثَلَاثَةٍ، ثُمَّ يُرَاجِعُ مَرَّةً وَاحِدَةً.","فَكِّرْ بِسُرْعَةٍ، وَرَاجِعْ بِعِنَايَةٍ!"],
  ["ember",1,"إِمْبَر","الْمُخْتَرِعَةُ","تُحَوِّلُ الْأَشْيَاءَ الْعَادِيَّةَ إِلَى أَدَوَاتٍ ذَكِيَّةٍ.","التَّصْمِيمَ وَالتِّكْنُولُوجْيَا","الِالْتِزَامُ بِفِكْرَةٍ وَاحِدَةٍ","تُنْهِي جُزْءًا صَغِيرًا قَبْلَ أَنْ تَبْدَأَ الْجُزْءَ التَّالِيَ.","مَاذَا لَوْ جَرَّبْنَا طَرِيقَةً أُخْرَى؟"],
  ["orin",0,"أُورِين","الْقَوِيُّ الثَّابِتُ","قَوِيٌّ، يُعْتَمَدُ عَلَيْهِ، وَلَا يَسْتَسْلِمُ أَبَدًا.","الْجِبَالَ وَالصُّخُورَ وَالرِّيَاضَةَ","طَلَبُ الْمُسَاعَدَةِ","يَتَذَكَّرُ أَنَّ أَفْرَادَ الْفَرِيقِ الْقَوِيِّ يُسَاعِدُ بَعْضُهُمْ بَعْضًا.","خُطْوَةً خُطْوَةً نَصِلُ."],
  ["naya",1,"نَايَا","صَدِيقَةُ النَّبَاتَاتِ","تُسَاعِدُ أَيَّ نَبْتَةٍ عَلَى النُّمُوِّ، وَأَيَّ صَدِيقٍ أَيْضًا.","النَّبَاتَاتِ وَالطَّبِيعَةَ","الِانْتِظَارُ","تَكْتُبُ كُلَّ يَوْمٍ تَغَيُّرًا صَغِيرًا لَاحَظَتْهُ.","بُذُورٌ صَغِيرَةٌ، وَتَغْيِيرَاتٌ كَبِيرَةٌ."],
  ["kiro",0,"كِيرُو","صَاحِبُ الْعَقْلِ الْهَادِئِ","يَبْقَى هَادِئًا عِنْدَمَا يَبْدُو كُلُّ شَيْءٍ صَعْبًا.","التَّجَارِبَ الْعِلْمِيَّةَ","إِخْبَارُ الْآخَرِينَ عِنْدَمَا يَقْلَقُ","يَخْتَارُ شَخْصًا وَاحِدًا يَثِقُ بِهِ وَيُخْبِرُهُ.","اِهْدَأْ، وَفَكِّرْ بِوُضُوحٍ."],
  ["viola",1,"فِيُولَا","النَّجْمَةُ اللَّامِعَةُ","تُسَاعِدُ الْآخَرِينَ عَلَى الشُّعُورِ بِالشَّجَاعَةِ.","التَّمْثِيلَ وَرِوَايَةَ الْقِصَصِ","تَرْكُ الْآخَرِينَ يَبْدَؤُونَ أَوَّلًا","تَسْتَمِعُ إِلَى فِكْرَتَيْنِ قَبْلَ أَنْ تَقُولَ فِكْرَتَهَا.","تَقَدَّمْ، وَلْنَتَأَلَّقْ مَعًا!"],
  ["rayan",0,"رَيَّان","صَدِيقُ الْحَيَوَانَاتِ","يَفْهَمُ مَا تَشْعُرُ بِهِ الْحَيَوَانَاتُ وَمَا تَحْتَاجُ إِلَيْهِ.","الْحَيَوَانَاتِ وَبِيئَاتِهَا","الْجُلُوسُ سَاكِنًا وَقْتًا طَوِيلًا","يَأْخُذُ اسْتِرَاحَةَ حَرَكَةٍ قَصِيرَةً، ثُمَّ يَعُودُ.","لِكُلِّ مَخْلُوقٍ قِصَّةٌ."],
  ["sonara",1,"سُونَارَا","الْمُسْتَمِعَةُ الْبَارِعَةُ","تَسْمَعُ أَصْوَاتًا خَافِتَةً لَا يَنْتَبِهُ إِلَيْهَا أَحَدٌ.","الْمُوسِيقَى وَالْإِمْلَاءَ","الْعَمَلُ فِي الْأَمَاكِنِ الصَّاخِبَةِ","تَجِدُ رُكْنًا هَادِئًا، وَتَأْخُذُ ثَلَاثَةَ أَنْفَاسٍ بَطِيئَةٍ.","أَصْغِ جَيِّدًا، فَهُنَاكَ الْمَزِيدُ لِتَسْمَعَهُ."],
  ["atlas",0,"أَطْلَس","الْمُفَكِّرُ الْكَبِيرُ","يَرَى كَيْفَ يَرْتَبِطُ كُلُّ شَيْءٍ بِغَيْرِهِ.","الْفَضَاءَ وَالْكَوَاكِبَ","الِانْتِبَاهُ إِلَى التَّفَاصِيلِ الصَّغِيرَةِ","يَسْتَخْدِمُ قَائِمَةً، وَيَضَعُ عَلَامَةً عِنْدَ كُلِّ خُطْوَةٍ يُنْهِيهَا.","اُنْظُرْ إِلَى الصُّورَةِ الْكَبِيرَةِ، ثُمَّ اقْتَرِبْ."],
  ["lumi",1,"لُومِي","بَاحِثَةُ النُّورِ","تُضِيءُ الْأَمَاكِنَ الْمُظْلِمَةَ وَالْأَسْئِلَةَ الصَّعْبَةَ.","التَّارِيخَ وَالْأَلْغَازَ","الِاعْتِرَافُ بِأَنَّهَا لَا تَعْرِفُ","تُضِيفُ كَلِمَةً وَاحِدَةً: لَا أَعْرِفُ بَعْدُ.","لَا أَعْرِفُ بَعْدُ، فَهَيَّا نَكْتَشِفْ!"],
  ["mason",0,"مَيْسِن","الْبَنَّاءُ الدَّقِيقُ","يَبْنِي كُلَّ شَيْءٍ تَقْرِيبًا، بِأَمَانٍ وَإِتْقَانٍ.","الْقِيَاسَ وَصُنْعَ الْأَشْيَاءِ","التَّرْكِيزُ فِي قِرَاءَةِ الصَّفَحَاتِ الطَّوِيلَةِ","يَقْرَأُ فِقْرَةً وَاحِدَةً فِي كُلِّ مَرَّةٍ، وَيَضَعُ مِسْطَرَةً تَحْتَ السَّطْرِ.","قِسْ مَرَّتَيْنِ، وَابْنِ مَرَّةً."],
  ["pixa",1,"بِيكْسَا","مُسْتَكْشِفَةُ الْبَرْمَجَةِ","تُقَسِّمُ الْمُشْكِلَاتِ الْكَبِيرَةَ إِلَى خُطُوَاتٍ صَغِيرَةٍ.","الْحَاسُوبَ وَالرُّوبُوتَاتِ","الِابْتِعَادُ عَنِ الشَّاشَةِ","تَضْبِطُ الْمُؤَقِّتَ، ثُمَّ تَخْرُجُ لِلْمَشْيِ.","خُطْوَةٌ وَاحِدَةٌ فِي كُلِّ مَرَّةٍ."],
  ["jasper",0,"جَاسْبَر","الْمُلَاحِظُ الصَّبُورُ","يُلَاحِظُ مَا يَمُرُّ بِهِ الْآخَرُونَ دُونَ أَنْ يَرَوْهُ.","الصُّخُورَ وَالْبِلَّوْرَاتِ وَالْأَحَافِيرَ","الِانْضِمَامُ إِلَى مَجْمُوعَةٍ جَدِيدَةٍ","يَبْدَأُ بِسُؤَالٍ لَطِيفٍ وَاحِدٍ.","اُنْظُرْ مَرَّةً أُخْرَى، فَسَتَرَى شَيْئًا جَدِيدًا."],
  ["mira",1,"مِيرَا","الْحَالِمَةُ الْمُتَأَمِّلَةُ","تَسْأَلُ أَسْئِلَةً كَبِيرَةً تَجْعَلُ الْجَمِيعَ يُفَكِّرُونَ.","الشِّعْرَ وَتَأَمُّلَ النُّجُومِ","اتِّخَاذُ الْقَرَارَاتِ بِسُرْعَةٍ","تَخْتَارُ أَفْضَلَ فِكْرَتَيْنِ، ثُمَّ تَخْتَارُ وَاحِدَةً مِنْهُمَا.","الْأَسْئِلَةُ الْكَبِيرَةُ تَسْتَحِقُّ الِانْتِظَارَ."],
  ["tima",1,"تِيمَا","حَارِسَةُ الْوَقْتِ","تُخَطِّطُ لِكُلِّ شَيْءٍ، حَتَّى آخِرِ دَقِيقَةٍ.","الرِّيَاضِيَّاتِ وَقِرَاءَةَ السَّاعَةِ","تَقَبُّلُ تَغَيُّرِ الْخُطَطِ فَجْأَةً","تُجَهِّزُ دَائِمًا خُطَّةً بَدِيلَةً.","الْوَقْتُ يَكْفِي إِذَا خَطَّطْنَا لَهُ."],
  ["joya",1,"جُويَا","مُشَجِّعَةُ الْفَرِيقِ","تَرْفَعُ مَعْنَوِيَّاتِ الْفَرِيقِ كُلِّهِ.","الْحَرَكَةَ وَالْأَلْعَابَ الْجَمَاعِيَّةَ","الْعَمَلُ بِهُدُوءٍ","تُؤَجِّلُ احْتِفَالَهَا إِلَى النِّهَايَةِ.","هَيَّا نَحْتَفِلْ بِكُلِّ مُحَاوَلَةٍ!"],
  ["skye",1,"سْكَاي","رَاصِدَةُ الطَّقْسِ","تَجِدُ شَيْئًا جَمِيلًا فِي كُلِّ طَقْسٍ.","الطَّقْسَ وَالْخَرَائِطَ","إِنْهَاءُ عَمَلٍ تَرَاهُ مُمِلًّا","تُحَوِّلُهُ إِلَى تَحَدٍّ.","كُلُّ غَيْمَةٍ مُغَامَرَةٌ جَدِيدَةٌ."],
  ["hana",1,"هَانَا","فَنَّانَةُ الْوَرَقِ","تُحَوِّلُ بِتَرْكِيزِهَا الْهَادِئِ وَرَقَةً عَادِيَّةً إِلَى شَيْءٍ رَائِعٍ.","طَيَّ الْوَرَقِ وَالْأَشْكَالَ الْهَنْدَسِيَّةَ","تَقَبُّلُ الْأَشْيَاءِ غَيْرِ الْمِثَالِيَّةِ","تَحْتَفِظُ بِمُحَاوَلَاتِهَا الْأُولَى لِتَرَى كَمْ تَقَدَّمَتْ.","تَنَفَّسْ، وَاطْوِ، وَحَاوِلْ مِنْ جَدِيدٍ."],
  ["hilal",0,"هِلَال","حَالِمُ الْقِصَصِ","يَتَخَيَّلُ عَوَالِمَ كَامِلَةً قَبْلَ الْفَطُورِ.","اللُّغَةَ الْعَرَبِيَّةَ وَالْقِصَصَ وَالْقَصَائِدَ","الْبَدْءُ فِي الصَّبَاحِ","يَبْدَأُ بِخَمْسِ دَقَائِقَ فَقَطْ.","اِحْلُمْ، ثُمَّ اكْتُبْ."],
  ["iris",1,"آيْرِس","صَانِعَةُ الْأَلْوَانِ","تُعَبِّرُ عَنْ أَيِّ شُعُورٍ بِالْأَلْوَانِ.","الْفَنَّ وَالتَّصْمِيمَ","التَّخْطِيطُ قَبْلَ أَنْ تَبْدَأَ","تَرْسُمُ رَسْمًا سَرِيعًا أَوَّلًا.","كُلُّ لَوْحَةٍ تَبْدَأُ بِلَمْسَةٍ."],
  ["saqr",0,"صَقْر","مُكْتَشِفُ الطَّرِيقِ","يَجِدُ الطَّرِيقَ فِي أَيِّ مَكَانٍ مَعَ صَقْرِهِ.","الْخَرَائِطَ وَالصَّحْرَاءَ","تَرْكُ الْقِيَادَةِ لِغَيْرِهِ","يَتَبَادَلُ دَوْرَ الْقَائِدِ مَعَ أَصْدِقَائِهِ.","اِكْتَشِفِ الطَّرِيقَ، ثُمَّ شَارِكْهُ."],
  ["aila",1,"آيْلَا","صَانِعَةُ الصَّدَاقَاتِ","تُكَوِّنُ صَدَاقَاتٍ أَيْنَمَا ذَهَبَتْ.","اللُّغَاتِ وَالثَّقَافَاتِ","تَوْدِيعُ الْأَصْدِقَاءِ","تَكْتُبُ رَسَائِلَ إِلَى أَصْدِقَائِهَا.","مَرْحَبًا! اِحْكِ لِي قِصَّتَكَ."],
  ["zuri",1,"زُورِي","بَطَلَةُ السِّبَاقَاتِ","تَتَعَلَّمُ مِنْ كُلِّ خَطَأٍ، وَتَعُودُ أَقْوَى.","السِّبَاقَاتِ وَمُسَابَقَاتِ الْإِمْلَاءِ","تَقَبُّلُ الْخَسَارَةِ","تُحَاوِلُ أَنْ تَتَفَوَّقَ عَلَى نَتِيجَتِهَا، لَا عَلَى غَيْرِهَا.","أُخْطِئُ، وَأَتَعَلَّمُ، وَأَنْطَلِقُ مِنْ جَدِيدٍ!"]
];
const BY = Object.fromEntries(TEAM.map(t => [t[0], t]));
let mine = null, on = false, later = false, before = 0, open = null, who = null;
const full = id => `img/explorers/${id}.webp`, face = id => `img/explorers/${id}-face.webp`;
const js = t => esc(JSON.stringify(t)), G = (t, girl, boy) => t[1] ? girl : boy;
const stories = () => new Set(AR.reads.map(r => r.text_id)).size;
const cards = () => Math.min(TEAM.length, Math.floor(stories() / PER_CARD));
const nStories = n => n === 1 ? "قِصَّةٌ وَاحِدَةٌ" : n === 2 ? "قِصَّتَانِ" : `${n} قِصَصٍ`;
const L = t => [G(t, "قُوَّتُهَا الْخَارِقَةُ:", "قُوَّتُهُ الْخَارِقَةُ:"), G(t, "تُحِبُّ", "يُحِبُّ"), G(t, "يَصْعُبُ عَلَيْهَا", "يَصْعُبُ عَلَيْهِ"), G(t, "مَا يُسَاعِدُهَا:", "مَا يُسَاعِدُهُ:")];
const cardText = t => { const l = L(t); return `${t[2]}، ${t[3]}. ${l[0]} ${t[4]} ${l[1]} ${t[5]}. ${l[2]} ${t[6]}. ${l[3]} ${t[7]} ${G(t, "تَقُولُ", "يَقُولُ")} ${t[2]}: ${t[8]}`; };

const CSS = `
.bud{display:flex;align-items:flex-end;gap:14px;background:linear-gradient(240deg,#E6F2FC,#FFF7DF);border-radius:22px;padding:14px 16px 0;margin-bottom:14px}
.bud>img{height:176px;width:32%;object-fit:contain;object-position:center bottom;margin-bottom:10px;flex:none}
.bub{position:relative;background:#fff;border:2px solid var(--line);border-radius:20px;padding:12px 14px;margin-bottom:20px;flex:1;min-width:0}
.bub:before{content:"";position:absolute;right:-9px;bottom:34px;width:14px;height:14px;background:#fff;border-right:2px solid var(--line);border-top:2px solid var(--line);transform:rotate(45deg)}
.bub .sayq{font-family:"Noto Naskh Arabic",serif;font-weight:700;font-size:21px;line-height:1.7;color:var(--navy);margin-bottom:6px}
.bub .nextstep{background:none;border:0;padding:0;margin:0;flex-wrap:wrap}.bub .nextstep .nsx{flex:1 1 180px}
.bub .nextstep b{display:block;line-height:1.7}.bub .nextstep small{line-height:1.7}
.path .me{position:relative}.path .me img{position:absolute;left:50%;top:50%;width:34px;height:34px;max-width:none;transform:translate(-50%,-50%);border-radius:50%;background:#fff;border:2px solid var(--sun)}
.budpic{display:block;margin:0 auto;height:200px;max-width:80%;object-fit:contain}
.budrow{display:flex;align-items:center;gap:14px}.budrow>img{width:64px;height:64px;border-radius:50%;background:var(--sky);flex:none}.budrow>div{flex:1;min-width:0}.budrow b{font-weight:900;color:var(--navy);font-size:19px;display:block}.budrow small{font-weight:700;color:var(--muted);font-size:16px}
.budbtns{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}.budbtns .btn{flex:1 1 180px;width:auto;font-size:18px;padding:12px}
.cprog{display:flex;align-items:center;gap:12px;background:#FFF7DF;border-radius:18px;padding:12px 14px;margin:0 0 14px}.cprog b{font-weight:900;color:var(--navy);font-size:18px}
.cprog .cq{width:46px;height:60px;border-radius:10px;background:#CFE6F8;border:3px solid #fff;box-shadow:0 1px 4px rgba(11,42,91,.2);display:grid;place-items:center;font-weight:900;font-size:26px;color:var(--blue2);flex:none}
.cdots{display:flex;gap:6px;margin-top:6px}.cdots i{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #E9D28C}.cdots i.on{background:var(--sun);border-color:var(--sun)}
.budg{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:10px}.budg button{background:#fff;border:2px solid var(--line);border-radius:18px;padding:8px 4px;font-weight:800;color:var(--navy);font-size:18px;line-height:1.6;min-height:44px}.budg img{width:72px;height:72px;border-radius:50%;background:var(--sky);display:block;margin:0 auto 4px}.budg button.on{border-color:var(--sun);background:#FFF7DF}.budg button:disabled{cursor:default;color:var(--muted);font-size:15px}.budg .lock{width:72px;height:72px;border-radius:50%;background:#EDF3F9;display:grid;place-items:center;margin:0 auto 4px;font-weight:900;font-size:30px;color:#7C8CA5}
.excard{background:#fff;border-radius:22px;border:4px solid #CFE6F8;overflow:hidden;text-align:right;max-width:600px;margin:0 auto 14px;display:grid;grid-template-columns:200px 1fr}.excard .xp{background:var(--sky);display:grid;place-items:end center;padding:12px}.excard .xp img{max-height:270px;max-width:176px}
.excard .xt{padding:14px 18px;font-family:"Noto Naskh Arabic",serif;font-size:19px;line-height:1.85;font-weight:600}.excard h2{font-size:30px;margin:0;font-family:Tajawal,sans-serif}.excard p{margin:0 0 4px}.excard em{font-style:normal;font-weight:700;color:var(--blue2)}.excard .xl{color:var(--blue2);font-weight:700;font-size:21px}.excard .xs{background:#FFF3C4;border-radius:12px;padding:8px 12px;font-weight:700;font-size:21px;color:var(--navy);margin-top:8px}
@media(max-width:520px){.bud{padding:12px 10px 0;gap:10px}.bud>img{height:132px;width:28%}.excard{grid-template-columns:1fr}.excard .xp img{max-height:190px}.path .me img{width:26px;height:26px}}`;

/* ---------- the buddy speaks the next step on the home page ---------- */
function nextWithBuddy(html){
  if(!on || !mine || !html) return html;
  const t = BY[mine];
  return `<div class="bud"><img src="${full(mine)}" alt="${t[2]}"><div class="bub"><div class="sayq">«${t[8]}»</div>${html}</div></div>`;
}
function homeCard(){
  if(!on) return "";
  if(!mine) return `<div class="card"><div class="budrow"><img src="${face("naya")}" alt=""><div><b>اِخْتَرْ رَفِيقَكَ فِي الْقِرَاءَةِ</b><small>صَدِيقٌ يُرَافِقُكَ فِي رِحْلَةِ الْقِرَاءَةِ.</small></div></div><div class="budbtns"><button class="btn green" onclick="go('buddy')">أَخْتَارُ رَفِيقِي ›</button></div></div>`;
  return `<div class="card"><div class="budrow"><img src="${face(mine)}" alt=""><div><b>بِطَاقَاتُ الْمُسْتَكْشِفِينَ: ${cards()} مِنْ ${TEAM.length}</b><small>كُلَّمَا قَرَأْتَ ${PER_CARD} قِصَصٍ جَدِيدَةٍ، حَصَلْتَ عَلَى بِطَاقَةٍ.</small></div></div><div class="budbtns"><button class="btn" onclick="go('cards')">بِطَاقَاتِي</button><button class="btn ghost" onclick="go('buddy')">أُغَيِّرُ رَفِيقِي</button></div></div>`;
}
/* ---------- choosing ---------- */
function pickView(){
  return head("اِخْتَرْ رَفِيقَكَ فِي الْقِرَاءَةِ", `مَرْحَبًا، ${esc(me.first_name)}`, mine ? "go('home')" : "") + `<div class="body"><div class="card"><p class="sub">سَيُرَافِقُكَ فِي رِحْلَةِ الْقِرَاءَةِ. يُمْكِنُكَ أَنْ تُغَيِّرَ رَفِيقَكَ فِي أَيِّ وَقْتٍ.</p>
    <div class="budg">${TEAM.map(t => `<button class="${mine === t[0] ? "on" : ""}" aria-pressed="${mine === t[0]}" onclick="NSBuddyAr.choose('${t[0]}')"><img src="${face(t[0])}" alt="">${t[2]}</button>`).join("")}</div>
    ${mine ? "" : `<button class="btn ghost" style="margin-top:14px" onclick="NSBuddyAr.notNow()">لَيْسَ الْآنَ</button>`}</div></div>`;
}
async function choose(id){
  if(!BY[id]) return;
  const old = mine; mine = id; go("home");
  let bad = false; try{ const r = await db.rpc("ns_set_buddy", { p_buddy: id }); bad = !!r.error || r.data !== true; }catch(e){ bad = true; }
  if(bad){ mine = old; if(screen === "home") draw(); toastTip("لَمْ نَسْتَطِعْ حِفْظَ رَفِيقِكَ. حَاوِلْ مَرَّةً أُخْرَى لَاحِقًا."); }
}
/* ---------- the cards ---------- */
function cardHTML(t){ const l = L(t);
  return `<div class="excard"><div class="xp"><img src="${full(t[0])}" alt="${t[2]}"></div><div class="xt"><h2>${t[2]}</h2><p class="xl">${t[3]}</p><p><em>${l[0]}</em> ${t[4]}</p><p><em>${l[1]}</em> ${t[5]}.</p><p><em>${l[2]}</em> ${t[6]}.</p><p><em>${l[3]}</em> ${t[7]}</p><div class="xs">«${t[8]}»</div></div></div>`;
}
function cardsView(){
  const n = cards(), left = PER_CARD - stories() % PER_CARD;
  return head("بِطَاقَاتُ الْمُسْتَكْشِفِينَ", `${n} مِنْ ${TEAM.length}`, "go('home')") + `<div class="body"><div class="card"><p class="sub">${n >= TEAM.length ? "جَمَعْتَ كُلَّ الْبِطَاقَاتِ. يَا لَكَ مِنْ قَارِئٍ رَائِعٍ!" : n ? `اِضْغَطْ عَلَى الْبِطَاقَةِ لِتَقْرَأَهَا. بَقِيَتْ ${nStories(left)} لِبِطَاقَتِكَ التَّالِيَةِ.` : `بَقِيَتْ ${nStories(left)} لِبِطَاقَتِكَ الْأُولَى.`}</p>
    <div class="budg">${TEAM.map((t, i) => i < n ? `<button onclick="NSBuddyAr.show('${t[0]}')"><img src="${face(t[0])}" alt="">${t[2]}</button>` : `<button disabled><span class="lock">؟</span>بِطَاقَةُ ${i + 1}</button>`).join("")}</div></div></div>`;
}
function cardView(){
  const t = BY[open]; if(!t) return cardsView();
  return head(t[2], `بِطَاقَةُ ${TEAM.indexOf(t) + 1} مِنْ ${TEAM.length}`, "go('cards')") + `<div class="body"><div class="card center">${cardHTML(t)}<button class="mic" style="margin:0 auto 12px" onclick="speak(${js(cardText(t))})">🔊 اِقْرَأْ لِي</button><button class="btn green" onclick="go('cards')">بِطَاقَاتِي ›</button></div></div>`;
}
function show(id){ if(TEAM.findIndex(t => t[0] === id) < cards()){ open = id; go("card"); } }
/* ---------- after a story, the level check and the first test ---------- */
function cardProgress(){
  const n = cards(), d = stories() % PER_CARD;
  if(n > before) return `<div class="cprog"><div class="cq">🎉</div><div style="flex:1"><b>حَصَلْتَ عَلَى بِطَاقَةٍ جَدِيدَةٍ!</b><div style="margin-top:8px"><button class="btn green" style="padding:11px;font-size:18px" onclick="NSBuddyAr.show('${TEAM[n - 1][0]}')">تَعَرَّفْ إِلَى ${TEAM[n - 1][2]} ›</button></div></div></div>`;
  if(n >= TEAM.length) return "";
  return `<div class="cprog"><div class="cq">؟</div><div><b>بَقِيَتْ ${nStories(PER_CARD - d)} لِبِطَاقَتِكَ التَّالِيَةِ</b><div class="cdots" aria-hidden="true">${Array.from({ length: PER_CARD }, (_, i) => `<i class="${i < d ? "on" : ""}"></i>`).join("")}</div></div></div>`;
}
function cheer(html, good){
  if(!on || !mine) return html;
  const t = BY[mine], proud = G(t, "فَخُورَةٌ بِكَ", "فَخُورٌ بِكَ");
  return html.replace(/<div class="stars">[^<]*<\/div>\s*<h2>[\s\S]*?<\/h2>/, m => `<img class="budpic" src="${full(mine)}" alt="${t[2]}">${m}<p class="sub" style="margin-bottom:6px;color:var(--navy)">${t[2]} ${proud}${good ? "!" : ` لِأَنَّكَ حَاوَلْتَ! «${t[8]}»`}</p>`);
}
/* ---------- connect to the Arabic page (called once, just before it starts) ---------- */
function init(){
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  const _load = window.loadMe, _next = window.nextStepBar, _path = window.arPath, _open = window.openText, _gram = window.grammarCard;
  const _home = SCREENS.home, _read = SCREENS.read, _cd = SCREENS.cdone, _td = SCREENS.tdone;
  window.loadMe = async function(){
    await _load.apply(this, arguments);
    if(me && who !== me.student_id){ who = me.student_id; mine = null; later = false; }
    try{ const r = await db.rpc("ns_my_buddy"); on = !r.error && !!r.data && r.data.ok === true; if(on) mine = BY[r.data.buddy] ? r.data.buddy : null; }catch(e){ on = false; }
  };
  window.nextStepBar = function(){ return nextWithBuddy(_next.apply(this, arguments)); };
  window.arPath = function(){ const h = _path.apply(this, arguments); return on && mine ? h.replace(/<span class="on"([^>]*)>/, (m, r) => `<span class="on me"${r}><img src="${face(mine)}" alt="">`) : h; };
  window.openText = function(){ before = cards(); return _open.apply(this, arguments); };
  window.grammarCard = function(){ return homeCard() + _gram.apply(this, arguments); };
  SCREENS.home = () => on && !mine && !later && AR.band ? pickView() : _home();
  SCREENS.read = () => { const h = _read(); if(!on || !RD || RD.step !== "done" || RD.saved !== true) return h;
    return cheer(h, RD.comp / RD.t.questions.length >= .5).replace('<div class="card" style="background:#FFF8E6">', m => cardProgress() + m); };
  SCREENS.cdone = () => CK && CK.saved ? cheer(_cd(), CK.up) : _cd();
  SCREENS.tdone = () => T && T.saved ? cheer(_td(), true) : _td();
  Object.assign(SCREENS, { buddy: pickView, cards: cardsView, card: cardView });
}
return { init, choose, show, notNow(){ later = true; go("home"); }, TEAM };
})();
