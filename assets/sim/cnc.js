// CNC freze: kesme hesapları ve küçük bir program okuyucu. Ölçüler mm, süreler dakika.
// Formüller: Sandvik Coromant freze formülleri. Program kuralları: NIST RS274/NGC v3 (NISTIR 6556); ilerleme eksikliği hatası: LinuxCNC.
const poz=(v,ad)=>{if(!Number.isFinite(v)||v<=0)throw new RangeError(ad)};
const hep=o=>{for(const k in o)poz(o[k],k)};
export const devir=(vc,D)=>{hep({vc,D});return vc*1000/(Math.PI*D)};            // vc m/dk, D mm → dev/dk
export const kesmeHizi=(n,D)=>{hep({n,D});return Math.PI*D*n/1000};             // → m/dk
export const ilerleme=(fz,z,n)=>{hep({fz,z,n});if(!Number.isInteger(z))throw new RangeError('z');return fz*z*n}; // → mm/dk
export const disBasi=(vf,z,n)=>{hep({vf,z,n});return vf/(z*n)};                 // → mm/diş
export const talasDebisi=(ap,ae,vf)=>{hep({ap,ae,vf});return ap*ae*vf/1000};    // → cm³/dk
export const kesmeSuresi=(L,vf)=>{hep({L,vf});return L/vf};                     // L: yaklaşma ve çıkış dahil yol
export const yaklasma=(D,d)=>{hep({D,d});if(d>D/2)throw new RangeError('d');return Math.sqrt(d*(D-d))}; // çevresel frezelemede

const HAREKET=[0,1,2,3],TOL=.002,TAU=2*Math.PI; // yayda iki yarıçap farkı sınırı: 0,002 mm (NIST)
class Hata extends Error{}
const dur=m=>{throw new Hata(m)};
export function kelimeler(satir){
 let s=satir.replace(/\([^()]*\)/g,' ').replace(/;.*$/,'').toUpperCase();
 if(/[()]/.test(s))dur('Parantez kapanmamış.');
 s=s.replace(/\s+/g,'');const out=[];
 while(s){const m=/^([A-Z])([-+]?(?:\d+\.?\d*|\.\d+))/.exec(s);
  if(!m){if(/^[A-Z]([-+.]?$|[-+]?[A-Z])/.test(s))dur(`${s[0]} harfinden sonra sayı yok.`);dur(`"${s.slice(0,8)}" okunamadı. Her kelime bir harf ve bir sayıdır.`)}
  s=s.slice(m[0].length);if(s[0]===',')dur('Ondalık ayırıcı virgül değil, noktadır.');out.push([m[1],+m[2]])}
 return out}
export function yay(b,s,{I,J,R},saat){ // XY düzlemi; saat: G2 ise true
 let cx,cy,r;const dx=s.x-b.x,dy=s.y-b.y,k=Math.hypot(dx,dy);
 if(R!==undefined){
  if(R===0)dur('R sıfır olamaz.');
  if(k<1e-9)dur('R ile yazılan yayda bitiş noktası başlangıçla aynı olamaz.');
  r=Math.abs(R);if(k>2*r+TOL)dur(`Yarıçap küçük: iki nokta arası ${yaz(k)} mm, R${yaz(r)} bu aralığa yetmez.`);
  const h=Math.sqrt(Math.max(0,r*r-k*k/4)),y=(saat===(R>0))?-1:1; // merkez kirişin hangi yanında
  cx=b.x+dx/2-y*h*dy/k;cy=b.y+dy/2+y*h*dx/k}
 else{
  cx=b.x+(I||0);cy=b.y+(J||0);r=Math.hypot(I||0,J||0);if(r<1e-9)dur('Yayın merkezi başlangıç noktasıyla aynı olamaz.');
  const r2=Math.hypot(s.x-cx,s.y-cy);if(Math.abs(r-r2)>TOL)dur(`Yay kapanmıyor: merkeze uzaklık başlangıçta ${yaz(r)}, bitişte ${yaz(r2)} mm.`)}
 const a0=Math.atan2(b.y-cy,b.x-cx),a1=Math.atan2(s.y-cy,s.x-cx);let w=a1-a0;
 if(k<1e-9)w=saat?-TAU:TAU;else if(saat){while(w>=-1e-12)w-=TAU}else while(w<=1e-12)w+=TAU;
 return{cx,cy,r,a0,w}}
