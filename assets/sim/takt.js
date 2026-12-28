// Takt = kullanılabilir süre / istenen adet. İşler sıralıdır; kesik[i], i. işten sonra yeni istasyon başlar demektir.
export function takt({dakika,adet}){if(!(dakika>0)||!Number.isInteger(adet)||adet<1)throw new RangeError('talep');return dakika*60/adet}
export function dagit({sure,kesik,dakika,adet}){if(!sure?.length||sure.some(s=>!(s>0))||kesik.length!==sure.length-1)throw new RangeError('iş');const T=takt({dakika,adet}),ist=[[]];sure.forEach((s,i)=>{ist.at(-1).push(i);if(kesik[i])ist.push([])});
 const yuk=ist.map(a=>a.reduce((t,i)=>t+sure[i],0)),toplam=sure.reduce((a,b)=>a+b,0),en=Math.max(...yuk);
 return{takt:T,ist,yuk,toplam,en,enAz:Math.ceil(toplam/T-1e-9),cikan:Math.floor(dakika*60/en+1e-9),yetisir:en<=T+1e-9,verim:toplam/(yuk.length*T),bos:yuk.map(y=>T-y),uzun:sure.map((s,i)=>s>T+1e-9?i:-1).filter(i=>i>=0)}}
// Sırayı bozmadan en az istasyon: her istasyonu dolabildiği kadar doldurmak sıralı işlerde en iyisidir.
export function enIyi({sure,dakika,adet}){const T=takt({dakika,adet});if(sure.some(s=>s>T+1e-9))return null;let y=0;return sure.slice(0,-1).map((s,i)=>{y+=s;if(y+sure[i+1]>T+1e-9){y=0;return true}return false})}
