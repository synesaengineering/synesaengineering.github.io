(()=>{
/* yazıdaki terimler: fareyle üzerine gelince, klavyeyle odaklanınca ya da parmakla dokununca küçük kutu */
const veri=document.getElementById('terimler');
if(veri){
  const T=JSON.parse(veri.textContent),k=document.createElement('div');let acik=null,zaman=0,dokun=false;
  k.className='terim-kutu';k.id='terim-kutu';k.setAttribute('role','tooltip');k.hidden=true;document.body.append(k);
  const kapat=()=>{clearTimeout(zaman);if(!acik)return;acik.removeAttribute('aria-describedby');acik.classList.remove('acik');acik=null;k.hidden=true};
  const yer=()=>{const r=[...acik.getClientRects()][0],w=k.offsetWidth,h=k.offsetHeight,b=12;
    let x=Math.min(Math.max(b,r.left+r.width/2-w/2),document.documentElement.clientWidth-w-b),ust=r.top-h-10,al=ust<90;
    k.style.left=x+'px';k.style.top=(al?r.bottom+10:ust)+'px';k.classList.toggle('altta',al);k.style.setProperty('--ok',Math.min(Math.max(14,r.left+r.width/2-x),w-14)+'px')};
  const ac=(a,parmak)=>{clearTimeout(zaman);if(acik===a)return;kapat();const [ad,en,kisa]=T[a.dataset.t];acik=a;
    k.replaceChildren();const b=document.createElement('b'),s=document.createElement('span'),p=document.createElement('p');b.textContent=ad;s.textContent=en;s.lang='en';p.textContent=kisa;k.append(b,s,p);
    if(parmak){const l=document.createElement('a');l.href=a.href;l.textContent='Örneği ve kaynağı gör';k.append(l)}
    k.hidden=false;a.classList.add('acik');a.setAttribute('aria-describedby','terim-kutu');yer()};
  const sonra=()=>{clearTimeout(zaman);zaman=setTimeout(kapat,180)};
  document.querySelectorAll('.terim').forEach(a=>{
    a.addEventListener('pointerdown',e=>{dokun=e.pointerType!=='mouse'});
    a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(zaman);zaman=setTimeout(()=>ac(a),90)}});
    a.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')sonra()});
    a.addEventListener('focus',()=>{if(!dokun)ac(a)});a.addEventListener('blur',()=>{if(!dokun)sonra()});
    a.addEventListener('click',e=>{if(!dokun)return;e.preventDefault();acik===a?kapat():ac(a,true)});
  });
  k.addEventListener('pointerenter',()=>clearTimeout(zaman));k.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')sonra()});
  document.addEventListener('pointerdown',e=>{if(acik&&!k.contains(e.target)&&!e.target.closest('.terim'))kapat()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')kapat()});
  addEventListener('scroll',()=>{if(!acik)return;const r=acik.getBoundingClientRect();r.bottom<70||r.top>innerHeight?kapat():yer()},{passive:true});addEventListener('resize',kapat);
}
const ara=document.getElementById('terim-ara');
if(ara){const m=[...document.querySelectorAll('.madde')],say=document.getElementById('terim-sayi'),yok=document.getElementById('terim-yok');
  ara.addEventListener('input',()=>{const q=ara.value.trim().toLocaleLowerCase('tr');let n=0;m.forEach(x=>{const v=x.dataset.ara.includes(q)||x.dataset.ara.includes(ara.value.trim().toLowerCase());x.hidden=!v;n+=v});say.textContent=n+' terim';yok.hidden=n>0});
}
})();
