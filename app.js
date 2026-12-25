"use strict";
/* كاتب ومِداد — تطبيق ويب ثابت، كل البيانات محلية في متصفح المستخدم */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const LS_KEY = "katib-wa-midad.v1";

const PROMPTS = [
  "اكتب عن أول فنجان قهوة في يومٍ غيّر مزاجك كله.",
  "صف مدينةً تسكنك ولا تسكنها، في عشرة أسطر.",
  "اكتب رسالة إلى نفسك قبل خمس سنوات، دون أن تحذّرها من شيء.",
  "حوّل صوت المطر على السقف إلى حوار بين غيمتين.",
  "اكتب عن يدٍ عجوز تحمل مسبحة، ماذا رأت هذه اليد؟",
  "قصيدة قصيرة عن نافذة لا تُفتح إلا ليلاً.",
  "اكتب عن رائحة تعيدك فجأة إلى بيت الطفولة.",
  "تخيّل أن النيل يكتب مذكراته، ما أول سطر؟",
  "اكتب عن كلمة واحدة لم تستطع قولها في وقتها.",
  "صف لحظة صمتٍ بين صديقين أبلغ من الكلام.",
  "اكتب خاطرة عن ظلّك الذي يسبقك عند الغروب.",
  "ما الذي يقوله كرسيّ فارغ في مقهى مزدحم؟ اكتب من لسانه.",
  "اكتب عن سفرٍ لم يحدث إلا في خيالك، كأنه حدث.",
  "قصيدة عن قمرٍ يتأخر عن موعده كل ليلة.",
  "اكتب عن أول كتاب قرأته وغيّر نظرتك للعالم.",
  "صف سوقاً سودانياً وقت العصر بكل حواسك الخمس.",
  "اكتب إلى أمك ما لم تقله وجهاً لوجه.",
  "تخيّل أن حروف اسمك أشخاص، صِف كل واحد منهم.",
  "اكتب عن بابٍ أُغلق في وجهك ففتح لك أبواباً أخرى.",
  "خاطرة عن شاي المساء مع من تحب، بلا أسماء.",
  "اكتب مشهداً يبدأ بجملة: «في تلك الليلة، انقطعت الكهرباء…»",
  "قصيدة عن شجرة سنط وحيدة في الخلاء.",
  "اكتب عن ضحكةٍ ما زلت تسمعها رغم غياب صاحبها.",
  "صف خوفك الأكبر كأنه ضيف يجلس أمامك، وحاوره.",
  "اكتب عن مدينة الخرطوم كما تراها بقلبك لا بعينك.",
  "ما أجمل كذبة بيضاء سمعتها؟ اكتب قصتها.",
  "اكتب عن حرفٍ عربي تحبه، ولماذا يشبهك؟",
  "تخيّل أنك آخر شاعر على الأرض، لمن تكتب؟",
  "اكتب يوميات يومٍ واحد من حياة بائع متجول.",
  "قصيدة عن يدٍ تكتب ويدٍ ترتجف.",
  "اكتب عن وعدٍ قطعته لنفسك ولم تفِ به بعد.",
  "صف البحر لشخص لم يره قط، دون أن تذكر كلمة بحر.",
  "اكتب حواراً بين العقل والقلب حول قرار مؤجل.",
  "خاطرة عن صوت الأذان في حيّك وقت الفجر.",
  "اكتب عن صورة قديمة وجدتها في درج منسي.",
  "ما الذي ستكتبه على جدار غرفتك لو كان آخر ما تكتبه؟",
  "اكتب قصيدة بلا حرف الألف، عن الشوق.",
  "صف لحظة نجاح صغيرة لم يحتفل بها أحد غيرك.",
  "اكتب عن صديقٍ غاب، كأنك تخاطبه الآن.",
  "تخيّل مكتبة تحترق ولا تستطيع إنقاذ إلا كتاباً واحداً، أيّها ولماذا؟",
  "اكتب عن صباحٍ يشبه بداية رواية.",
  "خاطرة: ماذا لو كانت الأحلام رسائل من أنفسنا الأخرى؟",
  "اكتب عن قلمك الأول، أين هو الآن؟",
  "صف يد جدّتك وهي تعجن، واربطها بذاكرة العائلة.",
  "اكتب قصيدة عن الانتظار في محطة حافلات.",
  "ما الصوت الذي يوقظك من أعمق نوم؟ اكتب عنه.",
  "اكتب عن كلمة «وطن» دون أن تستخدمها في النص.",
  "تخيّل أن الزمن نهر، أين تقف أنت على ضفته؟",
  "اكتب مشهد وداع في مطار، بلا دموع ظاهرة.",
  "خاطرة عن نجومٍ فوق سطح بيتكم في ليلة صافية.",
  "اكتب إلى قارئك المجهول الذي سيقرأك بعد مئة عام.",
  "صف رجلاً يزرع شجرة يعرف أنه لن يجلس في ظلها.",
  "اكتب عن لحظة فهمت فيها معنى الصبر حقاً.",
  "قصيدة قصيرة من خمسة أبيات عن الفجر.",
  "اكتب عن هاتفك الصامت في جيبك، ماذا يخفي؟",
  "تخيّل حواراً بين شمعة وريح.",
  "اكتب عن أول راتب أو أول مبلغ كسبته بعرقك.",
  "خاطرة: الأشياء الصغيرة التي تنقذ يومك.",
  "اكتب قصة تبدأ من نهايتها وتنتهي ببدايتها.",
  "صف ابتسامة غريب غيّرت يومك.",
  "اكتب عن مكتبة مهجورة تعود إليها الحياة ليلاً.",
  "ما أثقل ما تحمله في قلبك اليوم؟ اكتبه ثم اختم بسطر أمل.",
  "اكتب قصيدة عن لونٍ واحد فقط.",
  "تخيّل أنك مطر، على من ستهطل أولاً؟",
  "اكتب عن درسٍ علّمتك إياه خسارة.",
  "خاطرة عن صوت خطواتك في شارع خالٍ بعد منتصف الليل.",
  "اكتب رسالة شكر لشخص لن يعرف أنك كتبتها.",
  "صف بيتاً بلا نوافذ، ومن يسكنه؟",
  "اكتب عن حلمٍ تكرر معك أكثر من مرة.",
  "قصيدة عن كوب شاي بالنعناع في ليلة شتوية.",
  "اكتب مشهداً في قطار، والراكب المجاور يخفي سراً.",
  "ما الجملة التي تتمنى أن تُكتب على قبرك؟ ولماذا؟",
  "اكتب عن صديق الكتب الذي لا يخون.",
  "تخيّل أن الحروف تهرب من الصفحة، كيف تعيدها؟",
  "اكتب خاطرة عن الغربة داخل الوطن.",
  "صف يدك وهي تكتب الآن، ماذا تقول عنك؟",
  "اكتب عن لحظة صمتٍ بعد خبرٍ كبير.",
  "قصيدة بلا قافية عن الحرية.",
  "اكتب إلى الشاعر الذي تحبه، اسأله سؤالاً واحداً.",
  "ما أجمل مكان في السودان لم تزره بعد؟ اكتب عنه كأنك زرته.",
  "اكتب عن صوت جدك أو جدتك وهو يحكي.",
  "تخيّل يوماً بلا هواتف في مدينتك كلها.",
  "اكتب خاطرة تبدأ بـ«لو عاد بي الزمن…» وتنتهي بـ«…ولما غيّرت شيئاً».",
  "صف قلبك كأنه غرفة، ما أثاثها ومن زوّارها؟",
  "اكتب عن نبتة صغيرة تقاوم العطش على شرفتك.",
  "قصيدة عن عودة غائب طال انتظاره.",
  "اكتب قصة طفل يبيع المناديل عند إشارة المرور، بكرامة.",
  "ما الكلمة العربية الأجمل في رأيك؟ اكتب مقالاً قصيراً عنها.",
  "اكتب عن ليلة انقطع فيها النوم وجاء الشعر.",
  "تخيّل أنك رسّام، ارسم بالكلمات لوحة لغروب النيل.",
  "اكتب خاطرة عن الاعتذار الذي تأخر كثيراً.",
  "صف صوت المروحة في ليلة صيف حارة كأنه موسيقى.",
  "اكتب عن أول مرة قلت فيها «أنا كاتب».",
  "قصيدة من بيتين فقط، تختصر حياتك كلها.",
  "اكتب عن باب بيتكم القديم، من طرقه ومن غاب عنه؟",
  "تخيّل حواراً بين النيل والصحراء.",
  "اكتب خاطرة عن قوة الكلمة الواحدة في وقتها.",
  "ما الذي تريد أن يتذكره الناس عنك؟ اكتبه بصدق.",
  "اكتب مشهداً يبدأ بضحكة وينتهي بدمعة، أو العكس.",
  "صف يداً تمسك يداً في زحام، لماذا لا تفلتها؟",
  "اكتب عن كتاب تتمنى أن تكتبه يوماً، واكتب مقدمته الآن.",
  "خاطرة: ماذا يقول الليل لمن لا ينام؟",
  "اكتب قصيدة عن اسمك، حرفاً حرفاً.",
  "تخيّل أنك وجدت رسالة في زجاجة على ضفة النيل، ماذا فيها؟",
  "اكتب عن لحظة شعرت فيها أنك في المكان الصحيح تماماً.",
  "صف رائحة الخبز الطازج واربطها بذاكرة بيتكم.",
  "اكتب إلى نفسك بعد عشر سنوات: أين تريد أن تكون؟",
  "خاطرة عن صديقٍ يشبه الأخ.",
  "اكتب قصيدة بلا كلمة حب، عن الحب.",
  "ما أعمق سؤال سألك إياه طفل؟ اكتب إجابتك شعراً أو نثراً.",
  "اكتب عن سطرٍ واحد غيّر مجرى يومك.",
  "تخيّل أن الصمت له لون، ما لونه اليوم؟",
  "اكتب خاطرة ختامية ليومك: ثلاثة أشياء ممتن لها."
];

