// OEE = kullanılabilirlik × performans × kalite. Kayıplar dakikaya çevrilir; toplamları planlanan süreye eşittir.
const kontrol=(v,ad,min)=>{if(!Number.isFinite(v)||v<min)throw new RangeError(ad)};
export function oee({vardiya,mola,durus,cevrim,uretilen,hatali}){ // dakika, dakika, dakika, saniye, adet, adet
 kontrol(vardiya,'vardiya',1);kontrol(mola,'mola',0);kontrol(durus,'durus',0);kontrol(cevrim,'cevrim',.001);kontrol(uretilen,'uretilen',1);kontrol(hatali,'hatali',0);
 const plan=vardiya-mola,calisma=plan-durus;
 if(calisma<=0)throw new RangeError('durus');if(hatali>uretilen)throw new RangeError('hatali');
 const net=uretilen*cevrim/60,iyi=uretilen-hatali,K=calisma/plan,P=net/calisma,Q=iyi/uretilen;
 return{plan,calisma,iyi,enFazla:Math.floor(calisma*60/cevrim+1e-9),K,P,Q,oee:K*P*Q,olanaksiz:P>1+1e-9,
  dk:{durus,yavas:calisma-net,hatali:hatali*cevrim/60,iyi:iyi*cevrim/60}}}
