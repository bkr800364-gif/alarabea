const V="300..700";
const FONTS=[
["Cairo","sans",V],["Cairo Play","sans",V],["Tajawal","sans","300;400;500;700;800"],["Almarai","sans","300;400;700;800"],["Changa","sans",V],["Mada","sans",V],
["IBM Plex Sans Arabic","sans","300;400;500;600;700"],["Readex Pro","sans",V],["Noto Sans Arabic","sans",V],["Alexandria","sans",V],["Zain","sans","300;400;700;800"],
["Rubik","sans",V],["Vazirmatn","sans",V],["Baloo Bhaijaan 2","sans","400..700"],["Playpen Sans Arabic","sans",V],["Beiruti","sans",V],
["Amiri","naskh","400;700"],["Noto Naskh Arabic","naskh","400..700"],["Lateef","naskh","400;700"],["Scheherazade New","naskh","400;500;600;700"],["Markazi Text","naskh","400..700"],
["Harmattan","naskh","400;500;600;700"],["Amiri Quran","naskh",""],["Mirza","naskh","400;700"],
["Reem Kufi","kufi","400..700"],["Reem Kufi Fun","kufi","400..700"],["Reem Kufi Ink","kufi",""],["Noto Kufi Arabic","kufi",V],["Kufam","kufi","400..700"],["El Messiri","kufi","400..700"],["Ruwudu","kufi","400;700"],["Qahiri","kufi",""],
["Lalezar","display",""],["Rakkas","display",""],["Jomhuria","display",""],["Lemonada","display",V],["Marhey","display",V],["Blaka","display",""],["Blaka Hollow","display",""],["Blaka Ink","display",""],
["Aref Ruqaa","hand","400;700"],["Aref Ruqaa Ink","hand","400;700"],["Katibeh","hand",""],["Vibes","hand",""],["Noto Nastaliq Urdu","hand","400..700"],["Gulzar","hand",""]
];
const CATS={all:"الكل",fav:"المفضلة ★",sans:"بلا زوائد",naskh:"نسخ",kufi:"كوفي",display:"عناوين",hand:"رقعة وخط يد"};
const CATN={sans:"بلا زوائد",naskh:"نسخ",kufi:"كوفي",display:"عناوين",hand:"خط يد"};
const PRESETS=["بسم الله الرحمن الرحيم","أهلاً وسهلاً بكم في متجرنا","اللغة العربية هي لغة القرآن الكريم","٠١٢٣٤٥٦٧٨٩ — ١٤٤٨ هـ","إنّ مع العسر يسراً"];
const GLYPH=[["الحروف","ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ و ي"],["الأرقام","٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩  0 1 2 3 4 5 6 7 8 9"],["التشكيل","بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"]];
const $=id=>document.getElementById(id);
const st={text:$("text").value,size:34,weight:400,lh:1.5,color:"",align:"right",cat:"all",q:"",sel:"Cairo",favs:[]};
try{st.favs=JSON.parse(localStorage.getItem("huroof-favs")||"[]")}catch(e){}
const loaded=new Set(["IBM Plex Sans Arabic","Reem Kufi"]);
const F=n=>FONTS.find(f=>f[0]===n);
function load(n){
  if(loaded.has(n))return Promise.resolve();loaded.add(n);
  const f=F(n),l=document.createElement("link");l.rel="stylesheet";l.href=url(f);document.head.append(l);
  return new Promise(r=>{l.onload=r;l.onerror=r});
}
function url(f){return "https://fonts.googleapis.com/css2?family="+f[0].replace(/ /g,"+")+(f[2]?":wght@"+f[2]:"")+"&display=swap"}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),1600)}
function copy(s){
  const ok=()=>toast("تم النسخ");
  const fb=()=>{const a=document.createElement("textarea");a.value=s;document.body.append(a);a.select();try{document.execCommand("copy");ok()}catch(e){toast("تعذّر النسخ")}a.remove()};
  try{navigator.clipboard.writeText(s).then(ok,fb)}catch(e){fb()}
}
function style(el,n){el.style.fontFamily=`'${n}',sans-serif`;el.style.fontSize=(el.classList.contains("t")?Math.max(16,Math.min(30,st.size*.7)):st.size)+"px";el.style.fontWeight=st.weight;el.style.lineHeight=st.lh;el.style.textAlign=st.align;el.style.color=st.color||""}
const sample=()=>st.text.trim()||"اكتب نصاً للمعاينة";

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const n=e.target.dataset.n;io.unobserve(e.target);load(n).then(()=>e.target.classList.add("ready"))}}),{rootMargin:"300px"});

