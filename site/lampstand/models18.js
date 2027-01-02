import {atlas} from './atlas18.js?v=207';
import * as T from '../vendor/three/three.module.min.js';
export async function build(id){
if(atlas[id]?.noLocation){const s=new T.Group();s.userData.unverified=true;return {s,mats:[]}}
if(id==='donghai')return (await import('./donghai.js?v=31')).donghai()
if(id==='tp')return (await import('./taipei-three.js?v=2')).taipeiThree()
if(id==='xj')return (await import('./xinji.js?v=1')).xinji()
if(id==='zy')return (await import('./zhongyi.js?v=2')).zhongyi()
if(id==='jinping')return (await import('./jinping-audit.js?v=1')).jinping()
if(id==='furong')return (await import('./furong-audit.js?v=1')).furong()
if(id==='shizheng')return (await import('./shizheng-audit.js?v=1')).shizheng()
if(id==='meidi')return (await import('./meidi-audit.js?v=1')).meidi()
if(id==='taipei-two')return (await import('./taipei-two.js?v=1')).taipeiTwo()
if(id==='taipei-four')return (await import('./taipei-four.js?v=1')).taipeiFour()
if(id==='taipei-five')return (await import('./taipei-five.js?v=1')).taipeiFive()
 if(id==='taipei-seven')return (await import('./taipei-seven.js?v=1')).taipeiSeven()
 if(id==='newtaipei-xinyi')return (await import('./newtaipei-xinyi.js?v=1')).newtaipeiXinyi()
 if(id==='taipei-eight')return (await import('./taipei-eight.js?v=1')).taipeiEight()
 if(id==='newtaipei-gongguan')return (await import('./newtaipei-gongguan.js?v=1')).newtaipeiGongguan()
 if(id==='taipei-nine')return (await import('./taipei-nine.js?v=1')).taipeiNine()
 if(id==='newtaipei-daan')return (await import('./newtaipei-daan.js?v=1')).newtaipeiDaan()
 if(id==='taipei-ten')return (await import('./taipei-ten.js?v=1')).taipeiTen()
 if(id==='newtaipei-tucheng')return (await import('./newtaipei-tucheng.js?v=1')).newtaipeiTucheng()
 if(id==='taipei-eleven')return (await import('./taipei-eleven.js?v=1')).taipeiEleven()
 if(id==='newtaipei-beida')return (await import('./newtaipei-beida.js?v=1')).newtaipeiBeida()
 if(id==='newtaipei-jieshou')return (await import('./newtaipei-jieshou.js?v=1')).newtaipeiJieshou()
 if(id==='taipei-twelve')return (await import('./taipei-twelve.js?v=1')).taipeiTwelve()
 if(id==='newtaipei-yingge')return (await import('./newtaipei-yingge.js?v=1')).newtaipeiYingge()
 if(id==='newtaipei-wensheng')return (await import('./newtaipei-wensheng.js?v=1')).newtaipeiWensheng()
 if(id==='taipei-fourteen')return (await import('./taipei-fourteen.js?v=1')).taipeiFourteen()
 if(id==='newtaipei-zhongshan')return (await import('./newtaipei-zhongshan.js?v=1')).newtaipeiZhongshan()
 if(id==='taipei-fifteen')return (await import('./taipei-fifteen.js?v=1')).taipeiFifteen()
 if(id==='newtaipei-daguang')return (await import('./newtaipei-daguang.js?v=1')).newtaipeiDaguang()
 if(id==='taipei-sixteen')return (await import('./taipei-sixteen.js?v=1')).taipeiSixteen()
 if(id==='newtaipei-jincheng')return (await import('./newtaipei-jincheng.js?v=1')).newtaipeiJincheng()
 if(id==='taipei-seventeen')return (await import('./taipei-seventeen.js?v=1')).taipeiSeventeen()
 if(id==='newtaipei-renai')return (await import('./newtaipei-renai.js?v=1')).newtaipeiRenai()
 if(id==='taipei-eighteen')return (await import('./taipei-eighteen.js?v=1')).taipeiEighteen()
 if(id==='newtaipei-yonghe-zhongshan')return (await import('./newtaipei-yonghe-zhongshan.js?v=1')).newtaipeiYongheZhongshan()
 if(id==='taipei-nineteen')return (await import('./taipei-nineteen.js?v=1')).taipeiNineteen()
 if(id==='newtaipei-mingyang')return (await import('./newtaipei-mingyang.js?v=1')).newtaipeiMingyang()
 if(id==='taipei-twenty')return (await import('./taipei-twenty.js?v=1')).taipeiTwenty()
 if(id==='newtaipei-fuxing')return (await import('./newtaipei-fuxing.js?v=1')).newtaipeiFuxing()
 if(id==='taipei-twentyone')return (await import('./taipei-twentyone.js?v=1')).taipeiTwentyone()
 if(id==='newtaipei-minle')return (await import('./newtaipei-minle.js?v=1')).newtaipeiMinle()
 if(id==='taipei-twentytwo')return (await import('./taipei-twentytwo.js?v=1')).taipeiTwentytwo()
 if(id==='newtaipei-jianguo')return (await import('./newtaipei-jianguo.js?v=1')).newtaipeiJianguo()
 if(id==='taipei-twentythree')return (await import('./taipei-twentythree.js?v=1')).taipeiTwentythree()
 if(id==='newtaipei-beiyi')return (await import('./newtaipei-beiyi.js?v=1')).newtaipeiBeiyi()
 if(id==='taipei-twentyfour')return (await import('./taipei-twentyfour.js?v=1')).taipeiTwentyfour()
 if(id==='newtaipei-ankang')return (await import('./newtaipei-ankang.js?v=1')).newtaipeiAnkang()
 if(id==='taipei-twentyfive')return (await import('./taipei-twentyfive.js?v=1')).taipeiTwentyfive()
 if(id==='newtaipei-baoqiang')return (await import('./newtaipei-baoqiang.js?v=1')).newtaipeiBaoqiang()
 if(id==='taipei-twentysix')return (await import('./taipei-twentysix.js?v=1')).taipeiTwentysix()
 if(id==='newtaipei-nanshijiao')return (await import('./newtaipei-nanshijiao.js?v=1')).newtaipeiNanshijiao()
 if(id==='taipei-twentyseven')return (await import('./taipei-twentyseven.js?v=1')).taipeiTwentyseven()
 if(id==='newtaipei-shiji')return (await import('./newtaipei-shiji.js?v=1')).newtaipeiShiji()
 if(id==='taipei-twentyeight')return (await import('./taipei-twentyeight.js?v=1')).taipeiTwentyeight()
 if(id==='newtaipei-xizhi')return (await import('./newtaipei-xizhi.js?v=1')).newtaipeiXizhi()
 if(id==='taipei-twentynine')return (await import('./taipei-twentynine.js?v=1')).taipeiTwentynine()
 if(id==='taipei-thirty')return (await import('./taipei-thirty.js?v=1')).taipeiThirty()
 if(id==='taipei-thirtyone')return (await import('./taipei-thirtyone.js?v=1')).taipeiThirtyone()
 if(id==='taipei-thirtytwo')return (await import('./taipei-thirtytwo.js?v=1')).taipeiThirtytwo()
 if(id==='taipei-thirtythree')return (await import('./taipei-thirtythree.js?v=1')).taipeiThirtythree()
 if(id==='taipei-thirtyfour')return (await import('./taipei-thirtyfour.js?v=1')).taipeiThirtyfour()
 if(id==='taipei-thirtyfive')return (await import('./taipei-thirtyfive.js?v=1')).taipeiThirtyfive()
 if(id==='taipei-thirtysix')return (await import('./taipei-thirtysix.js?v=1')).taipeiThirtysix()
 if(id==='taipei-thirtyseven')return (await import('./taipei-thirtyseven.js?v=1')).taipeiThirtyseven()
 if(id==='taipei-thirtyeight')return (await import('./taipei-thirtyeight.js?v=1')).taipeiThirtyeight()
 if(id==='taipei-thirtynine')return (await import('./taipei-thirtynine.js?v=1')).taipeiThirtynine()
 if(id==='taipei-forty')return (await import('./taipei-forty.js?v=1')).taipeiForty()
 if(id==='taipei-fortyone')return (await import('./taipei-fortyone.js?v=1')).taipeiFortyone()
 if(id==='taipei-fortytwo')return (await import('./taipei-fortytwo.js?v=1')).taipeiFortytwo()
 if(id==='taipei-fortythree')return (await import('./taipei-fortythree.js?v=1')).taipeiFortythree()
 if(id==='taipei-fortyfour')return (await import('./taipei-fortyfour.js?v=1')).taipeiFortyfour()
 if(id==='taipei-fortyfive')return (await import('./taipei-fortyfive.js?v=1')).taipeiFortyfive()
 if(id==='taipei-fortysix')return (await import('./taipei-fortysix.js?v=1')).taipeiFortysix()
 if(id==='taipei-fortyseven')return (await import('./taipei-fortyseven.js?v=1')).taipeiFortyseven()
 if(id==='taipei-fortynine')return (await import('./taipei-fortynine.js?v=1')).taipeiFortynine()
 if(id==='newtaipei-wulai')return (await import('./newtaipei-wulai.js?v=1')).newtaipeiWulai()
 if(id==='newtaipei-jinshan')return (await import('./newtaipei-jinshan.js?v=1')).newtaipeiJinshan()
 if(id==='taipei-fifty')return (await import('./taipei-fifty.js?v=1')).taipeiFifty()
 if(id==='taipei-fiftyone')return (await import('./taipei-fiftyone.js?v=1')).taipeiFiftyone()
 if(id==='taipei-fiftytwo')return (await import('./taipei-fiftytwo.js?v=1')).taipeiFiftytwo()
 if(id==='taipei-fiftythree')return (await import('./taipei-fiftythree.js?v=1')).taipeiFiftythree()
 if(id==='taipei-sixtyone')return (await import('./taipei-sixtyone.js?v=1')).taipeiSixtyone()
 if(id==='taipei-sixtytwo')return (await import('./taipei-sixtytwo.js?v=1')).taipeiSixtytwo()
 if(id==='taipei-sixtythree')return (await import('./taipei-sixtythree.js?v=1')).taipeiSixtythree()
 if(id==='taipei-sixtyfive')return (await import('./taipei-sixtyfive.js?v=1')).taipeiSixtyfive()
 if(id==='taipei-sixtysix')return (await import('./taipei-sixtysix.js?v=1')).taipeiSixtysix()
 if(id==='taipei-sixtyseven')return (await import('./taipei-sixtyseven.js?v=1')).taipeiSixtyseven()
 if(id==='taipei-sixtyeight')return (await import('./taipei-sixtyeight.js?v=1')).taipeiSixtyeight()
 if(id==='taipei-sixtynine')return (await import('./taipei-sixtynine.js?v=1')).taipeiSixtynine()
 if(id==='taipei-seventy')return (await import('./taipei-seventy.js?v=1')).taipeiSeventy()
 if(id==='taipei-seventytwo')return (await import('./taipei-seventytwo.js?v=1')).taipeiSeventytwo()
 if(id==='taipei-seventyfour')return (await import('./taipei-seventyfour.js?v=1')).taipeiSeventyfour()
 if(id==='taipei-seventyfive')return (await import('./taipei-seventyfive.js?v=1')).taipeiSeventyfive()
 if(id==='taipei-seventysix')return (await import('./taipei-seventysix.js?v=1')).taipeiSeventysix()
 if(id==='taipei-seventyseven')return (await import('./taipei-seventyseven.js?v=1')).taipeiSeventyseven()
 if(id==='taipei-seventyeight')return (await import('./taipei-seventyeight.js?v=1')).taipeiSeventyeight()
 if(id==='taipei-seventynine')return (await import('./taipei-seventynine.js?v=1')).taipeiSeventynine()
 if(id==='taipei-eighty')return (await import('./taipei-eighty.js?v=1')).taipeiEighty()
 if(id==='taipei-eightyfour')return (await import('./taipei-eightyfour.js?v=1')).taipeiEightyfour()
 if(id==='taipei-eightyfive')return (await import('./taipei-eightyfive.js?v=1')).taipeiEightyfive()
 if(id==='taipei-eightyeight')return (await import('./taipei-eightyeight.js?v=1')).taipeiEightyeight()
 if(id==='taipei-jingmei')return (await import('./taipei-jingmei.js?v=1')).taipeiJingmei()
 if(id==='taoyuan-one')return (await import('./taoyuan-one.js?v=1')).taoyuanOne()
 if(id==='taoyuan-two')return (await import('./taoyuan-two.js?v=1')).taoyuanTwo()
 if(id==='taoyuan-three')return (await import('./taoyuan-three.js?v=1')).taoyuanThree()
 if(id==='taoyuan-four')return (await import('./taoyuan-four.js?v=1')).taoyuanFour()
 if(id==='taoyuan-five')return (await import('./taoyuan-five.js?v=1')).taoyuanFive()
 if(id==='taoyuan-six')return (await import('./taoyuan-six.js?v=1')).taoyuanSix()
 if(id==='taoyuan-seven')return (await import('./taoyuan-seven.js?v=1')).taoyuanSeven()
 if(id==='taoyuan-eight')return (await import('./taoyuan-eight.js?v=1')).taoyuanEight()
 if(id==='taoyuan-nine')return (await import('./taoyuan-nine.js?v=1')).taoyuanNine()
 if(id==='taoyuan-ten')return (await import('./taoyuan-ten.js?v=1')).taoyuanTen()
 if(id==='taoyuan-eleven')return (await import('./taoyuan-eleven.js?v=1')).taoyuanEleven()
 if(id==='taoyuan-twelve')return (await import('./taoyuan-twelve.js?v=1')).taoyuanTwelve()
 if(id==='taoyuan-thirteen')return (await import('./taoyuan-thirteen.js?v=1')).taoyuanThirteen()
 if(id==='taoyuan-fourteen')return (await import('./taoyuan-fourteen.js?v=1')).taoyuanFourteen()
 if(id==='taipei-xinji-building')return (await import('./taipei-xinji-building.js?v=1')).taipeiXinjiBuilding()
 if(id==='taipei-fortyeight')return (await import('./taipei-fortyeight.js?v=1')).taipeiFortyeight()
 if(id==='newtaipei-sanzhi')return (await import('./newtaipei-sanzhi.js?v=1')).newtaipeiSanzhi()
 if(id==='newtaipei-shimen')return (await import('./newtaipei-shimen.js?v=1')).newtaipeiShimen()
 if(id==='newtaipei-touqian')return (await import('./newtaipei-touqian.js?v=1')).newtaipeiTouqian()
 if(id==='newtaipei-shenkeng')return (await import('./newtaipei-shenkeng.js?v=1')).newtaipeiShenkeng()
 if(id==='newtaipei-fuguo')return (await import('./newtaipei-fuguo.js?v=1')).newtaipeiFuguo()
 if(id==='taipei-forty-songren')return (await import('./taipei-forty.js?v=1')).taipeiFortySongren()
 if(id==='taipei-forty-xiangshan')return (await import('./taipei-forty.js?v=1')).taipeiFortyXiangshan()
 if(id==='taipei-thirtynine-meeting')return (await import('./taipei-thirtynine.js?v=1')).taipeiThirtynineMeeting()
 if(id==='newtaipei-datong')return (await import('./newtaipei-datong.js?v=1')).newtaipeiDatong()
 if(id==='newtaipei-sande')return (await import('./newtaipei-sande.js?v=1')).newtaipeiSande()
 if(id==='newtaipei-siyuan')return (await import('./newtaipei-siyuan.js?v=1')).newtaipeiSiyuan()
 if(id==='newtaipei-zhongping')return (await import('./newtaipei-zhongping.js?v=1')).newtaipeiZhongping()
 if(id==='newtaipei-zhuwei')return (await import('./newtaipei-zhuwei.js?v=1')).newtaipeiZhuwei()
 if(id==='newtaipei-tamsui')return (await import('./newtaipei-tamsui.js?v=1')).newtaipeiTamsui()
 if(id==='newtaipei-linkou')return (await import('./newtaipei-linkou.js?v=1')).newtaipeiLinkou()
 if(id==='newtaipei-taishan')return (await import('./newtaipei-taishan.js?v=1')).newtaipeiTaishan()
 if(id==='newtaipei-wugu')return (await import('./newtaipei-wugu.js?v=1')).newtaipeiWugu()
 if(id==='newtaipei-luzhou')return (await import('./newtaipei-luzhou.js?v=1')).newtaipeiLuzhou()
 if(id==='newtaipei-sanhe')return (await import('./newtaipei-sanhe.js?v=1')).newtaipeiSanhe()
 if(id==='newtaipei-xinshi')return (await import('./newtaipei-xinshi.js?v=1')).newtaipeiXinshi()
 if(id==='newtaipei-changgeng')return (await import('./newtaipei-changgeng.js?v=1')).newtaipeiChanggeng()
 if(id==='newtaipei-bali')return (await import('./newtaipei-bali.js?v=1')).newtaipeiBali()
 if(id==='newtaipei-bali-longxing')return (await import('./newtaipei-bali.js?v=1')).newtaipeiBaliLongxing()
 if(id==='newtaipei-luzhou-zhongzheng')return (await import('./newtaipei-luzhou.js?v=1')).newtaipeiLuzhouZhongzheng()
 if(id==='newtaipei-bairen')return (await import('./newtaipei-bairen.js?v=1')).newtaipeiBairen()
 if(id==='newtaipei-bairen-central')return (await import('./newtaipei-bairen.js?v=1')).newtaipeiBairenCentral()
 if(id==='newtaipei-shehou')return (await import('./newtaipei-shehou.js?v=1')).newtaipeiShehou()
if(id==='newtaipei-king')return (await import('./newtaipei-one.js?v=1')).newTaipeiKing()
if(id==='newtaipei-minsheng')return (await import('./newtaipei-one.js?v=1')).newTaipeiMinsheng()
if(id==='newtaipei-fuzhong')return (await import('./newtaipei-fuzhong.js?v=1')).newTaipeiFuzhong()
if(id==='shuangshi')return (await import('./shuangshi-audit.js?v=1')).shuangshi()
if(id==='meide')return (await import('./meide-audit.js?v=1')).meide()
if(id==='lingdong')return (await import('./lingdong-audit.js?v=1')).lingdong()
if(id==='fengjia')return (await import('./fengjia-audit.js?v=1')).fengjia()
if(id==='sanguang')return (await import('./sanguang-audit.js?v=1')).sanguang()
if(id==='xingjin')return (await import('./xingjin-audit.js?v=1')).xingjin()
if(id==='changan')return (await import('./changan-audit.js?v=1')).changan()
if(id==='yuying')return (await import('./yuying-audit.js?v=1')).yuying()
if(id==='dajia')return (await import('./dajia-audit.js?v=1')).dajia()
if(id==='qingshui')return (await import('./qingshui-audit.js?v=1')).qingshui()
if(id==='wuqi')return (await import('./wuqi-audit.js?v=1')).wuqi()
if(id==='dadu')return (await import('./dadu-audit.js?v=1')).dadu()
if(id==='shalu')return (await import('./shalu-audit.js?v=1')).shalu()
if(id==='keyuan')return (await import('./keyuan-audit.js?v=1')).keyuan()
if(id==='shengang')return (await import('./shengang-audit.js?v=1')).shengang()
 if(id==='qingquangang')return (await import('./qingquangang-audit.js?v=1')).qingquangang()
 if(id==='daya')return (await import('./daya-audit.js?v=1')).daya()
 if(id==='shigang')return (await import('./shigang-audit.js?v=1')).shigang()
 if(id==='houli')return (await import('./houli-audit.js?v=1')).houli()
if(id==='dongshi')return (await import('./dongshi-audit.js?v=1')).dongshi()
 if(id==='fengyuan')return (await import('./fengyuan-audit.js?v=1')).fengyuan()
 if(id==='tanzi')return (await import('./tanzi-audit.js?v=1')).tanzi()
 if(id==='jungong')return (await import('./jungong-audit.js?v=1')).jungong()
 if(id==='renhua')return (await import('./renhua-audit.js?v=1')).renhua()
 if(id==='dali')return (await import('./dali-audit.js?v=1')).dali()
 if(id==='jifeng')return (await import('./jifeng-audit.js?v=1')).jifeng()
 if(id==='wufeng')return (await import('./wufeng-audit.js?v=1')).wufeng(false,true)
if(id==='taiping')return (await import('./taiping-audit.js?v=1')).taiping(false,true)
if(id==='rende')return (await import('./rende-audit.js?v=1')).rende()
if(id==='fx')return (await import('./fuxing-audit.js?v=2')).fuxing()
if(id==='gancheng')return (await import('./gancheng-audit.js?v=1')).gancheng(false,true)
if(id==='lequn')return (await import('./lequn-audit.js?v=1')).lequn(false,true)
if(id==='zhongxing')return (await import('./zhongxing-audit.js?v=1')).zhongxing(false,true)
if(id==='taipei-one')return (await import('./taipei-one.js?v=1')).taipeiOne()
if(id==='yonghe')return (await import('./yonghe-audit.js?v=1')).yonghe()
if(!['fx','tp','nantou','zy','xj'].includes(id)&&!Object.hasOwn(atlas,id))throw Error('未知會所');
 const s=new T.Group(),fx=id==='fx';
let seed=183;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cube=new T.BoxGeometry(),leaf=new T.IcosahedronGeometry(1,1),pyr=new T.ConeGeometry(.707,1,4).rotateY(Math.PI/4),groups=new Map(),obj=new T.Object3D();
function block(x,y,z,w,h,d,color,g=cube,rot=0){
 const k=color+g.id;if(!groups.has(k))groups.set(k,{g,color,ms:[]});
 obj.position.set(x,y+h/2,z);obj.scale.set(w,h,d);obj.rotation.set(0,rot,0);obj.updateMatrix();groups.get(k).ms.push(obj.matrix.clone())
}
const stone='#d8c6a9',cream='#f4e9cf',trim='#96775f',glass='#315368',dark='#273d47',copper='#81ada2';
function tree(x,z,k){block(x,0,z,.36,3*k,.36,'#674f37');for(let i=0;i<4;i++)block(x+rand()*2-1,2*k+rand()*k,z+rand()*2-1,1.9*k,1.85*k,1.9*k,['#38634c','#517b50','#628450','#326153'][i],leaf,rand()*6)}
const wall=fx?'#ba8677':'#ece4cc',iron='#26343c';
function facade(x,z,w,d,n,col,bays){
 block(x,0,z,w,n*3.5,d,col);
 for(let i=0;i<n;i++){
  let y=i*3.5;
  for(let k of [-1,1]){
   let front=z+k*d/2;
   for(let j=0;j<bays;j++){
    let width=(w-2)/bays,X=x+(j-(bays-1)/2)*width;
    block(X,y+.7,front,width*.78,2.12,.22,rand()<.11?'#dbbc88':glass);
    block(X,y+.7,front+.13*k,.09,2.12,.09,cream);
    block(X,y+2.23,front+.13*k,width*.78,.08,.09,cream);
    block(X,y+2.86,front+.23*k,width*.83,.11,.58,fx?trim:cream)
   }
   for(let j=-d/2+2;j<d/2-1;j+=3.3){
    block(x+k*w/2,y+.9,z+j, .25,1.9,1.85,glass);
    block(x+k*(w/2+.2),y+2.85,z+j,.55,.12,2,trim)
   }
   block(x,y+3.25,front,w+.4,.2,.62,fx?'#d1a08c':cream)
  }
 }
 block(x,n*3.5,z,w+.55,.3,d+.55,cream);
 block(x,n*3.5+.3,z,w-.25,.05,d-.25,'#797d79');
 for(let k of [-1,1]){
 block(x,n*3.5,z+k*d/2,w,.92,.25,col);block(x+k*w/2,n*3.5,z,.25,.92,d,col)
 }
 block(x+w*.21,n*3.5,z-d*.24,w*.36,3.7,d*.35,col);
 for(let i=0;i<3;i++)block(x-w*.3+i*2,n*3.5+.35,z,1.5,1.1,2.3,'#bfc6bf')
}
function column(str,x,y,z,w,h,ink,side=false){
 const dy=h/str.length
 for(let i=0;i<str.length;i++){
  lettering(str[i],x,y+h/2-(i+.5)*dy,z,w,dy*.94,ink)
  if(side)s.children.at(-1).rotation.y=-Math.PI/2
 }
}
function lettering(word,x,y,z,w,h,ink,vertical=false,reverse=false){
 const a=document.createElement('canvas');a.width=vertical?256:Math.min(1536,word.length*256);a.height=vertical?1344:256;
 const p=a.getContext('2d');p.textBaseline='middle';p.textAlign='center';p.fillStyle=ink;p.shadowColor='#382518';p.shadowBlur=id==='jungong'?0:4;p.shadowOffsetY=id==='jungong'?0:6;
 p.font='bold '+(vertical?201:Math.min(214,a.width*.92/word.length))+'px "Noto Serif CJK TC",serif';
 [...word].forEach((ch,i)=>p.fillText(ch,vertical?128:(i+.5)*a.width/word.length,vertical?(i+.5)*336:128));
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));label.position.set(x,y,z);if(reverse)label.rotation.y=Math.PI;s.add(label)
}
// Selected street elevations. Distances and hidden walls are estimates in metres.
function panes(x,y,z,w,h,n,grille=false){
 block(x,y,z,w,h,.2,'#416271')
 for(let i=0;i<=n;i++)block(x-w/2+i*w/n,y,z+.13,.067,h,.09,'#b2b7b0')
 if(grille){
  for(let j=1;j<6;j++)block(x,y+h*j/6,z+.21,w,.042,.06,'#a1a8a2')
  for(let j=0;j<w/.18;j++)block(x-w/2+j*.18,y,z+.19,.024,h,.05,'#b8bab1')
 }
}
function drum(x,y,z,r,h,color){
 const mesh=new T.Mesh(new T.CylinderGeometry(r,r,h,48),new T.MeshStandardMaterial({color}))
 mesh.position.set(x,y+h/2,z);s.add(mesh)
}
if(id==='guanshan'){
 const tile='#e3d9ca',rust='#91544c',blue='#2876a6',metal='#b7bbba'
 block(0,0,-1.7,6.8,9.95,10.6,tile)
 block(0,0,3.68,6.5,3.1,.18,dark)
 panes(-.52,.1,3.85,4.2,2.54,4,true)
 block(-.52,2.36,4,1.48,.32,.05,'#a9966c')
 lettering('神愛世人',-.52,2.52,4.04,1.4,.33,'#22345c')
 for(let x of [-3.25,3.25])block(x,0,5.12,.32,3.23,3.24,'#445962')
 block(2.22,0,6.6,1.73,3.2,.14,blue)
 for(let i=0;i<40;i++)block(2.22,.08*i,6.69,1.7,.018,.05,'#205b85')
 block(-.89,2.92,6.61,4.48,.27,.2,blue)
 block(0,3.21,5.85,6.9,.17,4.65,metal)
 for(let i=-3;i<4;i++)block(i,3.13,5.95,.06,.1,4.32,iron)
 for(let y of [3.45,6.72]){
  block(0,y,5.07,6.8,.14,3.12,tile)
  panes(-.28,y+.24,3.86,4.86,2.34,4)
  for(let x of [-3.23,3.23,.96])block(x,y,6.34,.32,3.22,.5,tile)
  for(let [x,w] of [[-1.15,3.98],[2.1,1.93]]){
   block(x,y,6.55,w,.42,.18,tile)
   block(x,y,6.66,w,.07,.05,rust)
   block(x,y+1.19,6.64,w,.07,.08,rust)
   for(let i=0;i<w/.16;i++)block(x-w/2+i*.16,y+.4,6.63,.024,.8,.03,metal)
   for(let side of [-1,1])for(let j=0;j<20;j++){
    let a=j*Math.PI/19
    block(x+side*(w/2-.37+.36*Math.sin(a)),y+.8+.39*Math.cos(a),6.69,.085,.09,.06,rust)
   }
  }
  block(2.53,y+2.1,4.21,.96,.6,.74,'#afa99e')
 }
 block(0,9.95,4.9,7,.16,4.42,'#879097')
 for(let i=-3;i<=3;i++)block(i,9.79,5.2,.07,.16,3.6,trim)
 block(-3,4,7.31,.18,4.62,1.24,cream)
 for(let side of [-1,1]){
  block(-3+side*.1,4.04,7.31,.04,.78,1.22,'#a52e29')
  for(let [txt,y,h,w,ink] of [['關山鎮召會',6.52,3.12,.81,'#a1302a'],['聚會所',4.43,.36,1.06,cream]]){
   let count=txt.length===5?5:1
   for(let j=0;j<count;j++){
    lettering(count===1?txt:txt[j],-3+side*.14,y+(2-j)*(count===1?0:h/5),7.31,w,h/count,ink)
    s.children.at(-1).rotation.y=side*Math.PI/2
   }
  }
 }
}else
if(id==='puli'){
 const t='#c5aea1',shadow='#8a7669',jade='#699f84'
 block(0,0,-1,18,16.5,11,t)
 block(-7,0,-2.5,4.2,17,10.2,t)
 for(let y of [0,3.6,7.2,10.8]){
  for(let i=0;i<8;i++){
   let x=(i-3.5)*2.15
   block(x,y+.38,4.56,1.42,2.96,.2,shadow)
   panes(x,y+.55,4.71,1.13,2.64,1)
   block(x,y+2.18,4.84,1.15,.12,.11,iron)
  }
  for(let i=-2;i<=2;i++)block(i*4.3,y,5.12,.51,3.65,1.25,t)
  block(0,y+3.28,5.11,18,.41,1.3,t)
  for(let i=0;i<2;i++)block(-9.1,y+1.8,-4+i*4,.26,1,2.93,dark)
 }
 for(let i=-2;i<=2;i++)block(i*4.3,14.4,4.65,.35,2.13,.48,t)
 block(-7,14.3,1.8,4.2,3.8,6.2,t)
 for(let [x,y,z,w,d] of [[-7,18.1,1.8,5.2,7.2],[-7,6.57,6.96,5.4,3.7],[.7,3.2,6.6,4,2.44]]){
  block(x,y,z,w,.12,d,jade)
  for(let i=0;i<=5;i++)block(x-w/2+i*w/5,y-.12,z,.08,.14,d,iron)
 }
 block(-7,3.41,6.9,5.4,.25,3.55,t)
 for(let j=0;j<7;j++)block(-7,3.7+j*.16,8.65,5.4,.05,.07,cream)
 for(let x of [-9.61,-7,-4.4])block(x,3.65,8.6,.09,1.1,.09,cream)
 block(-7,0,8.25,5.2,1.88,.45,'#82786d')
 block(-3.95,0,8.26,.86,2.53,.86,trim)
 drum(-3.95,2.54,8.26,.33,.56,cream)
 block(-6.8,0,9,.16,5,.16,iron)
 block(-6.8,4.6,9,1.52,6.4,.34,cream)
 column('埔里鎮召會',-6.8,8.14,9.19,1.2,5.4,'#aa3234')
 block(-6.8,4.6,9.19,1.51,.84,.06,'#aa3234')
 lettering('第一聚會所',-6.8,5.06,9.24,1.46,.34,cream)
}else
if(id==='minxiong'){
 const frame='#897d68'
 block(0,0,0,8,.1,21,'#b7af99')
 block(0,0,-7.6,7.8,4.35,5.8,'#84918a')
 panes(0,.12,-4.59,6.35,2.82,6)
 block(0,2.51,-4.4,6.35,.13,.16,frame)
 block(-3.7,0,2.4,.24,2.18,14.9,'#617052')
 for(let z=-4;z<=10;z+=2){
  for(let side of [-1,1])block(side*3,z===10?0:.1,z,.114,3.5,.114,frame)
  for(let i=-10;i<=10;i++){
   let x=i*.286,y=4.26-.088*x*x,r=-Math.atan(.176*x)
   for(let [depth,width,color] of [[.1,.09,frame],[2,.042,'#87bdac']]){
    let panel=new T.Mesh(new T.BoxGeometry(.31/Math.cos(r),width,depth),new T.MeshStandardMaterial({color,transparent:depth===2,opacity:depth===2?.71:1}))
    panel.rotation.z=r;panel.position.set(x,y+(depth===2?.08:0),z-depth/2);s.add(panel)
   }
  }
 }
 for(let x of [-3,-1.5,0,1.5,3])block(x,4.19-.088*x*x,2,.08,.09,16,frame)
 block(0,.101,2.7,.08,.015,15,cream)
 block(0,3.48,10,6.3,1.64,.25,iron)
 block(0,3.56,10.14,6.12,1.48,.05,cream)
 lettering('民雄鄉召會',-.34,4.31,10.19,5.18,1.17,'#ac3635')
 block(2.64,3.64,10.2,.58,1.32,.05,'#a82e32')
 column('一會所',2.64,4.3,10.25,.42,1.16,cream)
 for(let z of [-3,2,7])for(let x of [-5.1,5.1])tree(x,z,.82)
}else
if(id==='beigang'){
 const tile='#ddc9b8',rose='#a97970'
 block(0,0,-.44,8.4,7.84,12,tile)
 block(0,3.3,5.91,8.38,4.55,.85,tile)
 for(let i=0;i<43;i++)block(0,3.34+i*.104,6.35,8.4,.009,.018,'#ae9487')
 for(let x of [-4.1,-.26,1.31,4.1])block(x,3.3,6.4,.21,4.57,.26,rose)
 block(.54,3.35,6.39,1.4,4.56,.15,rose)
 panes(-2.15,4.68,6.48,3.44,1.93,4)
 panes(2.69,4.68,6.48,2.28,1.93,3)
 for(let x of [-2.15,2.69])block(x,5.98,6.63,x<0?3.46:2.31,.065,.04,cream)
 block(0,7.86,5.97,8.66,.17,1.86,iron)
 block(0,3.22,6,8.58,.18,1.57,trim)
 block(-2,0,5.64,4.04,3.22,.26,'#244654')
 for(let i=0;i<43;i++)block(-2,.075*i,5.81,4.01,.016,.05,'#476679')
 panes(-1.44,0,5.97,1.32,2.37,2,true)
 panes(2.03,0,5.8,3.34,2.75,3,true)
 block(.37,3.38,7.16,.24,4.13,1.21,cream)
 for(let side of [-1,1]){
  block(.37+side*.13,3.38,7.16,.04,.52,1.2,'#9f2225')
  for(let j=0;j<6;j++){
   lettering(j===5?'聚會所':'北港鎮召會'[j],.37+side*.17,j===5?3.64:7.1-j*.7,7.16,j===5?1.1:.81,j===5?.37:.66,j===5?cream:'#9f2225')
   s.children.at(-1).rotation.y=side*Math.PI/2
  }
 }
 for(let x of [-3.4,-.36,.38,3.85]){
  drum(x,0,6.53,.25,.44,'#a95239')
  block(x,.31,6.52,.65,.69,.68,'#487244',leaf)
 }
}else
if(id==='keelung'){
 const rose='#b08b84',line='#8e6d6a'
 block(0,0,-2,20,21,14,rose)
 block(0,0,5.18,19,3.2,.54,dark)
 panes(.2,.18,5.52,6,2.75,6)
 for(let x of [-9,-4,5.6,9])block(x,0,7.14,.78,3.5,1.2,rose)
 block(0,3.2,6.4,20,4.16,3.1,rose)
 panes(-.6,4.25,8,18.5,2.65,12)
 lettering('基隆市召會',.4,3.74,8.07,5.7,.75,'#4a322f')
 block(-6.9,7.36,6.25,6.2,13.8,2.7,rose)
 for(let j=0;j<4;j++){
  const y=7.36+j*3.45
  panes(-6.9,y+.94,7.68,5.14,1.45,5)
  panes(.62,y+.55,5.1,8.7,2,8)
  block(.68,y,6.72,9,1.05,3.6,rose)
  block(.68,y,8.55,9,.11,.13,line)
  for(let i=-8;i<=8;i++)block(.65+i*.54,y+1.06,8.34,.042,.32,.05,iron)
  block(.65,y+1.37,8.34,8.9,.055,.07,iron)
 }
 block(.7,21.1,6.78,9,.88,3.6,rose)
 drum(7,7.28,7,3.28,14.33,rose)
 for(let j=0;j<4;j++){
  const y=8.24+j*3.45
  drum(7,y,7,3.32,1.63,'#517a80')
  for(let k=-6;k<=6;k++)block(7+3.34*Math.sin(k*.29),y,7+3.34*Math.cos(k*.29),.07,1.63,.1,iron,cube,k*.29)
 }
 drum(7,21.55,7,3.32,.56,rose)
 for(let i=0;i<24;i++)block(7+3*Math.sin(i*Math.PI/12),22,7+3*Math.cos(i*Math.PI/12),.55,1.41,.42,rose,cube,i*Math.PI/12)
 drum(7,23.38,7,3.38,.38,line)
 tree(-8,11,1.45)
}else if(id==='pingtung'){
 const plaster='#b29780',band='#886859'
 // Chamfered arcade and projecting corner.
 const outline=[[-10,-8],[10,-8],[10,9],[-5,9],[-10,4]]
 const shell=new T.ExtrudeGeometry(new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z))),{depth:14,bevelEnabled:false})
 shell.rotateX(-Math.PI/2)
 const body=new T.Mesh(shell,new T.MeshStandardMaterial({color:plaster}));body.position.y=3.7;s.add(body)
 block(0,0,-1.8,15,3.7,12,cream)
 panes(0,0,4.3,14,3.23,13)
 for(let i of [-5,-.3,4.4,9.3])block(i,0,8.6,.59,3.73,.75,band)
 for(let i of [-7,-1,3.8])block(-9.55,0,i,.75,3.7,.65,band)
 for(let j=0;j<4;j++){
  const y=3.7+j*3.5
  block(2.5,y,9.12,15,.42,.31,band)
  block(-10.06,y,-2,.28,.42,12,band)
  if(j===0)block(-7.58,y,6.58,7.13,.42,.3,band,cube,-Math.PI/4)
  if(j<3)panes(2.5,y+1.53,9.04,14.35,1.44,14)
  for(let i=-1;i<=1;i++){
   block(-10.07,y+1.41,i*3.4-2,.15,1.47,2.18,glass)
   if(j===3)panes(2.6+i*4.48,y+1.35,9.05,2.08,1.3,2)
  }
 }
 for(let [i,label] of ['耶穌是主','神愛世人'].entries()){
  const start=s.children.length,dx=i?1:-1
  column(label,-7.83+dx*.707,10.95+i*1.14,6.83+dx*.707,1.55,6.15,'#fffde6')
  for(const t of s.children.slice(start))t.rotation.y=-Math.PI/4
 }
 lettering('屏東市召會',3,4.72,9.32,6.54,1.12,'#fff6cd')
}else if(id==='magong'){
 const tile='#dfded4',blue='#78939e',red='#9e3427'
 block(0,0,-1.4,17,17,13,tile)
 block(-6.04,0,5.54,4.84,18.4,3.35,tile)
 column('神愛世人',-6.12,13.7,7.25,1.22,6.34,red)
 for(let i=0;i<5;i++){
  panes(-3.04,i*3.21+.74,5.19,1.02,2.3,1)
  block(8.58,i*3.32+.42,-1.19,.24,2.8,11,blue)
  for(let j=-5;j<4;j++)block(8.71,i*3.32+.42,j, .05,2.78,.05,cream)
 }
 block(3.19,3.92,5.9,10.62,13.1,1.6,tile)
 for(let j=0;j<4;j++){
  const y=4.28+3.18*j
  panes(.72,y+.45,6.77,4.6,1.86,5,j<2)
  panes(5.59,y+.53,6.77,2.46,1.78,2,j===0)
 }
 block(3.2,0,5.91,10.7,4.33,1.94,tile)
 panes(3.21,.1,6.98,10.08,2.97,11,true)
 lettering('耶穌是主',3.1,3.72,7,5.83,1.05,red)
 block(1.08,7.4,7,6.22,1.24,.18,tile)
 lettering('馬公市召會',1.08,8.01,7.12,5.94,.92,red)
 block(-6.1,0,9,5,2.1,.48,tile)

 const rim=new T.Mesh(new T.TorusGeometry(.89,.15,10,36),new T.MeshStandardMaterial({color:'#a4a39b'}))
 rim.position.set(-6.1,1.91,9.24);s.add(rim)
 block(-6.1,1.1,9.26,.81,.81,.07,dark,leaf)
}else if(id==='kinmen'){
 const brown='#947b65',pale='#d4c0a3'
 block(0,0,-2,16,11.95,12,brown)
 block(0,0,4.67,16,3.28,1.38,dark)
 block(0,3.28,5.07,16,4,2.3,brown)
 panes(0,.1,5.49,6.1,2.97,5,true)
 for(let x of [-5.56,5.56]){
  for(let i=0;i<30;i++)block(x,i*.1,5.48,4.27,.085,.11,'#978678')
  block(x,4.55,6.7,.94,.78,.72,'#b5b4ac')
 }
 for(let x of [-6.85,-1,5.7])panes(x,4.45,6.35,x< -6?1.7:2.89,1.89,4,true)
 for(let x of [-3.68,2.23,7.6])panes(x,4.49,6.35,.62,1.73,1)
 block(0,6.69,6.48,6.58,1.33,.48,'#585858')
 lettering('金城鎮召會',0,7.33,6.76,6.19,1.03,'#fff8e6')
 for(let y of [6.62,10.88]){
  block(0,y,5.36,16,.22,2.96,pale)
  block(0,y+1.28,6.68,16,.18,.25,pale)
  for(let i=-27;i<=27;i++)if(y>9||Math.abs(i)>11)block(i*.28,y+.2,6.68,.088,1.07,.12,pale)
 }
 panes(0,7.92,4.13,15.56,2.91,12)
 for(let i=-41;i<=41;i++)block(i*.19,8,6.58,.048,2.9,.06,iron)
 block(0,10.92,6.92,7.34,.95,.17,cream)
 lettering('神愛世人 耶穌是主',0,11.4,7.04,7.22,.77,'#ad3735')
 block(0,3.12,6.33,16.2,.21,2.43,iron)
}else if(id==='donggang'){
 const blue='#accddf',white='#e6ebe4'
 function gable(x,z,w,d,h){
  block(x,0,z,w,h,d,blue)
  const shape=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(0,w*.24),new T.Vector2(w/2,0)])
  const roof=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),new T.MeshStandardMaterial({color:blue}))
  roof.position.set(x,h,z-d/2);s.add(roof)
  for(let k of [-1,1]){
   const panel=new T.Mesh(new T.BoxGeometry(w*.58,.19,d+.62),new T.MeshStandardMaterial({color:'#566e78'}))
   panel.position.set(x+k*w*.25,h+w*.12,z);panel.rotation.z=-k*Math.atan(.48);s.add(panel)
  }
 }
 gable(-4,-1,11,15,4.42);gable(6.7,-2.2,8.7,12,3.08)
 for(let i of [-1,0,1]){
  const x=-4+i*3.44,r=i?.96:1.59,y=i?2.33:2.39
  panes(x,i?.62:.05,6.61,r*1.87,y-(i?.62:.05),i?3:4,true)
  for(let k of [-1,1])block(x+k*r,0,6.86,.21,y,.5,white)
  const arch=new T.Mesh(new T.TorusGeometry(r,.142,9,42,Math.PI),new T.MeshStandardMaterial({color:white}))
  arch.position.set(x,y,6.98);s.add(arch)
  const fan=new T.Mesh(new T.CircleGeometry(r,40,0,Math.PI),new T.MeshStandardMaterial({color:glass}))
  fan.position.set(x,y,6.74);s.add(fan)
 }
 lettering('耶穌是主',-4,4.79,6.58,4.43,.89,'#b18166')
 for(let i of [4.66,8.7])panes(i,.9,3.88,2.18,1.29,4,true)
 block(0,.01,10,23,.08,8,'#afada4');tree(1.79,5.6,.9)
}else if(id==='miaoli'){
 block(0,0,-1,9.4,10.6,14,'#98918a')
 for(let y of [4.36,7.81])panes(0,y,6.06,8.2,1.76,7,true)
 panes(.1,.1,6.08,8.2,2.94,6)
 block(0,3.18,7.44,9.4,.32,3.32,'#a8aaa1')
 for(let x of [-4.38,4.38])block(x,0,8.68,.54,3.24,.58,stone)
 block(-3.89,3.5,9,.32,5.6,1.43,'#3b8788')
 for(let j=0;j<4;j++){
  block(-3.89,4.39+j*1.17,9,.36,1.09,1.3,'#f6f4cc')
  for(let side of [-1,1]){
   lettering('人世愛神'[j],-3.89+side*.19,4.94+j*1.17,9,1.21,1.05,'#bb2826')
   s.children.at(-1).rotation.y=side*Math.PI/2
  }
 }
}else
if(id==='luodong'){
 const brick='#ab6951',ledge='#6b5345',gray='#77726a'
 block(0,0,-1.7,24,13.1,12,brick)
 block(-7.3,0,5.1,6.4,10.67,2.2,brick)
 for(let j=0;j<3;j++){
  const y=.66+3.52*j
  for(let x of [-7.3,-1.8,2.9,7.5])panes(x,y,x===-7.3?6.25:4.38,2.2,1.84,3)
  if(j>0)for(let x of [-7.3,-1.8,2.9]){
   const z=x===-7.3?6.4:4.58
   for(let dy of [-.17,.66])drum(x,y+dy,z,1.68,.18,ledge)
   for(let i=-7;i<=7;i++)block(x+Math.sin(i*.21)*1.55,y,z+Math.cos(i*.21)*1.55,.1,.72,.1,gray)
  }
 }
 for(let i=-3;i<=3;i++)panes(i*2.9,11.25,4.39,2.08,1.12,3)
 for(let y of [10.35,13.08])block(0,y,-1.36,24.5,.26,13.2,ledge)
 for(let side of [-1,1]){
  let slope=new T.Mesh(new T.BoxGeometry(4.42,.36,3.25),new T.MeshStandardMaterial({color:gray}))
  slope.rotation.z=-side*.61;slope.position.set(-7.3+side*1.73,11.72,5.37);s.add(slope)
 }
 for(let x of [-11,-4,4,6,10]){
  block(x,0,10,.7,2.23,.7,gray);block(x,2.23,10,.9,.14,.9,ledge);block(x,2.37,10,.91,.36,.91,gray,pyr)
 }
 for(let x of [-7.5,8])block(x,0,10,x<0?6.45:3.7,1.12,.37,brick)
 tree(1.9,7.5,1.5)
 block(9,0,7,.42,9,.42,'#665040')
 for(let j=0;j<14;j++){
  let blade=new T.Mesh(new T.SphereGeometry(1,9,5),new T.MeshStandardMaterial({color:j%2?'#456346':'#395338'}))
  const r=j*Math.PI/7;blade.scale.set(.51,.22,2.42);blade.rotation.order='YXZ';blade.rotation.y=r;blade.rotation.x=.49
  blade.position.set(9+1.62*Math.sin(r),8.65,7+1.62*Math.cos(r));s.add(blade)
 }
}else
if(id==='fulin'){
 block(0,0,0,82,.12,65,'#89a264');
 block(0,.12,-12,39,7.8,20,cream);
 for(let k of [-1,1]){
 const roof=new T.Mesh(new T.BoxGeometry(42,.4,11.8),new T.MeshStandardMaterial({color:'#974d43'}));
 roof.rotation.x=k*.18;roof.position.set(0,8.7,-12+k*5.5);roof.castShadow=true;s.add(roof);
 for(let i=-4;i<=4;i++)block(i*4,.65,-12+k*10,3.4,5,.25,glass)
 }
 block(0,3.1,0,16,.45,4.4,stone);
 for(let i=-2;i<=2;i++)block(i*3.7,.1,1.7,.25,3,.25,cream);
 block(0,.13,14,5,.05,26,'#e3d2aa');
 for(let k of [-1,1])for(let i=0;i<13;i++){tree(k*(19+rand()*14),-26+i*4.2,1.3+rand());tree(k*(6+rand()*3),5+i*2,1)}
}else
 if(id==='shalu'){
 const rose='#b98979';
 block(0,0,-2,18,12,12,rose)
 for(let j=0;j<3;j++){
  block(0,j*3.9+1,4.1,17,2.24,.24,'#443b38')
  for(let x=-8;x<=8;x+=2)block(x,j*3.9,4.33,.46,3.92,.75,rose)
 }
 block(-4,0,6,5.6,18,5.3,rose)
 for(let y of [10,14,17])block(-.25,y,6,2.4,.78,5,rose)
 block(1,0,6,.65,17.78,5,rose)
 block(-4,11,8.74,4.32,6.58,.19,'#362a29')
 column('台中市召會',-3.1,14.23,8.86,1.25,6.1,cream);block(-6.93,11,6,.25,6.58,4.6,'#362a29');column('台中市召會',-7.11,14.3,6,1.25,6.1,cream,true)
 lettering('沙鹿會所',-5,14.23,8.86,1.14,5.76,cream,true)
 }else if(id==='wufeng')return (await import('./wufeng-audit.js?v=1')).wufeng(false,true)
