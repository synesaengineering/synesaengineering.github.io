// Parça, üstten bakılan bir yükseklik haritasıdır. Düz uçlu parmak freze geçtiği hücreleri kendi ucuna kadar indirir. Üst yüzey Z0.
import{nokta}from'./cnc.js';
export class Parca{
 constructor({en=80,boy=50,kalinlik=12,hucre=.2}={}){Object.assign(this,{en,boy,kalinlik,hucre});this.nx=Math.round(en/hucre);this.ny=Math.round(boy/hucre);this.h=new Float32Array(this.nx*this.ny);this.iz=new Uint16Array(this.nx*this.ny);this.sifirla()}
 sifirla(){this.h.fill(0);this.iz.fill(0);this.hacim=0;this.say=0} // hacim mm³
 // Takımı bir noktaya basar. hizli: kesmeyen hareket; malzemeye değerse 'carpma' döner ve parça değişmez.
 bas(x,y,z,cap,hizli){const{h,iz,nx,ny,hucre:c}=this,R=cap/2;let tabla=z<-this.kalinlik-1e-6;
  const i0=Math.max(0,Math.ceil((x-R)/c-.5)),i1=Math.min(nx-1,Math.floor((x+R)/c-.5)),j0=Math.max(0,Math.ceil((y-R)/c-.5)),j1=Math.min(ny-1,Math.floor((y+R)/c-.5));
  if(i0>i1||j0>j1)return tabla?'tabla':null;
  let v=0;const no=hizli?0:(this.say=this.say%65535+1);
  for(let j=j0;j<=j1;j++){const dy=(j+.5)*c-y,k=R*R-dy*dy;if(k<0)continue;for(let i=i0;i<=i1;i++){const dx=(i+.5)*c-x;if(dx*dx>k)continue;const n=j*nx+i;
   if(h[n]>z+1e-4){if(hizli)return'carpma';if(z<-this.kalinlik-1e-6)return'tabla';v+=h[n]-z;h[n]=z;iz[n]=no}else if(!hizli&&h[n]<z+1e-4)iz[n]=no}}
  this.hacim+=v*c*c;return tabla?'tabla':null}
 // Adımın u0–u1 parçasını yürütür. Çarpma olursa {tur,u} döner. Dönmeyen takım kesmez: malzemeye değince 'mil' döner, parça değişmez.
 yurut(a,u0,u1,cap){const n=Math.max(1,Math.ceil(a.uzunluk*(u1-u0)/this.hucre));for(let k=1;k<=n;k++){const u=u0+(u1-u0)*k/n,p=nokta(a,u),t=this.bas(p.x,p.y,p.z,cap,a.tip===0||!a.devir);if(t)return{tur:t==='carpma'&&a.tip?'mil':t,u}}return null}
}
export function hepsi(r,parca,cap){for(let i=0;i<r.adimlar.length;i++){const c=parca.yurut(r.adimlar[i],0,1,cap);if(c)return{...c,adim:i}}return null}
