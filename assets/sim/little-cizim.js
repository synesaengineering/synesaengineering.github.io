import{hesap,islet}from'./little.js';
const k=document.querySelector('[data-little]'),f=(x,n=1)=>x.toLocaleString('tr-TR',{maximumFractionDigits:n}),az=matchMedia('(prefers-reduced-motion:reduce)').matches,AD=['Kesim','Büküm','Kaynak','Boya'],SR=[4,6,10,5],ENC=20;
if(k){k.className='mrp hatlab little';
const ray=(id,ad,a,b,v)=>`<div><label for="${id}">${ad}</label><output for="${id}"></output><input id="${id}" type="range" min="${a}" max="${b}" step="1" value="${v}"></div>`;
k.innerHTML=`<div class="mrp-ayar tek">${ray('lt-is','Hattın içindeki iş',1,ENC,8)}</div><canvas class="lt-hat" role="img"></canvas><div class="hatlab-ust"><button type="button" class="hatlab-oyna">Durdur</button><button type="button" class="hatlab-sifir">Ayarları sıfırla</button></div>
<div class="lt-iki"><div><b>Saatte çıkan</b><span></span><canvas></canvas></div><div><b>Akış süresi</b><span></span><canvas></canvas></div></div><p class="mrp-sonuc" aria-live="polite"></p><p class="lt-formul"></p>
<details class="lt-sure"><summary>İstasyon sürelerini değiştir</summary><div class="mrp-ayar">${AD.map((a,i)=>ray('lt-'+i,a,2,20,SR[i])).join('')}</div></details>`;
const S=k.querySelector('#lt-is'),I=AD.map((_,i)=>k.querySelector('#lt-'+i)),H=k.querySelector('.lt-hat'),[G1,G2]=k.querySelectorAll('.lt-iki canvas'),[Y1,Y2]=k.querySelectorAll('.lt-iki span'),oyna=k.querySelector('.hatlab-oyna');
let r,sure,is,J,t,T,yer=[],raf=0,son=0,gor=false,dur=az;
const hazir=(e,h)=>{const w=e.clientWidth,o=Math.min(2,devicePixelRatio||1);if(e.width!==Math.round(w*o)||e.height!==h*o){e.width=Math.round(w*o);e.height=h*o}const c=e.getContext('2d');c.setTransform(o,0,0,o,0,0);c.clearRect(0,0,w,h);return[c,w]};
// Tekrarlayan düzene oturduktan sonra gösterilir; dönem, is adet işin geçişidir.
const basla=()=>{const D=r.gecis;J=islet({sure,is,adet:is*46});T=J[is*30].bit;t=T;T={bas:T,boy:D*10};yer=[]};
// Basit makine çizimleri; p işin ilerlemesi (boşta -1).
const alet=(c,i,x,y,w,h,p)=>{const ic=p>=0,q=ic?(p<.5?p*2:2-p*2):0,u='#C9D2DE',g='#6f8096';c.lineWidth=2;c.strokeStyle=c.fillStyle=ic?u:g;
 if(i===0){const v=y+8+q*8;c.beginPath();c.moveTo(x-w*.28,v);c.lineTo(x+w*.28,v+4);c.lineTo(x+w*.28,v-5);c.lineTo(x-w*.28,v-5);c.fill()}
 else if(i===1){const v=y+5+q*9;c.beginPath();c.moveTo(x-8,y+3);c.lineTo(x+8,y+3);c.lineTo(x+8,v);c.lineTo(x,v+8);c.lineTo(x-8,v);c.fill()}
 else if(i===2){const a=x-w*.18+w*.36*(ic?p:0);c.beginPath();c.moveTo(a+16,y+4);c.lineTo(a+3,y+17);c.stroke();if(ic){c.fillStyle='#FFE3A6';for(let n=0;n<5;n++){const z=t*9+n*1.7;c.fillRect(a+Math.sin(z*3.1)*7,y+18-Math.abs(Math.cos(z*2.3))*7,2.5,2.5)}}}
 else{c.fillRect(x-w*.36,y+7,11,9);if(ic){c.fillStyle='rgba(159,208,190,.45)';c.beginPath();c.moveTo(x-w*.36+12,y+11);c.lineTo(x+4+q*8,y+4);c.lineTo(x+4+q*8,y+24);c.fill()}}
 c.fillStyle=g;c.fillRect(x-w*.36,y+h-19,w*.72,2)};
const HB=196,ciz=dt=>{const[c,W]=hazir(H,HB),kw=W/4,mw=Math.min(92,kw-14),mh=58,my=HB-48-mh,b=Math.min(15,(mw-6)/5);c.font='600 15px "IBM Plex Sans",Arial,sans-serif';c.textAlign='center';
 c.fillStyle='#3d5169';c.fillRect(0,my+mh+4,W,2);
 AD.forEach((a,i)=>{const x=kw*i+kw/2;c.strokeStyle=r.dar.includes(i)?'#E58A7B':'#8fa3bb';c.lineWidth=2;c.strokeRect(x-mw/2,my,mw,mh);c.fillStyle='#F5F2EA';c.fillText(a,x,HB-24);c.fillStyle='#C9CFD6';c.fillText(sure[i]+' dk',x,HB-5)});
 const bek=[0,0,0,0];AD.forEach((_,i)=>{const j=J.find(j=>j.ist[i].bas<=t+1e-9&&j.ist[i].bit>t+1e-9);alet(c,i,kw*i+kw/2,my,mw,mh,j?(t-j.ist[i].bas)/sure[i]:-1)});
 J.forEach((j,n)=>{if(j.gir>t+1e-9||j.bit<=t+1e-9){delete yer[n];return}let i=j.ist.findIndex(s=>s.bit>t+1e-9);const s=j.ist[i],ic=s.bas<=t+1e-9,x0=kw*i+kw/2;let x,y,p=0;
  if(ic){x=x0;y=my+mh-26;p=(t-s.bas)/sure[i]}else{const q=bek[i]++;x=x0-mw/2+b/2+3+(q%5)*b;y=my-12-Math.floor(q/5)*b}
  const e=yer[n]||(yer[n]={x:i?x:-10,y});if(dt===null){e.x=x;e.y=y}else{const h=1-Math.exp(-dt*9);e.x+=(x-e.x)*h;e.y+=(y-e.y)*h}
  c.fillStyle='#D9C08C';const g=ic?12:b-3;c.fillRect(e.x-g/2,e.y-g/2,g,g);if(ic){c.fillStyle='#33475f';c.fillRect(x0-mw/2+8,my+mh-11,mw-16,5);c.fillStyle=r.dar.includes(i)?'#E58A7B':'#9FD0BE';c.fillRect(x0-mw/2+8,my+mh-11,(mw-16)*p,5)}})};
const grafik=(e,al,ust,renk)=>{const[c,W]=hazir(e,120),x=n=>8+(n-1)/(ENC-1)*(W-20),y=v=>104-v/ust*88;c.strokeStyle='#3d5169';c.lineWidth=1.5;c.beginPath();c.moveTo(4,105);c.lineTo(W-4,105);c.stroke();
 if(r.kritik<=ENC){c.setLineDash([4,5]);c.strokeStyle='#8fa3bb';c.beginPath();c.moveTo(x(r.kritik),12);c.lineTo(x(r.kritik),105);c.stroke();c.setLineDash([])}
 c.strokeStyle=renk;c.lineWidth=3;c.beginPath();for(let n=1;n<=ENC;n+=.25){const v=al(n);n===1?c.moveTo(x(n),y(v)):c.lineTo(x(n),y(v))}c.stroke();c.fillStyle='#F5F2EA';c.beginPath();c.arc(x(is),y(al(is)),6,0,7);c.fill()};
const kur=()=>{is=+S.value;sure=I.map(e=>+e.value);r=hesap({sure,is});const et=(e,y)=>{e.previousElementSibling.textContent=y;e.setAttribute('aria-valuetext',y)};et(S,is+' iş');I.forEach((e,i)=>et(e,sure[i]+' dk'));
 const h=n=>Math.min(n/r.T0,1/r.yavas)*60,g=n=>Math.max(r.T0,n*r.yavas);grafik(G1,h,h(ENC),'#9FD0BE');grafik(G2,g,g(ENC),'#D9C08C');Y1.textContent=f(r.saatte)+' iş';Y2.textContent=f(r.gecis)+' dk';
 const ad=r.dar.map(i=>AD[i].toLocaleLowerCase('tr-TR')).join(' ve '),fark=is-r.kritik;
 k.querySelector('.mrp-sonuc').innerHTML=Math.abs(fark)<1e-9?`<b>Tam sınırda.</b> Hat en yüksek hızında ve kimse beklemiyor. Bir iş daha koyarsan yalnız bekleme uzar.`:fark<0?`<b>Hat aç.</b> İşler beklemeden geçiyor ama ${ad} zaman zaman boş kalıyor. İçeri biraz daha iş koyarsan saatte daha çok iş çıkar.`:`<b>Hat dolu.</b> ${ad[0].toLocaleUpperCase('tr-TR')+ad.slice(1)} zaten durmadan çalışıyor. Her işin ${f(r.gecis)} dakikasının ${f(r.bekleme)} dakikası beklemeyle geçiyor. Daha çok iş koymak hızı artırmaz.`;
 k.querySelector('.lt-formul').innerHTML=`Hattaki iş = saatte çıkan × akış süresi<br>${is} = ${f(r.saatte,2)} × ${f(r.gecis/60,2)} saat`;
 H.setAttribute('aria-label',`Dört istasyonlu hatta ${is} iş dolaşıyor. En yavaş yer: ${ad}.`);basla();ciz(null)};
const dongu=z=>{if(dur||!gor||document.hidden){raf=0;return}const dt=Math.min(.05,(z-son)/1000);son=z;t+=dt*5;if(t>T.bas+T.boy){t-=T.boy;yer=[];ciz(null)}else ciz(dt);raf=requestAnimationFrame(dongu)},git=()=>{oyna.textContent=dur?'Oynat':'Durdur';if(!dur&&gor&&!raf){son=performance.now();raf=requestAnimationFrame(dongu)}};
k.addEventListener('input',kur);oyna.onclick=()=>{dur=!dur;git()};k.querySelector('.hatlab-sifir').onclick=()=>{S.value=8;I.forEach((e,i)=>e.value=SR[i]);kur()};k.querySelector('details').addEventListener('toggle',()=>ciz(null));
new IntersectionObserver(e=>{gor=e[0].isIntersecting;git()}).observe(H);document.addEventListener('visibilitychange',git);addEventListener('resize',kur);kur();git()}