const QUOTES = [
  {t:"على قدرِ أهلِ العزمِ تأتي العزائمُ\nوتأتي على قدرِ الكرامِ المكارمُ", a:"المتنبي"},
  {t:"دعِ الأيامَ تفعل ما تشاءُ\nوطِبْ نفساً إذا حكم القضاءُ", a:"الإمام الشافعي"},
  {t:"إنما الأممُ الأخلاقُ ما بقيتْ\nفإن همُ ذهبتْ أخلاقُهم ذهبوا", a:"أحمد شوقي"},
  {t:"وما نيلُ المطالبِ بالتمنّي\nولكن تُؤخذُ الدنيا غِلابا", a:"أحمد شوقي"},
  {t:"قفا نبكِ من ذكرى حبيبٍ ومنزلِ\nبسِقطِ اللوى بين الدَّخولِ فحوملِ", a:"امرؤ القيس"},
  {t:"ألا ليتَ الشبابَ يعودُ يوماً\nفأُخبرَهُ بما فعلَ المشيبُ", a:"أبو العتاهية"},
  {t:"العلمُ في الصِّغَرِ كالنقشِ على الحجر", a:"مثل عربي"},
  {t:"خيرُ الكلامِ ما قلَّ ودلّ", a:"مثل عربي"},
  {t:"من جدَّ وجد، ومن زرع حصد", a:"مثل عربي"},
  {t:"إذا غامرتَ في شرفٍ مرومِ\nفلا تقنعْ بما دونَ النجومِ", a:"المتنبي"},
  {t:"أعزُّ مكانٍ في الدُّنا سرجُ سابحٍ\nوخيرُ جليسٍ في الزمانِ كتابُ", a:"المتنبي"},
  {t:"تعلّمْ فليس المرءُ يولدُ عالماً\nوليس أخو علمٍ كمن هو جاهلُ", a:"الإمام الشافعي"},
  {t:"لا تحسبنَّ المجدَ تمراً أنت آكلُهُ\nلن تبلغَ المجدَ حتى تلعقَ الصَّبِرا", a:"من التراث العربي"},
  {t:"اصبرْ على مضضِ الإدلاجِ في السَّحَرِ\nوفي الرَّواحِ على الحاجاتِ والبُكَرِ", a:"الإمام الشافعي"},
  {t:"قفْ دونَ رأيِكَ في الحياةِ مجاهداً\nإنَّ الحياةَ عقيدةٌ وجهادُ", a:"أحمد شوقي"},
  {t:"يا ليلُ الصبُّ متى غدُهُ\nأقيامُ الساعةِ موعدُهُ؟", a:"الحصري القيرواني"},
  {t:"الوقتُ كالسيفِ إن لم تقطعْهُ قطعك", a:"مثل عربي"},
  {t:"رُبَّ صدفةٍ خيرٌ من ألفِ ميعاد", a:"مثل عربي"},
  {t:"اكتبْ، فالحبرُ ذاكرةُ الروحِ حين تخونُها الأيام", a:"عبارة من كاتب ومِداد"},
  {t:"سطرٌ صادقٌ واحدٌ خيرٌ من ديوانٍ مُتكلَّف", a:"عبارة من كاتب ومِداد"},
  {t:"الشعرُ أن تقولَ ما لا يُقال، بأقلَّ مما يُقال", a:"عبارة من كاتب ومِداد"},
  {t:"كلُّ كاتبٍ يبدأ بسطرٍ خجول، ثم لا يعود كما كان", a:"عبارة من كاتب ومِداد"},
  {t:"في قلبِ كلِّ إنسانٍ قصيدةٌ لم تُكتب بعد", a:"عبارة من كاتب ومِداد"},
  {t:"الكتابةُ أن تُصغي لصوتك قبل أن تُسمِعه للناس", a:"عبارة من كاتب ومِداد"},
  {t:"لا تنتظرِ الإلهام، اجلسْ واكتبْ، وسيأتيك ماشياً", a:"عبارة من كاتب ومِداد"},
  {t:"أجملُ النصوصِ ما وُلد من وجعٍ صادقٍ وأملٍ عنيد", a:"عبارة من كاتب ومِداد"},
  {t:"حين تضيقُ الدنيا، تتّسعُ الصفحة", a:"عبارة من كاتب ومِداد"},
  {t:"اقرأ كثيراً، واكتب أكثر، واصبر على حرفك حتى ينضج", a:"عبارة من كاتب ومِداد"}
];

