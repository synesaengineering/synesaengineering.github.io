import{yorumla,nokta,kesmeHizi}from'../assets/sim/cnc.js';import{Parca,hepsi}from'../assets/sim/cnc-parca.js';
const k=document.querySelector('[data-cnc]'),f=(x,n=1)=>x.toLocaleString('tr-TR',{maximumFractionDigits:n}),az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const YUVA=`G21 G90 G17
S2500 M3
G0 X40 Y25
G1 Z-4 F200
G1 X44 F500
G3 I-4
G1 X48
G3 I-8
G1 X52
G3 I-12
G0 Z5
G0 X9 Y9
G1 Z-7 F200
G0 Z5
G0 X71 Y41
G1 Z-7
G0 Z5
M30`,KAZA=YUVA.replace('G3 I-12\nG0 Z5\n','G3 I-12\n');
const SINIR={x:[-20,100],y:[-20,70],z:[-50,50],F:[1,10000],S:12000,satir:200};
if(k){k.innerHTML=`<div class="cnc-sahne"><canvas role="img" aria-label="Frezelenen parçanın üç boyutlu görünümü"></canvas><p class="cnc-soz" aria-live="polite"></p></div>
<div class="cnc-yan"><div class="cnc-basla"><button type="button" class="ana">Çalıştır</button><button type="button">Tek satır</button><button type="button">Baştan</button></div>
<label for="cnc-kod">Program</label><div class="cnc-kod"><i></i><textarea id="cnc-kod" spellcheck="false" autocapitalize="characters" autocomplete="off" wrap="off" rows="18" maxlength="6000"></textarea></div>
<div class="cnc-sec"><label>Takım çapı<select id="cnc-cap"><option value="6">6 mm</option><option value="10" selected>10 mm</option><option value="16">16 mm</option></select></label><label>Hız<select id="cnc-hiz"><option value="1">Gerçek hız</option><option value="5" selected>5 kat</option><option value="15">15 kat</option></select></label></div>
<div class="cnc-hazir"><button type="button">Kapak yuvası</button><button type="button">Takımı kaldırmayı unut</button></div></div>
<dl class="cnc-sayi"><div><dt>Geçen süre</dt><dd></dd></div><div><dt>Kalkan talaş</dt><dd></dd></div><div><dt>Kesme hızı</dt><dd></dd></div></dl>`;
const T=k.querySelector('textarea'),cv=k.querySelector('canvas'),c=cv.getContext('2d'),soz=k.querySelector('.cnc-soz'),isik=k.querySelector('.cnc-kod i'),[bC,bT,bB]=k.querySelectorAll('.cnc-basla button'),[hY,hK]=k.querySelectorAll('.cnc-hazir button'),capS=k.querySelector('#cnc-cap'),hizS=k.querySelector('#cnc-hiz'),DD=k.querySelectorAll('dd');
const P=new Parca(),{nx,ny,h,iz}=P,S=2,RY=1.15,RZ=1.7,UST=250,KEN=30,W=nx*S+2*KEN,A=UST+Math.ceil(ny*RY),H=A+Math.ceil(P.kalinlik/P.hucre*RZ)+34;cv.width=W;cv.height=H;
const arka=document.createElement('canvas'),on=document.createElement('canvas');for(const x of[arka,on]){x.width=W;x.height=H}
const ca=arka.getContext('2d'),co=on.getContext('2d'),ia=ca.createImageData(W,H),io=co.createImageData(W,H),da=new Uint32Array(ia.data.buffer),d_o=new Uint32Array(io.data.buffer);
const renk=(r,g,b)=>0xff000000|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r);
let r,cap,ai,u,p,kaza,raf=0,sure,aci=0,sonSatir=0;
// Arkadan öne çizer: her hücre önce üst yüzünü, sonra önündeki boşluğa bakan duvarını boyar.
const yuzey=()=>{da.fill(0);d_o.fill(0);const sinir=Math.floor((p.y-cap/2)/P.hucre),q=1/P.hucre;
 for(let j=ny-1;j>=0;j--){const D=j<sinir?d_o:da,y0=A-(j+1)*RY;let golge=-99;
  for(let i=0;i<nx;i++){const n=j*nx+i,z=h[n];golge=Math.max(golge-P.hucre*.9,z);
   const kes=iz[n]>0||z<-1e-4;let g=kes?206+9*Math.sin(iz[n]*1.3):172+((i*7+j*13)%5);if(golge>z+.05)g*=.72;g*=1+z*.012;
   const ust=renk(g*.97,g,g*1.035),on1=j?h[n-nx]:-P.kalinlik,yt=Math.round(y0-z*q*RZ),yb=Math.round(y0+RY-z*q*RZ)+1,yw=on1<z-1e-4?Math.round(y0+RY-on1*q*RZ)+1:yb,gw=(j?150:118)*(golge>z+.05&&j?.92:1),x=KEN+i*S;
   for(let y=yt;y<yb;y++){const o=y*W+x;D[o]=ust;D[o+1]=ust}const boy=yw-yb;for(let y=yb;y<yw;y++){const o=y*W+x,e=j?1.12-.62*Math.min(1,(y-yb)/75):1-.12*(y-yb)/boy,d=renk(gw*.95*e,gw*e,gw*1.08*e);D[o]=d;D[o+1]=d}}}
 ca.putImageData(ia,0,0);co.putImageData(io,0,0)};
