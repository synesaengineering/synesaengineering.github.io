import{oee}from'./oee.js';
const f=(x,n=0)=>x.toLocaleString('tr-TR',{maximumFractionDigits:n}),y=x=>'%'+x.toLocaleString('tr-TR',{minimumFractionDigits:1,maximumFractionDigits:1}),k=document.querySelector('[data-oee]');
const S=[['vardiya','Vardiya',240,720,30,480,v=>f(v)+' dk'],['mola','Mola',0,120,5,60,v=>f(v)+' dk'],['durus','Duruş (arıza, kalıp değişimi)',0,300,5,60,v=>f(v)+' dk'],['cevrim','Bir parçanın ideal süresi',5,120,1,30,v=>f(v)+' sn'],['uretilen','Üretilen parça',10,2000,10,640,v=>f(v)+' adet'],['hatali','Bunların hatalısı',0,300,1,20,v=>f(v)+' adet']];
if(k){k.className='mrp';
k.innerHTML=`<div class="mrp-ayar">${S.map(([i,ad,a,b,s,v])=>`<div><label for="oee-${i}">${ad}</label><output for="oee-${i}"></output><input id="oee-${i}" type="range" min="${a}" max="${b}" step="${s}" value="${v}"></div>`).join('')}</div>
<div class="oee-plan">${[['plan','Planlanan süre'],['durus','Duruş'],['yavas','Yavaş çalışma'],['hatali','Hatalı parça'],['iyi','İyi parça']].map(([i,ad])=>`<div class="mrp-satir" data-s="${i}"><div><b>${ad}</b></div><div class="mrp-ray"><i></i><u></u></div></div>`).join('')}</div>
<p class="mrp-sonuc" aria-live="polite"></p><dl class="oee-hesap"></dl>`;
const el=i=>k.querySelector('#oee-'+i),son=k.querySelector('.mrp-sonuc'),dl=k.querySelector('dl');
const ciz=()=>{el('durus').max=Math.min(300,el('vardiya').value-el('mola').value-10);el('hatali').max=Math.min(300,+el('uretilen').value);
 const q=Object.fromEntries(S.map(([i])=>[i,+el(i).value])),r=oee(q);
 for(const[i,,,,,,yaz]of S){const e=el(i),t=yaz(+e.value);e.previousElementSibling.textContent=t;e.setAttribute('aria-valuetext',t)}
 k.classList.toggle('olmaz',r.olanaksiz);
 if(r.olanaksiz){son.innerHTML=`<b>Bu sayılar birbirini tutmuyor.</b> ${f(r.calisma)} dakikada en fazla ${f(r.enFazla)} parça çıkar, sen ${f(q.uretilen)} yazdın. Sahada böyle bir sonuç, ideal sürenin, duruş kaydının ya da sayacın yanlış olduğunu gösterir.`;dl.innerHTML='';return}
 const d=r.dk,kayip=[['durus','duruş',d.durus],['yavas','yavaş çalışma',d.yavas],['hatali','hatalı parça',d.hatali]],en=Math.max(...kayip.map(x=>x[2])),enler=en>.05?kayip.filter(x=>en-x[2]<.05):[];
 let bas=0;for(const[i,dk]of[['plan',r.plan],['durus',d.durus],['yavas',d.yavas],['hatali',d.hatali],['iyi',d.iyi]]){if(i==='durus')bas=r.plan;const s=k.querySelector(`[data-s=${i}]`),c=s.querySelector('i'),u=s.querySelector('u'),sol=i==='plan'||i==='iyi'?0:(bas-=dk),w=dk/r.plan*100,l=sol/r.plan*100;
  c.style.left=l+'%';c.style.width=Math.max(w,dk>.05?.6:0)+'%';c.className=i==='iyi'||i==='plan'?i:enler.some(x=>x[0]===i)?'gec':'kayip';u.textContent=f(dk,1)+' dk';
  const ic=w>30,sag=!ic&&100-l-w>26;u.className=ic?(i==='iyi'||enler.some(x=>x[0]===i)?'ic':''):'';u.style.left=ic?l+'%':sag?l+w+'%':'auto';u.style.right=ic||sag?'':100-l+'%'}
 son.innerHTML=`Planlanan ${f(r.plan)} dakikadan geriye <b>${f(d.iyi)} dakikalık</b> iyi üretim kaldı. `+(enler.length?`En büyük kayıp ${enler.map(x=>x[1]).join(' ve ')}: ${enler.length>1?'her biri ':''}${f(en)} dakika. Önce oraya bakılır.`:'Kayıp yok; gerçek bir hatta bunu görürsen önce kayıtları kontrol et.');
 dl.innerHTML=[['Kullanılabilirlik',`${f(r.calisma)} ÷ ${f(r.plan)} dk`,r.K],['Performans',`${f(q.uretilen)} × ${f(q.cevrim)} sn = ${f(q.uretilen*q.cevrim/60,1)} dk, ÷ ${f(r.calisma)} dk`,r.P],['Kalite',`${f(r.iyi)} ÷ ${f(q.uretilen)} adet`,r.Q],['OEE','Üçünün çarpımı',r.oee]].map(([a,h,v])=>`<div><dt>${a}</dt><dd>${h}</dd><dd>${y(v*100)}</dd></div>`).join('')};
k.addEventListener('input',ciz);ciz()}
