// Kanji Academy — starter version. The first 10 entries are based on the user's supplied lesson list.
// Remaining entries are intentionally placeholders until the exact book list is supplied.
const knownKanji = [
 {id:1,lesson:1,kanji:"山",kun:"やま",on:"サン",meaning:"Уул",emoji:"⛰️",examples:[["山（やま）","уул"],["火山（かざん）","галт уул"]]},
 {id:2,lesson:1,kanji:"川",kun:"かわ",on:"セン",meaning:"Гол",emoji:"🏞️",examples:[["川（かわ）","гол"],["川辺（かわべ）","голын эрэг"]]},
 {id:3,lesson:1,kanji:"田",kun:"た",on:"デン",meaning:"Тариалангийн талбай",emoji:"🌾",examples:[["田んぼ（たんぼ）","будааны талбай"],["水田（すいでん）","усан тариалангийн талбай"]]},
 {id:4,lesson:1,kanji:"日",kun:"ひ・か",on:"ニチ・ジツ",meaning:"Нар, өдөр",emoji:"☀️",examples:[["日（ひ）","нар, өдөр"],["日本（にほん）","Япон"]]},
 {id:5,lesson:1,kanji:"月",kun:"つき",on:"ゲツ・ガツ",meaning:"Сар",emoji:"🌙",examples:[["月（つき）","сар"],["月曜日（げつようび）","Даваа гараг"]]},
 {id:6,lesson:1,kanji:"火",kun:"ひ",on:"カ",meaning:"Гал",emoji:"🔥",examples:[["火（ひ）","гал"],["火山（かざん）","галт уул"]]},
 {id:7,lesson:1,kanji:"水",kun:"みず",on:"スイ",meaning:"Ус",emoji:"💧",examples:[["水（みず）","ус"],["水曜日（すいようび）","Лхагва гараг"]]},
 {id:8,lesson:1,kanji:"木",kun:"き",on:"モク・ボク",meaning:"Мод",emoji:"🌳",examples:[["木（き）","мод"],["木曜日（もくようび）","Пүрэв гараг"]]},
 {id:9,lesson:1,kanji:"金",kun:"かね",on:"キン・コン",meaning:"Мөнгө, алт",emoji:"💰",examples:[["金（かね）","мөнгө"],["金曜日（きんようび）","Баасан гараг"]]},
 {id:10,lesson:1,kanji:"土",kun:"つち",on:"ド・ト",meaning:"Шороо, хөрс",emoji:"🪨",examples:[["土（つち）","шороо"],["土曜日（どようび）","Бямба гараг"]]}
];
const kanjiData = [...knownKanji];
for(let i=11;i<=120;i++) kanjiData.push({id:i,lesson:Math.ceil(i/10),kanji:"—",kun:"—",on:"—",meaning:"Жагсаалт оруулах хүлээлттэй",emoji:"📘",examples:[]});
const learned = new Set(JSON.parse(localStorage.getItem("kanjiLearned")||"[]"));
const $ = id => document.getElementById(id);
const views = ["dashboard","lessons","kanji","study","quiz"];
const viewNames={dashboard:"Нүүр хуудас",lessons:"Хичээлүүд",kanji:"Ханзны сан",study:"Цээжлэх горим",quiz:"Шалгалт"};
function save(){localStorage.setItem("kanjiLearned",JSON.stringify([...learned]));updateProgress()}
function updateProgress(){
 const count=learned.size, pct=Math.round(count/120*100);
 $("learnedStat").textContent=count; $("percentStat").textContent=pct+"%";
 $("progressBig").textContent=pct+"%"; $("progressFill").style.width=pct+"%";
 $("progressFraction").textContent=count+" / 120"; $("n5Mini").style.width=pct+"%";
 $("progressCaption").textContent=count?`Сайн байна! ${count} ханз тэмдэглэсэн.`:"Эхний ханзаа цээжилж эхлээрэй.";
}
function navigate(view){
 views.forEach(v=>$("view-"+v).classList.toggle("active",v===view));
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 $("breadcrumbCurrent").textContent=viewNames[view]; $("sidebar").classList.remove("open");
 if(view==="kanji")renderTable(); if(view==="lessons")renderLessons();
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$("startLesson").addEventListener("click",()=>navigate("lessons"));
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("kanjiTheme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("kanjiTheme")==="light")document.body.classList.add("light");
$("todayLabel").textContent=new Intl.DateTimeFormat("mn-MN",{month:"short",day:"numeric",weekday:"short"}).format(new Date());
function renderLessons(){
 $("lessonGrid").innerHTML="";
 for(let n=1;n<=12;n++){
  const entries=kanjiData.filter(k=>k.lesson===n), filled=entries.filter(k=>k.kanji!=="—");
  const title=n===1?"Байгаль ба үндсэн элементүүд":`Хичээлийн ${String(n).padStart(2,"0")}`;
  const card=document.createElement("button");card.className="lesson-card";
  card.innerHTML=`<div class="lesson-no">LESSON ${String(n).padStart(2,"0")}</div><h3>${title}</h3><p>${filled.length}/10 ханзны мэдээлэл оруулсан</p><div class="lesson-visual">${filled.length?filled.map(k=>k.kanji).slice(0,5).join(" "):"漢 字 学 習"}</div><div class="lesson-foot"><span>10 ханз</span><span>${filled.length?"Судлах →":"Мэдээлэл хүлээгдэж байна"}</span></div>`;
  card.addEventListener("click",()=>{if(n===1){studyIndex=0;updateStudy();navigate("study")}else{alert("Энэ хичээлийн ханзны жагсаалтыг номын дарааллаар оруулахад бэлэн байна.")}});
  $("lessonGrid").appendChild(card);
 }
}
function renderTable(){
 const q=$("searchInput").value.trim().toLowerCase(), lesson=$("lessonFilter").value, only=$("unlearnedOnly").checked;
 const rows=kanjiData.filter(k=>(lesson==="all"||k.lesson===+lesson)&&(!only||!learned.has(k.id))&&[k.kanji,k.kun,k.on,k.meaning].join(" ").toLowerCase().includes(q));
 $("kanjiTable").innerHTML=rows.map(k=>`<tr><td>${k.id}</td><td class="kanji-cell">${k.kanji}</td><td class="reading">${k.kun}</td><td class="reading">${k.on}</td><td class="meaning">${k.meaning}</td><td>${k.examples.map(e=>`${e[0]} — ${e[1]}`).join("<br>")||"—"}</td><td><input class="learn-check" type="checkbox" data-id="${k.id}" ${learned.has(k.id)?"checked":""} aria-label="Цээжилсэн"></td></tr>`).join("")||`<tr><td colspan="7">Хайлтад тохирох ханз олдсонгүй.</td></tr>`;
 document.querySelectorAll(".learn-check").forEach(c=>c.addEventListener("change",()=>{const id=+c.dataset.id;c.checked?learned.add(id):learned.delete(id);save()}));
}
for(let n=1;n<=12;n++){const o=document.createElement("option");o.value=n;o.textContent=`Хичээл ${String(n).padStart(2,"0")}`;$("lessonFilter").appendChild(o)}
["searchInput","lessonFilter","unlearnedOnly"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderTable));
let studyIndex=0;
function updateStudy(){
 const item=knownKanji[studyIndex];$("studyCounter").textContent=`${studyIndex+1} / ${knownKanji.length}`;
 $("studySymbol").textContent=item.kanji;$("studyAnswer").innerHTML=`<b>${item.meaning}</b> ${item.emoji}<br>Кун: ${item.kun}<br>Он: ${item.on}<br>${item.examples.map(e=>`${e[0]} — ${e[1]}`).join("<br>")}`;
 $("studyAnswer").classList.add("hidden");$("revealBtn").textContent="Хариуг харах";$("studyHint").textContent="Утгыг нь бодоод хариуг нээгээрэй.";
 $("markLearned").textContent=learned.has(item.id)?"✓ Цээжилсэн":"✓ Цээжилсэн гэж тэмдэглэх";
}
$("revealBtn").addEventListener("click",()=>{$("studyAnswer").classList.toggle("hidden");$("revealBtn").textContent=$("studyAnswer").classList.contains("hidden")?"Хариуг харах":"Хариуг нуух"});
$("prevCard").addEventListener("click",()=>{studyIndex=(studyIndex+knownKanji.length-1)%knownKanji.length;updateStudy()});
$("nextCard").addEventListener("click",()=>{studyIndex=(studyIndex+1)%knownKanji.length;updateStudy()});
$("markLearned").addEventListener("click",()=>{const id=knownKanji[studyIndex].id;learned.has(id)?learned.delete(id):learned.add(id);save();updateStudy()});

let quizIndex=0,quizScore=0,answered=false;
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function renderQuiz(){
 answered=false;$("nextQuestion").disabled=true;$("quizFeedback").textContent="";
 const item=knownKanji[quizIndex];$("quizCount").textContent=`Асуулт ${quizIndex+1} / ${knownKanji.length}`;$("quizKanji").textContent=item.kanji;
 const wrong=shuffle(knownKanji.filter(k=>k.id!==item.id)).slice(0,3);
 const options=shuffle([item,...wrong]);
 $("quizChoices").innerHTML=options.map(o=>`<button class="choice" data-id="${o.id}">${o.meaning}</button>`).join("");
 document.querySelectorAll(".choice").forEach(b=>b.addEventListener("click",()=>{
  if(answered)return;answered=true;const ok=+b.dataset.id===item.id;
  if(ok){quizScore++;b.classList.add("correct");$("quizFeedback").textContent="Зөв байна! Маш сайн. 🎉"}
  else{b.classList.add("wrong");document.querySelector(`.choice[data-id="${item.id}"]`).classList.add("correct");$("quizFeedback").textContent=`Зөв хариулт: ${item.meaning} ${item.emoji}`}
  $("nextQuestion").disabled=false;$("nextQuestion").textContent=quizIndex===knownKanji.length-1?"Дүн харах":"Дараагийн асуулт →";
 }));
}
$("nextQuestion").addEventListener("click",()=>{if(!answered)return;if(quizIndex===knownKanji.length-1){$("quizCard").innerHTML=`<div class="eyebrow">ШАЛГАЛТ ДУУСЛАА</div><div class="quiz-kanji">🎓</div><h2>${knownKanji.length}-аас ${quizScore} зөв</h2><p class="muted">Дахин давтаж мэдлэгээ бататгаарай.</p><button class="primary-btn" id="retryQuiz">Дахин өгөх</button>`;$("retryQuiz").addEventListener("click",()=>{quizIndex=0;quizScore=0;location.reload()})}else{quizIndex++;renderQuiz()}});
updateProgress();renderLessons();updateStudy();renderQuiz();
