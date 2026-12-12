const EVENTS=[
{id:1,t:"Harbour Lights Festival",c:"Music",d:"2027-01-24",city:"Sydney",p:89,e:"🎶",bg:"#FFD23F"},
{id:2,t:"Laugh Track Live",c:"Comedy",d:"2027-02-06",city:"Melbourne",p:45,e:"🎤",bg:"#FFB3C1"},
{id:3,t:"Grand Final Derby",c:"Sport",d:"2027-02-20",city:"Brisbane",p:65,e:"🏉",bg:"#B8F2C9"},
{id:4,t:"Midnight Jazz Cellar",c:"Music",d:"2027-03-05",city:"Melbourne",p:55,e:"🎷",bg:"#C7B8FF"},
{id:5,t:"The Glass Orchard",c:"Theatre",d:"2027-03-14",city:"Sydney",p:72,e:"🎭",bg:"#FFD9A8"},
{id:6,t:"Code & Coffee Summit",c:"Conference",d:"2027-03-27",city:"Sydney",p:120,e:"💡",bg:"#A8E1FF"},
{id:7,t:"Sunset Sessions",c:"Music",d:"2027-04-10",city:"Brisbane",p:60,e:"🌅",bg:"#FFC2A8"},
{id:8,t:"Open Mic Night",c:"Comedy",d:"2027-04-18",city:"Sydney",p:20,e:"😂",bg:"#D5F5A8"}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"$"+n.toFixed(2),fmt=d=>new Date(d+"T00:00").toLocaleDateString("en-AU",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
let mem={};const store={get(){try{return JSON.parse(localStorage.getItem("cart"))||{}}catch(e){return mem}},
set(c){mem=c;try{localStorage.setItem("cart",JSON.stringify(c))}catch(e){}}};
function badge(){const n=Object.values(store.get()).reduce((a,b)=>a+b,0),b=$("#count");if(b)b.textContent=n}
function add(id,q=1){const c=store.get();c[id]=Math.min((c[id]||0)+q,10);store.set(c);badge()}
function card(ev){return `<article class="ticket"><div class="main"><div class="poster" style="background:${ev.bg}" aria-hidden="true">${ev.e}</div>
<div><h3>${ev.t}</h3><p class="meta">${fmt(ev.d)} · ${ev.city}</p><span class="tag">${ev.c}</span></div></div>
<div class="stub"><div class="price">${money(ev.p)}</div><button class="btn" data-add="${ev.id}">Add ticket</button></div></article>`}
function show(list,el){el.innerHTML=list.length?list.map(card).join(""):"<p>No events match. Try clearing the search or choosing All.</p>"}
document.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){add(+b.dataset.add);b.textContent="Added ✓";setTimeout(()=>b.textContent="Add ticket",1200)}});
$("#menu")?.addEventListener("click",e=>{const o=$("nav").classList.toggle("open");e.target.setAttribute("aria-expanded",o)});
badge();
const feat=$("#featured");if(feat)show(EVENTS.slice(0,4),feat);
const list=$("#events");if(list){let cat="All";const q=$("#q"),s=$("#sort"),cs=$("#cities");
$("#chips").innerHTML=["All",...new Set(EVENTS.map(e=>e.c))].map(c=>`<button class="chip" aria-pressed="${c=="All"}">${c}</button>`).join("");
const run=()=>{let l=EVENTS.filter(e=>(cat=="All"||e.c==cat)&&(cs.value=="All"||e.city==cs.value)&&(e.t+e.city).toLowerCase().includes(q.value.toLowerCase()));
l.sort((a,b)=>s.value=="price"?a.p-b.p:a.d.localeCompare(b.d));show(l,list);$("#result").textContent=l.length+" events found"};
$("#chips").addEventListener("click",e=>{if(e.target.matches(".chip")){cat=e.target.textContent;$$(".chip").forEach(c=>c.setAttribute("aria-pressed",c==e.target));run()}});
[q,s,cs].forEach(x=>x.addEventListener("input",run));run()}
const cart=$("#cart");if(cart){const draw=()=>{const c=store.get(),ids=Object.keys(c);let sub=0;
cart.innerHTML=ids.length?ids.map(id=>{const ev=EVENTS.find(e=>e.id==id);sub+=ev.p*c[id];return `<div class="line"><div><strong>${ev.t}</strong><br><span class="meta">${fmt(ev.d)} · ${ev.city}</span></div>
<div><label class="sr" for="q${id}" style="display:inline;margin-right:6px">Qty</label><input id="q${id}" type="number" min="1" max="10" value="${c[id]}" data-q="${id}"> <button class="link" data-rm="${id}">Remove</button></div></div>`}).join(""):'<p>Your cart is empty. <a href="events.html">Browse events</a> to add tickets.</p>';
const fee=ids.length?sub*.05+2:0;$("#sub").textContent=money(sub);$("#fee").textContent=money(fee);$("#tot").textContent=money(sub+fee);$("#pay").disabled=!ids.length;badge()};
cart.addEventListener("change",e=>{if(e.target.dataset.q){const c=store.get();c[e.target.dataset.q]=Math.max(1,Math.min(10,+e.target.value||1));store.set(c);draw()}});
cart.addEventListener("click",e=>{if(e.target.dataset.rm){const c=store.get();delete c[e.target.dataset.rm];store.set(c);draw()}});draw()}
function validate(form,rules){let ok=true;for(const[n,[test,msg]]of Object.entries(rules)){const f=form.elements[n],er=$("#e-"+n);const bad=!test(f.value.trim());er.textContent=bad?msg:"";f.setAttribute("aria-invalid",bad);if(bad&&ok){f.focus();ok=false}}return ok}
const em=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
$("#checkout")?.addEventListener("submit",e=>{e.preventDefault();const f=e.target;
if(!validate(f,{name:[v=>v.length>1,"Enter the name for the booking."],email:[em,"Enter a valid email, like sam@example.com."],card:[v=>/^\d{16}$/.test(v.replace(/\s/g,"")),"Enter the 16-digit card number (demo only, no payment is taken)."]}))return;
const code="DL-"+Math.random().toString(36).slice(2,8).toUpperCase();store.set({});$("#cart-area").innerHTML=`<div class="ok" role="status"><h2>You're in!</h2><p>Order <strong>${code}</strong> is confirmed. Tickets will be sent to ${f.elements.email.value}.</p><a class="btn dark" href="events.html">Find more events</a></div>`;badge()});
$("#contact")?.addEventListener("submit",e=>{e.preventDefault();const f=e.target;
if(validate(f,{name:[v=>v.length>1,"Enter your name."],email:[em,"Enter a valid email address."],msg:[v=>v.length>=10,"Write at least 10 characters so we can help."]}))f.outerHTML='<div class="ok" role="status"><strong>Message sent.</strong> We reply within one business day.</div>'});
const sb=$("#sound");if(sb){let ctx;sb.addEventListener("click",()=>{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();const eq=$(".eq");eq.classList.add("play");
[220,277.2,329.6,440].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.value=f;o.connect(g);g.connect(ctx.destination);
const t=ctx.currentTime+i*.12;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.15,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.start(t);o.stop(t+1.5)});
setTimeout(()=>eq.classList.remove("play"),1600)})}
const cv=$("#beams");if(cv){const x=cv.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;let t=0;
const size=()=>{cv.width=cv.offsetWidth;cv.height=cv.offsetHeight};size();addEventListener("resize",size);
(function f(){x.clearRect(0,0,cv.width,cv.height);for(let i=0;i<5;i++){const ox=cv.width*(.1+i*.2),a=Math.sin(t+i*1.3)*.5;
const g=x.createLinearGradient(ox,0,ox,cv.height);g.addColorStop(0,i%2?"rgba(255,210,63,.35)":"rgba(140,110,255,.45)");g.addColorStop(1,"rgba(20,33,61,0)");
x.fillStyle=g;x.beginPath();x.moveTo(ox-6,0);x.lineTo(ox+6,0);x.lineTo(ox+a*cv.width*.35+90,cv.height);x.lineTo(ox+a*cv.width*.35-90,cv.height);x.fill()}
t+=.008;if(!still)requestAnimationFrame(f)})()}