const CHALLENGE = [
  "اليوم ١: اكتب ١٠٠ كلمة عن صباحك دون توقف أو حذف.",
  "اليوم ٢: قصيدة أو خاطرة من خمسة أسطر عن النيل.",
  "اليوم ٣: رسالة إلى شخص أثّر في حياتك.",
  "اليوم ٤: صف مكاناً تحبه بكل حواسك في فقرة واحدة.",
  "اليوم ٥: اكتب حواراً قصيراً بين شخصين لا يتفقان.",
  "اليوم ٦: راجع نصاً قديماً لك وحرّره من جديد.",
  "اليوم ٧: اكتب نصاً وحوّله إلى بطاقة شعرية وشاركه."
];

const CATS = ["شعر","خاطرة","قصة","مقال","يوميات"];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);
const todayKey = (d=new Date()) => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const dayIndex = () => Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 86400000);
const countWords = t => (t.trim().match(/\S+/g) || []).length;
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtDate = ts => new Date(ts).toLocaleDateString("ar", {day:"numeric",month:"long",year:"numeric"});

function seedState(){
  const now = Date.now();
  return {
    writings: [
      {id:uid(), title:"أهلاً بك في كاتب ومِداد", cat:"خاطرة", tags:["ترحيب"], fav:true, pin:true, created:now, updated:now,
       body:"هذه مساحتك الهادئة للكتابة.\nاكتب هنا قصائدك وخواطرك وقصصك، وستُحفظ تلقائياً في متصفحك.\n\nجرّب أن تحدد أبياتاً من نصك ثم تحوّلها إلى بطاقة شعرية أنيقة تشاركها مع من تحب.\n\nاكتب كل يوم، ولو سطراً واحداً… فالحبر ذاكرة الروح."},
      {id:uid(), title:"على ضفة النيل", cat:"شعر", tags:["نيل","سودان"], fav:false, pin:false, created:now-86400000, updated:now-86400000,
       body:"على ضفةِ النيلِ جلستُ أُصغي\nللماءِ يحكي حكايا السنينْ\nفقلتُ: يا نهرُ علّمني صبراً\nفقال: امضِ… ولا تلتفتْ للحنينْ"}
    ],
    settings:{theme:"dark", fontSize:21, lineHeight:2.1, goal:300, author:""},
    stats:{days:{}, lastTotal:0},
    challenge:{done:[false,false,false,false,false,false,false]},
    cards:[],
    currentId:null
  };
}
let state;
try{
  const raw = localStorage.getItem(LS_KEY);
  state = raw ? JSON.parse(raw) : seedState();
  if(!state.writings) state = seedState();
}catch(e){ state = seedState(); }
state.settings = Object.assign({theme:"dark",fontSize:21,lineHeight:2.1,goal:300,author:""}, state.settings);
state.stats = state.stats || {days:{}, lastTotal:0};
state.challenge = state.challenge || {done:[false,false,false,false,false,false,false]};
state.cards = state.cards || [];

