(()=>{
const shelf=document.getElementById("shelf");if(!shelf)return;
const projects=[...document.querySelectorAll(".pin-card")].map(c=>({t:(c.querySelector("h3")||{}).textContent,k:"Project",img:c.querySelector("img"),go:()=>c.querySelector("[data-project]").click()}));
const papers=[...document.querySelectorAll(".paper-row")].map(r=>({t:r.querySelector(".paper-name").textContent.split(":")[0],k:"Paper",go:()=>{document.querySelector('[data-f="all"]').click();r.scrollIntoView({block:"center",behavior:"smooth"})}}));
const newest=papers.slice(-2),books=[...projects.slice(0,6),...newest,...papers.slice(1,5)];
const spots=[[3,6],[19,2],[35,9],[54,3],[70,8],[85,4],[5,68],[20,73],[37,66],[54,74],[70,67],[85,71]];
const colors=["#f2c14e","#9ec5ab","#e8907c","#a9bcd0","#c9b6e4","#f1e9d2"];
books.forEach((b,i)=>{
const el=document.createElement("button");el.type="button";el.className="bk";
el.style.cssText=`left:${spots[i][0]}%;top:${spots[i][1]}%;--w:clamp(62px,10vw,128px);--c:${colors[i%6]};--r:${(i*7)%17-8}deg`;
if(b.img){const m=new Image();m.src=b.img.getAttribute("src");m.alt="";m.draggable=false;el.append(m)}
const s=document.createElement("span");s.textContent=b.t.trim();const k=document.createElement("small");k.textContent=b.k;el.append(s,k);
let d=null,moved=false;
el.onpointerdown=e=>{d=[e.clientX-el.offsetLeft,e.clientY-el.offsetTop,e.clientX,e.clientY];moved=false;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!d)return;if(Math.hypot(e.clientX-d[2],e.clientY-d[3])>6)moved=true;if(moved){el.style.left=e.clientX-d[0]+"px";el.style.top=e.clientY-d[1]+"px"}};
el.onpointerup=el.onpointercancel=()=>d=null;
el.onclick=()=>{if(!moved)b.go()};
shelf.append(el)});
})();
