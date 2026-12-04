var START="2027-01-22T00:00:00+05:30";
var S=[
{d:1,s:"09:00",e:"10:00",t:"Inauguration and welcome",k:"Opening",h:"Main hall"},
{d:1,s:"10:00",e:"11:15",t:"Keynote: Psychology in everyday life",k:"Keynote",h:"Main hall"},
{d:1,s:"11:30",e:"13:00",t:"Paper presentations: mental health and counselling",k:"Papers",h:"Hall A"},
{d:1,s:"11:30",e:"13:00",t:"Paper presentations: education and workplaces",k:"Papers",h:"Hall B"},
{d:1,s:"13:00",e:"14:00",t:"Lunch and networking",k:"Break",h:"Dining area"},
{d:1,s:"14:00",e:"15:30",t:"Panel: Technology and the mind",k:"Panel",h:"Main hall"},
{d:1,s:"15:45",e:"17:00",t:"Poster session",k:"Posters",h:"Exhibition area"},
{d:2,s:"09:30",e:"11:00",t:"Workshop: from research to practice",k:"Workshop",h:"Hall A"},
{d:2,s:"11:15",e:"12:30",t:"Keynote: Psychology and society",k:"Keynote",h:"Main hall"},
{d:2,s:"12:30",e:"14:00",t:"Paper presentations: technology and society",k:"Papers",h:"Hall B"},
{d:2,s:"15:00",e:"16:00",t:"Valedictory and certificates",k:"Closing",h:"Main hall"}];
var LBL={all:"All",ongoing:"Ongoing",upcoming:"Upcoming",completed:"Completed"};
var now=690,fs="all",fd="all";
function m(x){var a=x.split(":");return +a[0]*60+ +a[1]}
function st(s){var a=(s.d-1)*1440+m(s.s),b=(s.d-1)*1440+m(s.e);return now<a?"upcoming":now>=b?"completed":"ongoing"}
function chips(id,opts,cur,fn){var el=document.getElementById(id);el.innerHTML="";opts.forEach(function(o){var b=document.createElement("button");b.type="button";b.textContent=o[1];b.setAttribute("aria-pressed",o[0]===cur);b.onclick=function(){fn(o[0])};el.appendChild(b)})}
function render(){
var c={all:S.length,ongoing:0,upcoming:0,completed:0};S.forEach(function(s){c[st(s)]++});
chips("sf",["all","ongoing","upcoming","completed"].map(function(k){return[k,LBL[k]+" ("+c[k]+")"]}),fs,function(v){fs=v;render()});
chips("df",[["all","Both days"],["1","Day 1"],["2","Day 2"]],fd,function(v){fd=v;render()});
var out="";
[1,2].forEach(function(d){
if(fd!=="all"&&+fd!==d)return;
var rows=S.filter(function(s){return s.d===d&&(fs==="all"||st(s)===fs)});
if(!rows.length)return;
out+='<h3 class="day">Day '+d+', '+(d===1?"22":"23")+' January 2027</h3>';
rows.forEach(function(s){var q=st(s);out+='<div class="row '+q+'"><span class="tm">'+s.s+' to '+s.e+'</span><span class="ttl">'+s.t+'<span class="mt">'+s.k+', '+s.h+'</span></span><span class="bd '+q+'">'+LBL[q]+'</span></div>'});
});
document.getElementById("list").innerHTML=out||'<p class="empty">No sessions match this filter.</p>';
}
var t0=new Date(START).getTime(),last;function tick(){now=Math.floor((Date.now()-t0)/60000);var sig=S.map(st).join();if(sig!==last){last=sig;render()}}tick();setInterval(tick,30000);
document.getElementById("rf").onsubmit=function(e){e.preventDefault();var o=document.getElementById("ok");o.textContent="Thank you, "+this.n.value.trim()+". We’ll email you when registration opens.";o.hidden=false;this.reset()};
(function(){
var SEL=".hero .wrap > *, .sec .wrap > *:not(.three):not(.sp):not(.two), .three > *, .sp > *, .two > *, footer .wrap > *, [data-reveal]";
var io=null;
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0.12,rootMargin:"0px 0px -6% 0px"});
}
function scan(root){
if(!io)return;
(root||document).querySelectorAll(SEL).forEach(function(el){
if(el.classList.contains("reveal")||el.hasAttribute("data-noreveal"))return;
var p=el.parentNode,i=Array.prototype.indexOf.call(p.children,el),g=/\b(three|sp|two)\b/.test(p.className);
el.style.transitionDelay=(g?(i%3)*100:Math.min(i,3)*80)+"ms";
el.classList.add("reveal");io.observe(el);
});
}
window.revealScan=scan;scan();
})();
(function(){
var b=document.getElementById("burger"),n=document.getElementById("menu");
if(!b||!n)return;
function set(o){n.classList.toggle("open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu")}
b.onclick=function(){set(!n.classList.contains("open"))};
n.addEventListener("click",function(e){if(e.target.closest("a"))set(false)});
document.addEventListener("click",function(e){if(!e.target.closest(".bar"))set(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)});
window.addEventListener("resize",function(){if(innerWidth>760)set(false)});
})();
(function(){
var n=document.getElementById("dc"),l=document.getElementById("dl");
if(!n||!l)return;
var day=864e5;
function put(a,b){n.textContent=a;n.className=/^\d+$/.test(a)?"num":"num txt";l.textContent=b}
function upd(){
var now=Date.now();
if(now<t0){var d=Math.ceil((t0-now)/day);put(String(d),d===1?"Day to go":"Days to go")}
else if(now<t0+2*day){put("Live","The conference is on now")}
else{put("Thanks","for joining us")}
}
upd();setInterval(upd,60000);
})();