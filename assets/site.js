const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menu=$('.menu'),nav=$('#nav');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
let cat='Tümü';const q=$('#ara'),low=s=>s.toLocaleLowerCase('tr');
function apply(){let n=0;$$('.story').forEach(s=>{const ok=(cat==='Tümü'||s.dataset.cat===cat)&&(!q||low(s.dataset.text).includes(low(q.value.trim())));s.hidden=!ok;if(ok)n++});const e=$('#empty');if(e)e.hidden=n>0}
$$('.filter').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.filter;$$('.filter').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on)});apply()}));
if(q){q.addEventListener('input',apply);if(location.hash==='#ara')q.focus()}

// Okuma derinliği: yazının yarısına ve sonuna gelen okuru bir kez sayar (GoatCounter; çerez yok).
const art=$('.article');
if(art){const kod=location.pathname.split('/').pop().replace('.html',''),done={},bas=Date.now();
const olc=()=>{const r=art.getBoundingClientRect(),o=(innerHeight-r.top)/r.height;[[.5,'yarisi'],[.95,'sonu']].forEach(([x,ad])=>{if(o>=x&&!done[ad]&&Date.now()-bas>15000&&window.goatcounter&&goatcounter.count){done[ad]=1;goatcounter.count({path:'okuma-'+kod+'-'+ad,title:'Okundu: '+document.title.split(' | ')[0]+' ('+(ad==='sonu'?'sonuna kadar':'yarısına kadar')+')',event:true})}})};
addEventListener('scroll',olc,{passive:true});setInterval(olc,5000)}

// Hat şeması: makine ekle, darboğazın yer değiştirmesini gör.
$$('[data-hat]').forEach(k=>{const D=[
 [[33.6,'2 makine'],[37.1,'4 ünite'],[40,'3 yer'],'Darboğaz pres. Hat saatte <b>33,6 parça</b> üretir.'],
 [[50.4,'3 makine'],[37.1,'4 ünite'],[40,'3 yer'],'Pres hızlandı, darboğaz fırına geçti. Hat saatte <b>37,1 parça</b>: %10 artış.'],
 [[50.4,'3 makine'],[46.4,'5 ünite'],[40,'3 yer'],'Şimdi sıra muayenede. Hat saatte <b>40 parça</b>: baştan beri %19 artış.']];
const b=[...k.querySelectorAll('button')],s=[...k.querySelectorAll('.ist')],g=k.querySelector('.hat-govde'),t=k.querySelector('.hat-sonuc');
const koy=n=>{const d=D[n],en=Math.min(...d.slice(0,3).map(x=>x[0]));b.forEach((x,i)=>x.setAttribute('aria-pressed',i===n));
 s.forEach((x,i)=>{x.querySelector('i').style.width=d[i][0]/55*100+'%';x.querySelector('b').textContent=d[i][0].toLocaleString('tr',{minimumFractionDigits:1});x.querySelector('small').textContent=d[i][1];x.classList.toggle('dar',d[i][0]===en)});
 g.style.setProperty('--hiz',en/55);t.innerHTML=d[3]};
b.forEach((x,i)=>x.addEventListener('click',()=>koy(i)));koy(0)});

// 3B maket: yaklaşınca yüklenir, yüklenene ya da açılamayana kadar resmi görünür.
$$('[data-maket]').forEach(k=>{const g=new IntersectionObserver(async e=>{if(!e[0].isIntersecting)return;g.disconnect();
 try{const y=s=>new URL('assets/'+s,document.baseURI).href;const M=await import(y('model-viewer.min.js'));M.ModelViewerElement.meshoptDecoderLocation=y('meshopt_decoder.js');const v=document.createElement('model-viewer'),a={src:k.dataset.maket,alt:k.querySelector('img').alt,'camera-controls':'','disable-zoom':'','disable-pan':'','touch-action':'pan-y','interaction-prompt':'none','shadow-intensity':'1','shadow-softness':'.9','tone-mapping':'aces',exposure:'1.15','camera-orbit':(k.dataset.aci||-28)+'deg 74deg 102%','field-of-view':'26deg','min-camera-orbit':'auto 45deg auto','max-camera-orbit':'auto 90deg auto'};
 for(const n in a)v.setAttribute(n,a[n]);if(!matchMedia('(prefers-reduced-motion:reduce)').matches){v.setAttribute('auto-rotate','');v.setAttribute('auto-rotate-delay','1500');v.setAttribute('rotation-per-second','14deg')}
 v.addEventListener('load',()=>k.classList.add('hazir'));v.addEventListener('error',()=>v.remove());k.append(v)}catch(_){}},{rootMargin:'400px'});g.observe(k)});