if(id==='taiping'){
 block(0,0,-2,19,15.4,15,'#d3c4b3')
 for(let i=0;i<4;i++){
  block(0,i*3.8+.9,5.56,18,1.96,.12,glass)
  block(0,i*3.8+.41,6,19,.4,1.5,cream)
  for(let x=-9;x<10;x+=3)block(x,i*3.8,5.9,.42,3.8,.82,stone)
 }
 block(4.7,0,6.85,3.2,18.3,3.25,'#a6978e')
 block(4.7,10.3,8.54,1.76,7.43,.16,cream)
 for(let j=0;j<41;j++)block(4.7,8.3+j*.24,8.5,3.19,.032,.045,'#675f59')
 block(4.7,10.3,8.65,1.78,7.45,.13,'#776e65')
 column('台中市召會',4.7,14,8.74,1.48,7.2,'#fffaf2')
 block(-1,15.45,5.53,8,1.68,.35,cream);lettering('神愛世人',-1,16.34,5.73,7.52,1.42,'#a33932')
 tree(-8.1,9,1.12);tree(9,9,.92)
 }else if(id==='xinsheng'){
 // Front courtyard with a three-line ribbed sign, photographed April 2017.
 block(0,0,-4,23,11.7,16,'#cec6b9')
 block(0,.04,10,21,.14,12,'#ba937d')
 for(let x=-10;x<=10;x+=1)block(x,.18,10,.024,.019,12,'#926e59')
 for(let z=4;z<16;z+=.62)block(0,.18,z,21,.021,.021,'#936e56')
 block(0,0,4.16,17,3.6,.34,'#403834')
 for(let x of [-9,-3,3,9])block(x,0,5.6,.46,3.68,.54,'#b7a28b')
 block(0,3.5,5.57,24,.25,3.4,cream)
 for(let side of [-1,1]){
  block(side*8.36,3.8,4.17,2.37,7.78,.39,'#ac624f')
  for(let j=0;j<32;j++)block(side*8.36,3.88+.236*j,4.41,2.41,.04,.04,'#ebc9aa')
  for(let j=0;j<3;j++){block(side*10.44,4.05+j*2.56,4.12,1.43,1.94,.21,glass)
   for(let m=0;m<4;m++)block(side*10.44,4.36+j*2.56+m*.46,4.26,1.47,.066,.06,cream)}
  block(side*5.18,.14,15.4,1.27,3.53,1.24,stone)
  for(let j=0;j<9;j++)block(side*5.18,.2+j*.42,15.4,1.3,.042,1.28,trim)
  block(side*5.18,3.6,15.4,1.52,.14,1.45,trim)
  block(side*5.18,3.74,15.4,.78,.8,.78,cream,new T.SphereGeometry(.5,16,12))
  for(let m=0;m<18;m++)block(side*(5.89+m*.29),.15,15.4,.064,3.21-.031*m,.08,iron)
  for(let j=0;j<3;j++)block(side*8.51,.5+1.12*j,15.4,5.35,.09,.11,iron)
 }
 block(-5.18,2.61,16.05,.96,.68,.13,iron);lettering('60',-5.18,2.96,16.14,.68,.43,cream)
 block(0,3.78,4.67,14.87,8.46,.7,'#4c5967');block(0,4,5.06,14.4,8.01,.18,'#f5ede1')
 for(let i=-36;i<=36;i++)block(i*.196,4,5.19,.039,8,.08,'#958d85')
 for(let [word,y,w,h] of [['當信主耶穌',10.85,7.2,1.64],['你和你一家都必得救',8.71,13.83,1.66],['高雄市召會',5.89,11,2.1]])lettering(word,0,y,5.31,w,h,'#ae2835')
 block(0,12.36,-2,24,.23,19,'#5c5955')
 }else if(id==='shengang')return (await import('./shengang-audit.js?v=1')).shengang()
 if(id==='qingquangang')return (await import('./qingquangang-audit.js?v=1')).qingquangang()
 if(id==='daya'){
 block(0,0,-1,13,15.63,14,'#c7b29d')
 for(let j=0;j<3;j++){
  let y=4.43+j*3.68
  block(.52,y,6.12,10.86,2.77,.3,glass)
  for(let x of [-4.57,1.63,5.68])block(x,y-.15,6.91,.57,3.76,1.88,cream)
  block(-1.37,y,7.53,5.87,1.56,.46,'#b7b5ac')
  for(let x of [2.63,3.7,4.81])block(x,y,6.37,.11,2.77,.1,stone)
 }
 block(-5.31,0,6.68,2.97,16.84,2.66,'#baa590')
 for(let i=0;i<4;i++)block(-4.73,1+i*3.91,8.05,.81,3.01,.12,dark)
 block(0,0,6.24,11.9,3.37,.54,'#494643')
 block(0,3.02,6.88,14,1.41,2.41,cream)
 lettering('當信主耶穌，你和你一家都必得救',0,3.72,8.14,13.44,1.14,'#a03532')
 block(2.78,4,8,1.88,10.5,2.32,cream)
 column('大雅召會',2.78,9.4,9.21,1.49,7.53,'#a33133')
 lettering('聚會所',2.78,4.63,9.21,1.79,.73,'#a33133')
 block(4,15.98,5.2,6.6,.18,7.4,'#545254')
 }else if(id==='jinping')return (await import('./jinping-audit.js?v=1')).jinping()
