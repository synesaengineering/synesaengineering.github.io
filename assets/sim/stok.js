// Yeniden sipariş noktası: R = d·L + z·σ·√L (Graves, MIT 15.762 ders notu, denklem 6). d günlük kullanım, σ günlük sapma, L temin süresi (gün).
export const dagilim=x=>{if(x<-8)return 0;if(x>8)return 1;let t=x,s=x;for(let n=1;n<300;n++){t*=x*x/(2*n+1);s+=t;if(Math.abs(t)<1e-17)break}return .5+s*Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)};
export function zDegeri(p){if(!(p>0&&p<1))throw new RangeError('hedef');let a=-8,b=8;for(let i=0;i<80;i++){const m=(a+b)/2;dagilim(m)<p?a=m:b=m}return(a+b)/2}
export function nokta({d,s,L,hedef}){if(!(d>0)||!(s>=0)||!(L>0)||![d,s,L].every(Number.isFinite))throw new RangeError('veri');const z=zDegeri(hedef),beklenen=d*L,guvence=z*s*Math.sqrt(L);return{z,beklenen,guvence,R:beklenen+guvence}}
export const zar=t=>()=>{t=t+0x6D2B79F5|0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};
const normal=u=>Math.sqrt(-2*Math.log(1-u()))*Math.cos(2*Math.PI*u());
const gama=(k,u)=>{if(k<1)return gama(k+1,u)*Math.pow(1-u(),1/k);const d=k-1/3,c=1/Math.sqrt(9*d);for(;;){const x=normal(u),v=(1+c*x)**3;if(v>0&&Math.log(1-u())<.5*x*x+d-d*v+d*Math.log(v))return d*v}};
// Depoyu işletir. Kullanım eksi olamaz: günlük toplam gama dağılır (ortalama d, sapma s) ve günün içine eşit yayılır. Stok R'ye inince Q adet ısmarlanır; karşılanmayan istek bekler.
export function islet({d,s,L,R,Q,gun,tohum=1,adim=1,iz=false}){if(!(Q>0)||!(gun>0))throw new RangeError('veri');const u=zar(tohum),N=Math.round(gun/adim),k=s>0?d*d/(s*s)*adim:0,o=s>0?s*s/d:0;let el=R+Q,yol=[],siparis=0,bitti=0;const yer=[],olay=[];
 if(iz)yer.push([0,el]);
 // Adım içindeki verilme ve gelme anları, kullanım o adımda düzgün sayılarak bulunur; böylece adım boyu sonucu kaydırmaz.
 for(let i=1;i<=N;i++){const t0=(i-1)*adim,h=s>0?gama(k,u)*o:d*adim,bas=el;let gelen=0;const an=a=>bas+gelen-h*(a-t0)/adim;
  const konum=el+yol.length*Q;for(let n=1,p=konum-h;p<=R+1e-9;n++,p+=Q){const oran=h>0?Math.min(1,Math.max(0,(konum+(n-1)*Q-R)/h)):1,a=t0+oran*adim;yol.push(a+L);if(iz)olay.push({t:a,tip:'verildi',el:0})}
  while(yol.length&&yol[0]<=t0+adim+1e-9){const a=Math.max(t0,yol.shift()),e=an(a);siparis++;if(e<-1e-9)bitti++;if(iz)yer.push([a,e],[a,e+Q]);if(iz)olay.push({t:a,tip:'geldi'});gelen+=Q}
  el=bas+gelen-h;if(iz)yer.push([t0+adim,el])}
 // Sipariş anındaki stok, çizilen eğrinin kendisinden okunur (o ana kadar gelen mal dahil).
 for(const e of olay)if(e.tip==='verildi'){let i=1;while(i<yer.length-1&&yer[i][0]<e.t-1e-9)i++;const[a,b]=[yer[i-1],yer[i]];e.el=b[0]-a[0]<1e-12?b[1]:a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(e.t-a[0])/(b[0]-a[0])))}
 return{yer,olay,siparis,bitti}}
// Çizimin t anına kadarki parçası: son köşe ile sonraki köşe arasında t'ye denk gelen nokta da eklenir, böylece çizgi işaretin gerisinde kalmaz.
export function egri(yer,t){const P=yer.filter(p=>p[0]<=t+1e-9),a=P.at(-1),b=yer[P.length];if(a&&b&&t>a[0]+1e-9&&b[0]>a[0])P.push([t,a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])]);return P}
