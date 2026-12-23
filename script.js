// Kanji Academy — starter version. The first 10 entries are based on the user's supplied lesson list.
// Remaining entries are intentionally placeholders until the exact book list is supplied.
const knownKanji = [
 {id:1,lesson:1,kanji:"山",kun:"やま",kunLatin:"yama",on:"サン",onLatin:"san",meaning:"Уул",emoji:"⛰️",examples:[["山（やま）","уул"],["火山（かざん）","галт уул"]]},
 {id:2,lesson:1,kanji:"川",kun:"かわ",kunLatin:"kawa",on:"セン",onLatin:"sen",meaning:"Гол",emoji:"🏞️",examples:[["川（かわ）","гол"],["川辺（かわべ）","голын эрэг"]]},
 {id:3,lesson:1,kanji:"田",kun:"た",kunLatin:"ta",on:"デン",onLatin:"den",meaning:"Тариалангийн талбай",emoji:"🌾",examples:[["田んぼ（たんぼ）","будааны талбай"],["水田（すいでん）","усан тариалангийн талбай"]]},
 {id:4,lesson:1,kanji:"日",kun:"ひ・か",kunLatin:"hi / ka",on:"ニチ・ジツ",onLatin:"nichi / jitsu",meaning:"Нар, өдөр",emoji:"☀️",examples:[["日（ひ）","нар, өдөр"],["日本（にほん）","Япон"]]},
 {id:5,lesson:1,kanji:"月",kun:"つき",kunLatin:"tsuki",on:"ゲツ・ガツ",onLatin:"getsu / gatsu",meaning:"Сар",emoji:"🌙",examples:[["月（つき）","сар"],["月曜日（げつようび）","Даваа гараг"]]},
 {id:6,lesson:1,kanji:"火",kun:"ひ",kunLatin:"hi",on:"カ",onLatin:"ka",meaning:"Гал",emoji:"🔥",examples:[["火（ひ）","гал"],["火山（かざん）","галт уул"]]},
 {id:7,lesson:1,kanji:"水",kun:"みず",kunLatin:"mizu",on:"スイ",onLatin:"sui",meaning:"Ус",emoji:"💧",examples:[["水（みず）","ус"],["水曜日（すいようび）","Лхагва гараг"]]},
 {id:8,lesson:1,kanji:"木",kun:"き",kunLatin:"ki",on:"モク・ボク",onLatin:"moku / boku",meaning:"Мод",emoji:"🌳",examples:[["木（き）","мод"],["木曜日（もくようび）","Пүрэв гараг"]]},
 {id:9,lesson:1,kanji:"金",kun:"かね",kunLatin:"kane",on:"キン・コン",onLatin:"kin / kon",meaning:"Мөнгө, алт",emoji:"💰",examples:[["金（かね）","мөнгө"],["金曜日（きんようび）","Баасан гараг"]]},
 {id:10,lesson:1,kanji:"土",kun:"つち",kunLatin:"tsuchi",on:"ド・ト",onLatin:"do / to",meaning:"Шороо, хөрс",emoji:"🪨",examples:[["土（つち）","шороо"],["土曜日（どようび）","Бямба гараг"]]}
];
const kanjiData = [...knownKanji,
 {id:11,lesson:2,kanji:"一",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Нэг",emoji:"1️⃣",examples:[]},
 {id:12,lesson:2,kanji:"二",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хоёр",emoji:"2️⃣",examples:[]},
 {id:13,lesson:2,kanji:"三",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Гурав",emoji:"3️⃣",examples:[]},
 {id:14,lesson:2,kanji:"四",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Дөрөв",emoji:"4️⃣",examples:[]},
 {id:15,lesson:2,kanji:"五",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Тав",emoji:"5️⃣",examples:[]},
 {id:16,lesson:2,kanji:"六",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Зургаа",emoji:"6️⃣",examples:[]},
 {id:17,lesson:2,kanji:"七",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Долоо",emoji:"7️⃣",examples:[]},
 {id:18,lesson:2,kanji:"八",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Найм",emoji:"8️⃣",examples:[]},
 {id:19,lesson:2,kanji:"九",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Ес",emoji:"9️⃣",examples:[]},
 {id:20,lesson:2,kanji:"十",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Арав",emoji:"🔟",examples:[]},
 {id:21,lesson:3,kanji:"百",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Зуу",emoji:"💯",examples:[]},
 {id:22,lesson:3,kanji:"千",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Мянга",emoji:"🔢",examples:[]},
 {id:23,lesson:3,kanji:"万",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Арван мянга",emoji:"🔢",examples:[]},
 {id:24,lesson:3,kanji:"円",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Иен; дугуй",emoji:"💴",examples:[]},
 {id:25,lesson:3,kanji:"年",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Жил",emoji:"📅",examples:[]},
 {id:26,lesson:3,kanji:"上",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Дээр",emoji:"⬆️",examples:[]},
 {id:27,lesson:3,kanji:"下",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Доор",emoji:"⬇️",examples:[]},
 {id:28,lesson:3,kanji:"中",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Дотор; дунд",emoji:"🎯",examples:[]},
 {id:29,lesson:3,kanji:"半",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хагас",emoji:"½",examples:[]},
 {id:30,lesson:3,kanji:"分",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хэсэг; минут",emoji:"⏱️",examples:[]},
 {id:31,lesson:4,kanji:"人",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хүн",emoji:"🧍",examples:[]},
 {id:32,lesson:4,kanji:"子",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хүүхэд",emoji:"👶",examples:[]},
 {id:33,lesson:4,kanji:"女",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Эмэгтэй",emoji:"👩",examples:[]},
 {id:34,lesson:4,kanji:"男",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Эрэгтэй",emoji:"👨",examples:[]},
 {id:35,lesson:4,kanji:"目",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Нүд",emoji:"👁️",examples:[]},
 {id:36,lesson:4,kanji:"口",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Ам",emoji:"👄",examples:[]},
 {id:37,lesson:4,kanji:"耳",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Чих",emoji:"👂",examples:[]},
 {id:38,lesson:4,kanji:"手",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Гар",emoji:"✋",examples:[]},
 {id:39,lesson:4,kanji:"足",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хөл",emoji:"🦶",examples:[]},
 {id:40,lesson:4,kanji:"力",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хүч",emoji:"💪",examples:[]},
 {id:41,lesson:5,kanji:"父",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Аав",emoji:"👨‍👧",examples:[]},
 {id:42,lesson:5,kanji:"母",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Ээж",emoji:"👩‍👧",examples:[]},
 {id:43,lesson:5,kanji:"先",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Өмнө; түрүүн",emoji:"⏮️",examples:[]},
 {id:44,lesson:5,kanji:"生",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Амьдрал; төрөх",emoji:"🌱",examples:[]},
 {id:45,lesson:5,kanji:"学",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Сурах",emoji:"📚",examples:[]},
 {id:46,lesson:5,kanji:"校",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Сургууль",emoji:"🏫",examples:[]},
 {id:47,lesson:5,kanji:"友",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Найз",emoji:"🤝",examples:[]},
 {id:48,lesson:5,kanji:"本",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Ном; үндэс",emoji:"📖",examples:[]},
 {id:49,lesson:5,kanji:"毎",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Бүр; болгон",emoji:"🔁",examples:[]},
 {id:50,lesson:5,kanji:"何",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Юу; хэд",emoji:"❓",examples:[]},
 {id:51,lesson:6,kanji:"前",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Урд; өмнө",emoji:"⬅️",examples:[]},
 {id:52,lesson:6,kanji:"後",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хойно; дараа",emoji:"➡️",examples:[]},
 {id:53,lesson:6,kanji:"外",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Гадаа; гадна",emoji:"🌳",examples:[]},
 {id:54,lesson:6,kanji:"右",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Баруун",emoji:"➡️",examples:[]},
 {id:55,lesson:6,kanji:"左",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Зүүн",emoji:"⬅️",examples:[]},
 {id:56,lesson:6,kanji:"東",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Зүүн зүг",emoji:"🌅",examples:[]},
 {id:57,lesson:6,kanji:"西",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Баруун зүг",emoji:"🌇",examples:[]},
 {id:58,lesson:6,kanji:"南",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Өмнө зүг",emoji:"🧭",examples:[]},
 {id:59,lesson:6,kanji:"北",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хойд зүг",emoji:"🧭",examples:[]},
 {id:60,lesson:6,kanji:"名",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Нэр",emoji:"🏷️",examples:[]},
 {id:61,lesson:7,kanji:"牛",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Үхэр",emoji:"🐄",examples:[]},
 {id:62,lesson:7,kanji:"馬",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Морь",emoji:"🐎",examples:[]},
 {id:63,lesson:7,kanji:"魚",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Загас",emoji:"🐟",examples:[]},
 {id:64,lesson:7,kanji:"貝",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Дун; хясаа",emoji:"🐚",examples:[]},
 {id:65,lesson:7,kanji:"雨",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Бороо",emoji:"🌧️",examples:[]},
 {id:66,lesson:7,kanji:"天",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Тэнгэр",emoji:"☁️",examples:[]},
 {id:67,lesson:7,kanji:"気",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Сэтгэл; агаар",emoji:"🌤️",examples:[]},
 {id:68,lesson:7,kanji:"車",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Машин",emoji:"🚗",examples:[]},
 {id:69,lesson:7,kanji:"間",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хооронд; завсар",emoji:"↔️",examples:[]},
 {id:70,lesson:7,kanji:"午",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Үд",emoji:"🕛",examples:[]},
 {id:71,lesson:8,kanji:"大",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Том",emoji:"🔠",examples:[]},
 {id:72,lesson:8,kanji:"小",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Жижиг",emoji:"🔹",examples:[]},
 {id:73,lesson:8,kanji:"高",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Өндөр; үнэтэй",emoji:"🏔️",examples:[]},
 {id:74,lesson:8,kanji:"安",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хямд; амар тайван",emoji:"🛡️",examples:[]},
 {id:75,lesson:8,kanji:"新",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Шинэ",emoji:"✨",examples:[]},
 {id:76,lesson:8,kanji:"古",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хуучин",emoji:"🏺",examples:[]},
 {id:77,lesson:8,kanji:"長",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Урт",emoji:"📏",examples:[]},
 {id:78,lesson:8,kanji:"多",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Олон",emoji:"➕",examples:[]},
 {id:79,lesson:8,kanji:"少",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Цөөн",emoji:"➖",examples:[]},
 {id:80,lesson:8,kanji:"早",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Эрт; хурдан",emoji:"⏰",examples:[]},
 {id:81,lesson:9,kanji:"行",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Явах",emoji:"🚶",examples:[]},
 {id:82,lesson:9,kanji:"来",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Ирэх",emoji:"👋",examples:[]},
 {id:83,lesson:9,kanji:"食",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Идэх",emoji:"🍚",examples:[]},
 {id:84,lesson:9,kanji:"見",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Харах",emoji:"👀",examples:[]},
 {id:85,lesson:9,kanji:"入",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Орох",emoji:"🚪",examples:[]},
 {id:86,lesson:9,kanji:"出",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Гарах",emoji:"🚪",examples:[]},
 {id:87,lesson:9,kanji:"立",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Зогсох",emoji:"🧍",examples:[]},
 {id:88,lesson:9,kanji:"書",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Бичих",emoji:"✍️",examples:[]},
 {id:89,lesson:9,kanji:"言",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хэлэх",emoji:"💬",examples:[]},
 {id:90,lesson:9,kanji:"飲",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Уух",emoji:"🥤",examples:[]},
 {id:91,lesson:10,kanji:"話",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Ярих",emoji:"🗣️",examples:[]},
 {id:92,lesson:10,kanji:"読",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Унших",emoji:"📖",examples:[]},
 {id:93,lesson:10,kanji:"語",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Хэл; үг",emoji:"🈯",examples:[]},
 {id:94,lesson:10,kanji:"問",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Асуух",emoji:"❔",examples:[]},
 {id:95,lesson:10,kanji:"聞",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Сонсох; асуух",emoji:"👂",examples:[]},
 {id:96,lesson:10,kanji:"買",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Худалдаж авах",emoji:"🛍️",examples:[]},
 {id:97,lesson:10,kanji:"休",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Амрах",emoji:"🛌",examples:[]},
 {id:98,lesson:10,kanji:"時",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Цаг",emoji:"🕒",examples:[]},
 {id:99,lesson:10,kanji:"週",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Долоо хоног",emoji:"🗓️",examples:[]},
 {id:100,lesson:10,kanji:"道",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Зам",emoji:"🛣️",examples:[]},
 {id:101,lesson:11,kanji:"今",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Одоо",emoji:"⏱️",examples:[]},
 {id:102,lesson:11,kanji:"会",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Уулзах; нэгдэх",emoji:"🤝",examples:[]},
 {id:103,lesson:11,kanji:"社",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Компани; байгууллага",emoji:"🏢",examples:[]},
 {id:104,lesson:11,kanji:"店",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Дэлгүүр",emoji:"🏪",examples:[]},
 {id:105,lesson:11,kanji:"駅",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Өртөө; буудал",emoji:"🚉",examples:[]},
 {id:106,lesson:11,kanji:"花",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Цэцэг",emoji:"🌸",examples:[]},
 {id:107,lesson:11,kanji:"国",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Улс",emoji:"🌏",examples:[]},
 {id:108,lesson:11,kanji:"白",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Цагаан",emoji:"⚪",examples:[]},
 {id:109,lesson:11,kanji:"空",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Тэнгэр; хоосон",emoji:"🌌",examples:[]},
 {id:110,lesson:11,kanji:"電",kun:"—",kunLatin:"—",on:"—",onLatin:"—",meaning:"Цахилгаан",emoji:"⚡",examples:[]}
];
const learned = new Set(JSON.parse(localStorage.getItem("kanjiLearned")||"[]"));
const $ = id => document.getElementById(id);
const views = ["dashboard","lessons","kanji","study","quiz"];
const lessonTitles=["Байгаль ба үндсэн элементүүд", "Тоо ба үндсэн цифрүүд", "Тоо хэмжээ ба байрлал", "Хүн ба биеийн хэсгүүд", "Гэр бүл ба сургууль", "Байршил ба зүг чиг", "Амьтад, цаг агаар ба өдөр", "Хэмжээ, шинж чанар ба цаг", "Өдөр тутмын үйлдлүүд", "Хэл яриа ба өдөр тутмын амьдрал", "Нийгэм, газар орон ба орчин"];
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
  const title=n<=11?lessonTitles[n-1]:"Нэмэлт 10 ханз";
  const card=document.createElement("button");card.className="lesson-card";
  card.innerHTML=`<div class="lesson-no">LESSON ${String(n).padStart(2,"0")}</div><h3>${title}</h3><p>${filled.length}/10 ханз · ${n<=11?"Номын дараалал":"Жагсаалтын үргэлжлэл хүлээгдэж байна"}</p><div class="lesson-visual">${filled.length?filled.map(k=>k.kanji).join(" "):"漢 字 学 習"}</div><div class="lesson-foot"><span>10 ханз</span><span>${filled.length?"Судлах →":"Удахгүй"}</span></div>`;
  card.addEventListener("click",()=>{if(n<=11){$("lessonFilter").value=String(n);renderTable();navigate("kanji")}else{alert("Зурагт одоогоор 110 ханз харагдаж байна. 12-р хичээлийн сүүлийн 10 ханзны зургийг явуулаарай.")}});
  $("lessonGrid").appendChild(card);
 }
}
function renderTable(){
 const q=$("searchInput").value.trim().toLowerCase(), lesson=$("lessonFilter").value, only=$("unlearnedOnly").checked;
 const rows=kanjiData.filter(k=>(lesson==="all"||k.lesson===+lesson)&&(!only||!learned.has(k.id))&&[k.kanji,k.kun,k.kunLatin||"",k.on,k.onLatin||"",k.meaning].join(" ").toLowerCase().includes(q));
 $("kanjiTable").innerHTML=rows.map(k=>`<tr><td>${k.id}</td><td class="kanji-cell">${k.kanji}</td><td class="reading"><strong>${k.kun}</strong><small class="romaji">${k.kunLatin||"—"}</small></td><td class="reading"><strong>${k.on}</strong><small class="romaji">${k.onLatin||"—"}</small></td><td class="meaning">${k.meaning}</td><td>${k.examples.map(e=>`${e[0]} — ${e[1]}`).join("<br>")||"—"}</td><td><input class="learn-check" type="checkbox" data-id="${k.id}" ${learned.has(k.id)?"checked":""} aria-label="Цээжилсэн"></td></tr>`).join("")||`<tr><td colspan="7">Хайлтад тохирох ханз олдсонгүй.</td></tr>`;
 document.querySelectorAll(".learn-check").forEach(c=>c.addEventListener("change",()=>{const id=+c.dataset.id;c.checked?learned.add(id):learned.delete(id);save()}));
}
for(let n=1;n<=12;n++){const o=document.createElement("option");o.value=n;o.textContent=n<=11?`Lesson ${String(n).padStart(2,"0")} · ${lessonTitles[n-1]}`:`Lesson 12 · Нэмэлт 10 ханз`;$("lessonFilter").appendChild(o)}
["searchInput","lessonFilter","unlearnedOnly"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderTable));
let studyIndex=0;
function updateStudy(){
 const item=knownKanji[studyIndex];$("studyCounter").textContent=`${studyIndex+1} / ${knownKanji.length}`;
 $("studySymbol").textContent=item.kanji;$("studyAnswer").innerHTML=`<div class="answer-meaning">${item.emoji} ${item.meaning}</div><div class="reading-line"><b>Кун:</b> ${item.kun} <span>(${item.kunLatin||"—"})</span></div><div class="reading-line"><b>Он:</b> ${item.on} <span>(${item.onLatin||"—"})</span></div><div class="example-list">${item.examples.map(e=>`${e[0]} — ${e[1]}`).join("<br>")}</div>`;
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
 const item=knownKanji[quizIndex];$("quizCount").textContent=`Асуулт ${quizIndex+1} / ${knownKanji.length}`;$("quizKanji").textContent=item.kanji; $("quizKanji").title=`${item.kun} (${item.kunLatin||"—"}) · ${item.on} (${item.onLatin||"—"})`;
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
