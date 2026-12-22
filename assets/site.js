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
