import{hat,AD}from'./hat.js';
const k=document.querySelector('[data-hatlab]'),f=(x,n=1)=>x.toLocaleString('tr-TR',{maximumFractionDigits:n}),az=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(k){const EN=[5,8,6];let M=[2,4,3],r,t,raf=0;k.className='mrp hatlab';
k.innerHTML=`<div class="mrp-ayar tek"><div><label for="hat-gelis">Hatta gelen parça</label><output for="hat-gelis"></output><input id="hat-gelis" type="range" min="10" max="80" step="5" value="45"></div></div>
<div class="hatlab-ust"><button type="button" class="hatlab-oyna">Vardiyayı oynat</button><b class="hatlab-saat"></b><button type="button" class="hatlab-sifir">Ayarları sıfırla</button></div>
${AD.map((a,i)=>`<div class="hatlab-satir" data-i="${i}"><div><b>${a}</b><span></span><div class="hatlab-adet"><button type="button" aria-label="${a}: bir makine çıkar">−</button><output aria-label="${a} makine sayısı"></output><button type="button" aria-label="${a}: bir makine ekle">+</button></div></div><canvas></canvas></div>`).join('')}
<div class="hatlab-satir" data-i="3"><div><b>Hattan çıkan</b><span></span></div><canvas></canvas></div>
<p class="mrp-sonuc" aria-live="polite"></p>`;
const R=[...k.querySelectorAll('.hatlab-satir')],g=k.querySelector('#hat-gelis'),oyna=k.querySelector('.hatlab-oyna');
const yigin=(c,n,x0,x1,H,renk,sag)=>{const ust=8,b=Math.min(12,(H-20)/ust),kol=Math.max(1,Math.floor((x1-x0)/b)),s=Math.ceil(n/ust)>kol?(x1-x0)/Math.ceil(n/ust):b;c.fillStyle=renk;for(let i=0;i<n;i++){const q=Math.floor(i/ust),y=i%ust,x=sag?x1-(q+1)*s:x0+q*s;c.fillRect(x,H-10-(y+1)*b,Math.max(1,s-1.5),b-1.5)}};
const makine=(c,tip,x,w,H,p)=>{const a=H-10,h=H-26,u=a-h,ic=p>=0;c.lineWidth=1.5;c.strokeStyle=ic?'#F5F2EA':'#6f8096';c.strokeRect(x,u,w,h);
 if(tip===0){const ko=ic?(p<.5?p*2:2-p*2):0,y=u+4+ko*(h*.42);c.fillStyle=ic?'#C9D2DE':'#4b5f78';c.fillRect(x+w*.42,u,w*.16,y-u);c.fillRect(x+w*.16,y,w*.68,h*.2);c.fillStyle='#6f8096';c.fillRect(x+w*.1,a-h*.16,w*.8,h*.16);if(ic){c.fillStyle='#D9C08C';c.fillRect(x+w*.3,a-h*.16-5,w*.4,5)}}
 else if(tip===1){const y=u+h*.24,yh=h*.5;c.fillStyle=ic?`rgba(226,130,60,${.25+.65*p})`:'#1d2d42';c.fillRect(x+w*.16,y,w*.68,yh);c.strokeRect(x+w*.16,y,w*.68,yh);if(ic){c.fillStyle='#D9C08C';c.fillRect(x+w*.36,y+yh-7,w*.28,6)}c.fillStyle='#6f8096';c.fillRect(x+w*.4,u-6,w*.2,6)}
 else{c.fillStyle='#6f8096';c.fillRect(x+w*.1,a-h*.3,w*.8,3);if(ic){c.fillStyle='#D9C08C';c.fillRect(x+w*.34,a-h*.3-8,w*.32,8);c.strokeStyle='#9FD0BE';c.beginPath();const y=u+6+(h*.62)*p;c.moveTo(x+w*.14,y);c.lineTo(x+w*.86,y);c.stroke()}}};
const ciz=()=>{const d=r.durum(t),dk=Math.round(t);k.querySelector('.hatlab-saat').textContent=`${String(8+Math.floor(dk/60)).padStart(2,'0')}.${String(dk%60).padStart(2,'0')}`;
 R.forEach((s,i)=>{const e=s.querySelector('canvas'),W=e.clientWidth,H=e.clientHeight,o=Math.min(2,devicePixelRatio||1);if(e.width!==Math.round(W*o)){e.width=W*o;e.height=H*o}const c=e.getContext('2d');c.setTransform(o,0,0,o,0,0);c.clearRect(0,0,W,H);c.fillStyle='#3d5169';c.fillRect(0,H-10,W,1.5);
  if(i===3){yigin(c,d.cikan,0,W,H,'#D9C08C');s.querySelector('span').textContent=d.cikan+' parça';return}
  const w=Math.min(46,(W*.56-6*M[i])/M[i]),mx=W-M[i]*(w+6)+3,q=d.ist[i];yigin(c,q.bekleyen,0,mx-12,H,r.dar.includes(i)?'#D9695C':'#8fa3bb',true);q.mak.forEach((p,j)=>makine(c,i,mx+j*(w+6),w,H,p));
  const y=`saatte en fazla ${f(r.ist[i].hiz)}`;s.querySelector('span').innerHTML=y+`<br>${q.bekleyen} parça bekliyor`;s.classList.toggle('dar',r.dar.includes(i))})};
const bitti=()=>{const d=r.durum(r.son),ad=r.dar.map(i=>AD[i].toLocaleLowerCase('tr-TR')),el=k.querySelector('.mrp-sonuc');
 const g=r.gelen,ic=d.ist.reduce((a,x)=>a+x.mak.filter(p=>p>=0).length,0),bek=g-d.cikan-ic,gecis=r.ist.reduce((a,x)=>a+x.sure,0);
 el.innerHTML=`Vardiya sonunda ${g} parçadan <b>${d.cikan} tanesi</b> çıkmış olur. `+(!r.dar.length?`Kalan ${g-d.cikan} parça kayıp değil: bir parçanın hattan geçmesi yaklaşık ${f(gecis,0)} dakika sürer, son gelenler hâlâ hattadır. Hat gelen işe yetişiyor, makine eklemek saatlik hızı artırmaz.`:`${bek} parça bekler, ${ic} parça hâlâ makinededir. `+`Darboğaz <b>${ad.join(' ve ')}</b>: hattın saatlik sınırı ${f(r.kap)} parça. ${r.dar.length>1?'Hepsini artırmadan bu sınır yükselmez.':'Başka bir yere makine eklemek bu sınırı yükseltmez.'}`)};
const dur=()=>{cancelAnimationFrame(raf);raf=0;oyna.textContent='Vardiyayı oynat'};
const kos=()=>{if(az){t=r.son;ciz();return}let o=0;if(t>=r.son)t=0;oyna.textContent='Durdur';const ad=z=>{if(!o)o=z;t=Math.min(r.son,t+(z-o)/1000*30);o=z;ciz();t<r.son?raf=requestAnimationFrame(ad):dur()};raf=requestAnimationFrame(ad)};
const kur=bas=>{dur();r=hat({makine:M,gelis:+g.value});const y=`saatte ${g.value} adet`;g.previousElementSibling.textContent=y;g.setAttribute('aria-valuetext',y);R.slice(0,3).forEach((s,i)=>{s.querySelector('output').textContent=M[i]+' makine';const[b,c]=s.querySelectorAll('button');b.disabled=M[i]<=1;c.disabled=M[i]>=EN[i]});t=r.son;bitti();ciz();if(bas){t=0;kos()}};
R.slice(0,3).forEach((s,i)=>s.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{M[i]+=j?1:-1;kur(true)}));g.oninput=()=>kur(false);oyna.onclick=()=>raf?dur():kos();k.querySelector('.hatlab-sifir').onclick=()=>{M=[2,4,3];g.value=45;kur(false)};
addEventListener('resize',()=>raf||ciz());kur(false)}
