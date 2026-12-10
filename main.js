(function(){var r=document.documentElement,tt=document.getElementById("tt"),k="theme";
function dark(){var t=r.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}
function sync(){tt.textContent=dark()?"☀":"☾"}
try{var s=localStorage.getItem(k);if(s)r.setAttribute("data-theme",s)}catch(e){}
sync();
tt.onclick=function(){var n=dark()?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem(k,n)}catch(e){}sync()};
var mb=document.getElementById("mb"),mm=document.getElementById("mm");
mb.onclick=function(){var o=mm.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
mm.onclick=function(){mm.classList.remove("open");mb.setAttribute("aria-expanded","false")};
var els=document.querySelectorAll(".rv");
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px"});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add("in")});
document.getElementById("cf").onsubmit=function(ev){ev.preventDefault();var f=new FormData(ev.target),n=(f.get("n")||"").trim(),e=(f.get("e")||"").trim(),m=(f.get("m")||"").trim(),st=document.getElementById("st");
if(!n||!/^\S+@\S+\.\S+$/.test(e)||m.length<10){st.textContent="Please add your name, a valid email, and a message of at least 10 characters.";return}
location.href="mailto:trishna242-10-084@diu.edu.bd?subject="+encodeURIComponent("Portfolio enquiry from "+n)+"&body="+encodeURIComponent(m+"\n\n— "+n+" ("+e+")");
st.textContent="Your email app should open with the message ready to send."};
})();

(function(){
/* project cards: show/hide key features */
document.querySelectorAll("[data-toggle]").forEach(function(b){b.addEventListener("click",function(){
var l=b.nextElementSibling,o=l.hidden;l.hidden=!o;b.setAttribute("aria-expanded",String(o));b.textContent=o?"Hide key features":"Show key features"})});
/* timeline fills as you scroll */
var tl=document.querySelector(".tl");if(!tl)return;
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function upd(){if(calm){tl.style.setProperty("--p",1);return}
var r=tl.getBoundingClientRect(),p=(innerHeight*.65-r.top)/r.height;tl.style.setProperty("--p",Math.max(0,Math.min(1,p)))}
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd();
})();
