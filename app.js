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
