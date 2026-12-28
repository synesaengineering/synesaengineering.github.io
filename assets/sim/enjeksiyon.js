// Plastik enjeksiyon: hesap çekirdeği. Çizimden bağımsız, saf fonksiyonlar. Birimler: mm, mm²/s, °C, s, cm², cm³, bar, kN.
// Model: et kalınlığı s olan levha, iki yüzü sabit kalıp sıcaklığında, başlangıçta eşit sıcaklıkta eriyik (1B Fourier iletimi).
// TM eriyik, TW kalıp yüzeyi, TE çıkarma sıcaklığı.
const PI=Math.PI;
function denetle(o,poz=[]){for(const k in o)if(!Number.isFinite(o[k]))throw new RangeError(k+' sayı olmalı');for(const k of poz)if(!(o[k]>0))throw new RangeError(k+' pozitif olmalı')}
function isiDenetle({s,a,TM,TW,TE}){denetle({s,a,TM,TW,TE},['s','a']);if(!(TM>TE&&TE>TW))throw new RangeError('TM > TE > TW olmalı')}
const seri=(o,f)=>{let q=0;for(let k=0;k<400;k++){const n=2*k+1,e=Math.exp(-n*n*PI*PI*o);q+=f(n)*e;if(e<1e-14)break}return q}; // o = a·t/s²
/** t anında, duvardan x uzaklıkta (0..s) sıcaklık; tam seri. */
export function sicaklik({s,a,TM,TW,t,x}){denetle({s,a,TM,TW,t,x},['s','a']);if(x<=0||x>=s)return TW;if(t<=0)return TM;const o=a*t/(s*s);if(o<2e-4)return x>.1*s&&x<.9*s?TM:TW+(TM-TW)*4/PI*seri(2e-4,n=>Math.sin(n*PI*x/s)/n);return TW+(TM-TW)*4/PI*seri(o,n=>Math.sin(n*PI*x/s)/n)}
/** t anında et kalınlığı boyunca ortalama sıcaklık; tam seri. */
export function ortalama({s,a,TM,TW,t}){denetle({s,a,TM,TW,t},['s','a']);return t<=0?TM:TW+(TM-TW)*8/PI/PI*seri(Math.max(a*t/(s*s),2e-4),n=>1/n/n)}
/** Kaynaklardaki kısa formül (serinin ilk terimi). olcut 'orta': orta düzlem TE'ye iner, 4/π. 'ortalama': kesit ortalaması TE'ye iner, 8/π². */
export function ilkTerim(g,olcut='orta'){isiDenetle(g);const{s,a,TM,TW,TE}=g;return Math.max(0,s*s/(PI*PI*a)*Math.log((olcut==='orta'?4/PI:8/PI/PI)*(TM-TW)/(TE-TW)))}
/** Ölçüt sıcaklığına inme süresi (s), tam seriyle. Olağan ayarlarda ilkTerim ile aynıdır; TE eriyiğe çok yakınsa ilkTerim yanılır. */
export function sogumaSuresi(g,olcut='orta'){isiDenetle(g);const T=t=>olcut==='orta'?sicaklik({...g,t,x:g.s/2}):ortalama({...g,t});let a=0,b=g.s*g.s/g.a;while(T(b)>g.TE)b*=2;for(let i=0;i<60;i++){const m=(a+b)/2;T(m)>g.TE?a=m:b=m}return(a+b)/2}
/** Kalıbı açmaya çalışan kuvvet (kN): kalıp içi basınç × (göz alanı × göz sayısı + yolluk izdüşümü). */
export function kapamaKuvveti({p,A,goz=1,yolluk=0}){denetle({p,A,goz,yolluk},['p','A','goz']);if(yolluk<0||!Number.isInteger(goz))throw new RangeError('yolluk eksi, göz sayısı kesirli olamaz');return p*1e5*(A*goz+yolluk)*1e-4/1000}
export const kN_ton=k=>k/9.80665;               // metrik ton-kuvvet
export const daireAlan=d=>PI*d*d/4;              // d cm → cm²
/** Seçilen ayarların sonucu. Her uyarı hesaplanan tek bir koşula dayanır; gerçekte her hatanın birden çok nedeni vardır, bu yüzden hepsi "risk"tir. */
export function degerlendir(g){
 const{hacim,baski,Fmak,tSogut,tUtu,tGiris}=g;denetle({hacim,baski,Fmak,tSogut,tUtu,tGiris},['hacim','Fmak','tGiris']);if(baski<0||tSogut<0||tUtu<0)throw new RangeError('eksi değer olamaz');
 const tGerek=sogumaSuresi(g),Fgerek=kapamaKuvveti(g),orta=sicaklik({...g,t:tSogut,x:g.s/2}),h=[];
 if(baski<hacim)h.push({kod:'eksik',ad:'Eksik dolum riski',oran:baski/hacim});
 if(Fgerek>Fmak)h.push({kod:'capak',ad:'Çapak riski',oran:Fgerek/Fmak});
 if(tSogut<tGerek)h.push({kod:'carpilma',ad:'Çarpılma riski',oran:tSogut/tGerek});
 if(tUtu<tGiris)h.push({kod:'cokuntu',ad:'Çöküntü riski',oran:tUtu/tGiris});
 return{tGerek,Fgerek,orta,hatalar:h,riskYok:!h.length};
}