function renderDetail(){
  const n=st.sel;$("dName").innerHTML="";$("dName").append(n);const s=document.createElement("small");s.textContent=CATN[F(n)[1]];$("dName").append(s);
  const b=$("dBig");if(document.activeElement!==b)b.textContent=sample();style(b,n);b.style.fontSize=Math.max(24,Math.min(st.size*.9,48))+"px";b.style.setProperty("--tc",st.color||"var(--ink)");
  if(b.dataset.f!==n){b.dataset.f=n;b.classList.remove("swap");void b.offsetWidth;b.classList.add("swap")}
  const g=$("glyphs");g.innerHTML="";
  const fam=`'${n}',sans-serif`;g.style.fontWeight=st.weight;
  const mk=(h,el)=>{const w=document.createElement("div");w.className="gs";const l=document.createElement("span");l.textContent=h;w.append(l,el);g.append(w)};
  const gl=document.createElement("div");gl.className="gl";gl.style.fontFamily=fam;
  for(const c of "ابتثجحخدذرزسشصضطظعغفقكلمنهوي"){const x=document.createElement("i");x.textContent=c;gl.append(x)}
  mk("الحروف",gl);
  const nm=document.createElement("div");nm.className="nm";nm.style.fontFamily=fam;
  for(const t of ["٠١٢٣٤٥٦٧٨٩","0123456789"]){const x=document.createElement("b");x.textContent=t;nm.append(x)}
  mk("الأرقام",nm);
  const ts=document.createElement("div");ts.className="ts";ts.style.fontFamily=fam;ts.textContent="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  mk("التشكيل",ts);
}
function renderGrid(){
  const g=$("grid");g.innerHTML="";
  const list=FONTS.filter(([n,c])=>(st.cat==="all"||(st.cat==="fav"?st.favs.includes(n):c===st.cat))&&n.toLowerCase().includes(st.q.trim().toLowerCase()));
  $("count").textContent=list.length+" خط";
  if(!list.length){const p=document.createElement("p");p.className="count";p.textContent=st.cat==="fav"?"لم تضف خطوطاً إلى المفضلة بعد. اضغط على النجمة في أي بطاقة.":"لا توجد نتائج. جرّب كلمة بحث أخرى.";g.append(p);return}
  for(const [n,c] of list){
    const b=document.createElement("div");b.className="card"+(loaded.has(n)?" ready":"");b.tabIndex=0;b.dataset.n=n;b.setAttribute("role","button");b.setAttribute("aria-pressed",n===st.sel);
    const t=document.createElement("div");t.className="t";t.textContent=sample();style(t,n);
    const m=document.createElement("div");m.className="meta";
    const l=document.createElement("span");const nm=document.createElement("b");nm.textContent=n;nm.style.direction="ltr";nm.style.unicodeBidi="isolate";const tg=document.createElement("span");tg.className="tag";tg.textContent=CATN[c];l.append(nm," ",tg);
    const f=document.createElement("button");f.type="button";f.className="fav";f.textContent="★";f.setAttribute("aria-label","المفضلة");f.setAttribute("aria-pressed",st.favs.includes(n));
    f.onclick=e=>{e.stopPropagation();toggleFav(n)};
    m.append(l,f);b.append(t,m);
    const pick=()=>{st.sel=n;load(n).then(renderDetail);renderDetail();[...g.children].forEach(x=>x.setAttribute("aria-pressed",x.dataset.n===n));window.scrollTo({top:document.querySelector(".detail").offsetTop-20,behavior:"smooth"})};
    b.onclick=pick;b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick()}};
    g.append(b);if(!loaded.has(n))io.observe(b);
  }
}
function toggleFav(n){
  const i=st.favs.indexOf(n);i<0?st.favs.push(n):st.favs.splice(i,1);
  try{localStorage.setItem("huroof-favs",JSON.stringify(st.favs))}catch(e){}
  $("nFav").textContent=st.favs.length;renderGrid();
}
function refresh(){renderDetail();renderGrid()}
function light(){ // update styles only, keep cards
  renderDetail();document.querySelectorAll(".card").forEach(c=>{const t=c.querySelector(".t");t.textContent=sample();style(t,c.dataset.n)});
}
$("text").oninput=e=>{st.text=e.target.value;light()};
for(const [id,k,out] of [["size","size","sizeV"],["weight","weight","weightV"],["lh","lh","lhV"]])$(id).oninput=e=>{st[k]=+e.target.value;$(out).textContent=st[k];light()};
$("color").oninput=e=>{st.color=e.target.value;light()};
$("q").oninput=e=>{st.q=e.target.value;renderGrid()};
document.querySelectorAll("[data-al]").forEach(b=>b.onclick=()=>{st.align=b.dataset.al;document.querySelectorAll("[data-al]").forEach(x=>x.setAttribute("aria-pressed",x===b));light()});
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{$("grid").classList.toggle("list",b.dataset.view==="list");document.querySelectorAll("[data-view]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
$("cName").onclick=()=>copy(st.sel);
$("cCss").onclick=()=>copy(`font-family: '${st.sel}', sans-serif;`);
$("cLink").onclick=()=>copy(`<link rel="stylesheet" href="${url(F(st.sel))}">`);
const cats=$("cats");
for(const k in CATS){const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=CATS[k];b.setAttribute("aria-pressed",k==="all");b.onclick=()=>{st.cat=k;[...cats.children].forEach(x=>x.setAttribute("aria-pressed",x===b));renderGrid()};cats.append(b)}
for(const p of PRESETS){const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=p;b.onclick=()=>{st.text=p;$("text").value=p;light()};$("presets").append(b)}
function hex(c){if(c[0]==="#"&&c.length===7)return c;const x=document.createElement("canvas").getContext("2d");x.fillStyle=c;return x.fillStyle}
const inkNow=()=>hex(getComputedStyle(document.documentElement).getPropertyValue("--ink").trim());
$("theme").onclick=()=>{const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=dark?"light":"dark";$("theme").textContent=dark?"الوضع الداكن":"الوضع الفاتح";if(!st.color)$("color").value=inkNow()};
$("nAll").textContent=FONTS.length;$("nFav").textContent=st.favs.length;$("color").value=inkNow();
(function(){
 const b=$("dBig");
 try{b.contentEditable="plaintext-only"}catch(e){}
 if(b.contentEditable!=="plaintext-only")b.contentEditable="true";
 b.spellcheck=false;b.setAttribute("role","textbox");b.setAttribute("aria-label","معاينة قابلة للتعديل");
 b.addEventListener("input",()=>{st.text=b.innerText.replace(/\n+$/,"");$("text").value=st.text;cnt();document.querySelectorAll(".card .t").forEach(t=>t.textContent=sample())});
 const p=b.parentElement;
 p.addEventListener("pointermove",e=>{const r=p.getBoundingClientRect();p.style.setProperty("--mx",e.clientX-r.left+"px");p.style.setProperty("--my",e.clientY-r.top+"px")});
 p.addEventListener("pointerleave",()=>{p.style.setProperty("--mx","-999px");p.style.setProperty("--my","-999px")});
})();
const PAL=[
["لازوردي","#2540c8","#e8ecfb","#f1f2f6","#7b93ff","#1b2447","#0b1020","#141a2e","#252d47"],
["زمردي","#0f766e","#dcf3ee","#eef4f2","#4fd1c0","#12302d","#08130f","#10201d","#1f3a35"],
["عنابي","#b4234a","#fbe6ec","#f8f0f2","#ff7a9b","#3a1621","#16090e","#25131a","#43202b"],
["كهرماني","#b45309","#fdecd2","#f8f2e9","#ffb454","#3a2713","#150f07","#241b10","#40301b"],
["بنفسجي","#7c3aed","#efe7fd","#f4f1f8","#b79bff","#271c4a","#100b1c","#1c1530","#2f2450"],
["زيتوني","#4d7c0f","#eaf3d6","#f2f4ec","#a3d65c","#222f10","#0e1307","#1b2210","#2f3b1b"]];
let pi=0;try{pi=+localStorage.getItem("huroof-pal")||0}catch(e){}
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme:dark)").matches};
function applyPal(){
 const p=PAL[pi],d=isDark(),s=document.documentElement.style;
 s.setProperty("--accent",d?p[4]:p[1]);s.setProperty("--soft",d?p[5]:p[2]);s.setProperty("--bg",d?p[6]:p[3]);
 if(d){s.setProperty("--surface",p[7]);s.setProperty("--line",p[8])}else{s.removeProperty("--surface");s.removeProperty("--line")}
 [...$("pal").children].forEach((b,i)=>b.setAttribute("aria-pressed",i===pi));
 if(!st.color)$("color").value=inkNow();
}
PAL.forEach((p,i)=>{const b=document.createElement("button");b.type="button";b.title=p[0];b.setAttribute("aria-label","لوحة "+p[0]);b.style.background=`linear-gradient(135deg,${p[1]} 50%,${p[4]} 50%)`;b.onclick=()=>{pi=i;try{localStorage.setItem("huroof-pal",i)}catch(e){}applyPal()};$("pal").append(b)});
$("theme").addEventListener("click",applyPal);
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",applyPal);
applyPal();
const paint=el=>el.style.setProperty("--p",(el.value-el.min)/(el.max-el.min)*100+"%");
document.querySelectorAll("input[type=range]").forEach(r=>{r.addEventListener("input",()=>paint(r));paint(r)});
const SW=["","#0f172a","#2540c8","#0f766e","#b4234a","#b45309","#7c3aed"];
function setColor(c){st.color=c;$("color").value=c||inkNow();[...$("sw").querySelectorAll("button")].forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===c));light()}
SW.forEach(c=>{const b=document.createElement("button");b.type="button";b.dataset.c=c;b.title=c?c:"تلقائي";b.setAttribute("aria-label",c?"اللون "+c:"لون تلقائي");b.style.background=c||"linear-gradient(135deg,#fff 50%,#111 50%)";b.onclick=()=>setColor(c);$("sw").insertBefore(b,$("color"))});
$("color").oninput=e=>setColor(e.target.value);setColor("");
const cnt=()=>{$("cnt").textContent=[...$("text").value].length+" حرف"};$("text").addEventListener("input",cnt);cnt();
$("reset").onclick=()=>{[["size",34],["weight",400],["lh",1.5]].forEach(([i,v])=>{$(i).value=v;$(i).dispatchEvent(new Event("input"))});document.querySelector('[data-al="right"]').click();setColor("");toast("تمت إعادة الضبط")};
(function(){
 const cv=$("bg"),cx=cv.getContext("2d"),L="ابتثجحخدذرزسشصضطظعغفقكلمنهوي";
 let W,H,P=[],m={x:-999,y:-999},ink="#000",acc="#33f",fr=0,dk=false,rip=[];
 const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
 function cols(){const s=getComputedStyle(document.documentElement);ink=s.getPropertyValue("--ink").trim();acc=s.getPropertyValue("--accent").trim();dk=isDark()}
 function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const n=Math.round(Math.min(70,W*H/16000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,s:26+Math.random()*70,r:(Math.random()-.5)*.8,vr:(Math.random()-.5)*.003,c:L[Math.floor(Math.random()*L.length)],a:.12+Math.random()*.14,h:[210,165,340,38,270,10][Math.floor(Math.random()*6)]}));if(reduce)draw()}
 function draw(){
  if(fr++%30===0)cols();
  cx.clearRect(0,0,W,H);
  if(m.x>0){const g=cx.createRadialGradient(m.x,m.y,0,m.x,m.y,220);g.addColorStop(0,acc);g.addColorStop(1,"transparent");cx.globalAlpha=.1;cx.fillStyle=g;cx.fillRect(m.x-220,m.y-220,440,440)}
  for(const p of P){
   if(!reduce){
    const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);
    if(d<170&&d>0){const f=(170-d)/170;p.vx+=dx/d*f*.5;p.vy+=dy/d*f*.5;p.vr+=f*.002}
    p.vx*=.985;p.vy*=.985;p.vr*=.97;
    p.x+=p.vx+.08*Math.sin(fr/200+p.s);p.y+=p.vy-.06;p.r+=p.vr;
    if(p.x<-100)p.x=W+100;if(p.x>W+100)p.x=-100;if(p.y<-100)p.y=H+100;if(p.y>H+100)p.y=-100;
   }
   const near=Math.max(0,1-Math.hypot(p.x-m.x,p.y-m.y)/200);
   cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.min(.75,p.a+near*.4);cx.fillStyle="hsl("+p.h+" 72% "+(dk?68:46)+"%)";
   cx.font="700 "+p.s+"px 'Reem Kufi',serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(p.c,0,0);cx.restore();
  }
  for(let i=rip.length-1;i>=0;i--){const r=rip[i];r.t++;const k=r.t/40;if(k>=1){rip.splice(i,1);continue}cx.globalAlpha=(1-k)*.5;cx.strokeStyle=acc;cx.lineWidth=2;cx.beginPath();cx.arc(r.x,r.y,k*260,0,7);cx.stroke()}
  cx.globalAlpha=1;
  if(!reduce&&!document.hidden)requestAnimationFrame(draw);
 }
 addEventListener("pointerdown",e=>{rip.push({x:e.clientX,y:e.clientY,t:0});for(const p of P){const dx=p.x-e.clientX,dy=p.y-e.clientY,d=Math.hypot(dx,dy)||1;if(d<320){const f=(320-d)/320;p.vx+=dx/d*f*7;p.vy+=dy/d*f*7;p.vr+=f*.05}}},{passive:true});
 addEventListener("pointermove",e=>{m.x=e.clientX;m.y=e.clientY},{passive:true});
 addEventListener("pointerleave",()=>{m.x=m.y=-999});
 addEventListener("resize",size);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!reduce)requestAnimationFrame(draw)});
 cols();size();if(!reduce)requestAnimationFrame(draw);
})();
(function(){const u=$("up"),r=u.querySelector(".ring");
 const f=()=>{const mx=document.documentElement.scrollHeight-innerHeight,y=scrollY;u.classList.toggle("on",y>300);r.style.strokeDashoffset=131.95*(1-(mx>0?Math.min(1,y/mx):0))};
 addEventListener("scroll",f,{passive:true});addEventListener("resize",f);
 u.onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});f()})();
load("Cairo").then(renderDetail);refresh();