const takim=()=>{const q=1/P.hucre,x=KEN+p.x*q*S,y=A-p.y*q*RY-p.z*q*RZ,rx=cap/2*q*S,ry=cap/2*q*RY,b=28*q*RZ,ust=y-b;
 const G=c.createLinearGradient(x-rx,0,x+rx,0);[['0','#4c5868'],['.28','#eef2f6'],['.5','#a9b4c1'],['.85','#56636f'],['1','#3a4553']].forEach(([a,z])=>G.addColorStop(a,z));
 c.fillStyle=G;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI);c.lineTo(x-rx,ust);c.lineTo(x+rx,ust);c.closePath();c.fill();
 c.save();c.clip();c.strokeStyle='rgba(23,37,56,.55)';c.lineWidth=Math.max(2,rx*.16);for(let s=-1;s<9;s++){const y1=y+ry-s*rx*1.5-(aci%1)*rx*1.5;if(y1<ust+b*.42)break;c.beginPath();c.moveTo(x-rx,y1);c.quadraticCurveTo(x,y1-rx*.3,x+rx,y1-rx*1.7);c.stroke()}c.restore();
 const hr=Math.max(21,cap+6)/2*q*S,M=c.createLinearGradient(x-hr,0,x+hr,0);M.addColorStop(0,'#1f2937');M.addColorStop(.3,'#77859a');M.addColorStop(.6,'#3d4a5c');M.addColorStop(1,'#161f2b');c.fillStyle=M;c.beginPath();c.ellipse(x,ust,hr,hr*RY/S,0,0,Math.PI);c.lineTo(x-hr,-20);c.lineTo(x+hr,-20);c.closePath();c.fill()};
const ciz=()=>{yuzey();c.clearRect(0,0,W,H);c.fillStyle='#0f1a29';c.fillRect(0,A+P.kalinlik/P.hucre*RZ-ny*RY*.8,W,H);c.drawImage(arka,0,0);takim();c.drawImage(on,0,0);
 if(kaza){const q=1/P.hucre,x=KEN+p.x*q*S,y=A-p.y*q*RY-p.z*q*RZ;c.strokeStyle='#F0A79E';c.lineWidth=5;c.beginPath();c.ellipse(x,y,cap*q*S*.75,cap*q*RY*.75,0,0,7);c.stroke()}
 DD[0].textContent=sure*60<60?`${f(sure*60,0)} sn`:`${Math.floor(sure)} dk ${f(sure*60%60,0)} sn`;DD[1].textContent=f(P.hacim/1000,2)+' cm³';const S1=(r.adimlar[Math.min(ai,r.adimlar.length-1)]||{}).devir;DD[2].textContent=S1?f(kesmeHizi(S1,cap),0)+' m/dk':'mil duruyor'};