const yaz=x=>(Math.round(x*1000)/1000).toString().replace('.',',');
// Tek satırlık hata okumayı durdurur; önceki adımlar kalır. hizli: G0 hızı (mm/dk), tezgâha göre değişir.
// sinir: tezgâhın gidebildiği aralıklar ve üst değerler, ör. {x:[-20,100],y:[-20,70],z:[-50,50],F:[1,10000],S:12000,satir:200}. Verilmezse sınır aranmaz.
const sinirda=(a,sn)=>{const n=[a.son];if(a.yay){const{a0,w}=a.yay;for(let q=Math.ceil(Math.min(a0,a0+w)/(TAU/4));q*TAU/4<=Math.max(a0,a0+w);q++)n.push(nokta(a,Math.min(.999999999,(q*TAU/4-a0)/w)))}
 for(const e of'xyz')for(const t of n)if(!(t[e]>=sn[e][0]-.01&&t[e]<=sn[e][1]+.01))dur(`${a.yay&&t!==a.son?'Bu yay tezgâhın dışına taşıyor':`${e.toUpperCase()} ${kisa(t[e])} tezgâhın dışında`}. ${e.toUpperCase()} ekseni ${eksi(sn[e][0])} ile ${eksi(sn[e][1])} mm arasında gider.`)};