let saveTimer = null;
function persist(showSaved){
  clearTimeout(saveTimer);
  const el = $("#saveState");
  if(el && showSaved) el.textContent = "جارٍ الحفظ…";
  saveTimer = setTimeout(()=>{
    try{ localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch(e){ toast("تعذر الحفظ: مساحة المتصفح ممتلئة. صدّر نسخة احتياطية واحذف بطاقات قديمة."); return; }
    if(el && showSaved) el.textContent = "تم الحفظ ✓ " + new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});
  }, 250);
}
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.add("hidden"), 3200);
}
function current(){ return state.writings.find(w=>w.id===state.currentId) || null; }
function totalWords(){ return state.writings.reduce((a,w)=>a+countWords(w.body||""),0); }
function trackWords(){
  const tot = totalWords();
  const diff = tot - (state.stats.lastTotal || 0);
  if(diff > 0){
    const k = todayKey();
    state.stats.days[k] = (state.stats.days[k]||0) + diff;
  }
  state.stats.lastTotal = tot;
}
function streak(){
  let n = 0; const d = new Date();
  if(!state.stats.days[todayKey(d)]) d.setDate(d.getDate()-1);
  while(state.stats.days[todayKey(d)] > 0){ n++; d.setDate(d.getDate()-1); }
  return n;
}

/* ===== التنقل ===== */
function showView(name){
  $$(".view").forEach(v=>v.classList.toggle("active", v.id==="view-"+name));
  $$(".tab").forEach(t=>t.classList.toggle("active", t.dataset.view===name));
  if(name==="home") renderHome();
  if(name==="library") renderLibrary();
  if(name==="gallery") renderGallery();
  if(name==="studio") drawCard();
  window.scrollTo({top:0, behavior:"smooth"});
}
$$(".tab").forEach(t=>t.addEventListener("click",()=>showView(t.dataset.view)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));

/* ===== الرئيسية ===== */
let promptOffset = 0;
function renderHome(){
  const idx = (dayIndex() + promptOffset) % PROMPTS.length;
  $("#promptText").textContent = PROMPTS[idx];
  const q = QUOTES[dayIndex() % QUOTES.length];
  $("#quoteText").textContent = q.t;
  $("#quoteAuthor").textContent = "— " + q.a;
  const today = state.stats.days[todayKey()] || 0;
  const goal = Math.max(10, state.settings.goal || 300);
  $("#todayWords").textContent = today.toLocaleString("ar");
  $("#goalInput").value = goal;
  const pct = Math.min(100, Math.round(today/goal*100));
  $("#goalPct").textContent = pct.toLocaleString("ar") + "٪";
  $("#goalBar").style.width = pct + "%";
  const st = streak();
  $("#streakBadge").textContent = st > 0 ? "🔥 سلسلة " + st.toLocaleString("ar") + (st===1?" يوم":" أيام") : "ابدأ سلسلتك اليوم";
  $("#statsLine").textContent =
    "في مكتبتك " + state.writings.length.toLocaleString("ar") + " كتابة، مجموعها " +
    totalWords().toLocaleString("ar") + " كلمة، و" + state.cards.length.toLocaleString("ar") + " بطاقة محفوظة.";
  const done = state.challenge.done;
  $("#challengeList").innerHTML = CHALLENGE.map((c,i)=>
    `<li class="${done[i]?"done":""}"><label><input type="checkbox" data-ch="${i}" ${done[i]?"checked":""}><span>${esc(c)}</span></label></li>`).join("");
  $$("#challengeList input").forEach(cb=>cb.addEventListener("change",()=>{
    state.challenge.done[+cb.dataset.ch] = cb.checked; persist(false); renderHome();
    if(state.challenge.done.every(Boolean)) toast("أحسنت! أكملت تحدي الأيام السبعة 🎉");
  }));
  const n = done.filter(Boolean).length;
  $("#challengeBar").style.width = (n/7*100) + "%";
  $("#challengeMsg").textContent = n===7 ? "اكتمل التحدي! ابدأ من جديد أو واصل الكتابة الحرة." :
    "أنجزت " + n.toLocaleString("ar") + " من ٧ أيام.";
  const recent = [...state.writings].sort((a,b)=>b.updated-a.updated).slice(0,3);
  $("#recentList").innerHTML = recent.length ? recent.map(writingHTML).join("") :
    '<div class="empty">لا كتابات بعد. ابدأ أول نص لك.</div>';
  bindWritingActions($("#recentList"));
}
$("#promptShuffle").addEventListener("click",()=>{ promptOffset++; renderHome(); });
$("#promptWrite").addEventListener("click",()=>{
  const w = newWriting("محفّز اليوم", "خاطرة", $("#promptText").textContent + "\n\n");
  openWriting(w.id);
});
$("#quoteCard").addEventListener("click",()=>{
  $("#cardText").value = $("#quoteText").textContent;
  $("#cardTitle").value = "";
  $("#cardAuthor").value = $("#quoteAuthor").textContent.replace(/^—\s*/,"");
  showView("studio");
});
$("#goalInput").addEventListener("change",e=>{
  state.settings.goal = Math.min(10000, Math.max(10, +e.target.value || 300));
  persist(false); renderHome();
});
$("#challengeReset").addEventListener("click",()=>{
  state.challenge.done = [false,false,false,false,false,false,false];
  persist(false); renderHome(); toast("بدأ تحدي جديد من اليوم الأول");
});
$("#heroNew").addEventListener("click",()=>openWriting(newWriting().id));
$("#heroCard").addEventListener("click",()=>showView("studio"));
$("#newBtn").addEventListener("click",()=>openWriting(newWriting().id));

