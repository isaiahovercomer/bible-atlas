import {atlas} from './atlas.js';
import * as T from '../vendor/three/three.module.min.js';
export async function build(id){
if(atlas[id]?.noLocation){const s=new T.Group();s.userData.unverified=true;return {s,mats:[]}}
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
function lettering(word,x,y,z,w,h,ink,vertical=false,reverse=false){
 const a=document.createElement('canvas');a.width=vertical?256:1536;a.height=vertical?1344:256;
 const p=a.getContext('2d');p.textBaseline='middle';p.textAlign='center';p.fillStyle=ink;p.shadowColor='#382518';p.shadowBlur=4;p.shadowOffsetY=6;
 p.font='bold '+(vertical?201:Math.min(214,1400/word.length))+'px "Noto Serif CJK TC",serif';
 [...word].forEach((ch,i)=>p.fillText(ch,vertical?128:(i+.5)*1536/word.length,vertical?(i+.5)*336:128));
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));label.position.set(x,y,z);if(reverse)label.rotation.y=Math.PI;s.add(label)
}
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
 if(['wufeng','jifeng','jungong'].includes(id)){
 function sign(str,x,y,z,w,h,vertical=false){
 const cv=document.createElement('canvas');cv.width=vertical?160:1200;cv.height=vertical?920:210;
 const q=cv.getContext('2d');q.fillStyle=str==='吉峰會所'?'#a32136':'#fff8ed';q.fillRect(0,0,cv.width,cv.height);q.fillStyle=str==='吉峰會所'?'white':'#a32136';q.font='bold 128px serif';q.textAlign='center';q.textBaseline='middle';
 if(vertical)Array.from(str).forEach((ch,i)=>q.fillText(ch,80,920*(i+.5)/str.length));else q.fillText(str,600,110);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z);s.add(mesh)
 }
 if(id==='wufeng'){
 const tan='#b99479',band='#d6b696';
 block(0,0,-3,12,17,13,tan);
 for(let i=0;i<=20;i++){
 const a=(i-10)*.074,x=8*Math.sin(a),z=8*Math.cos(a);
 block(x,0,z,.66,3.5,.28,iron,cube,a);
 for(let j=1;j<5;j++){
 const y=j*3.4;
 block(x,y,z,.66,3.45,.48,tan,cube,a);
 block(x,y+.7,z,.66,1.98,.55,Math.abs(i-10)<6?glass:band,cube,a);
 if(i%3===0)block(x,y+.7,z,.075,2,.66,cream,cube,a);
 for(let k of [0,2.8,3.16])block(x,y+k,z,.7,.16,.94,band,cube,a)
 }
 block(x,17,z,.7,.09,.36,iron,cube,a)
 }
 block(0,0,4,11.7,17,3,tan);
 for(let k of [-1,1]){
 block(k*4.1,0,7, .68,17,.7,band);
 for(let j=1;j<5;j++)for(let i=0;i<5;i++)block(k*6,j*3.4+.65,-8+i*2.8,.12,1.9,1.65,glass);
 block(k*4.5,3.32,8.38,1,1.65,.32,'#a32639')
 }
 block(0,3.32,8.38,8,1.65,.32,cream);sign('台中市召會',0,4.14,8.56,8,1.6)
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
 tree(2.9,9,1)
 }else{
 block(0,0,-3,12,7,16,'#adb9bc');block(0,7,-3,12.4,.28,16.4,'#536970');
 for(let j=-11;j<=11;j++)block(j*.52,7.28,-3,.06,.08,16.4,'#8c9ea3');
 block(0,0,8,11.6,4,6,stone);block(0,4,8,12,.19,6.3,cream);
 for(let k of [-1,1])block(k*5.9,4.18,8,.16,.48,6,cream)
 }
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
 const levels=Math.max(1,Math.round(height/3.45)),step=height/levels;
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
 if(kind===1||kind===3)block(x,y+.65,z,unit*.83,.12,.56,trim,cube,a)
 }
 }
 block(x1+dx/2,height+.3,-y1-dy/2,len,.55,.26,cream,cube,a)
 }
 if(!foot){
 const door=Math.min(w*.66,8);
 const ground=d/2;
 if(['keyuan','donghai'].includes(id)){
  for(let i=0;i<10;i++)block(-w*.35+i*.34,.05,ground+1.8,.33,.18*(10-i),2.5,'#686862');
  block(-w*.25,1.8,ground+3.2,4,.95,.16,'#31475b');
  lettering('B1',-w*.25,2.26,ground+3.31,1.35,.76,'#ffe1a0')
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
 block(0,0,d/2+.16,door,3,.36,dark);
 for(let j=-2;j<=2;j++)block(j*door/5,0,d/2+.38,.09,3,.1,stone)
 block(0,3,d/2+.85,door+1,.35,2,trim);
 for(let k of [-1,1])block(k*(door/2+.3),0,d/2+1.5,.28,3,.28,stone);
 block(-w*.24,height+.32,-d*.2,w*.32,2.45,d*.32,wall);
 block(-w*.24,height+2.77,-d*.2,w*.32+.4,.21,d*.32+.4,cream);
 for(let j=0;j<3;j++)block(w*.2,height+.32,-d*.25+j*2,1.6,1.55,1.55,'#a5b3b4')
 }
}else
 if(id==='zy'){
 const white='#f1eee1',slate='#405661';
 block(0,0,0,40,16.8,14,white);
 for(let i=0;i<5;i++){
  let y=i*3.35;
  for(let k of [-1,1]){
   for(let j=-4;j<=4;j++){
    let x=j*4.28;
    block(x,y+.7,k*7.08,3.78,2.2,.19,glass);
    for(let n=-1;n<=1;n++)block(x+n*.96,y+.7,k*7.22,.07,2.2,.07,cream);
    block(x,y+2.32,k*7.23,3.8,.09,.09,white);
    block(x,y+3,k*7.46,4.29,.25,1.05,white)
   }
   for(let j=-1;j<=1;j++)block(k*20,y+.8,j*3.6,.14,2,2.45,glass)
  }
 }
 for(let k of [-1,1]){
  block(k*18,16.8,0,4.8,3.05,9,white);
  block(k*18,19.85,0,5,.28,9.2,'#bbb9ae')
 }
 block(0,16.8,0,31.5,.45,14.4,slate);
 for(let i=-15;i<=15;i++)block(i,17.25,0,.055,.1,14.4,'#728897');
 block(0,.06,10,38,.2,6,'#c3b7a3');
 block(0,0,7.5,10,3.3,1,glass);block(0,3.2,9,12,.37,4.8,white);
 for(let i of [-5,5])block(i,0,10.8,.35,3.3,.35,white);
 for(let i=-2;i<=2;i++)block(i*1.6,.2,8.1,.09,3,.12,cream)
 for(let k of [-1,1])for(let i=0;i<3;i++)tree(k*(8+i*4),11,1)
}else if(id==='xj'){
 const teal='#428e95',metal='#85939b',seam='#284451';
 block(0,0,0,37,88,25,teal);
 for(let k of [-1,1]){
  for(let i=0;i<22;i++){
   const y=i*4,col=i%3===1?'#5fa9a9':'#54969e';
   block(0,y,k*12.56,37,3.9,.16,col);block(k*18.56,y,0,.16,3.9,25,col);
   block(0,y+3.02,k*12.7,37,.94,.22,'#456877');block(k*18.7,y+3.02,0,.22,.94,25,'#456877');
   block(0,y,k*12.81,37,.1,.12,seam);block(k*18.81,y,0,.12,.1,25,seam);
  }
  for(let j=-10;j<=10;j++)block(j*1.84,0,k*12.84,.075,88,.14,seam);
  for(let j=-7;j<=7;j++)block(k*18.84,0,j*1.77,.14,88,.075,seam);
  for(let j of [-1,1])block(j*17.4,0,k*12.95,2.2,89,.7,metal);
  block(0,81,k*12.98,23,4.7,.42,'#233e51');
  block(0,86,k*13,37.6,2.9,.51,metal);
  block(k*13.2,0,13,1.3,11,1.8,stone)
 }
 block(0,88,0,37.6,.9,26,metal);block(-4,89,-2,21,4,11,'#869a99');
 for(let i=0;i<6;i++)block(i*3-11,93,-2,2.2,1,6,'#ced7cf');
 block(0,.04,16,42,.25,7.5,'#b5a397');block(0,10.7,15,40,.45,6,'#8eabaa');
 block(0,.25,13,37,9.9,.42,'#296064');
 for(let i=-10;i<=10;i++)block(i*1.8,.25,13.26,.08,10,.1,seam);
 for(let i of [3.8,6.8,9.5])block(0,i,13.27,37,.1,.09,seam);
 block(4,.3,13.5,5,3.3,.6,'#13242e');
 block(4,.3,15.4,3.3,.02,4.4,'#863641');
 const canopy=new T.Mesh(new T.CylinderGeometry(2.7,2.7,.78,48),new T.MeshStandardMaterial({color:'#125c9e'}));canopy.position.set(4,3.92,13.7);s.add(canopy);
 lettering('信基大樓',4,3.92,16.45,3.55,.66,'#ffffff');
 for(let i of [1.65,6.35])block(i,.3,14.7,.16,3.3,.16,metal)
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
}else if(id==='tp'){
 const tile='#f6f3ee',brown='#956867';
 block(-2,0,-2,16,24,22,tile);
 block(-2,24,-2,16,.45,22,cream);
 for(let k of [-1,1])for(let i=0;i<6;i++)for(let j=-10;j<9;j+=4)block(-2+k*8.03,1+3.72*i,j,.12,1.9,1.8,glass);
 for(let i=0;i<4;i++){
 const y=6.2+4.1*i;
 block(-6.25,y,9.1,5.5,4.1,.22,brown);
 block(-6.25,y+1.1,9.26,5.5,1.95,.12,'#51616c');
 block(-6.25,y+2.35,9.34,5.5,.07,.1,iron);
 block(-.35,y+1,9.1,4.6,2.55,.24,'#53616b');
 block(-.35,y+1,9.27,.12,2.55,.1,tile);
 block(-.35,y+.24,10.32,5.6,.22,2.64,tile);
 block(-.35,y+.4,11.94,3.9,1.36,.2,tile);
 for(let k of [-1,1]){
 block(-.35+k*2.75,y+.42,10.25,.18,1.33,1.95,tile);
 block(-.35+k*2.36,y+.4,11.59,1.13,1.36,.19,tile,cube,k*.72)
 }
 }
 for(let i=0;i<=5;i++)block(-9+i*1.1,5.8,9.52,.2,16.6,.82,tile);
 block(-3,4.7,10.65,15,1.25,3.7,tile);
 for(let i=0;i<24;i++){
 block(rand()*14-9,24.35,rand()*3+5,1.15,.7+rand()*.85,1.25,'#355337',leaf);
 block(-10+i*.56,5.9,12,.52,.25+rand()*.25,.4,'#738549',leaf)
 }
 block(5.25,0,9,5.45,33,6,tile);
 block(5.25,0,12.51,3.39,33,1.04,tile);
 for(let k of [-1,1])block(5.25+k*2.2,0,12.48,1.46,33,.13,tile,cube,k*.785);
 lettering('耶穌是主',5.25,27.7,13.1,1.85,9,'#b27333',true);
 block(-2.5,.2,9.21,9,3.3,.3,'#fff2c9');
 for(let i=0;i<4;i++)block(-6.3+i*2.5,.22,9.44,1.18,2.95,.08,i<2?'#c5935a':'#445463');
 for(let i=0;i<3;i++)block(-5.7+i*3,3.27,9.56,1.2,.12,.08,'#fffce1');
 block(-2.5,.2,9.85,9,.36,1,'#eed6a9');
 for(let i of [-6.1,-2.5,-.7,1.1])block(i,1,10,1.8,.055,.08,iron);
 block(-1.6,.4,10.13,.075,2.54,.12,iron);
 const pane=new T.Mesh(new T.PlaneGeometry(9,2.85),new T.MeshBasicMaterial({color:0xffe9b7,opacity:.35,transparent:true}));pane.position.set(-2.5,1.67,9.89);s.add(pane);
 for(let i=0;i<6;i++)block(-7+i*1.8,.2,9.95,.105,3.3,.15,iron);
 block(-2.5,2.95,9.92,9,.085,.16,iron);
 block(-2.5,3.5,9.84,9.5,1.12,.35,'#423932');
 lettering('臺北市召會第三聚會所',-2.5,4.05,10.06,9,1.01,'#ffcb6c');
 for(let i=0;i<4;i++)block(-8.45,.18+i*.18,11.9-i*.72,2.45,.2,.8,cream);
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