if(id==='shuangshi'){
 const sand='#c7ad98'
 // Splayed corner, two wings with recessed windows, projecting fascia.
 block(0,0,-2,15,15,11,sand)
 block(0,0,4,6,15,3,sand)
 for(let side of [-1,1]){
  const angle=side*.49
  function bay(x,y,z,w,h,d,color){block(side*(3+x*.882+z*.47),y,5.5-x*.47+z*.882,w,h,d,color,cube,angle)}
  bay(2.55,0,-.56,5.44,14.86,1.08,sand)
  for(let i=0;i<4;i++){
   bay(2.55,.64+3.71*i,.04,4.57,2.35,.18,'#524638')
   for(let x of [.35,1.38,2.55,3.66,4.78])bay(x,.4+3.71*i,.2,.093,2.67,.11,stone)
   bay(2.55,3.71*i,.26,5.26,.77,.54,stone)
  }
  bay(2.55,3.18,.48,5.38,1.37,1.38,cream)
  for(let x of [.05,5.04])bay(x,0,.31,.38,14.96,.69,sand)
 }
 for(let i=0;i<4;i++){
  block(0,.58+i*3.64,5.62,4.68,2.35,.16,'#715745')
  for(let j of [-2,-1,0,1,2])block(j, .58+i*3.64,5.73,.064,2.35,.12,cream)
 }
 for(let x of [-.73,.73])block(x,4.52,5.86,.21,9.2,.3,'#785341')
 block(0,3.18,6,6.7,1.37,1.38,cream)
 lettering('台中市召會',0,3.87,6.73,5.85,1.14,'#a3272b')
 lettering('神愛世人',0,14.4,5.88,4.55,1.03,'#a3272b')
 block(-7.2,4.44,4.06,1.2,6.67,1,cream);column('台中市召會',-7.2,7.81,4.61,1,5.83,'#ba392f')
 }else if(['fengjia','meide','qingshui'].includes(id)){
 const key=id==='fengjia',red=id==='meide',w=key?10:red?8.1:6.3,h=key?16:red?15:10.8
 block(0,0,-1,w,h,14,key?'#b77c59':red?'#92716c':'#c1b698')
 for(let y=5;y<h-1;y+=3.4){
  block(0,y,6.06,w-1.04,1.74,.16,glass)
  for(let x=-2;x<=2;x++)block(x*w*.17,y,6.19,.09,1.75,.11,cream)
  block(0,y-.42,6.23,w,.29,.6,stone)
 }
 block(0,0,6.2,w-.41,3.33,.43,key?'#846653':'#273635')
 for(let x of [-1,1])block(x*(w/2-.13),0,6.94,.38,3.81,2,key?'#816253':stone)
 for(let x=-2;x<=2;x++)block(x*.84,.13,6.5,.81,2.62,.14,key?'#98847a':'#506666')
 if(key){
  block(0,3.42,7.38,w,.27,3.22,'#d2c6ad')
  block(0,3.72,8.76,9.9,1.45,.32,cream)
  for(let j of [-1,1])block(j*4.21,3.72,8.96,1.43,1.45,.12,'#aa4140')
  lettering('神愛世人',0,4.48,8.97,6,1.32,'#ab3332')
  block(-.7,0,6.68,5.4,3.2,.17,'#784c42')
  for(let i=1;i<19;i++)block(-.7,i*.17,6.78,5.38,.012,.02,'#a57665')
  block(3.22,0,6.74,1.95,2.96,.18,dark)
  block(2.04,0,8.8,.56,3.26,.55,'#877568')
 }else if(red){
  block(0,.05,6.66,5.72,2.94,.14,'#8eb8b9')
  for(let i=-2;i<=2;i++)block(i*1.25,.05,6.8,.06,3,.13,iron)
  for(let i of [-1,1]){
   block(i*3.41,.05,7.96,.72,3.13,.22,'#795341')
   block(i*3.41,2.22,8.14,.39,.57,.21,'#ffdc89')
  }
  block(0,3.2,6.73,w,1.8,.62,cream);lettering('神愛世人',0,4.11,7.08,w-3.2,1.42,'#ba3f36')
  for(let side of [-1,1]){
   block(side*3.37,3.22,7.08,1.27,1.74,.08,'#b83732')
   block(side*3.59,2.68,7,.47,.31,.52,'#fbba50')
  }
 }else{
  for(let j=-15;j<=15;j++)block(j*.2,3.42,7.13,.04,.06,2.5,iron)
  for(let j=0;j<28;j++)block(2.18,j*.11,6.77,1.76,.1,.12,'#868582')
  block(0,3.3,7.14,w,.15,2.54,'#777e87')
  for(let side of [-1,1])block(side*2.65,2.1,7.7,.61,.82,.61,'#b92f29',leaf)
  for(let j=-2;j<=2;j++)block(j*.85,0,6.62,.08,2.9,.07,cream)
 }
 }else
 if(id==='jungong'){
 const tile='#b6b6b6',brick='#948574',frame='#39373b',slate='#373c43',rail='#26282e'
 // Street level, five recessed residential-style balcony bays, raised sign tower.
 block(0,0,-1,13,22.6,18,brick)
 block(0,0,8.49,13,4.15,1.25,slate)
 block(-4.87,0,9.12,2.1,2.94,.23,rail)
 block(1.94,.18,9.15,7.34,3.36,.28,rail)
 for(let i=0;i<6;i++){
  block(-1.02+1.18*i,.36,9.32,1.09,2.66,.095,i%2?'#414d51':'#334045')
  block(-1.02+1.18*i,2.61,9.38,1.16,.068,.06,iron)
 }
 block(2.07,3.64,9.97,8.94,.27,1.82,rail)
 block(1.92,0,9.88,7.8,.18,1.52,'#959290')
 for(let x of [-6.22,-3.47,-1.81,6.06])block(x,0,9.28,.46,4.36,.69,slate)
 lettering('431',-3.4,2.16,9.65,.66,.32,cream)
 column('台中市召會',-2.46,2.04,9.21,.27,1.5,cream)
 column('軍功會所',-2.06,1.8,9.22,.28,1.2,cream)
 const fan=new T.CylinderGeometry(.5,.5,1,24).rotateX(Math.PI/2)
 for(let x of [-3.3,-1.19,6.08])block(x,4.1,8.82,.57,19.16,1.86,tile)
 for(let j=0;j<5;j++){
  const y=4.15+3.61*j
  for(let x of [-4.29,-2.24,.73,4.2]){
   const width=x<0?1.33:2.72
   block(x,y+.38,8.05,width,2.58,.17,frame)
   for(let i of [-1,1])block(x+i*width*.235,y+.44,8.15,width*.44,2.42,.07,'#29343e')
   block(x,y+2.32,8.21,width,.07,.08,dark)
  }
  block(2.41,y,8.82,6.79,.68,1.86,tile)
  for(let x of [-4.31,-2.21])block(x,y,8.23,1.59,.67,.52,tile)
  for(let dy of [.72,1.53])block(2.41,y+dy,9.63,6.79,.065,.08,rail)
  for(let m=0;m<=10;m++)block(-.96+m*.674,y+.72,9.63,.04,.8,.045,rail)
  if(j<4){
   block(2.42,y+1.75,8.37,.91,.77,.63,stone)
   block(2.42,y+1.84,8.72,.59,.59,.09,'#585453',fan)
   for(let i=0;i<9;i++)block(2.42,y+1.9+.059*i,8.78,.57,.016,.022,'#a19a8a')
  }
  for(let side of [-1,1])for(let z=-7;z<7;z+=4)block(side*6.5,y+1.1,z,.15,1.7,1.7,glass)
 }
 block(0,22.2,0,13.2,.54,19.6,tile)
 block(-5.67,4.13,8.89,1.88,20.85,2.06,'#c5c5c3')
 block(-4.96,15.88,9.98,2.32,8.62,.26,slate)
 for(let i=0;i<14;i++)block(-6.03+i*.165,15.88,10.14,.062,8.62,.12,'#676a71')
 column('台中市召會',-4.96,21.94,10.25,1.34,5.05,'#ffffff')
 column('軍功會所',-4.96,17.8,10.25,1.08,3.33,'#ffffff')
 block(2.38,22.21,9.45,7.66,1.42,.65,slate)
 for(let i=0;i<9;i++)block(2.38,22.3+i*.15,9.84,7.64,.045,.09,'#6c7079')
 lettering('神愛世人',2.38,22.96,9.94,6.94,1.34,'#ffffff')
 }else if(['dajia','sanguang'].includes(id)){
 const green=id==='sanguang',metal=green?'#577461':'#594742',w=green?7.8:6.6;
 const blade=green?-3.65:3.08
 block(blade,3.44,9.31,.22,1.43,2.57,'#b32a3e')
 block(blade,3.52,9.32,.26,1.27,2.35,cream)
 lettering('神愛世人',blade-.145,4.15,9.32,2.29,.76,'#a72f42')
 s.children.at(-1).rotation.y=-Math.PI/2
 for(let j of [5.2,8.75])for(let i=0;i<6;i++)block(0,j+i*.4,8.36,w-.76,.042,.06,metal)
 block(0,0,-1,w,12.2,18,green?'#c38f78':'#9c8775')
 for(let j=0;j<2;j++){
  block(0,5.17+j*3.55,8.1,w-.76,2.14,.18,glass)
  for(let i=-8;i<=8;i++)block(i*(w-.85)/16,5+j*3.55,8.3,.045,2.55,.05,stone)
  block(0,4.79+j*3.55,8.27,w,.18,.62,metal)
 }
 block(0,0,8.2,w-.5,3.36,.29,green?dark:'#253d74')
 if(green){for(let i=-3;i<=3;i++)block(i,0,8.4,.072,3.35,.12,iron);block(2.71,0,8.46,1.55,3.36,.15,metal)}
 for(let i=0;i<33;i++)block(green?2.71:0,i*.097,8.55,green?1.55:w-.56,.025,.06,green?'#37483e':'#172e58')
 block(0,3.17,8.7,w,.24,1.5,metal);block(0,3.45,8.85,w-.16,1.35,.25,cream)
 for(let side of [-1,1])block(side*(w/2-.68),3.45,9,1.17,1.35,.18,'#b7334b')
 lettering('神愛世人',0,4.1,9.03,w-3,1.22,'#b02542')
 }else if(id==='renai'){
 const gray='#aaa9a3',steel='#6e7b80',pane='#85a4a4'
 block(-2,0,-2,16.7,16.3,14,gray)
 for(let i=0;i<84;i++)block(-10.26+i*.198,0,5.02,.013,16.25,.028,'#97958f')
 for(let j=0;j<4;j++){
  let y=.68+j*3.74
  for(let x of [-8.2,-5.9,-3.5,.4,3.21]){
   const w=x<0?1.37:2.75
   block(x,y,5.08,w,2.06,.16,cream)
   block(x,y+.11,5.18,w-.17,1.86,.11,pane)
   for(let i=-1;i<=1;i++)block(x+i*w*.25,y+.09,5.25,.051,1.9,.08,cream)
   block(x,y+1.42,5.27,w,.065,.09,cream)
  }
 }
 block(7.37,0,1.2,4.6,18.53,10.3,'#d5d3c5')
 for(let i=0;i<6;i++){
  block(5.94,i*2.89+.41,6.42,1.58,2.21,.14,'#476771')
  block(5.94,i*2.89+.4,6.51,.079,2.25,.09,cream)
 }
 block(0,15.2,5.15,10.2,1.29,.23,iron)
 for(let i=0;i<12;i++)block(i*.9-5,15.22,5.37,.075,1.29,.08,steel)
 block(-2,16.5,4.35,17.17,.18,3,steel)
 block(-2,3.04,6.63,16.88,.16,3.54,'#59787b')
 for(let i=-10;i<6;i++)block(i,2.92,6.61,.053,.135,3.56,steel)
 column('新竹市召會',8.37,13.5,6.48,.94,6.5,'#313335')
 block(-8.3,0,11,1.92,3.3,1.88,iron)
 for(let i=0;i<13;i++)block(-8.3,.11+i*.24,11,2,.12,1.98,'#434a50')
 block(-8.3,3.3,11,1.91,6.25,1.88,'#edece7')
 block(-8.3,3.3,11,1.93,.92,1.92,'#8c3832')
 for(let k of [false,true]){
  column(k?'新竹市召會':'神愛世人',k?-9.29:-8.3,6.88,k?11:11.99,1.23,4.91,'#813324',k)
  lettering('仁愛會所',k?-9.3:-8.3,3.76,k?11:12.01,1.79,.53,cream)
  if(k)s.children.at(-1).rotation.y=-Math.PI/2
 }
 block(0,0,8.5,21,.1,8,'#b4ada2')
 }else if(id==='yuzhong'){
 const chalk='#e8e5dc',jade='#a3cabc'
 for(let x of [-5.5,5.5]){
  block(x,0,0,11,4.04,19,chalk)
  const gable=new T.Shape()
  gable.moveTo(-5.5,4);gable.lineTo(0,6.21);gable.lineTo(5.5,4);gable.closePath()
  const wall=new T.Mesh(new T.ExtrudeGeometry(gable,{depth:19,bevelEnabled:false}),new T.MeshStandardMaterial({color:chalk}))
  wall.position.set(x,0,-9.5);s.add(wall)
  for(let k of [-1,1]){
   const roof=new T.Mesh(cube,new T.MeshStandardMaterial({color:'#4a5158'}))
   roof.position.set(x+k*2.83,5.22,0);roof.rotation.z=-k*.379;roof.scale.set(6.2,.19,20.1);roof.castShadow=true;s.add(roof)
   block(x+k*3.08,.61,9.57,2.56,2.45,.14,jade)
   block(x+k*3.08,2.31,9.7,2.56,.085,.12,cream)
   block(x+k*3.08,.62,9.7,.09,2.42,.12,cream)
  }
  block(x,0,9.58,2.3,2.96,.21,'#424647')
  block(x,3,10.02,3.55,.16,1.42,'#858583')
  lettering(x<0?'耶穌是主':'神愛世人',x,4.08,9.62,4.85,1.08,'#ba382e')
 }
 for(let x of [-11,-7,-4,1,10.8])block(x,0,14,.48,1.85,.48,'#a3998d')
 for(let x of [-9,3.5])block(x,0,14,x<0?4:14,.58,.31,stone)
 for(let i=0;i<69;i++)block(-3.4+i*.206,.55,14,.04,.9,.05,'#586952')
 block(2.57,.39,14.24,4.91,1.06,.15,'#323c34')
 lettering('台南市召會',2.57,.94,14.34,4.41,.74,'#ceaf63')
 tree(-9.63,12,2.44)
 }else if(id==='hualien'){
 block(0,0,-4,17,8.7,13,'#c3b4a4')
 for(let x=-7;x<8;x+=3)block(x,5,2.58,2.1,2.33,.2,glass)
 block(-2,0,5.7,13,3.45,6.7,'#c2beb4')
 block(-2,3.45,5.7,13.4,.22,7.1,'#847968')
 for(let x of [-6.8,-3.7,-.6])block(x,1.21,9.06,2.12,1.43,.16,glass)
 block(2.72,0,9.09,2.16,2.65,.2,'#7a9587')
 for(let i=-7;i<=0;i++)block(i,.34,10,.79,1.42,.95,'#547143',leaf)
 block(5.5,0,9.1,2,3.47,.42,'#944543')
 for(let side of [-1,1])block(side*3,4,4.81,5.93,.14,5.79,side<0?'#82b795':'#86bdb4')
 for(let x=-6;x<=6;x+=2)block(x,3.91,4.88,.088,.12,6.04,'#515c5b')
 for(let x of [-6,0,6])block(x,3.53,7.58,.12,1.11,.12,'#716a64')
 for(let i=0;i<=6;i++)block(0,3.56+i*.077,7.59,12,.031,.041,'#a1a39c')
 block(5.55,3.5,9.14,2.29,1.21,.45,'#60402b')
 for(let j=0;j<6;j++)block(5.5,.25+j*.55,9.38,1.99,.087,.08,'#b77e46')
 tree(8,9,2.2)
 }else
 if(['wufeng','jifeng'].includes(id)){
 function sign(str,x,y,z,w,h,vertical=false){
 const cv=document.createElement('canvas');cv.width=vertical?160:1200;cv.height=vertical?920:210;
 const q=cv.getContext('2d');q.fillStyle=str==='吉峰會所'?'#a32136':'#fff8ed';q.fillRect(0,0,cv.width,cv.height);q.fillStyle=str==='吉峰會所'?'white':'#a32136';q.font='bold 128px serif';q.textAlign='center';q.textBaseline='middle';
 if(vertical)Array.from(str).forEach((ch,i)=>q.fillText(ch,80,920*(i+.5)/str.length));else q.fillText(str,600,110);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z);s.add(mesh)
 }
 if(id==='wufeng'){
 const tan='#bc957b',ledge='#997362',band='#d4b493',gold='#795123'
 // The street corner faces +Z. The two street wings run away at right angles.
 const post=new T.CylinderGeometry(.5,.5,1,24)
 const edge=[]
 for(let i=0;i<=32;i++){
  let a=(i-16)*Math.PI/64
  edge.push([Math.sin(a)*7,Math.cos(a)*7])
 }
 edge.push([12,-2.1],[0,-14.1],[-12,-2.1])
 const g=new T.ExtrudeGeometry(new T.Shape(edge.map(([x,z])=>new T.Vector2(x,-z))),{depth:18.1,bevelEnabled:false})
 g.rotateX(-Math.PI/2)
 const corner=new T.Mesh(g,new T.MeshStandardMaterial({color:tan}));corner.castShadow=corner.receiveShadow=true;s.add(corner)
 for(let i=-16;i<=16;i++){
  const a=i*Math.PI/64
  const sec=(y,r,h,d,col)=>block(Math.sin(a)*r,y,Math.cos(a)*r,.38,h,d,col,cube,a)
  sec(0,7.03,3.4,.15,iron)
  for(let j=0;j<4;j++){
   const y=4.52+j*3.34
   if(Math.abs(i)<10||j===3){
    sec(y+.61,7.04,2.08,.19,j===3?'#464854':'#807c75')
    if(i%4===0)sec(y+.64,7.15,2,.08,cream)
   }
   sec(y,7.09,.24,.48,ledge)
   sec(y+.19,7.12,.53,.43,band)
   if(j===3)sec(y+.38,7.24,.76,.52,tan)
  }
  for(let j=0;j<19;j++)sec(.18+j*.16,7.15,.026,.04,'#978a7c')
  sec(17.47,7.13,.64,.61,band)
  for(let j=0;j<3;j++)sec(18.1+j*.2,7.17,.036,.08,iron)
  if(i%4===0)sec(18.1,7.17,.48,.08,iron)
 }
 for(let side of [-1,1]){
  const a=side*Math.PI/4
  const wing=(u,y,z,w,h,d,col)=>block(side*(4.95+(u+z)*.7071),y,4.95+(z-u)*.7071,w,h,d,col,cube,a)
  for(let j=0;j<4;j++){
   let y=4.52+j*3.34
   for(let m=0;m<3;m++){
    let u=1.68+m*3.26
    wing(u,y+.61,.07,2.47,1.94,.15,glass)
    for(let n=-6;n<=6;n++)wing(u+n*.196,y+.59,.26,.036,1.97,.05,cream)
    for(let n=0;n<=6;n++)wing(u,y+.6+.325*n,.28,2.48,.04,.05,cream)
   }
   wing(5,y,.08,10,.24,.52,ledge)
   wing(5,y+2.76,.08,10,.19,.52,band)
  }
  for(let n=0;n<=3;n++)wing(n*3.24,0,.09,.51,4.5,.64,band)
  wing(5,17.6,.11,10,.43,.49,ledge)
  block(side*3.25,0,6.68,.82,3.41,.82,band,post)
  block(side*3.25,14.91,6.44,.62,2.62,.62,band,post)
  for(let j=0;j<4;j++){
   const aa=side*.606
   lettering((side<0?'耶穌是主':'神愛世人')[j],7.34*Math.sin(aa),12.24-2.09*j,7.34*Math.cos(aa),.91,1.06,gold)
   s.children.at(-1).rotation.y=aa
  }
 }
 for(let i=-16;i<=16;i++){
  const a=i*.044
  block(7.37*Math.sin(a),3.26,7.37*Math.cos(a),.35,1.71,.19,Math.abs(i)>12?'#99283b':'#ecd1ad',cube,a)
  block(i*.18,0,6.58,.028,3.28,.045,'#747472')
 }
 function arcText(str,base,step,y,h){
  Array.from(str).forEach((ch,i)=>{
   const a=base+i*step
   lettering(ch,7.52*Math.sin(a),y,7.52*Math.cos(a),7*step,h,'#982d30')
   s.children.at(-1).rotation.y=a
  })
 }
 arcText('台中市召會',-.41,.205,4.36,1.09)
 arcText('THE CHURCH IN TAICHUNG',-.46,.029,3.61,.33)
 arcText('霧峰會所',.234,.064,3.61,.39)
 for(let i=0;i<32;i++)block(0,i*.101,6.61,5.9,.024,.046,'#928b83')
 for(let k of [-1,1])block(k*3.2,0,7.54,.62,.65,.62,'#417577',post)
 }else if(id==='jifeng'){
 block(0,0,-2,8.6,10,15,'#cfcac1');
 for(let i=0;i<3;i++){
 block(0,i*3.35+.35,5.54,7.8,2.6,.16,glass);
 for(let j=-12;j<=12;j++)block(j*.32,i*3.35+.3,5.71,.045,2.7,.08,cream);
 block(0,i*3.35+3,5.68,8.7,.4,.52,'#b26e54')
 }
 block(0,3.12,7.8,8.8,.14,4.8,'#257f76');
 for(let k of [-4.3,-1.2,4.3])block(k,0,10.1,.14,3.2,.14,dark);
 for(let k=0;k<9;k++)block(k-4,3.03,7.8,.08,.11,4.8,iron)
 block(-2.8,0,10,3.35,1.05,.25,cream);block(3,0,10,2.5,1.05,.25,cream);
 block(-1.9,1,10,.88,2.1,.25,'#a62136');sign('台中市召會',-2.09,2.04,10.14,.43,2.05,true);
 sign('吉峰會所',-1.66,2.04,10.14,.43,2.05,true);
 block(0,3.21,10.13,8.8,.87,.18,cream);lettering('台中市召會吉峰會所',0,3.65,10.25,7.4,.71,'#b42b39')
 tree(2.9,9,1)
 }
 }else
 if(id==='shizheng'){
 // 劍橋企業，臨路窄面朝 +Z。12 層，11 樓以金線標示。
 const tile='#b9afa5',blue='#386789',frame='#243849'
 const profile=[[-4,14],[4,14],[11,6],[11,-14],[-11,-14],[-11,6]]
 block(0,0,-3,17,4.5,20,frame)
 for(let i=0;i<6;i++){
  const [x,z]=profile[i],[u,v]=profile[(i+1)%6],w=Math.hypot(u-x,v-z),a=Math.atan2(z-v,u-x)
  function face(offset,y,out,width,h,depth,tint){
   block((x+u)/2+offset*Math.cos(a)+out*Math.sin(a),y,(z+v)/2-offset*Math.sin(a)+out*Math.cos(a),width,h,depth,tint,cube,a)
  }
  face(0,4.4,-.22,w,38.5,.45,tile)
  face(-w/2+.35,0,0,.74,43,.68,tile)
  face(0,3.2,.1,w,1.16,.38,blue)
  for(let j=0;j<11;j++){
   const y=4.4+j*3.5
   face(0,y,.08,w-.3,i?2.1:3.38,.18,j>7?'#507da1':blue)
   for(let m=1;m<Math.round(w/1.95);m++)face(w*(m/Math.round(w/1.95)-.5),y,.22,.065,i?2.1:3.38,.09,frame)
   face(0,y,.2,w,j===9?.2:.08,.14,j===9?'#ffce68':frame)
  }
  if(!i){face(0,3.2,.55,1.05,45,.9,tile);face(0,0,-1.8,6.8,3.2,.2,frame)}
 }
 const roof=new T.Shape(profile.map(([x,z])=>new T.Vector2(x,-z)))
 const lid=new T.Mesh(new T.ShapeGeometry(roof),new T.MeshStandardMaterial({color:'#817f7a',side:T.DoubleSide}))
 lid.rotation.x=-Math.PI/2;lid.position.y=42.91;s.add(lid)
 }else
 if(atlas[id]){
 const {w,d,n,foot,kind,address}=atlas[id],wall=['#e5dac8','#c39a7c','#d4d7d5','#ccb9a5'][kind];
 const floor=+(address.match(/(\d+)樓/)?.[1]||0),height=Math.max((floor||1)*3.3,foot?.h>6?foot.h:n*3.45);
 const rings=foot?.rings||[[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2],[-w/2,-d/2]]];
 const pts=r=>r.map(([x,y])=>new T.Vector2(x,y));
 const shape=new T.Shape(pts(rings[0]));for(const hole of rings.slice(1))shape.holes.push(new T.Path(pts(hole)));
 function prism(h,y,color){
 const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color}));mesh.position.y=y;mesh.receiveShadow=mesh.castShadow=true;s.add(mesh)
 }
 prism(height,0,wall);prism(.32,height,'#8a9a98');
 const levels=({xingjin:7,yuying:16})[id]||Math.max(1,Math.round(height/3.45)),step=height/levels;
 for(let i=1;i<rings[0].length;i++){
 const [x1,y1]=rings[0][i-1],[x2,y2]=rings[0][i],dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);
 if(len<1.9)continue;
 const a=Math.atan2(dy,dx),bays=Math.max(1,Math.round(len/[3.3,3.8,2.8,4.1][kind])),unit=len/bays;
 for(let j=0;j<levels;j++){
 const y=j*step;
 block(x1+dx/2,y+step-.24,-y1-dy/2,len,.23,.47,j+1===floor?'#ecb45c':cream,cube,a);
 for(let col=0;col<bays;col++){
 const f=(col+.5)/bays,x=x1+dx*f,z=-y1-dy*f;
 block(x,y+.7,z,unit*.74,step*.59,.16,rand()<.09?'#dbbc88':glass,cube,a);
 block(x,y+.7,z,.09,step*.59,.21,cream,cube,a);
 if(j+1===floor)block(x,y+.7,z,unit*.74,step*.59,.19,'#b48848',cube,a)
 if(kind===1||kind===3)block(x,y+.65,z,unit*.83,.12,.56,trim,cube,a)
 }
 }
 block(x1+dx/2,height+.3,-y1-dy/2,len,.55,.26,cream,cube,a)
 }
 if(id==='zhongxing'||id==='dadu'){
 const z=id==='zhongxing',a=z?.51:.255,ox=z?9.4:5.2,oz=z?10.03:10.18
 function front(x,y,t,w,h,d,color){block(ox+Math.cos(a)*x+Math.sin(a)*t,y,oz-Math.sin(a)*x+Math.cos(a)*t,w,h,d,color,cube,a)}
 front(0,0,.24,10,3.43,.56,z?'#43474a':'#45463e')
 for(let i=-4;i<=4;i++)front(i,0,.58,.94,2.68,.14,z?'#546269':'#635f42')
 for(let i of [-5,5])front(i,0,1,.61,3.65,1.8,stone)
 if(z){
  for(const [j,color] of ['#32775f',cream,'#ce4437',cream,'#ea8132'].entries())front(0,2.74+j*.148,1.1,10.55,.15,2.25,color)
  front(-4.1,3.6,1.22,1.28,4.86,.48,cream)
  for(let i=0;i<5;i++){
   lettering('台中市召會'[i],ox-4.1*Math.cos(a)+1.5*Math.sin(a),7.95-i*.91,oz+4.1*Math.sin(a)+1.5*Math.cos(a),1.04,.94,'#c02734')
   s.children.at(-1).rotation.y=a
  }
  front(1.47,4.02,.74,4.9,3,.28,'#874859')
  front(0,3.51,.7,10.6,.22,1.72,cream)
 }else{
  front(-.8,0,.7,7.45,2.94,.1,'#456657')
  front(-.85,3,1,8.44,1.45,.39,cream)
  lettering('神愛世人',ox-.85*Math.cos(a)+1.23*Math.sin(a),3.72,oz+.85*Math.sin(a)+1.23*Math.cos(a),6.3,1.35,'#bc3e38')
  s.children.at(-1).rotation.y=a
  for(let i=-3;i<=2;i+=2)block(ox+i*Math.cos(a)+.85*Math.sin(a),1.65,oz-i*Math.sin(a)+.85*Math.cos(a),.57,.57,.06,i===-1?'#da9c25':'#bd4852',leaf,a)
  for(let j=-4;j<=4;j++)front(j,0,.79,.072,2.97,.1,iron)
  for(let i=0;i<14;i++)front(3.6+i*.1,0,.92,.045,2.96,.17,iron)
 }
 }
 if(id==='yuying'){
 // 社區入口依照片示意。沿模型南側配置，尚無通往九樓的動線證據。
 const a=-.342
 function entry(x,y,t,w,h,d,color){
  block(6.66+Math.cos(a)*x+Math.sin(a)*t,y,8.92-Math.sin(a)*x+Math.cos(a)*t,w,h,d,color,cube,a)
 }
 entry(0,0,.45,16,7,.45,'#465a61')
 for(let i=-7;i<=7;i++)entry(i,0,.8,.075,5.8,.11,iron)
 for(let i=1;i<5;i++)entry(0,i*1.06,.8,14,.07,.12,iron)
 for(let x of [-7,0,7])entry(x,0,1,x?2:.85,7,1.9,'#c8bfae')
 for(let j=-24;j<=24;j++){
  const y=5.64-.86*(j/24)**2
  entry(j*.25,y,1,.26,7-y,1.9,'#d8d3c9')
 }
 lettering('城園花甲大',6.66+2*Math.sin(a),6.32,8.92+2*Math.cos(a),9,.83,'#635a50')
 s.children.at(-1).rotation.y=a
 }
 if(!foot){
 const door=Math.min(w*.66,8);
 const ground=d/2;
 if(id==='keyuan'){
  block(0,0,ground+.58,w,5.6,1.22,'#6f8587')
  for(let side of [-1,1]){
   block(side*5.78,.1,ground+1.28,9.5,4.13,.36,side===1?'#214346':'#383738')
   block(side*5.78,.1,ground+4.8,9.56,.12,7.2,side===1?'#b8b9b4':'#777272')
   block(side*5.78,4.3,ground+1.56,9.9,.31,1.55,stone)
  }
  block(-6,.24,ground+5,.14,.025,6,'#ddbb57')
  block(5.7,4.7,ground+1.27,11.8,.84,.16,'#425860')
  lettering('台中市召會科園會所',5.7,5.19,ground+1.39,9.4,.8,'#ffffff')
  lettering('The Church in Taichung Ke Yuan Meeting Hall',5.7,4.58,ground+1.39,9.3,.31,cream)
  lettering('出車口',-6,2.79,ground+1.58,5.71,1.48,cream)
  for(let i of [1.2,10.3])block(i,.21,ground+2.95,.86,.65,.86,'#648455',leaf)
 }

 if(['fengyuan','shalu','yonghe','renai'].includes(id)){
  for(let j=1;j<levels;j++){
   block(w*.23,j*step,d/2+.74,w*.4,.21,1.55,cream);
   block(w*.23,j*step+.92,d/2+1.47,w*.4,.11,.12,dark);
   for(let z=0;z<9;z++)block(w*(.04+z*.047),j*step+.15,d/2+1.47,.06,.8,.06,dark)
  }
 }
 if(['jungong','yuzhong','xinsheng'].includes(id)){
  for(let i=-4;i<=4;i++)block(i*w*.114,0,d/2+.4,.38,height,.59,cream)
  block(0,height+.43,0,w+.75,.27,d+.75,'#626f79');
  for(let k of [-1,1])tree(k*w*.39,d/2+3.6,1.35)
 }
 if(id==='hualien'||id==='changan-east'){
  for(let k of [-1,1])tree(k*w*.38,d/2+3,1.1)
  block(0,height+.45,0,w+1,.38,d+1,trim)
 }
 if(id!=='keyuan'){block(0,0,d/2+.16,door,3,.36,dark);
 for(let j=-2;j<=2;j++)block(j*door/5,0,d/2+.38,.09,3,.1,stone)
 block(0,3,d/2+.85,door+1,.35,2,trim);
 for(let k of [-1,1])block(k*(door/2+.3),0,d/2+1.5,.28,3,.28,stone);
 }block(-w*.24,height+.32,-d*.2,w*.32,2.45,d*.32,wall);
 block(-w*.24,height+2.77,-d*.2,w*.32+.4,.21,d*.32+.4,cream);
 for(let j=0;j<3;j++)block(w*.2,height+.32,-d*.25+j*2,1.6,1.55,1.55,'#a5b3b4')
 }
}
else if(id==="nantou"){
block(0,.3,0,45,34,84,stone);
for(let i=0;i<9;i++){
 const y=1+i*3.7;
 for(let sign of [-1,1]){
  block(22.55*sign,y,0,.25,2.7,83,glass);
  block(22.8*sign,y+2.7,0,1.3,.38,84,cream);
  for(let j=-40;j<=40;j+=4){
   block(22.9*sign,y,j,.85,3.7,.52,stone);
   block(22.7*sign,y,j+1.8,.2,2.7,.11,trim);
   if(rand()<.17)block(22.72*sign,y+.28,j+.9,.1,2,.95,'#dbbc88')
  }
  block(0,y,42.1*sign,43,2.7,.25,glass);block(0,y+2.7,42.5*sign,45,.38,1.25,cream);
  for(let j=-20;j<=20;j+=4)block(j,y,42.45*sign,.6,3.7,.84,stone)
 }
}
for(let x of [-18,18]){
 for(let z of [-32,21]){
  block(x,0,z,10,36,17,cream);block(x,36,z,11,.5,18,trim);block(x,36.5,z,11.5,3,18.5,copper,pyr);
  for(let i=0;i<9;i++){
   for(let j=-1;j<=1;j++)block(x+Math.sign(x)*5.03,1+i*3.8,z+4*j,.2,2.3,2.55,glass);
   for(let j of [-2,2])block(x+j,1+i*3.8,z+Math.sign(z)*8.55,2.4,2.3,.2,glass)
  }
 }
 block(x,34,-4,8,1,36,trim);block(x,35,-4,8,1,36,copper)
}
for(let [z,len] of [[-9,40],[23,22]]){
 block(0,34.3,z,19,1,len,'#407987');
 for(let i=-9;i<=9;i+=1.5)block(i,35.32,z,.12,.12,len,'#aacecc');
 for(let i=-len/2;i<=len/2;i+=2)block(0,35.32,z+i,19,.12,.12,'#aacecc')
}
for(let x of [-11,11])for(let z=-32;z<=34;z+=6)block(x,34.4,z,1.8,1.1,2.6,cream);
for(let z of [-40,40])block(0,34,z,31,1.5,2,cream);
block(0,.3,43,25,6,2,glass);block(0,5.8,46,29,.7,10,trim);block(0,6.5,46,29,.28,10,cream);
for(let x=-12;x<=12;x+=4){block(x,.3,49,.65,5.5,.65,cream);block(x,.3,44.1,.16,5.5,.18,stone)}
for(let i=0;i<5;i++)block(0,.27+i*.13,52-i,25,.14,1,cream);
}else{
if(fx){
 const letteringMaps=await Promise.all(['kai0.png','kai1.png'].map(url=>new T.TextureLoader().loadAsync(url)));
 facade(0,-8,33,15,11,wall,9);
 for(let k of [-1,1]){
 block(k*14,0,-8,5.8,42,16.8,wall);
 for(let i=0;i<10;i++)block(k*12.35,2+3.5*i,.45,.58,1.65,.19,glass);
 block(0,38.5,-8+k*7.4,22.3,1.2,.42,'#e5dcd1');
 block(0,39.5,-8+k*7.35,14.8,5.25,.28,'#f6f2ec');
 for(let i=-7;i<=7;i++)block(i,39.5,-8+k*7.5,.037,5.25,.05,'#cfc6bb');
 for(let i=-7;i<=7;i+=2)block(i,38.6,-8+k*7.12,.09,6.2,.09,iron);
 block(0,44.75,-8+k*7.35,15,.1,.44,iron);
 const map=letteringMaps[k>0?0:1];map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const letters=new T.Mesh(new T.PlaneGeometry(14.4,3.6),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
 letters.position.set(0,42.1,-8+k*7.59);if(k<0)letters.rotation.y=Math.PI;s.add(letters)
 }
}
if(fx){
 for(let k of [-1,1])facade(11*k,10,13,19,6,k===1?'#985f50':'#c99880',4);
 for(let k of [-1,1]){
 block(k*3.8,0,18,1.25,6,1.2,'#534944');block(k*3.8,2,18,1.28,3,1.22,cream);
 for(let j=0;j<14;j++)block(k*3.8,.13*j,18,1.3,.04,1.27,'#82766c');
 }
 for(let i=-15;i<=15;i++){
 let x=i*.212,h=3.75-.07*x*x;
 block(x,.2,18,.06,h,.1,iron);block(x,h+.2,18,.22,.13,.15,iron);
 block(x,5.2-.037*x*x,18,.225,1.55,.6,cream)
 }
 for(let y of [.3,1,2.9])block(0,y,18,6.6,.09,.15,iron)
 for(let k of [-1,1])block(k*3.83,4.65,18,1.25,1.55,.65,'#ab303b')
}
if(fx){
const cv=document.createElement('canvas');cv.width=1024;cv.height=180;
const ctx=cv.getContext('2d');ctx.fillStyle=fx?'#a92c34':'#644533';ctx.textAlign='center';ctx.font='bold 106px serif';ctx.fillText(fx?'台 中 市 召 會':'台北市召會　三會所',512,106);ctx.font='32px serif';ctx.fillText(fx?'THE CHURCH IN TAICHUNG':'THE CHURCH IN TAIPEI',512,157);
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
const sign=new T.Mesh(new T.PlaneGeometry(fx?5.8:12,fx?1.1:1.6),new T.MeshBasicMaterial({map:tex,transparent:true}));sign.position.set(fx?0:1,fx?5.83:6.4,fx?18.36:13.41);s.add(sign);
}
}
const mats=[];
for(const {color,g,ms} of groups.values()){
 const mat=new T.MeshStandardMaterial({color,roughness:.74,flatShading:true});
 if(color==='#dbbc88'||color===glass)mats.push(mat);
 const inst=new T.InstancedMesh(g,mat,ms.length);ms.forEach((a,i)=>inst.setMatrixAt(i,a));inst.castShadow=inst.receiveShadow=true;s.add(inst)
}
return {s,mats}
}
