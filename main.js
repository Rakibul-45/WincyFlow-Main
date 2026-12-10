const $=id=>document.getElementById(id),M=$('msgs'),O=$('opts'),C=[...$('cs').children];
const add=(t,c)=>{const d=document.createElement('div');d.className='m '+c;d.textContent=t;M.appendChild(d);M.scrollTop=M.scrollHeight};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const typ=()=>{const d=document.createElement('div');d.className='m bot ty';d.textContent='•••';M.appendChild(d);M.scrollTop=M.scrollHeight;return d};
async function say(a){O.innerHTML='';for(const t of a){const d=typ();await sleep(500+t.length*12);d.remove();add(t,'bot')}}
const A=[];let i=0;
const R0=["ugh, the $10k wall. I see it constantly, and it's almost never a marketing problem. it's that everything still runs through you.","yeah. that's usually a sign you're the bottleneck, not that you're doing something wrong.","honestly, fair. coaching isn't for everyone, and I'd rather you know that before spending a dime."];
const E1={"Just me":"okay, solo. that changes what we'd fix first.","Me + a couple people":"nice, so you've got a little help but you're still the hub.","Small team":"okay good, so there's something real to build on."};
const F=[
{r:()=>["hey! it's Maya 👋","saw you poking around the site. what's going on in the business right now?"],o:["Stuck around $10k/mo","Too much on my plate","Not sure coaching is for me"],s:0},
{r:()=>[R0[F[0].o.indexOf(A[0])],"quick q so I'm not giving you generic advice: is it just you, or do you have a team?"],o:["Just me","Me + a couple people","Small team"],s:1},
{r:()=>[E1[A[1]],"if the next 90 days went really well, what would that look like for you?"],o:["Consistent $25k months","My evenings back","Honestly, both"],s:1},
{r:()=>["love that. that's exactly what the 12 weeks are built around.","I only work with a handful of people at a time, and it's a real investment. are you in a place to start in the next month or so?"],o:["Yes, I'm ready","Within 3 months","Just exploring"],s:1},
{r:()=>["okay, I'm gonna be straight with you: you sound like exactly who I do my best work with.","I've got Thursday at 2:00 or Friday at 11:00 this week. which is easier?"],o:["Thursday 2:00","Friday 11:00"],s:2},
{r:()=>["done, you're booked for "+A[4].replace(' ',' at ')+". you'll get a confirmation in a sec, plus a quick form so I can show up knowing your numbers.","and if something comes up, just reply here 🙌"],o:["↻ Replay the demo"],s:3}];
async function step(){const x=F[i];C.forEach((e,k)=>e.className=k<=x.s?'on':'');await say(x.r());
x.o.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>choose(t);O.appendChild(b)})}
function choose(t){if(i==F.length-1){M.innerHTML='';A.length=0;i=0;step();return}add(t,'me');A[i]=t;i++;step()}
step();
const K=[[/pric|cost|how much|invest/,"I'll be upfront: it's a premium 1:1 program, and the number depends on what we'd actually be fixing. I'd rather tell you on a call, once I know it's a fit."],[/guarant|refund/,"I don't promise a revenue number, because anyone who does is guessing. what I do promise is you'll know exactly what to do every single week."],[/how long|week|time/,"12 weeks. one call a week, plus voice notes in between. most people feel the shift around week 3 or 4."],[/human|real person|bot|\bai\b/,"good question. this is my AI, trained on how I talk and what I teach. I read the chats, and I take every call myself."]];
$('ci').onsubmit=async e=>{e.preventDefault();const v=$('ti').value.trim();if(!v)return;$('ti').value='';add(v,'me');const k=K.find(a=>a[0].test(v.toLowerCase())),sv=[...O.children];await say([k?k[1]:"hm, good one. I want to answer that properly, so I'll flag it for myself and come back to you. meanwhile, where are you at with the business right now?"]);sv.forEach(b=>O.appendChild(b))};
const D={7:{l:118,q:44,b:24,s:'84.2%',d:['+9%','+14%','+6%','+1.2%'],c:[34,40,38,52,47,60,55,68,63,74,72,86]},30:{l:487,q:176,b:98,s:'82.4%',d:['+12%','+18%','+7%','-0.6%'],c:[28,36,32,48,42,56,46,62,54,70,66,82]},90:{l:1392,q:498,b:281,s:'81.7%',d:['+21%','+25%','+16%','+0.8%'],c:[22,30,34,38,44,41,52,58,56,64,70,78]}};
function dash(r){const d=D[r],v=[d.l,d.q,d.b,d.s];v.forEach((x,k)=>{$('k'+(k+1)).textContent=x;const e=$('e'+(k+1));e.textContent=(d.d[k][0]=='-'?'↘ ':'↗ ')+d.d[k];e.className=d.d[k][0]=='-'?'dn':''});$('bars').innerHTML=d.c.map((h,k)=>`<i style="height:${h}%" class="${k==11?'hi':''}"></i>`).join('')}
document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x==b));dash(b.dataset.r)});dash(30);
const DEMO_VIDEO='';/* paste your video file/URL here to replace the animated tour */
const dm=$('dm'),T=["A lead messages Maya's site at 11:47 pm","The reply lands in Maya's own voice within seconds","Three questions later, the lead scores Hot (92/100)","They pick Thursday 2:00 from Maya's real calendar","Not ready? A 7-day follow-up picks up the thread"];let tm;
$('tl').innerHTML=T.map((t,k)=>`<li><b>0:${String(k*12).padStart(2,'0')}</b>${t}</li>`).join('');
function tour(){let k=0;const L=[...$('tl').children];clearInterval(tm);const go=()=>{L.forEach((e,j)=>e.classList.toggle('on',j==k));k=(k+1)%L.length};go();tm=setInterval(go,2800)}
function close(){dm.hidden=true;clearInterval(tm);const v=dm.querySelector('video');if(v)v.pause()}
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{dm.hidden=false;if(DEMO_VIDEO){$('tl').hidden=true;if(!dm.querySelector('video'))$('tv').insertAdjacentHTML('beforeend',`<video src="${DEMO_VIDEO}" controls autoplay></video>`)}else tour();$('dx').focus()});
$('dx').onclick=close;dm.onclick=e=>{if(e.target==dm)close()};document.onkeydown=e=>{if(e.key=='Escape'&&!dm.hidden)close()};
const f=n=>'$'+Math.round(n).toLocaleString('en-US');
function calc(){const a=+$('a').value,b=+$('b').value,c=+$('c').value,d=+$('d').value;
$('v1').textContent=a;$('v2').textContent=f(b);$('v3').textContent=c+'%';$('v4').textContent=d+'%';
const cl=a*c/100*d/100,l=cl*b;$('lost').textContent=f(l);
$('lost2').textContent='per month, or '+f(l*12)+' a year. About '+cl.toFixed(1)+' clients.'}
['a','b','c','d'].forEach(k=>$(k).oninput=calc);calc();

const cf=$('contact-form');cf.onsubmit=async e=>{e.preventDefault();const b=cf.querySelector('.contact-submit'),t=b.textContent;b.disabled=true;b.textContent='Sending…';try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(cf)))});if(!r.ok)throw 0;b.textContent='Message sent ✓';cf.reset()}catch{b.textContent='Try again'}setTimeout(()=>{b.textContent=t;b.disabled=false},3000)};
