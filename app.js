/* app.js: page logic (views, graph, filters). Text lives in content.js. */
{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ext=u=>u.startsWith("http")?' target="_blank" rel="noopener"':"";
const links=l=>l.map(([n,u,solid])=>`<a class="lk${solid?" solid":""}" href="${u}"${ext(u)}>${esc(n)}</a>`).join("");
const tags=a=>a.map(t=>`<span class="tag">${esc(t)}</span>`).join("");
const $=id=>document.getElementById(id);

/* Fill in profile text from content.js */
document.title=PROFILE.name+" · Software & Data";
$("pName").textContent=PROFILE.name;$("pTag").textContent=PROFILE.tagline;
$("pPhoto").src=PROFILE.photo;$("pPhoto").alt=PROFILE.name;
$("pFirst").textContent=PROFILE.firstName;$("pBio").textContent=PROFILE.bio;$("pDataNote").textContent=PROFILE.dataNote;
$("pCurrently").innerHTML=PROFILE.currently.map(t=>`<li>${esc(t)}</li>`).join("");
$("pEducation").innerHTML=PROFILE.education.map(t=>`<li>${esc(t)}</li>`).join("");
$("pEmail").textContent=PROFILE.email;$("pGithub").href=PROFILE.github;
$("pResumes").innerHTML=PROFILE.resumes.map(([n,u])=>`<a href="${u}">${esc(n)}</a>`).join("");
$("stats").innerHTML=STATS.map(([b,s])=>`<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");
$("swTags").innerHTML=tags(SW);$("dataTags").innerHTML=tags(DATA);
$("moreLinks").innerHTML=links(MORE);$("contactLinks").innerHTML=links(CONTACT);
$("projects").innerHTML=P.map((p,i)=>`<article class="card" data-k="${p.k.join(" ")}" style="--hc:${HC[p.k[0]]}">
  <div class="top"><h4>${esc(p.t)}</h4><span class="st${p.s==="completed"?"":" wip"}">${esc(p.s)}</span></div>
  <p>${esc(p.d)}</p><div class="tags">${tags(p.x)}</div><div class="links">${links(p.l)}</div></article>`).join("");
$("chips").innerHTML=FILTERS.map(([k,n],i)=>`<button class="chip${i?"":" on"}" data-f="${k}">${HC[k]?`<i style="background:${HC[k]}"></i>`:""}${n}</button>`).join("");
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;
  document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===b));
  document.querySelectorAll(".card").forEach(c=>c.hidden=b.dataset.f!=="all"&&!c.dataset.k.split(" ").includes(b.dataset.f))});

/* Resume menu */
$("menuBtn").addEventListener("click",e=>{e.stopPropagation();const m=$("menu");m.classList.toggle("open");$("menuBtn").setAttribute("aria-expanded",m.classList.contains("open"))});
document.addEventListener("click",()=>$("menu").classList.remove("open"));

/* Views (same #graphics / #list as the live site) */
let hover=null,selected=null;
function closeDrawer(){selected=null;$("drawer").classList.remove("open")}
function setView(v){document.body.classList.toggle("listmode",v==="list");$("tGraph").classList.toggle("on",v!=="list");$("tList").classList.toggle("on",v==="list");
  if(location.hash!=="#"+v)history.replaceState(null,"","#"+v);closeDrawer();if(v!=="list")layout()}
$("tGraph").onclick=()=>setView("graphics");$("tList").onclick=()=>setView("list");
$("dClose").onclick=closeDrawer;

/* Pipeline graph, laid out like the live site: Hooman -> Skills -> projects -> Contact */
const gc=$("graph"),g=gc.getContext("2d");
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
let nodes=[],edges=[],parts=[],W=0,H=0;
/* column (u) and row (v) for each project, in the same order as the live site */
const SLOT=[[.40,.06],[.52,.18],[.40,.34],[.52,.46],[.40,.62],[.52,.74],[.40,.90],[.52,.98],[.67,.36],[.67,.62]];
function layout(){
  /* A canvas doesn't stretch to fill its box by itself, so size it to the window explicitly */
  const r=devicePixelRatio||1,navH=document.querySelector("nav").offsetHeight;
  W=innerWidth;H=Math.max(0,innerHeight-navH);if(!W||!H)return;
  gc.style.width=W+"px";gc.style.height=H+"px";
  gc.width=Math.round(W*r);gc.height=Math.round(H*r);g.setTransform(r,0,0,r,0,0);
  /* Graph sits in a compact box in the middle, so the lines between circles stay short */
  const narrow=W<700,top=narrow?140:130,bot=narrow?110:90,side=narrow?36:70;
  const aw=Math.min(W-side*2,narrow?W-side*2:820),ah=Math.min(Math.max(240,H-top-bot),narrow?440:420);
  const ox=(W-aw)/2,oy=top+Math.max(0,(H-top-bot-ah)/2);
  const at=(u,v)=>({x:ox+u*aw,y:oy+v*ah});
  nodes=[{id:"me",label:"Hooman",c:css("--ink"),r:narrow?14:18,...at(0,.5)},
         {id:"skills",label:"Skills",c:css("--skills"),r:narrow?12:15,...at(.2,.5)}];
  P.forEach((p,i)=>nodes.push({id:"p"+i,label:p.t,c:p.s==="completed"?css("--done"):css("--wip"),r:narrow?9:12,p,...at(...SLOT[i])}));
  nodes.push({id:"contact",label:"Contact",c:css("--contact"),r:narrow?13:16,...at(1,.5)});
  nodes.forEach(n=>{n.bx=n.x;n.by=n.y;n.ph=Math.random()*6.28;n.amp=narrow?4:6;n.sx=1400+Math.random()*900;n.sy=1600+Math.random()*900});
  const N=id=>nodes.find(n=>n.id===id);
  edges=[[N("me"),N("skills")]];
  P.forEach((_,i)=>{edges.push([N("skills"),N("p"+i)]);edges.push([N("p"+i),N("contact")])});
  parts=[];edges.forEach(e=>{for(let k=0;k<2;k++)parts.push({e,t:Math.random(),v:.0018+Math.random()*.0022})});
}
function draw(t){
  if(document.body.classList.contains("listmode")||!W)return;
  g.clearRect(0,0,W,H);
  const still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* Gentle float: each circle drifts a few pixels on its own slow loop */
  if(!still)nodes.forEach(n=>{n.x=n.bx+Math.sin(t/n.sx+n.ph)*n.amp;n.y=n.by+Math.cos(t/n.sy+n.ph*1.3)*n.amp});
  const act=hover||selected;
  for(const [a,b] of edges){const hot=act&&(act===a||act===b);
    g.strokeStyle=hot?css("--accent"):"rgba(255,255,255,.16)";g.lineWidth=hot?2:1;
    g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
  for(const q of parts){q.t+=q.v;if(q.t>1)q.t=0;const [a,b]=q.e;
    g.fillStyle=q.t<.5?a.c:b.c;g.globalAlpha=.85;g.beginPath();g.arc(a.x+(b.x-a.x)*q.t,a.y+(b.y-a.y)*q.t,2,0,6.283);g.fill()}
  g.globalAlpha=1;
  const fs=W<700?10.5:13;
  for(const n of nodes){const big=n===act,rr=n.r*(big?1.2:1);
    g.fillStyle=css("--bg");g.beginPath();g.arc(n.x,n.y,rr+4,0,6.283);g.fill();
    g.fillStyle=n.c;g.beginPath();g.arc(n.x,n.y,rr,0,6.283);g.fill();
    if(big){g.strokeStyle=n.c;g.lineWidth=2;g.beginPath();g.arc(n.x,n.y,rr+7,0,6.283);g.stroke()}
    g.font=`${big?600:500} ${fs}px "IBM Plex Sans",sans-serif`;g.textAlign="center";
    g.fillStyle=big?css("--ink"):css("--muted");g.fillText(n.label,n.x,n.y+rr+fs+6)}
}
function pick(x,y){const b=gc.getBoundingClientRect();x-=b.left;y-=b.top;let best=null,bd=1e9;
  for(const n of nodes){const d=Math.hypot(n.x-x,n.y-y);if(d<Math.max(24,n.r+12)&&d<bd){bd=d;best=n}}return best}
gc.addEventListener("pointermove",e=>{hover=pick(e.clientX,e.clientY);gc.style.cursor=hover?"pointer":"default"});
gc.addEventListener("pointerleave",()=>hover=null);
gc.addEventListener("click",e=>{const n=pick(e.clientX,e.clientY);n?openDrawer(n):closeDrawer()});
function openDrawer(n){selected=n;let h;
  if(n.p)h=`<span class="st${n.p.s==="completed"?"":" wip"}">${esc(n.p.s)}</span><h3 style="margin-top:10px">${esc(n.p.t)}</h3><p>${esc(n.p.d)}</p><div class="tags">${tags(n.p.x)}</div><div class="links" style="margin-top:16px">${links(n.p.l)}</div>`;
  else if(n.id==="me")h=`<h3>Hi, I’m ${esc(PROFILE.firstName)}</h3><p>${esc(PROFILE.bio)}</p><div class="links"><button class="lk solid" id="readMore">Read more</button></div>`;
  else if(n.id==="skills")h=`<h3>Skills</h3><p style="margin-bottom:6px">Software</p><div class="tags">${tags(SW)}</div><p style="margin:14px 0 6px">Data</p><div class="tags">${tags(DATA)}</div>`;
  else h=`<h3>Contact</h3><p>${esc(PROFILE.email)}</p><div class="links">${links(CONTACT)}</div>`;
  $("dBody").innerHTML=h;$("drawer").classList.add("open");
  const rm=$("readMore");if(rm)rm.onclick=()=>setView("list")}

addEventListener("resize",layout);
if(window.ResizeObserver)new ResizeObserver(()=>{if(!document.body.classList.contains("listmode"))layout()}).observe(document.documentElement);
setView(location.hash==="#list"?"list":"graphics");
(function loop(t){draw(t);requestAnimationFrame(loop)})(0);
}
