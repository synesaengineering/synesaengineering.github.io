import{nokta,islet,egri}from'./stok.js';
const k=document.querySelector('[data-stok]'),f=(x,n=0)=>x.toLocaleString('tr-TR',{maximumFractionDigits:n}),az=matchMedia('(prefers-reduced-motion:reduce)').matches,GUN=90,HD=[.5,.8,.9,.95,.98,.99];
if(k){k.className='mrp hatlab stok';
const S=[['d','Günde kullanılan',10,200,5,50,v=>f(v)+' adet'],['s','Günden güne oynama',0,100,1,12,v=>'± '+f(v)+' adet'],['l','Malın gelme süresi',1,20,1,6,v=>f(v)+' gün'],['q','Bir seferde sipariş',50,3000,50,600,v=>f(v)+' adet'],['h','Stoksuz kalmama hedefi',0,5,1,3,v=>'%'+HD[v]*100]];
k.innerHTML=`<div class="mrp-ayar">${S.map(([i,ad,a,b,s,v])=>`<div><label for="st-${i}">${ad}</label><output for="st-${i}"></output><input id="st-${i}" type="range" min="${a}" max="${b}" step="${s}" value="${v}"></div>`).join('')}</div><canvas class="st-c" role="img"></canvas><div class="hatlab-ust"><button type="button" class="hatlab-oyna">Başka bir ${GUN} gün</button><button type="button" class="hatlab-sifir">Ayarları sıfırla</button></div><p class="mrp-sonuc" aria-live="polite"></p><p class="lt-formul"></p>`;
const E=Object.fromEntries(S.map(([i])=>[i,k.querySelector('#st-'+i)])),C=k.querySelector('canvas'),[B,Z]=k.querySelectorAll('button');let q,r,iz,tohum=11,t=GUN,raf=0,son=0;
const ciz=()=>{const W=C.clientWidth,H=270,o=Math.min(2,devicePixelRatio||1);if(C.width!==Math.round(W*o)||C.height!==H*o){C.width=Math.round(W*o);C.height=H*o}const c=C.getContext('2d');c.setTransform(o,0,0,o,0,0);c.clearRect(0,0,W,H);
 const en=Math.max(r.R+q.q,...iz.yer.map(p=>p[1])),alt=Math.min(0,...iz.yer.map(p=>p[1])),x=v=>v/GUN*W,y=v=>14+(en-v)/(en-alt||1)*(H-50),dar=W<500;c.font='500 14px "IBM Plex Sans",Arial,sans-serif';
 if(r.guvence>0){c.fillStyle='rgba(159,208,190,.16)';c.fillRect(0,y(r.guvence),W,y(0)-y(r.guvence))}
 c.strokeStyle='#6f8096';c.lineWidth=1.5;c.beginPath();c.moveTo(0,y(0));c.lineTo(W,y(0));c.stroke();
 const P=egri(iz.yer,t);c.lineJoin='round';
 c.save();c.beginPath();c.rect(0,0,W,y(0));c.clip();c.beginPath();c.moveTo(0,y(0));P.forEach(p=>c.lineTo(x(p[0]),y(p[1])));c.lineTo(x(P.at(-1)[0]),y(0));c.fillStyle='rgba(217,192,140,.22)';c.fill();c.restore();
 c.save();c.beginPath();c.rect(0,y(0),W,H);c.clip();c.beginPath();c.moveTo(0,y(0));P.forEach(p=>c.lineTo(x(p[0]),y(p[1])));c.lineTo(x(P.at(-1)[0]),y(0));c.fillStyle='#D9695C';c.fill();c.restore();
 c.strokeStyle='#D9C08C';c.lineWidth=2.5;c.beginPath();P.forEach((p,i)=>i?c.lineTo(x(p[0]),y(p[1])):c.moveTo(x(p[0]),y(p[1])));c.stroke();
 c.setLineDash([6,5]);c.strokeStyle='#F5F2EA';c.lineWidth=1.5;c.beginPath();c.moveTo(0,y(r.R));c.lineTo(W,y(r.R));c.stroke();c.setLineDash([]);
 for(const e of iz.olay)if(e.t<=t&&e.tip==='verildi'){c.fillStyle='#F5F2EA';c.beginPath();c.arc(x(e.t),y(e.el),4.5,0,7);c.fill()}
 c.fillStyle='#F5F2EA';const ey=y(r.R);c.fillText(`${dar?'':'Sipariş noktası: '}${f(Math.ceil(r.R-1e-9))} adet`,5,ey+20<y(0)-2?ey+18:ey-8);
 c.fillStyle='#C9CFD6';c.fillText('1. gün',0,H-4);c.textAlign='right';c.fillText(GUN+'. gün',W,H-4);c.textAlign='left'};
const oyna=()=>{cancelAnimationFrame(raf);if(az){t=GUN;ciz();return}t=0;son=performance.now();const g=z=>{t=Math.min(GUN,t+(z-son)/1000*22);son=z;ciz();if(t<GUN)raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g)};
const kur=()=>{cancelAnimationFrame(raf);E.s.max=Math.max(1,Math.floor(E.d.value/2));q=Object.fromEntries(S.map(([i])=>[i,+E[i].value]));for(const[i,,,,,,yaz]of S){const y=yaz(q[i]);E[i].previousElementSibling.textContent=y;E[i].setAttribute('aria-valuetext',y)}
 const hedef=HD[q.h];r=nokta({d:q.d,s:q.s,L:q.l,hedef});const o={d:q.d,s:q.s,L:q.l,R:r.R,Q:q.q};iz=islet({...o,gun:GUN,tohum,iz:true});const u=islet({...o,gun:Math.min(60000,1000*q.q/q.d+q.l),tohum:77}),bin=Math.round(u.bitti/u.siparis*1000),g=Math.ceil(r.R-1e-9);
 k.querySelector('.mrp-sonuc').innerHTML=`Depodaki ile yoldaki malın toplamı <b>${f(g)} adede</b> inince sipariş ver. ${f(r.beklenen)} adedi mal gelene kadar kullanacağın, ${f(g-r.beklenen)} adedi güvenlik stoku. `+(q.s===0?'Kullanım hiç oynamadığı için güvenlik stokuna gerek kalmadı; gerçekte böyle bir ürün azdır.':`Aynı ayarı bilgisayarda uzun süre işletince her 1.000 siparişin yaklaşık <b>${f(bin)} tanesinde</b> mal gelmeden stok bitti; hedefe göre beklenen ${f((1-hedef)*1000)}.`);
 k.querySelector('.lt-formul').innerHTML=`Nokta = kullanım × süre + z × oynama × √süre<br>${f(q.d)} × ${q.l} + ${f(Math.abs(r.z)<.005?0:r.z,2)} × ${f(q.s)} × √${q.l} = ${f(r.R,1)}`;
 C.setAttribute('aria-label',`${GUN} günlük stok grafiği. Depodaki ile yoldaki malın toplamı ${f(g)} adede inince sipariş veriliyor, mal ${q.l} gün sonra geliyor.`);t=GUN;ciz()};
k.addEventListener('input',kur);B.onclick=()=>{tohum++;kur();oyna()};Z.onclick=()=>{for(const[i,,,,,v]of S){if(i==='s')E.s.max=100;E[i].value=v}tohum=11;kur()};addEventListener('resize',ciz);kur();
const g=new IntersectionObserver(e=>{if(e[0].isIntersecting){g.disconnect();oyna()}},{threshold:.5});g.observe(C)}