/* ===== المكتبة ===== */
function writingHTML(w){
  const words = countWords(w.body||"");
  return `<article class="writing" data-id="${w.id}">
    <div class="writing-top">
      <span class="writing-title">${w.pin?"📌 ":""}${esc(w.title||"بلا عنوان")}</span>
      <span class="tag cat-tag">${esc(w.cat)}</span>
      ${(w.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}
      <span>${w.fav?"⭐":""}</span>
    </div>
    <div class="writing-excerpt">${esc((w.body||"").slice(0,220))}</div>
    <div class="writing-meta"><span>${words.toLocaleString("ar")} كلمة</span><span>آخر تعديل: ${fmtDate(w.updated)}</span></div>
    <div class="writing-actions">
      <button class="btn small primary" data-act="open" type="button">فتح وتحرير</button>
      <button class="btn small" data-act="card" type="button">🎨 بطاقة</button>
      <button class="btn small" data-act="fav" type="button">${w.fav?"إزالة المفضلة":"☆ مفضلة"}</button>
      <button class="btn small" data-act="pin" type="button">${w.pin?"إلغاء التثبيت":"📌 تثبيت"}</button>
      <button class="btn small" data-act="dup" type="button">تكرار</button>
      <button class="btn small danger" data-act="del" type="button">حذف</button>
    </div>
  </article>`;
}
function bindWritingActions(root){
  $$(".writing", root).forEach(card=>{
    const id = card.dataset.id;
    $$("[data-act]", card).forEach(btn=>btn.addEventListener("click",()=>{
      const w = state.writings.find(x=>x.id===id); if(!w) return;
      const act = btn.dataset.act;
      if(act==="open") openWriting(id);
      else if(act==="card"){ fillCardFromWriting(w); showView("studio"); }
      else if(act==="fav"){ w.fav=!w.fav; persist(false); refreshLists(); }
      else if(act==="pin"){ w.pin=!w.pin; persist(false); refreshLists(); }
      else if(act==="dup"){
        const copy = JSON.parse(JSON.stringify(w));
        copy.id = uid(); copy.title = (w.title||"بلا عنوان") + " (نسخة)";
        copy.created = copy.updated = Date.now();
        state.writings.unshift(copy); trackWords(); persist(false); refreshLists(); toast("تم تكرار الكتابة");
      }
      else if(act==="del"){
        if(confirm("حذف «"+(w.title||"بلا عنوان")+"» نهائياً؟")){
          state.writings = state.writings.filter(x=>x.id!==id);
          if(state.currentId===id) state.currentId = null;
          trackWords(); persist(false); refreshLists(); toast("حُذفت الكتابة");
        }
      }
    }));
  });
}
function refreshLists(){ renderHome(); renderLibrary(); }
function renderLibrary(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const cat = $("#catFilter").value;
  const favOnly = $("#favFilter").checked;
  let list = [...state.writings].sort((a,b)=>(b.pin-a.pin) || (b.updated-a.updated));
  if(cat) list = list.filter(w=>w.cat===cat);
  if(favOnly) list = list.filter(w=>w.fav);
  if(q) list = list.filter(w =>
    (w.title+" "+w.body+" "+(w.tags||[]).join(" ")).toLowerCase().includes(q));
  $("#libraryList").innerHTML = list.map(writingHTML).join("");
  $("#libraryEmpty").classList.toggle("hidden", list.length>0);
  bindWritingActions($("#libraryList"));
}
["searchInput","catFilter","favFilter"].forEach(id=>
  $("#"+id).addEventListener("input", renderLibrary));

function download(name, content, type){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], {type:type||"text/plain;charset=utf-8"}));
  a.download = name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
}
$("#exportJson").addEventListener("click",()=>{
  download("katib-wa-midad-backup.json", JSON.stringify(state,null,2), "application/json");
  toast("نُزّلت النسخة الاحتياطية. احفظها في مكان آمن.");
});
$("#importJson").addEventListener("change", e=>{
  const f = e.target.files[0]; if(!f) return;
  f.text().then(txt=>{
    try{
      const data = JSON.parse(txt);
      if(!data || !Array.isArray(data.writings)) throw new Error("bad");
      if(!confirm("استيراد النسخة سيستبدل كتاباتك الحالية ("+state.writings.length+") بـ "+data.writings.length+" كتابة. متابعة؟")) return;
      state = Object.assign(seedState(), data);
      trackWords(); persist(false); applySettings(); refreshLists();
      toast("تم استيراد النسخة الاحتياطية بنجاح ✓");
    }catch(err){ toast("ملف غير صالح. تأكد أنه نسخة احتياطية من كاتب ومِداد."); }
    e.target.value = "";
  });
});
$("#exportAllMd").addEventListener("click",()=>{
  const md = state.writings.map(w =>
    "# " + (w.title||"بلا عنوان") + "\n\n> " + w.cat +
    ((w.tags||[]).length ? " — " + w.tags.map(t=>"#"+t).join(" ") : "") +
    "\n\n" + (w.body||"") + "\n").join("\n---\n\n");
  download("katib-wa-midad.md", md, "text/markdown;charset=utf-8");
});