const nk=a=>['x','y','z'].filter(e=>Math.abs(a.son[e]-a.bas[e])>1e-9).map(e=>e.toUpperCase()+f(a.son[e],2)).join(' ');
const anlat=a=>a.tip===0?`Hızlı git: ${nk(a)||'aynı yer'}. Kesme yok.`:a.tip===1?(a.son.x===a.bas.x&&a.son.y===a.bas.y?`${nk(a)} derinliğine in, dakikada ${f(a.hiz)} mm.`:`Düz kes: ${nk(a)}, dakikada ${f(a.hiz)} mm.`):`${Math.abs(Math.abs(a.yay.w)-2*Math.PI)<1e-6?'Tam daire':'Yay'} çiz, ${a.tip===2?'saat yönünde':'saat yönünün tersine'}, yarıçap ${f(a.yay.r,2)} mm.`;
const vurgu=(s,hata,kay=true)=>{if(s&&kay&&document.activeElement!==T){const y=12+(s-1)*24;if(y<T.scrollTop||y+36>T.scrollTop+T.clientHeight)T.scrollTop=y-T.clientHeight/2}sonSatir=s;isik.style.display=s?'block':'none';isik.className=hata?'hata':'';isik.style.top=12+(s-1)*24-T.scrollTop+'px'};T.onscroll=()=>vurgu(sonSatir,isik.className==='hata',false);
const son=()=>{if(!r.adimlar.length&&!r.hata){vurgu(0);soz.textContent='Program boş. Bir satır yaz ya da Kapak yuvası düğmesine bas.';return true}if(kaza){vurgu(r.adimlar[ai].satir,true);soz.innerHTML=kaza.tur==='carpma'?`<b>Çarpma, ${r.adimlar[ai].satir}. satır.</b> Takım parçanın içindeyken hızlı harekete geçti. Önce yukarı kaldırılmalıydı: G0 Z5.`:kaza.tur==='mil'?`<b>${r.adimlar[ai].satir}. satır, mil dönmüyor.</b> Dönmeyen takım kesmez, parçaya dayanıp kırılabilir. Önce devri yaz ve mili aç: S2500 M3.`:`<b>${r.adimlar[ai].satir}. satır tablaya giriyor.</b> Parça ${P.kalinlik} mm kalın, takım daha derine iniyor.`;return true}
 if(ai>=r.adimlar.length){if(r.hata){vurgu(r.hata.satir,true);soz.innerHTML=`<b>${r.hata.satir}. satırda durdu.</b> ${r.hata.mesaj}`}else{vurgu(0);const y=r.uyarilar[0];soz.innerHTML=y?`<b>${y.satir}. satır:</b> ${y.mesaj}`:'Program bitti. Bir sayıyı değiştir ve yeniden çalıştır.'}return true}return false};
const git=dk=>{while(dk>1e-12&&!kaza&&ai<r.adimlar.length){const a=r.adimlar[ai],kalan=a.sure*(1-u),u1=a.sure<1e-12||dk>=kalan?1:u+dk/a.sure,z=P.yurut(a,u,u1,cap);
  if(z){sure+=a.sure*(z.u-u);u=z.u;kaza=z;p=nokta(a,u);break}sure+=a.sure*(u1-u);dk-=kalan;p=nokta(a,u1);if(u1>=1){ai++;u=0}else u=u1}};
const dur=()=>{cancelAnimationFrame(raf);raf=0;bC.textContent='Çalıştır'};
const basa=()=>{dur();P.sifirla();cap=+capS.value;r=yorumla(T.value,{sinir:SINIR});ai=0;u=0;kaza=null;sure=0;p=r.adimlar.length?{...r.adimlar[0].bas}:{x:0,y:0,z:5};k.program=r;k.dispatchEvent(new CustomEvent('program'))};
const sonuna=()=>{basa();git(1e9);ciz();son()};
const goster=()=>{ciz();if(son())return true;const a=r.adimlar[ai];vurgu(a.satir);soz.textContent=anlat(a);return false};
const kos=(tek)=>{if(raf){dur();return}if(son()||kaza)basa();if(az&&!tek){git(1e9);goster();return}const hedef=ai+1;let o=0;bC.textContent='Durdur';
 const ad=t=>{if(!o)o=t;const dt=Math.min(.05,(t-o)/1000);o=t;aci+=dt*3;let dk=dt/60*(+hizS.value);if(tek){const a=r.adimlar[ai];if(a)dk=Math.min(dk,a.sure*(1-u)+1e-13);if(az)dk=a.sure}git(dk);const b=goster();if(b||(tek&&ai>=hedef)){dur();return}raf=requestAnimationFrame(ad)};raf=requestAnimationFrame(ad)};
bC.onclick=()=>kos(false);bT.onclick=()=>{if(raf)dur();kos(true)};bB.onclick=()=>{basa();goster()};
T.oninput=()=>{basa();ciz();if(r.hata){vurgu(r.hata.satir,true);soz.innerHTML=`<b>${r.hata.satir}. satır:</b> ${r.hata.mesaj}`}else{vurgu(0);soz.textContent=`Program okundu, tahmini süre ${f(r.sure*60,0)} saniye. Çalıştır.`}};
capS.onchange=sonuna;hY.onclick=()=>{T.value=YUVA;basa();kos(false)};hK.onclick=()=>{T.value=KAZA;basa();kos(false)};
// Kesme hesabından gelen ayar: ilk S ile yatay kesmenin (en büyük) F değeri değişir, dalma F200 kalır.
k.addEventListener('ayar',e=>{const{n,vf,D}=e.detail;T.value=YUVA.replace('S2500','S'+Math.round(n)).replace('F500','F'+Math.max(1,Math.round(vf)));capS.value=D;basa();T.scrollTop=0;kos(false)});
T.value=YUVA;sonuna()}
