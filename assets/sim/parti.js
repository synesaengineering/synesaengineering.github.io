// Ekonomik parti: yıllık maliyet = D/Q · S + Q/2 · H; en düşük yer Q* = √(2DS/H). Parti depoya bir kerede girer, kullanım sabittir.
export function parti({D,S,H,Q}){if(![D,S,H,Q].every(x=>x>0&&Number.isFinite(x)))throw new RangeError('veri');const m=q=>({hazirlik:D/q*S,saklama:q/2*H,toplam:D/q*S+q/2*H}),en=Math.sqrt(2*D*S/H);return{en,...m(Q),enAz:m(en).toplam,kez:D/Q,gun:Q/D*365,maliyet:m}}
