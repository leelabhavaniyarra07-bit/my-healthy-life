const habits = [
  ["🥜","Eat dry fruits or nuts"],
  ["🍽️","Have breakfast"],
  ["🥗","Have lunch"],
  ["🍎","Eat a fruit"],
  ["🌙","Have dinner"],
  ["🥦","Include vegetables and protein"],
  ["🚶","Move your body / take a walk"],
  ["☀️","Get some morning sunlight"],
  ["🧘","Relax or meditate"],
  ["😴","Get enough sleep"]
];
const todayKey = new Date().toLocaleDateString("en-CA");
const storageKey = "myHealthyLife:" + todayKey;
let state = JSON.parse(localStorage.getItem(storageKey) || '{"water":0,"checked":[]}');
if (!Array.isArray(state.checked)) state.checked = [];
const $ = id => document.getElementById(id);

$("today").textContent = new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"});

function save(){localStorage.setItem(storageKey,JSON.stringify(state));render();}
function render(){
  $("habitList").innerHTML = "";
  habits.forEach(([emoji,label],i)=>{
    const row=document.createElement("div"); row.className="habit"+(state.checked.includes(i)?" done":"");
    const input=document.createElement("input"); input.type="checkbox"; input.id="habit"+i; input.checked=state.checked.includes(i);
    input.addEventListener("change",()=>{state.checked=input.checked?[...state.checked,i]:state.checked.filter(x=>x!==i);save();});
    const text=document.createElement("label"); text.htmlFor=input.id; text.textContent=emoji+"  "+label;
    row.append(input,text); $("habitList").append(row);
  });
  const done=state.checked.length+(state.water>=2000?1:0), total=habits.length+1, pct=Math.round(done/total*100);
  $("progressText").textContent=pct+"% complete"; $("progressNumber").textContent=pct+"%";
  $("progressBar").style.width=pct+"%"; $("habitCount").textContent=state.checked.length+" / "+habits.length+" done";
  $("progressCaption").textContent=pct===100?"Wonderful! You completed today's goals.":"Every small step counts.";
  $("waterAmount").textContent=state.water.toLocaleString();
  $("waterBar").style.width=Math.min(100,state.water/2000*100)+"%";
}
$("addWater").addEventListener("click",()=>{state.water=Math.min(5000,state.water+250);save();});
$("removeWater").addEventListener("click",()=>{state.water=Math.max(0,state.water-250);save();});
$("resetWater").addEventListener("click",()=>{state.water=0;save();});
render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
// 🌸 WEEKLY PROGRESS REPORT

function showWeeklyReport() {
  const report = document.createElement("section");

  report.style.cssText = `
    background:#f3e9ff;
    padding:22px;
    margin:20px;
    border-radius:22px;
    color:#49364f;
    font-family:Arial;
  `;

  const title = document.createElement("h2");
  title.textContent = "🌸 Weekly Progress Report";
  report.appendChild(title);

  let total = 0;
  let best = 0;
  let bestDay = "";
  let days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const key = "myHealthyLife:" +
      date.toLocaleDateString("en-CA");

    const data = JSON.parse(
      localStorage.getItem(key) || '{"water":0,"checked":[]}'
    );

    const completed =
      (data.checked || []).length +
      (data.water >= 2000 ? 1 : 0);

    const percent = Math.round(
      completed / (habits.length + 1) * 100
    );

    total += percent;

    const day = date.toLocaleDateString(
      "en-US", { weekday: "short" }
    );

    if (percent > best) {
      best = percent;
      bestDay = day;
    }

    days.push({day, percent});
  }

  days.forEach(item => {
    const row = document.createElement("p");

    row.textContent =
      item.day + "  —  " + item.percent + "%";

    report.appendChild(row);
  });

  const average = Math.round(total / 7);

  const summary = document.createElement("h3");

  summary.textContent =
    "⭐ Weekly Average: " + average + "%";

  report.appendChild(summary);

  const bestText = document.createElement("p");

  bestText.textContent =
    "🏆 Best Day: " + bestDay + " (" + best + "%)";

  report.appendChild(bestText);

  document.body.appendChild(report);
}

showWeeklyReport();
