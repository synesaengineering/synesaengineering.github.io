// Little Kanunu: hattaki ortalama iş = saatte çıkan × akış süresi. Hat kapalıdır: biri bitince yenisi girer, içerideki iş sayısı sabit kalır.
// Dört istasyonda birer makine vardır, süreler (dakika) değişmez. En iyi durum: Gallego, Columbia IEOR 4000; Hopp ve Spearman'ın kritik iş sayısı.
export function hesap({sure,is}){
 if(!Array.isArray(sure)||!sure.length||sure.some(s=>!(s>0)||!Number.isFinite(s)))throw new RangeError('süre');if(!Number.isInteger(is)||is<1)throw new RangeError('iş');
 const T0=sure.reduce((a,b)=>a+b,0),yavas=Math.max(...sure),kritik=T0/yavas,gecis=Math.max(T0,is*yavas);
 return{T0,yavas,dar:sure.map((s,i)=>s===yavas?i:-1).filter(i=>i>=0),kritik,gecis,saatte:is/gecis*60,bekleme:gecis-T0}}
// Aynı hattı olay olay işletir; n'inci iş, içeriden bir iş çıkınca girer.
export function islet({sure,is,adet}){hesap({sure,is});const K=sure.length,J=[];
 for(let n=0;n<adet;n++){let v=n<is?0:J[n-is].bit;const ist=[];for(let k=0;k<K;k++){const bas=Math.max(v,n?J[n-1].ist[k].bit:0),bit=bas+sure[k];ist.push({v,bas,bit});v=bit}J.push({gir:ist[0].v,bit:v,ist})}return J}