/* ===== المحرر ===== */
function newWriting(title, cat, body){
  const w = {id:uid(), title:title||"", cat:cat||"شعر", tags:[], fav:false, pin:false,
             created:Date.now(), updated:Date.now(), body:body||""};
  state.writings.unshift(w); state.currentId = w.id;
  trackWords(); persist(false);
  return w;
}
function openWriting(id){
  state.currentId = id;
  const w = current(); if(!w) return;
  $("#edTitle").value = w.title || "";
  $("#edBody").value = w.body || "";
  $("#edCat").value = CATS.includes(w.cat) ? w.cat : "خاطرة";
  $("#edTags").value = (w.tags||[]).join("، ");
  $("#saveState").textContent = "تم الحفظ ✓";
  updateCounters(); updateEditorButtons();
  showView("editor");
}
function ensureCurrent(){
  if(!current()){
    const w = state.writings[0] || newWriting();
    openWriting(w.id);
  }
  return current();
}
function updateCounters(){
  const t = $("#edBody").value;
  const words = countWords(t);
  $("#cWords").textContent = words.toLocaleString("ar");
  $("#cChars").textContent = t.length.toLocaleString("ar");
  $("#cCharsNoSpace").textContent = t.replace(/\s/g,"").length.toLocaleString("ar");
  $("#cLines").textContent = (t ? t.split("\n").length : 0).toLocaleString("ar");
  $("#cParas").textContent = (t.trim() ? t.trim().split(/\n\s*\n/).length : 0).toLocaleString("ar");
  $("#cRead").textContent = Math.max(words?1:0, Math.ceil(words/180)).toLocaleString("ar");
}
function updateEditorButtons(){
  const w = current(); if(!w) return;
  $("#edFav").textContent = w.fav ? "⭐ في المفضلة" : "☆ مفضلة";
  $("#edPin").textContent = w.pin ? "📌 مثبّتة" : "📌 تثبيت";
}
function syncEditor(){
  const w = ensureCurrent(); if(!w) return;
  w.title = $("#edTitle").value;
  w.body = $("#edBody").value;
  w.cat = $("#edCat").value;
  w.tags = $("#edTags").value.split(/[،,]/).map(s=>s.trim()).filter(Boolean).slice(0,8);
  w.updated = Date.now();
  trackWords(); updateCounters(); persist(true);
}
["edTitle","edBody","edTags"].forEach(id=>$("#"+id).addEventListener("input", syncEditor));
$("#edCat").addEventListener("change", syncEditor);
$("#edFav").addEventListener("click",()=>{ const w=ensureCurrent(); w.fav=!w.fav; persist(false); updateEditorButtons(); });
$("#edPin").addEventListener("click",()=>{ const w=ensureCurrent(); w.pin=!w.pin; persist(false); updateEditorButtons(); });
$("#edDelete").addEventListener("click",()=>{
  const w = current(); if(!w) return;
  if(confirm("حذف «"+(w.title||"بلا عنوان")+"» نهائياً؟")){
    state.writings = state.writings.filter(x=>x.id!==w.id);
    state.currentId = null; trackWords(); persist(false);
    toast("حُذفت الكتابة"); showView("library");
  }
});
$("#edCopy").addEventListener("click", async ()=>{
  const w = ensureCurrent();
  const text = (w.title ? w.title+"\n\n" : "") + w.body;
  try{ await navigator.clipboard.writeText(text); toast("نُسخ النص ✓"); }
  catch(e){ toast("تعذر النسخ في هذا المتصفح"); }
});
$("#edTxt").addEventListener("click",()=>{
  const w = ensureCurrent();
  download((w.title||"كتابة")+".txt", (w.title?w.title+"\n\n":"")+w.body);
});
$("#edMd").addEventListener("click",()=>{
  const w = ensureCurrent();
  download((w.title||"كتابة")+".md", "# "+(w.title||"بلا عنوان")+"\n\n"+w.body, "text/markdown;charset=utf-8");
});
$("#edToCard").addEventListener("click",()=>{
  const w = ensureCurrent();
  const ta = $("#edBody");
  const sel = ta.value.slice(ta.selectionStart, ta.selectionEnd).trim();
  fillCardFromWriting(w, sel || null);
  showView("studio");
  if(sel) toast("البطاقة من النص المحدد فقط");
});
$("#focusBtn").addEventListener("click",()=>{
  document.body.classList.toggle("focus-mode");
  $("#focusBtn").textContent = document.body.classList.contains("focus-mode") ? "🎯 إنهاء التركيز" : "🎯 تركيز";
});
$("#fullBtn").addEventListener("click",()=>{
  if(document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
});
$("#fontPlus").addEventListener("click",()=>{ state.settings.fontSize=Math.min(34,state.settings.fontSize+1); applySettings(); persist(false); });
$("#fontMinus").addEventListener("click",()=>{ state.settings.fontSize=Math.max(15,state.settings.fontSize-1); applySettings(); persist(false); });
$("#lineBtn").addEventListener("click",()=>{
  const opts=[1.7,1.9,2.1,2.4];
  const i = opts.indexOf(state.settings.lineHeight);
  state.settings.lineHeight = opts[(i+1)%opts.length];
  applySettings(); persist(false);
});

/* ===== مولّد البطاقة الشعرية ===== */
const card = {template:"night", w:1080, h:1080};
const TEMPLATES = {
  night:  {bg:["#241a0f","#120d08"], text:"#f5ead2", sub:"#c9a45c", frame:"#c9a45c", title:"#e6c887"},
  paper:  {bg:["#f7efdc","#eadfc4"], text:"#3a2a16", sub:"#9a742f", frame:"#b08d4f", title:"#7c5a24"},
  nile:   {bg:["#0d2b33","#071a20"], text:"#eaf6f2", sub:"#7fd1c0", frame:"#7fd1c0", title:"#bfeadf"},
  minimal:{bg:["#ffffff","#f2f2f2"], text:"#1c1c1c", sub:"#8a8a8a", frame:"#cccccc", title:"#1c1c1c"}
};
function fillCardFromWriting(w, text){
  $("#cardText").value = text || w.body || "";
  $("#cardTitle").value = w.title || "";
  if(state.settings.author) $("#cardAuthor").value = state.settings.author;
}
function wrapLines(ctx, text, maxWidth){
  const out = [];
  text.split("\n").forEach(par=>{
    if(!par.trim()){ out.push(""); return; }
    const words = par.trim().split(/\s+/);
    let line = "";
    words.forEach(word=>{
      const test = line ? line + " " + word : word;
      if(ctx.measureText(test).width > maxWidth && line){ out.push(line); line = word; }
      else line = test;
    });
    if(line) out.push(line);
  });
  return out;
}
function drawOrnament(ctx, x, y, s, color, flipX, flipY){
  ctx.save(); ctx.translate(x,y); ctx.scale(flipX?-1:1, flipY?-1:1);
  ctx.strokeStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0,s); ctx.quadraticCurveTo(0,0,s,0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14,s); ctx.quadraticCurveTo(14,14,s,14); ctx.stroke();
  ctx.fillStyle = color;
  ctx.save(); ctx.translate(26,26); ctx.rotate(Math.PI/4); ctx.fillRect(-7,-7,14,14); ctx.restore();
  ctx.restore();
}
function drawCard(){
  const canvas = $("#cardCanvas");
  canvas.width = card.w; canvas.height = card.h;
  const ctx = canvas.getContext("2d");
  const T = TEMPLATES[card.template];
  const W = card.w, H = card.h;
  const grad = ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,T.bg[0]); grad.addColorStop(1,T.bg[1]);
  ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);

  if(card.template==="night"){
    // نجوم وقمر
    ctx.fillStyle = "rgba(230,200,135,.75)";
    let seed = 42;
    const rnd = ()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
    for(let i=0;i<130;i++){ const r=rnd()*2.2+.6; ctx.beginPath(); ctx.arc(rnd()*W, rnd()*H*.75, r, 0, 7); ctx.fill(); }
    ctx.fillStyle = "#e6c887";
    ctx.beginPath(); ctx.arc(W-170,170,58,0,7); ctx.fill();
    ctx.fillStyle = T.bg[0];
    ctx.beginPath(); ctx.arc(W-138,152,50,0,7); ctx.fill();
  }
  if(card.template==="paper"){
    ctx.fillStyle = "rgba(154,116,47,.10)";
    let seed = 7;
    const rnd = ()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
    for(let i=0;i<900;i++) ctx.fillRect(rnd()*W, rnd()*H, 2.4, 2.4);
  }
  if(card.template==="nile"){
    // شمس وأمواج
    const sun = ctx.createRadialGradient(W/2,H*.24,10,W/2,H*.24,240);
    sun.addColorStop(0,"rgba(255,214,140,.95)"); sun.addColorStop(1,"rgba(255,214,140,0)");
    ctx.fillStyle = sun; ctx.fillRect(0,0,W,H*.6);
    ctx.fillStyle = "#ffd68c"; ctx.beginPath(); ctx.arc(W/2,H*.24,74,0,7); ctx.fill();
    for(let row=0;row<5;row++){
      ctx.strokeStyle = "rgba(127,209,192,"+(.55-row*.09)+")";
      ctx.lineWidth = 5;
      ctx.beginPath();
      const y0 = H*.80 + row*44;
      for(let x=0;x<=W;x+=16){
        const y = y0 + Math.sin((x/130)+(row*1.4))*15;
        x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
  }
  // إطار مزدوج وزخارف أركان
  if(card.template!=="minimal"){
    ctx.strokeStyle = T.frame; ctx.lineWidth = 3;
    ctx.strokeRect(46,46,W-92,H-92);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(62,62,W-124,H-124);
    drawOrnament(ctx,46,46,86,T.frame,false,false);
    drawOrnament(ctx,W-46,46,86,T.frame,true,false);
    drawOrnament(ctx,46,H-46,86,T.frame,false,true);
    drawOrnament(ctx,W-46,H-46,86,T.frame,true,true);
  } else {
    ctx.strokeStyle = T.frame; ctx.lineWidth = 2;
    ctx.strokeRect(40,40,W-80,H-80);
  }

  const title = $("#cardTitle").value.trim();
  const author = $("#cardAuthor").value.trim();
  const body = $("#cardText").value.trim() || "اكتب أبياتك هنا…";
  const font = $("#cardFont").value;
  const align = $("#cardAlign").value;
  const autoFit = $("#cardAutoFit").checked;
  let size = +$("#cardFontSize").value;
  $("#cardFontSizeVal").textContent = "(" + size + ")";
  const marginX = 130, maxWidth = W - marginX*2;
  const topReserve = title ? 250 : 170;
  const bottomReserve = author ? 240 : 170;
  const boxH = H - topReserve - bottomReserve;

  let lines = [], lineH = 0, fits = false;
  const trySize = s=>{
    ctx.font = "700 " + s + "px '" + font + "', 'Amiri', serif";
    lines = wrapLines(ctx, body, maxWidth);
    lineH = s * 1.85;
    return lines.length * lineH <= boxH;
  };
  fits = trySize(size);
  if(!fits && autoFit){
    while(size > 26 && !fits){ size -= 2; fits = trySize(size); }
  }
  const warn = $("#cardWarn");
  if(!fits){
    warn.textContent = "النص طويل على هذا المقاس حتى بأصغر خط. اختر مقاس الستوري الأطول، أو اختصر الأبيات، أو صغّر الخط يدوياً.";
    warn.classList.remove("hidden");
  } else warn.classList.add("hidden");
  $("#cardDims").textContent = W + "×" + H + " بكسل" + (autoFit && size < +$("#cardFontSize").value ? " — الخط صُغّر تلقائياً إلى " + size : "");

  ctx.direction = "rtl";
  if(title){
    ctx.font = "700 54px '" + font + "', 'Amiri', serif";
    ctx.fillStyle = T.title; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(title, W/2, 150, maxWidth);
    // فاصل زخرفي
    ctx.strokeStyle = T.sub; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W/2-150,205); ctx.lineTo(W/2-34,205); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W/2+34,205); ctx.lineTo(W/2+150,205); ctx.stroke();
    ctx.fillStyle = T.sub;
    ctx.save(); ctx.translate(W/2,205); ctx.rotate(Math.PI/4); ctx.fillRect(-9,-9,18,18); ctx.restore();
  }
  ctx.font = "700 " + size + "px '" + font + "', 'Amiri', serif";
  ctx.fillStyle = T.text;
  ctx.textAlign = align === "right" ? "right" : "center";
  ctx.textBaseline = "middle";
  const x = align === "right" ? W - marginX : W/2;
  const totalH = lines.length * lineH;
  let y = topReserve + (boxH - totalH)/2 + lineH/2;
  lines.forEach(line=>{ if(line) ctx.fillText(line, x, y); y += lineH; });

  if(author){
    ctx.font = "500 42px 'Tajawal','Cairo',sans-serif";
    ctx.fillStyle = T.sub; ctx.textAlign = "center";
    ctx.fillText("— " + author + " —", W/2, H-140, maxWidth);
  }
  ctx.font = "500 30px 'Tajawal','Cairo',sans-serif";
  ctx.fillStyle = T.sub; ctx.globalAlpha = .75; ctx.textAlign = "center";
  ctx.fillText("كاتب ومِداد ✒️", W/2, H-84);
  ctx.globalAlpha = 1;
  return canvas;
}
function cardBlob(){
  return new Promise(res=>drawCard().toBlob(res,"image/png"));
}
$("#cardDownload").addEventListener("click", async ()=>{
  const blob = await cardBlob();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "بطاقة-شعرية-" + card.w + "x" + card.h + ".png";
  a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast("نُزّلت البطاقة PNG ✓");
});
$("#cardShare").addEventListener("click", async ()=>{
  const blob = await cardBlob();
  const file = new File([blob], "بطاقة-شعرية.png", {type:"image/png"});
  if(navigator.canShare && navigator.canShare({files:[file]})){
    try{ await navigator.share({files:[file], title:"بطاقة شعرية من كاتب ومِداد"}); return; }
    catch(e){ if(e.name==="AbortError") return; }
  }
  toast("المشاركة المباشرة غير متاحة هنا، نزّل الصورة وشاركها من معرضك.");
  $("#cardDownload").click();
});
$("#cardSave").addEventListener("click",()=>{
  const full = drawCard();
  const thumb = document.createElement("canvas");
  const scale = 420/full.width;
  thumb.width = 420; thumb.height = Math.round(full.height*scale);
  thumb.getContext("2d").drawImage(full,0,0,thumb.width,thumb.height);
  state.cards.unshift({id:uid(), img:thumb.toDataURL("image/jpeg",.78),
    template:card.template, size:card.w+"×"+card.h, created:Date.now(),
    title:$("#cardTitle").value.trim()});
  state.cards = state.cards.slice(0,24);
  persist(false); toast("حُفظت البطاقة في معرضك ✓");
});
$$("#templateChips .chip").forEach(ch=>ch.addEventListener("click",()=>{
  $$("#templateChips .chip").forEach(c=>c.classList.remove("active"));
  ch.classList.add("active"); card.template = ch.dataset.template; drawCard();
}));
$$("#sizeChips .chip").forEach(ch=>ch.addEventListener("click",()=>{
  $$("#sizeChips .chip").forEach(c=>c.classList.remove("active"));
  ch.classList.add("active");
  [card.w,card.h] = ch.dataset.size.split("x").map(Number);
  drawCard();
}));
["cardText","cardTitle","cardAuthor","cardFont","cardAlign","cardFontSize","cardAutoFit"]
  .forEach(id=>$("#"+id).addEventListener("input",()=>{
    if(id==="cardAuthor"){ state.settings.author = $("#cardAuthor").value; persist(false); }
    drawCard();
  }));

