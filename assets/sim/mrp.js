// Örnek reçete (tek seviye): 0. seviye 1 ürün; 1. seviye 2 bağlantı parçası ve 0,4 kg çelik. Sayılar örnektir.
// 1. hafta bugündür. Haftalar tam sayıdır; iş, haftanın başında başlar ve teslim haftasının başında hazırdır.
export const AGAC={parca:2,celikKg:.4,yolda:30,celikStok:12,montajSure:1,parcaSure:1};
const kontrol=(v,ad,min)=>{if(!Number.isInteger(v)||v<min)throw new RangeError(ad)},yuv=x=>Math.round(x*10)/10;
export const net=(brut,stok,yolda=0)=>Math.max(0,yuv(brut-stok-yolda));
export function planla({siparis,stok,celikSure,teslim,yolda=AGAC.yolda,celikStok=AGAC.celikStok},A=AGAC){
 kontrol(siparis,'siparis',1);kontrol(stok,'stok',0);kontrol(yolda,'yolda',0);kontrol(celikStok,'celikStok',0);kontrol(celikSure,'celikSure',1);kontrol(teslim,'teslim',1);
 const montaj={brut:siparis,net:siparis,bas:teslim-A.montajSure,bit:teslim};
 const kalem=(birim,elde,sure)=>{const brut=yuv(siparis*birim),n=net(brut,elde);return{brut,elde,net:n,kalan:Math.max(0,yuv(elde-brut)),bas:n>0?montaj.bas-sure:null,bit:montaj.bas}};
 const parca=kalem(A.parca,stok+yolda,A.parcaSure),celik=kalem(A.celikKg,celikStok,celikSure);
 const ilk=Math.min(...[montaj,parca,celik].filter(x=>x.net>0).map(x=>x.bas));
 const gecikme=Math.max(0,1-ilk);return{montaj,parca,celik,ilk,gecikme,enErken:teslim+gecikme}}
