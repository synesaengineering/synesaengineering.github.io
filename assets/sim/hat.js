// Üç istasyonlu hat. Makine başına hız, İç ve arkadaşlarının tablolarındaki iş yüklerinden (60 ÷ iş yükü) gelir; makineler durmaz, süreler değişmez.
export const HIZ=[16.8,9.28,40/3],AD=['Pres','Fırın','Muayene'];
const kontrol=(v,ad)=>{if(!Number.isInteger(v)||v<1)throw new RangeError(ad)};
export function hat({makine,gelis,saat=8}){ // makine: [pres,fırın,muayene]; gelis: saatte gelen parça
 makine.forEach((m,i)=>kontrol(m,AD[i]));if(!(gelis>0)||!(saat>0))throw new RangeError('gelis');
 const son=saat*60,ara=60/gelis;let varis=[];for(let i=0;i*ara<son-1e-9;i++)varis.push(i*ara);const gelen=varis.length;
 const ist=makine.map((m,k)=>{const sure=60/HIZ[k],bos=Array(m).fill(0),isler=varis.map(v=>{let e=0;for(let j=1;j<m;j++)if(bos[j]<bos[e]-1e-9)e=j;const bas=Math.max(v,bos[e]);bos[e]=bas+sure;return{v,bas,bit:bas+sure,e}});varis=isler.map(x=>x.bit);return{m,sure,hiz:m*HIZ[k],isler}});
 const durum=t=>({cikan:ist[2].isler.filter(x=>x.bit<=t+1e-9).length,ist:ist.map(s=>{const mak=Array(s.m).fill(-1);let bekleyen=0;for(const x of s.isler){if(x.v>t+1e-9)continue;if(x.bas>t+1e-9)bekleyen++;else if(x.bit>t+1e-9)mak[x.e]=Math.max(0,(t-x.bas)/s.sure)}return{bekleyen,mak}})});
 const kap=Math.min(...ist.map(s=>s.hiz));
 return{gelen,son,ist,kap,hiz:Math.min(kap,gelis),dar:gelis<=kap+1e-9?[]:ist.map((s,i)=>s.hiz-kap<1e-6?i:-1).filter(i=>i>=0),durum}}