/* ===== المعرض ===== */
function renderGallery(){
  const g = $("#galleryGrid");
  g.innerHTML = state.cards.map(c=>`
    <div class="gallery-item" data-id="${c.id}">
      <img src="${c.img}" alt="بطاقة شعرية محفوظة">
      <div class="muted small" style="text-align:center;margin:6px 0">${esc(c.title||"بطاقة شعرية")} — ${esc(c.size)} — ${fmtDate(c.created)}</div>
      <div class="writing-actions">
        <button class="btn small" data-g="dl" type="button">تنزيل</button>
        <button class="btn small danger" data-g="del" type="button">حذف</button>
      </div>
    </div>`).join("");
  $("#galleryEmpty").classList.toggle("hidden", state.cards.length>0);
  $$(".gallery-item", g).forEach(item=>{
    const c = state.cards.find(x=>x.id===item.dataset.id);
    $$("[data-g]", item).forEach(btn=>btn.addEventListener("click",()=>{
      if(btn.dataset.g==="del"){
        state.cards = state.cards.filter(x=>x.id!==c.id);
        persist(false); renderGallery(); toast("حُذفت البطاقة");
      } else {
        const a = document.createElement("a");
        a.href = c.img; a.download = "بطاقة-شعرية.jpg"; a.click();
      }
    }));
  });
}

