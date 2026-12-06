var START="2027-01-22T00:00:00+05:30";
var t0=new Date(START).getTime();
(function(){
var SEL=".card,.sp div,.day,.row,.sec h2,.two>div,details,.lead,.empty,.tbl,.tl,.sub-h,.themes li";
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
(function(){
var t=document.querySelectorAll(".hx-tile");
for(var i=0;i<t.length;i++){
t[i].addEventListener("click",function(){
this.setAttribute("aria-pressed",this.getAttribute("aria-pressed")==="true"?"false":"true");
});
}
})();
(function(){
var li=document.querySelectorAll("#tl li");
if(!li.length)return;
var found=false,now=Date.now();
for(var i=0;i<li.length;i++){
var end=new Date(li[i].getAttribute("data-date")+"T23:59:59+05:30").getTime();
if(end<now){li[i].classList.add("done")}
else if(!found){li[i].classList.add("next");found=true}
}
})();