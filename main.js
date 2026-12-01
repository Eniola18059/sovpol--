(()=>{
window.__ok=1;
const d=document,H=d.documentElement,R=matchMedia('(prefers-reduced-motion:reduce)').matches,F=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=(s,c=d)=>[...c.querySelectorAll(s)],z=ms=>new Promise(r=>setTimeout(r,ms));
async function type(el,txt,sp=34,keep){
 if(R){el.textContent=txt;return}
 const t=d.createTextNode(''),c=d.createElement('span');c.className='caret';el.textContent='';el.append(t,c);
 for(const ch of txt){t.data+=ch;await z(sp+(ch===' '?16:0)+Math.random()*sp*.6)}
 if(!keep){await z(650);c.remove()}el.style.minHeight=''}
function count(e){const n=+e.dataset.count,t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
async function rot(e){if(R||!e)return;const L=['SOVEREIGNTY WITH INTEROPERABILITY','COOPERATION WITHOUT SUBORDINATION','SOVEREIGNTY WITHOUT ISOLATION','INTEROPERABILITY WITHOUT UNIFORMITY','SECURITY WITH HUMAN DIGNITY','POWER WITH ACCOUNTABILITY'];
 for(let i=0;;i++){await type(e,L[i%L.length],38,true);await z(2000);const t=e.firstChild;while(t.data.length){t.data=t.data.slice(0,-1);await z(16)}}}
function fx(c){const x=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let w=0,h=0,P=[],m={x:-999,y:-999},vis=true;
 function rs(){if(c.clientWidth===w&&c.clientHeight===h)return;w=c.clientWidth;h=c.clientHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  P=Array.from({length:Math.min(90,Math.floor(w*h/15000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
 rs();addEventListener('resize',rs);
 c.parentNode.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
 (function f(){requestAnimationFrame(f);if(!vis||d.hidden)return;x.clearRect(0,0,w,h);
  for(let i=0;i<P.length;i++){const a=P[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
   const dx=a.x-m.x,dy=a.y-m.y;if(dx*dx+dy*dy<14000){a.x+=dx*.01;a.y+=dy*.01}
   x.fillStyle='rgba(227,195,122,.85)';x.beginPath();x.arc(a.x,a.y,1.6,0,6.3);x.fill();
   for(let j=i+1;j<P.length;j++){const b=P[j],q=(a.x-b.x)**2+(a.y-b.y)**2;if(q<12000){x.strokeStyle='rgba(201,162,74,'+.3*(1-q/12000)+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}})()}
/* reveal */
const G=['.lead','.stats>div','.tile','.card','.news a','.dist li','.note','.stat table','.prose>p','.ul li','.pl li','.item','.facts div','.box','.cl','.caps','.toc a','.doc','.nm','.fl2 li','.flowh li'];
G.forEach(s=>$(s).forEach((e,i)=>{e.dataset.r='up';e.style.setProperty('--d',(i%6)*.09+'s')}));
['.cv','.news .ph','.dist .im','.card .ph','.mosaic>div','.emb','.plate','.flag','.fg'].forEach(s=>$(s).forEach((e,i)=>{e.dataset.r='clip';e.style.setProperty('--d',(i%5)*.08+'s')}));
$('.hero .sub').forEach(e=>e.dataset.r='up');
$('.tw,.hero-tw').forEach(e=>{e.dataset.t=e.textContent.trim();e.style.minHeight=e.offsetHeight+'px';if(!R)e.textContent=''});
$('[data-count]').forEach(e=>{if(!R)e.textContent='0'});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;io.unobserve(e);
 if(e.classList.contains('tw'))type(e,e.dataset.t,e.matches('h2')?30:22);
 else if(e.dataset.count)count(e);
 else{e.classList.add('in');setTimeout(()=>e.classList.add('done'),1500)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
async function start(){
 if(R){$('[data-r]').forEach(e=>e.classList.add('in'));return}
 if(!R)$('.fx').forEach(fx);
 $('[data-r],.tw,[data-count]').forEach(e=>{if(!e.closest('.hero'))io.observe(e)});
 $('.plate').forEach(e=>e.classList.add('in'));const h=$('.hero-tw')[0];if(h)await type(h,h.dataset.t,40);
 const sb=$('.hero .sub')[0];if(sb)sb.classList.add('in');rot($('.rot')[0])}
/* preloader */
async function intro(){
 const pre=$('#pre')[0];if(!pre||R){H.classList.remove('lock');pre&&pre.remove();start();return}
 const pct=$('.pre-pct')[0];let loaded=d.readyState==='complete',p=0,fin=false;const t0=performance.now();
 addEventListener('load',()=>loaded=true);
 type($('.pre-word')[0],'SOVPOL',150,true);z(1400).then(()=>type($('.pre-tag')[0],'Sovereignty with Interoperability',30));
 async function end(){await z(450);pre.classList.add('done');H.classList.remove('lock');await z(800);start();await z(700);pre.remove()}
 (function f(t){if(fin)return;const el=t-t0,goal=(loaded||el>4500)&&el>2200?100:Math.min(92,el/24);p+=(goal-p)*.14;if(goal===100&&p>99.4)p=100;
  pre.style.setProperty('--bp',p+'%');pct.textContent=String(Math.floor(p)).padStart(2,'0');
  if(p>=100){fin=true;end()}else requestAnimationFrame(f)})(t0);
 setTimeout(()=>{if(!fin){fin=true;end()}},7000)}
/* header, progress, parallax */
const hd=$('header')[0],pg=$('.prog')[0],kb=$('.kb')[0];let ly=0,tk=false;
function sc(){tk=false;const y=scrollY,m=H.scrollHeight-innerHeight;hd.classList.toggle('solid',y>30);
 
 ly=y;pg.style.transform='scaleX('+(m>0?y/m:0)+')';if(kb&&!R&&y<innerHeight*1.3)kb.style.setProperty('--py',y*.28+'px')}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
/* menu */
const bg=$('.burger')[0],tg=o=>{H.classList.toggle('menu-open',o);H.classList.toggle('lock',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>tg(!H.classList.contains('menu-open'));
$('#panel a').forEach((a,i)=>{a.style.setProperty('--i',i);a.onclick=()=>tg(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&H.classList.contains('menu-open'))tg(false)});
/* fine-pointer effects */
if(F&&!R){
 const g=$('.glow')[0];let gx=0,gy=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
 (function f(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;g.style.transform='translate3d('+gx+'px,'+gy+'px,0)';requestAnimationFrame(f)})();
 $('.tile,.card').forEach(e=>{e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();e.style.setProperty('--rx',-((v.clientY-r.top)/r.height-.5)*9+'deg');e.style.setProperty('--ry',((v.clientX-r.left)/r.width-.5)*11+'deg')});e.addEventListener('pointerleave',()=>{e.style.setProperty('--rx','0deg');e.style.setProperty('--ry','0deg')})});
 $('.btn,.links .go').forEach(e=>{e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();e.style.transform='translate('+(v.clientX-r.left-r.width/2)*.25+'px,'+(v.clientY-r.top-r.height/2)*.35+'px)'});e.addEventListener('pointerleave',()=>e.style.transform='')})}
const cs=$('#csearch')[0];if(cs){const arts=$('.art'),out=$('#cres')[0];cs.addEventListener('input',()=>{const q=cs.value.trim().toLowerCase();let n=0;arts.forEach(a=>{const txt=(a.textContent+' '+$('.tw',a).map(e=>e.dataset.t||'').join(' ')).toLowerCase();const m=!q||txt.includes(q);a.hidden=!m;if(m)n++});out.textContent=q?n+' of '+arts.length+' sections match':''})}
const cf=$('#cform')[0];if(cf){cf.addEventListener('submit',e=>{e.preventDefault();const g=n=>cf.elements[n].value.trim(),r=$('#fres')[0];if(!g('name')||!/^\S+@\S+\.\S+$/.test(g('email'))||!g('msg')){r.textContent='Please enter your name, a valid email address and a message.';return}const body='Name: '+g('name')+'\nInstitution / Organization: '+g('org')+'\nCountry: '+g('country')+'\nEmail: '+g('email')+'\n\n'+g('msg');const u='mailto:sovpolsovereignsecurity@gmail.com?subject='+encodeURIComponent('Request for consultation — '+g('name'))+'&body='+encodeURIComponent(body);cf.dataset.last=u;r.textContent='Opening your email application…';location.href=u})}
intro();
})();