/* ===== الإعدادات والتهيئة ===== */
function applySettings(){
  document.documentElement.dataset.theme = state.settings.theme;
  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", state.settings.theme==="dark" ? "#14100c" : "#f6efe2");
  $("#themeBtn").textContent = state.settings.theme==="dark" ? "☀️ النهاري" : "🌙 الليلي";
  const body = $("#edBody");
  body.style.fontSize = state.settings.fontSize + "px";
  body.style.lineHeight = state.settings.lineHeight;
  if(state.settings.author && !$("#cardAuthor").value) $("#cardAuthor").value = state.settings.author;
}
$("#themeBtn").addEventListener("click",()=>{
  state.settings.theme = state.settings.theme==="dark" ? "light" : "dark";
  applySettings(); persist(false);
});

let installPrompt = null;
window.addEventListener("beforeinstallprompt", e=>{
  e.preventDefault(); installPrompt = e;
  $("#installBtn").classList.remove("hidden");
});
$("#installBtn").addEventListener("click", async ()=>{
  if(!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("#installBtn").classList.add("hidden");
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  });
}

applySettings();
trackWords();
if(state.currentId && current()){
  const w = current();
  $("#edTitle").value = w.title||""; $("#edBody").value = w.body||"";
  $("#edCat").value = CATS.includes(w.cat)?w.cat:"خاطرة";
  $("#edTags").value = (w.tags||[]).join("، ");
  updateCounters(); updateEditorButtons();
} else if(state.writings.length){
  state.currentId = state.writings[0].id;
  const w = current();
  $("#edTitle").value = w.title||""; $("#edBody").value = w.body||"";
  $("#edCat").value = CATS.includes(w.cat)?w.cat:"خاطرة";
  $("#edTags").value = (w.tags||[]).join("، ");
  updateCounters(); updateEditorButtons();
}
const firstPoem = state.writings.find(w=>w.cat==="شعر") || state.writings[0];
if(firstPoem) fillCardFromWriting(firstPoem);
renderHome(); renderLibrary(); renderGallery();
if(document.fonts && document.fonts.ready) document.fonts.ready.then(()=>drawCard());
drawCard();
