// Karbür parmak freze, tam kanal (ae = D) için iki üreticinin başlangıç değerleri. vc m/dk, fz mm/diş; fz sırası takım çapı 6, 10, 16 mm.
// Morse Metric 2022: çelik ve paslanmaz s. 12 (4 ağız), alüminyum s. 73 (3 ağız, %12'den az silisyum). Vega: çelik ve paslanmaz s. 468 (M150, 4 ağız), alüminyum s. 461 (M245, 2–3 ağız); ap 0,5D.
import{devir,kesmeHizi,ilerleme,disBasi,talasDebisi}from'./cnc.js';
export const CAP=[6,10,16],MIL=12000;
export const MALZEME={
 celik:{ad:'Alaşımsız çelik',z:4,vc:120,fz:[.03,.045,.055],morse:{vc:[150,200],fz:[[.025,.035],[.03,.055],[.04,.055]]},vega:{vc:[90,140],fz:[.031,.047,.075]}},
 paslanmaz:{ad:'Paslanmaz çelik',z:4,vc:80,fz:[.03,.04,.05],morse:{vc:[70,110],fz:[[.025,.035],[.035,.045],[.045,.05]]},vega:{vc:[60,90],fz:[.026,.039,.062]}},
 aluminyum:{ad:'Alüminyum',z:3,vc:500,fz:[.06,.08,.12],morse:{vc:[500,800],fz:[[.04,.06],[.06,.1],[.08,.15]]},vega:{vc:[330,500],fz:[.06,.12,.18]}}};
export function aralik(mal,D){const m=MALZEME[mal],i=CAP.indexOf(D);if(!m||i<0)throw new RangeError('malzeme ya da çap');
 return{morse:m.morse.vc,vega:m.vega.vc,fz:[Math.min(m.morse.fz[i][0],m.vega.fz[i]),Math.max(m.morse.fz[i][1],m.vega.fz[i])]}}
// İki üreticinin hız aralığı ayrı tutulur. durum: 0 en az birinin içinde, -1 ikisinin altında, 1 ikisinin üstünde, 2 arada kalan boşlukta.
export function hizDurumu(v,a){const e=1e-9,ic=k=>v>=a[k][0]-e&&v<=a[k][1]+e,kim=['morse','vega'].filter(ic);return{kim,durum:kim.length?0:v<Math.min(a.morse[0],a.vega[0])?-1:v>Math.max(a.morse[1],a.vega[1])?1:2}}
// Tezgâhın mili yetmezse devir sınırda kalır; ilerleme gerçek devirden hesaplanır.
export function ayar({mal,D,z,vc,fz,ap,mil=MIL}){const ist=devir(vc,D),n=Math.min(ist,mil),vf=ilerleme(fz,z,n),v=kesmeHizi(n,D),a=aralik(mal,D),e=1e-9,h=hizDurumu(v,a);
 return{istenen:ist,n,vf,vc:v,Q:talasDebisi(ap,D,vf),sinirda:ist>mil+e,vcDurum:h.durum,kim:h.kim,fzDurum:fz<a.fz[0]-e?-1:fz>a.fz[1]+e?1:0,derin:ap>D+e,yarim:ap>D/2+e,aralik:a}}
// Programı ilerlemelere göre toplar: her F için yol ve süre.
export function sureler(r){const m=new Map();for(const a of r.adimlar){const k=a.tip?a.hiz:'hizli',o=m.get(k)||{F:a.hiz,hizli:!a.tip,yol:0,sure:0};o.yol+=a.uzunluk;o.sure+=a.sure;m.set(k,o)}return[...m.values()].sort((a,b)=>b.sure-a.sure)}
export{disBasi};
