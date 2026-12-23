// SYNESA: çalışan çizimler. Pres, okuma dişlisi, CNC takım yolu. Hareketi azalt tercihi açıksa durağan kalır.
(()=>{
const NS='http://www.w3.org/2000/svg',sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,T=Math.PI*2;
const el=(ad,oz={},ic='')=>{const n=document.createElementNS(NS,ad);for(const k in oz)n.setAttribute(k,oz[k]);if(ic)n.innerHTML=ic;return n};
const f=x=>x.toFixed(2);
// z dişli, m modüllü çark: gerçek diş sayısı ve bölüm dairesi (r = m·z/2)
function cark(z,m){const r=m*z/2,ra=r+m,rf=r-1.25*m,a=T/z;let d='';for(let i=0;i<z;i++){const c=i*a,p=(R,t)=>f(R*Math.cos(c+t*a))+' '+f(R*Math.sin(c+t*a));d+=(i?'L':'M')+p(rf,-.33)+'L'+p(r,-.25)+'L'+p(ra,-.13)+'L'+p(ra,.13)+'L'+p(r,.25)+'L'+p(rf,.33)}return d+'Z'}
const halkalar=(liste)=>liste.map(r=>`<circle r="${r}" fill="none"/>`).join('');
const kollar=(n,r1,r2,g)=>{let s='';for(let i=0;i<n;i++)s+=`<path transform="rotate(${360/n*i})" d="M${r1} ${-g}L${r2} ${-g*.7}M${r1} ${g}L${r2} ${g*.7}"/>`;return s};

function pres(kutu){
 const X=400,Y=186,RK=42,L=190,ADIM=64,PIN={x:X-150,y:Y},MOT={x:92,y:336},RV=64,RM=22,BOB={x:92,y:576,r:57},SERIT=519;
 const svg=el('svg',{viewBox:'0 0 760 700',role:'img','aria-label':'Çalışan bir eksantrik presin kesit çizimi: motor, kayış, dişliler, biyel, koç ve sac şerit'});
 // kayışın dış teğetleri
 const dx=PIN.x-MOT.x,dy=PIN.y-MOT.y,D=Math.hypot(dx,dy),th=Math.atan2(dy,dx),b=Math.acos((RM-RV)/D);
 const tn=s=>{const a=th+s*b;return[MOT.x+RM*Math.cos(a),MOT.y+RM*Math.sin(a),PIN.x+RV*Math.cos(a),PIN.y+RV*Math.sin(a)].map(f)};
 const k1=tn(1),k2=tn(-1);
 svg.innerHTML=`<defs>
 <pattern id="t1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="var(--murekkep)" stroke-width="1"/></pattern>
 <pattern id="t2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0V5" stroke="var(--murekkep)" stroke-width="1.1"/></pattern>
 <clipPath id="sk"><rect x="${BOB.x}" y="480" width="640" height="80"/></clipPath></defs>
 <g fill="var(--kagit)" stroke="var(--murekkep)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
 <path d="M20 672H740" /><path d="M20 672h720v9H20z" fill="url(#t1)" stroke="none"/>
 <g><path d="M286 96h228l22 26v446H264V122z"/><path d="M286 96h228l22 26v446H264V122z" fill="url(#t1)" opacity=".34"/><path d="M322 300h156v268H322z"/></g>
 <path d="M60 366h64l10 14H50z"/><path d="M56 380h72v292H56z" /><path d="M56 380h72v292H56z" fill="url(#t1)" opacity=".3"/>
 <path d="M72 400h40v110H72z"/>
 <path d="M322 300h22v256h-22zM456 300h22v256h-22z" fill="url(#t2)"/>
 <path d="M244 568h312v32H244z"/><path d="M244 568h134v32H244zM422 568h134v32H422z" fill="url(#t1)"/>
 <path d="M268 600h64v72h-64zM468 600h64v72h-64z"/><path d="M268 600h64v72h-64zM468 600h64v72h-64z" fill="url(#t1)" opacity=".5"/>
 <path d="M344 524h34v44h-34zM422 524h34v44h-34z" fill="url(#t2)"/><path d="M344 524h34v44h-34zM422 524h34v44h-34z" fill="none"/>
 <g data-r="bobin" transform="translate(${BOB.x} ${BOB.y})"><circle r="${BOB.r}"/><g stroke-width="1.1">${halkalar([52,47,42,37,32])}</g><circle r="24"/><g data-r="bobinic">${kollar(3,7,24,4)}</g><circle r="6"/></g>
 <g clip-path="url(#sk)"><g data-r="serit" stroke-width="1.6"></g></g>
 <g data-r="pullar"></g><path d="M346 622h108l-9 50h-90z" fill="none"/>
 <g data-r="koc"><path d="M344 -22h112v78H344z"/><path d="M344 -22h112v78H344z" fill="url(#t1)" opacity=".45"/><path d="M362 56h76v20H362z"/><path d="M379 76h42v29h-42z" fill="url(#t2)"/><path d="M379 76h42v29h-42z" fill="none"/></g>
 <path data-r="kayis" d="M${k1[0]} ${k1[1]}L${k1[2]} ${k1[3]}M${k2[0]} ${k2[1]}L${k2[2]} ${k2[3]}" stroke-width="5" fill="none"/>
 <path data-r="kayis2" d="M${k1[0]} ${k1[1]}L${k1[2]} ${k1[3]}M${k2[2]} ${k2[3]}L${k2[0]} ${k2[1]}" stroke="var(--kagit)" stroke-width="1.6" stroke-dasharray="7 9" fill="none"/>
 <g transform="translate(${MOT.x} ${MOT.y})"><circle r="${RM+2}"/><g data-r="motor">${kollar(3,7,18,3)}<circle r="6"/></g></g>
 <g transform="translate(${PIN.x} ${PIN.y})"><circle r="${RV+2}"/><g stroke-width="1.1">${halkalar([RV-4,RV-8,RV-12])}</g><g data-r="volan">${kollar(5,30,RV-12,5)}</g></g>
 <g transform="translate(${X} ${Y})"><g data-r="buyuk"><path d="${cark(48,5)}"/><g stroke-width="1.1">${halkalar([106,101,96])}</g><g>${kollar(6,30,96,9)}</g><circle r="30"/><circle r="30" fill="url(#t1)" opacity=".5"/><circle r="12"/></g></g>
 <g transform="translate(${PIN.x} ${PIN.y})"><g data-r="kucuk"><path d="${cark(12,5)}"/><circle r="9"/></g></g>
 <g data-r="biyel"><path d="M-15 0L-10 ${L}H10L15 0Z"/><path d="M-6 22L-3 ${L-16}M0 22V${L-16}M6 22L3 ${L-16}" stroke-width="1"/><circle r="19"/><circle r="9" fill="var(--vurgu)"/><circle cy="${L}" r="14"/><circle cy="${L}" r="6" fill="var(--vurgu)"/></g>
 <path d="M${X} 40V660M20 ${Y}H640" stroke-width="1" stroke-dasharray="16 5 3 5" opacity=".55"/>
 </g>`;
 kutu.append(svg);const r={};svg.querySelectorAll('[data-r]').forEach(n=>r[n.dataset.r]=n);
 const yum=x=>x<0?0:x>1?1:x*x*(3-2*x);
 // faz: pres turu (tam sayı = koç altta)
 function ciz(faz){
  const a=faz*T,px=X-RK*Math.sin(a),py=Y+RK*Math.cos(a),yb=py+Math.sqrt(L*L-(px-X)**2),u=faz-Math.floor(faz),n=Math.floor(faz);
  const d=a*180/Math.PI;r.buyuk.setAttribute('transform',`rotate(${f(d)})`);r.kucuk.setAttribute('transform',`rotate(${f(15-4*d)})`);r.volan.setAttribute('transform',`rotate(${f(-4*d)})`);r.motor.setAttribute('transform',`rotate(${f(-4*d*RV/RM)})`);
  r.kayis2.setAttribute('stroke-dashoffset',f(4*a*RV));
  r.biyel.setAttribute('transform',`translate(${f(px)} ${f(py)}) rotate(${f(Math.asin((px-X)/L)*180/Math.PI)})`);
  r.koc.setAttribute('transform',`translate(0 ${f(yb)})`);
  // şerit yalnız zımba yukarıdayken bir adım ilerler
  const ilerle=yum((u-.27)/.46)*ADIM;r.bobinic.setAttribute('transform',`rotate(${f((n*ADIM+ilerle)/BOB.r*180/Math.PI)})`);
  let s=`<path d="M${BOB.x} ${SERIT-5}H${X-22+ilerle}v9H${BOB.x}z" fill="var(--kagit)"/>`;
  for(let i=0;i<7;i++){const x0=X+22+i*ADIM+ilerle;s+=`<path d="M${f(x0)} ${SERIT-5}h${ADIM-44}v9h${-(ADIM-44)}z" fill="var(--kagit)"/>`}
  r.serit.innerHTML=s;
  // kesilen pul düşer, kasada birikir
  const yig=Math.min(n,4);let p='';for(let i=0;i<yig;i++)p+=`<rect x="${378+(i%2?5:-4)}" y="${661-i*9}" width="44" height="8" fill="var(--vurgu)"/>`;
  const dus=Math.min(1,u/.3),yy=SERIT+4+(661-yig*9-SERIT-4)*dus*dus;if(n>0||u<.5)p+=`<rect x="378" y="${f(yy)}" width="44" height="8" fill="var(--vurgu)"/>`;
  r.pullar.innerHTML=p;
 }
 let faz=.62,hiz=.22,hedef=.22,son=0,gor=true,sy=scrollY;ciz(faz);if(sakin)return;
 new IntersectionObserver(e=>gor=e[0].isIntersecting).observe(svg);
 addEventListener('scroll',()=>{hedef=Math.min(1.3,.22+Math.abs(scrollY-sy)*.03);sy=scrollY},{passive:true});
 const dongu=t=>{const dt=Math.min(.05,(t-son)/1000||0);son=t;if(gor){hiz+=(hedef-hiz)*Math.min(1,dt*5);hedef+=(.22-hedef)*Math.min(1,dt*1.6);faz+=hiz*dt;ciz(faz)}requestAnimationFrame(dongu)};requestAnimationFrame(dongu);
}

// Yazı okunurken başlık çizgisinde kramayer üzerinde yuvarlanan dişli
function okuma(yazi){
 const h=document.querySelector('header'),c=document.createElement('div');c.className='kramayer';c.setAttribute('aria-hidden','true');
 const R=11;c.innerHTML=`<i></i><svg width="30" height="30" viewBox="-15 -15 30 30"><g><path d="${cark(11,2)}"/><circle r="4"/></g></svg>`;h.append(c);
 const s=c.querySelector('svg'),g=c.querySelector('g'),i=c.querySelector('i');
 const olc=()=>{const k=yazi.getBoundingClientRect(),p=Math.min(1,Math.max(0,-k.top/(k.height-innerHeight*.7))),x=p*(innerWidth-30);s.style.transform=`translateX(${x}px)`;g.setAttribute('transform',`rotate(${x/R*180/Math.PI})`);i.style.width=x+15+'px'};
 addEventListener('scroll',olc,{passive:true});addEventListener('resize',olc);olc();
}

// CNC: kaydırdıkça takım, programdaki satırları sırayla izler
function cnc(kutu){
 const sat=[['G0 X20 Y20','Başlangıca hızlı git'],['G1 X80 Y20','Düz kes'],['G3 X100 Y40 R20','Yayı dön'],['G1 X100 Y70','Düz kes'],['G3 X80 Y90 R20','Yayı dön'],['G1 X20 Y90','Düz kes'],['G1 X20 Y20','Konturu kapat']];
 const parca=['M20 20H80','M80 20A20 20 0 0 1 100 40','M100 40V70','M100 70A20 20 0 0 1 80 90','M80 90H20','M20 90V20'];
 let iz='';for(let i=0;i<=12;i++)iz+=`<path d="M${i*10} 0V110" />`;for(let i=0;i<=11;i++)iz+=`<path d="M0 ${i*10}H120"/>`;
 kutu.innerHTML=`<div class="cnc-sabit"><svg viewBox="-12 -8 142 130" role="img" aria-label="Takımın program satırlarını izleyerek parçayı kesmesi"><g transform="translate(0 110) scale(1 -1)"><g stroke="var(--murekkep)" stroke-width=".12" opacity=".35">${iz}</g><path d="M20 20H80A20 20 0 0 1 100 40V70A20 20 0 0 1 80 90H20Z" fill="none" stroke="var(--murekkep)" stroke-width=".4" stroke-dasharray="2 1.4"/><g data-k fill="none" stroke="var(--murekkep)" stroke-width="6" stroke-linecap="round"></g><g data-i fill="none" stroke="var(--kagit)" stroke-width="4.8" stroke-linecap="round"></g><g data-t><circle r="5" fill="none" stroke="var(--vurgu)" stroke-width=".35"/><path d="M-9 0H9M0 -9V9" stroke="var(--vurgu)" stroke-width=".35"/><g data-d><circle r="3" fill="var(--kagit)" stroke="var(--vurgu)" stroke-width=".8"/><path d="M-3 0H3M0 -3V3" stroke="var(--vurgu)" stroke-width=".6"/></g></g><path d="M0 0H122M0 0V112" stroke="var(--murekkep)" stroke-width=".7"/></g><g font-size="5" fill="var(--murekkep)"><text x="122" y="118">X</text><text x="-8" y="1">Y</text></g></svg><div class="cnc-yan"><ol>${sat.map(s=>`<li><code>${s[0]}</code><span>${s[1]}</span></li>`).join('')}</ol><p class="cnc-konum"></p></div></div>`;
 const yol=parca.map(d=>el('path',{d})),q=s=>kutu.querySelector(s),kg=q('[data-k]'),ig=q('[data-i]'),li=[...kutu.querySelectorAll('li')],ko=q('.cnc-konum');
 const K=yol.map(p=>{const a=p.cloneNode(),b=p.cloneNode();kg.append(a);ig.append(b);const u=a.getTotalLength();[a,b].forEach(n=>{n.style.strokeDasharray=`${u} ${u}`});return[a,b,u]});const top=K.reduce((s,k)=>s+k[2],0);
 const ciz=p=>{const git=Math.max(0,(p-.06)/.88)*top;let kal=Math.min(top,git),nokta={x:0,y:0},akt=0;
  if(p<.06){const o=p/.06;nokta={x:20*o,y:20*o};K.forEach(k=>[k[0],k[1]].forEach(n=>{n.style.strokeDashoffset=k[2];n.style.visibility='hidden'}))}
  else K.forEach((k,i)=>{const g=Math.min(k[2],Math.max(0,kal));[k[0],k[1]].forEach(n=>{n.style.strokeDashoffset=k[2]-g;n.style.visibility=g>0?'visible':'hidden'});if(g>0||i===0){nokta=k[0].getPointAtLength(g);akt=i+1}kal-=k[2]});
  q('[data-t]').setAttribute('transform',`translate(${f(nokta.x)} ${f(nokta.y)})`);q('[data-d]').setAttribute('transform',`rotate(${f(git*40)})`);
  li.forEach((n,i)=>{n.className=i===akt?'akt':i<akt?'bitti':''});ko.textContent=`Konum: X ${nokta.x.toFixed(1)}  Y ${nokta.y.toFixed(1)} mm`};
 if(sakin){kutu.classList.add('sakin');ciz(1);return}
 const olc=()=>{const r=kutu.getBoundingClientRect();ciz(Math.min(1,Math.max(0,(90-r.top)/(r.height-innerHeight+90))))};addEventListener('scroll',olc,{passive:true});addEventListener('resize',olc);olc();
}
document.querySelectorAll('[data-makine=pres]').forEach(pres);
document.querySelectorAll('[data-makine=cnc]').forEach(cnc);
const y=document.querySelector('.article');if(y)okuma(y);
})();