const eksi=x=>yaz(x).replace('-','−'),kisa=x=>Math.abs(x)<1e7?eksi(x):'değeri';
export function yorumla(metin,{bas={x:0,y:0,z:5},hizli=10000,sinir=null}={}){
 poz(hizli,'hizli');const adimlar=[],uyarilar=[];let p={...bas},G=null,F=0,artimli=false,mil=false,S=0,bitti=false,hata=null;
 const satirlar=metin.split(/\r?\n/);
 for(let i=0;i<satirlar.length&&!bitti;i++){try{
  if(sinir&&i>=sinir.satir)dur(`Program çok uzun. Bu sayfa en çok ${sinir.satir} satır okur.`);
  const w=kelimeler(satirlar[i]);if(!w.length)continue;
  const g=w.filter(x=>x[0]==='G').map(x=>x[1]),m=w.filter(x=>x[0]==='M').map(x=>x[1]),o={};
  for(const[h,v]of w){if(h==='G'||h==='M')continue;if(!'NXYZIJRFS'.includes(h))dur(`${h} kelimesi bu sayfada desteklenmiyor.`);if(h in o)dur(`Aynı satırda iki tane ${h} var.`);o[h]=v}
  for(const x of g)if(![...HAREKET,17,21,90,91,94].includes(x))dur(x===20?'Bu sayfa yalnız milimetre kullanır (G21).':`G${yaz(x)} bu sayfada desteklenmiyor.`);
  for(const x of m)if(![2,3,5,30].includes(x))dur(`M${yaz(x)} bu sayfada desteklenmiyor.`);
  if(new Set(g.filter(x=>HAREKET.includes(x))).size>1||g.filter(x=>HAREKET.includes(x)).length>1)dur('Bir satırda tek hareket komutu olur (G0, G1, G2, G3).');
  if(g.includes(90)&&g.includes(91))dur('G90 ile G91 aynı satırda olmaz.');if(m.length>1)dur('Bir satıra tek M komutu yaz.');
  if('F'in o){if(o.F<=0)dur('İlerleme (F) sıfırdan büyük olmalı.');if(sinir&&(o.F<sinir.F[0]||o.F>sinir.F[1]))dur(`Bu tezgâhta ilerleme (F) dakikada ${sinir.F[0]} ile ${sinir.F[1]} mm arasında olabilir.`);F=o.F}
  if('S'in o){if(o.S<0)dur('Devir (S) eksi olamaz.');if(sinir&&o.S>sinir.S)dur(`Bu tezgâhın mili dakikada en çok ${sinir.S} devir döner.`);S=o.S}
  if(m[0]===3)mil=true;if(m[0]===5)mil=false; // NIST: M3 S0 geçerlidir, sonradan yazılan S mili döndürür
  if(g.includes(90))artimli=false;if(g.includes(91))artimli=true;
  const yeni=g.find(x=>HAREKET.includes(x));if(yeni!==undefined)G=yeni;
  const eksen=['X','Y','Z'].some(e=>e in o),mrk=['I','J','R'].filter(e=>e in o);
  if(eksen||mrk.length||yeni!==undefined){
   if(G===null)dur('Önce hareket türünü yaz: G0, G1, G2 ya da G3.');
   if(!eksen&&!(G>1&&mrk.length))dur(`G${G} için gidilecek nokta yazılmadı.`);
   const s={...p};for(const e of'XYZ')if(e in o){const k=e.toLowerCase();s[k]=artimli?p[k]+o[e]:o[e]}
   const d={x:s.x-p.x,y:s.y-p.y,z:s.z-p.z};let adim={satir:i+1,tip:G,bas:p,son:s,devir:mil?S:0};
   if(G<2){if(mrk.length)dur(`${mrk[0]} yalnız yay komutlarında (G2, G3) kullanılır.`);adim.uzunluk=Math.hypot(d.x,d.y,d.z)}
   else{if('R'in o&&('I'in o||'J'in o))dur('Yayda ya R ya da I ve J yazılır, ikisi birden olmaz.');
    if(!mrk.length)dur('Yayın merkezi (I, J) ya da yarıçapı (R) yazılmadı.');
    if('R'in o&&!('X'in o||'Y'in o))dur('R ile yazılan yayda X ya da Y gerekir.');
    adim.yay=yay(p,s,o,G===2);adim.uzunluk=Math.hypot(adim.yay.r*adim.yay.w,d.z)}
   if(sinir)sinirda(adim,sinir);
   if(G&&!F)dur('İlerleme (F) yazılmadı; tezgâh ne hızla keseceğini bilmiyor.');
   if(G&&!(mil&&S)&&!uyarilar.some(u=>u.tur==='mil'))uyarilar.push({satir:i+1,tur:'mil',mesaj:'Mil dönmeden kesme hareketi veriliyor (S ve M3 eksik).'});
   adim.hiz=G?F:hizli;adim.sure=adim.uzunluk/adim.hiz;adimlar.push(adim);p=s}
  if(m[0]===2||m[0]===30)bitti=true;
 }catch(e){if(!(e instanceof Hata))throw e;hata={satir:i+1,mesaj:e.message};break}}
 const top=(f,k)=>adimlar.filter(f).reduce((a,x)=>a+x[k],0);
 return{adimlar,hata,uyarilar,bitti,son:p,kesmeYolu:top(a=>a.tip,'uzunluk'),kesmeSuresi:top(a=>a.tip,'sure'),hizliSure:top(a=>!a.tip,'sure'),sure:top(()=>1,'sure')}}
export function nokta(a,u){ // adımın u oranındaki yeri (0–1)
 const z=a.bas.z+(a.son.z-a.bas.z)*u;if(u>=1)return{...a.son};
 if(!a.yay)return{x:a.bas.x+(a.son.x-a.bas.x)*u,y:a.bas.y+(a.son.y-a.bas.y)*u,z};
 const{cx,cy,r,a0,w}=a.yay,t=a0+w*u;return{x:cx+r*Math.cos(t),y:cy+r*Math.sin(t),z}}
