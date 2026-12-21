let $=id=>document.getElementById(id),c=$('road').getContext('2d'),key='brickRideV1'
let s={en:false,done:0,owned:[0,1,2,3,4,5],fit:[0,2,4],sound:true}
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
s.scene??=0;s.route??=0;let soloRoute=s.route,duelRoute=s.route
s.model??=0
s.fleet??=[[...s.fit],[1,3,5],[0,3,5]]
s.fit=s.fleet[s.model]
function selectCar(i){
if(mode==='run')mode='pause'
s.model=i;s.fit=s.fleet[i];save();tone(400+i*110);ui()
}
function fleetUI(){
return '<div class=line><h2>'+tr('选择赛车','Choose a car')+'</h2><small>'+tr('各车独立保存改装','Separate builds')+'</small></div><div class=fleet>'+[tr('闪电方程式','Formula'),tr('海风跑车','Breeze GT'),tr('山野越野车','Trail 4×4')].map((name,i)=>'<button class="'+(s.model===i?'on':'')+'" onclick="selectCar('+i+')"><canvas id="preview'+i+'" width="136" height="152"></canvas>'+name+'</button>').join('')+'</div>'
}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
let L=Math.min(s.done,9),mode='home',lane=1,x=300,score=0,hp=3,d=0,items=[],flash=0,reward=-1,ctx,last=0
const tr=(a,b)=>s.en?b:a,names='苜蓿草甸 杏桃农场 薄荷溪谷 蜂蜜小镇 海盐沙滩 松果山坡 樱花小径 蓝莓湖畔 落日峡谷 星光乐园'.split(' '),eng='Clover Meadow|Apricot Farm|Mint Valley|Honey Town|Sea Salt Beach|Pine Hill|Cherry Lane|Blueberry Lake|Sunset Canyon|Starlight Park'.split('|'),colors=['#aedc91','#f8ca92','#91dbbd','#ebdb83','#f4dfaa','#85c397','#f5c2c6','#99cddf','#e9ab86','#afacd9']
const parts=[
[0,'番茄红','Tomato','#ed6245'],[0,'海洋蓝','Ocean','#369cdf'],[1,'公路胎','Road','#354453'],[1,'奶油胎','Cream','#f9e3ad'],[2,'短翼','Mini','#ffbf38'],[2,'平尾翼','Flat','#499f99'],
[0,'柠檬糖','Lemon','#ffd13b'],[0,'葡萄冻','Grape','#a47cde'],[0,'抹茶','Matcha','#54be80'],[0,'蜜桃','Peach','#ff91a2'],[1,'越野胎','Trail','#825640'],[1,'冰晶胎','Ice','#68cced'],[1,'竞速胎','Sport','#ee6346'],[2,'双层翼','Double','#ff8fb0'],[2,'火箭翼','Rocket','#fb753d'],[2,'星翼','Star','#8561dc']]
const title=()=>tr(names[L],eng[L]),goal=()=>150+L*20,part=i=>parts[i][s.en?2:1],num=i=>String(i+1).padStart(2,'0')
function tone(f){if(!s.sound)return;try{ctx??=new AudioContext();let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.connect(g);g.connect(ctx.destination);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.19);o.start();o.stop(ctx.currentTime+.2)}catch{}}
function hud(){$('hud').innerHTML='<span>▰ '+num(L)+' · '+title()+'</span><span>🪙 '+score+' / '+goal()+'</span><b style="color:#e85f48">'+ '♥'.repeat(hp)+'♡'.repeat(3-hp)+'</b>'}
let dual=false,state='ready',drivers=[],track=[],clockTime=0,limit=45,result='',models=[s.model,(s.model+1)%3],finishLine=10800
function resetDuel(){
state='ready';clockTime=0;result=''
drivers=models.map((_,i)=>({broken:0,pos:0,col:1+i*3,u:162+i*276,slow:0,boost:0,launch:null,charge:0,nitro:0,next:0}))
track=[]
let safe=1
for(let z=520;z<finishLine-150;z+=245){
safe=safe===1?(Math.random()<.5?0:2):1
let block=(safe+1+Math.floor(Math.random()*2))%3
let ramp=track.length%6===3
if(ramp)block=track.at(-1).safe
track.push({z,ramp,blue:track.length%3===1,safe,block,both:Math.random()<.38})
}}
function toggleMode(){clearInput();
if(mode==='run')mode='pause'
if(state==='race'||state==='count')pauseDuel()
dual=!dual
if(dual&&!drivers.length)resetDuel()
ui()}
function pauseDuel(){state='hold';ui()}
function duelAction(){
if(state==='race'||state==='count')return pauseDuel()
if(state==='done')resetDuel()
if(state==='ready'){duelRoute=s.route;clockTime=-3}
state=clockTime<0?'count':'race';last=performance.now();ui();$('stage').scrollIntoView({block:'nearest'})}
function duelUI(){
let ready=state==='ready',done=state==='done',label=ready?tr('开始竞赛','Start duel'):done?tr('再赛一局','Rematch'):state==='hold'?tr('继续','Resume'):tr('暂停','Pause')
$('hud').innerHTML='<b style="color:#cd5437">P1 · A D</b><b id="timer"></b><b style="color:#2373ad">P2 · ← →</b>'
$('controls').innerHTML=[0,1].map(i=>'<div class="pad">'+[-1,1].map(v=>'<button onpointerdown="pressTurn(event,'+i+','+v+')">'+(v<0?'←':'→')+'</button>').join('')+'</div>').join('')
$('modal').hidden=!done
if(done)$('modal').innerHTML='<h2>'+resultText()+'</h2><p>'+clockTime.toFixed(2)+' s</p><button class=primary onclick="duelAction()">'+label+'</button><br><br><button onclick="resetDuel();ui()">'+tr('重新选车','Choose cars')+'</button>'
$('side').innerHTML='<h2>🏁 '+tr('双人竞速','Local duel')+'</h2><p>'+tr('六条车道自由换道，开氮气撞散对手可让对方停 3 秒。双方都开氮气或有车腾空时免撞。左屏跟随 P1，右屏跟随 P2。需手动转向，P1 按住 A / D，P2 用 ← / →，也可以按各自的屏幕箭头。入弯按 W（P1）或 ↑（P2）漂移提速。空格暂停。P1 按 S，P2 按↓ 开氮气。','Share six lanes. Ram with nitro to break your rival for 3 seconds. No hits while airborne or both boosting. P1 races on the left, P2 on the right. Steer manually. P1 holds A / D, P2 uses ← / →. Touch arrows also work. Drift on bends with W or ↑ for a speed boost. Space pauses. Nitro: P1 S, P2 ↓.')+'</p><div class=line>'+[40,45,60].map(n=>'<button '+(!ready?'disabled':'')+' class="'+(limit===n?'on':'')+'" onclick="limit='+n+';ui()">'+n+tr(' 秒',' s')+'</button>').join('')+'</div><hr>'+[0,1].map(i=>'<b>P'+(i+1)+' · '+(i?'← / →':'A / D')+'</b><div class=fleet>'+[tr('方程式','Formula'),tr('跑车','GT'),tr('越野车','4×4')].map((n,j)=>'<button '+(!ready?'disabled':'')+' class="'+(models[i]===j?'on':'')+'" onclick="models['+i+']='+j+';ui()"><canvas width=136 height=152 id="car'+i+j+'"></canvas>'+n+'</button>').join('')+'</div>').join('')+'<button class=primary onclick="duelAction()">'+label+'</button><p>'+tr('金币充 50%，蓝币充 25%氮气，每格可加速 0.5 秒。吃金币加速，碰路障减速。绿色双箭头翻滚台可飞越路障，不减速。限时内率先冲线者胜，同时冲线平局，超时无人获胜。','Gold adds 50% nitro, blue adds 25%. Each segment gives 0.5s of boost. Green ramps let you fly over barriers without slowing. Coins boost speed. Barriers slow you down. First across wins. Simultaneous finishes tie. No winner on timeout.')+'</p>'+(!ready?'<button onclick="resetDuel();ui()">'+tr('重置比赛','Reset race')+'</button>':'')
let ctx0=c
for(let i of [0,1])for(let j of [0,1,2]){c=$('car'+i+j).getContext('2d');c.translate(68,76);c.scale(.9,.9);car(j,true)}
c=ctx0
}
function resultText(){return result==='timeout'?tr('时间到，无人冲线','Time up · No winner'):result==='tie'?tr('平局！','Draw!'):'🏆 '+result+tr(' 获胜！',' wins!')}
function tickDuel(dt){
if(state==='count'){clockTime+=dt;if(clockTime>=0){state='race';tone(780)}else return;dt=clockTime;clockTime=0}
if(state!=='race')return
dt=Math.min(dt,limit-clockTime)
let times=drivers.map(p=>{
if(p.broken>0){p.broken=Math.max(0,p.broken-dt);return Infinity}

let speed=p.slow>0?95:p.boost>0?345:265
speed*=slideStep(p,p.pos,dt);if(p.nitro>0)speed*=1.5;p.nitro=Math.max(0,p.nitro-dt);p.slow-=dt;p.boost-=dt
speed=drive(p,drivers.indexOf(p),p.u,p.pos,speed,dt)
let time=(finishLine-p.pos)/speed
p.pos+=dt*speed
let row=track[p.next]
if(row?.ramp&&p.pos>=row.z-135&&p.pos-dt*speed<row.z-135&&Math.round((p.u-70)/92)%3===row.block)launch(p,p.pos)
if(row&&p.pos>=row.z){
p.next++
let lane=Math.round((p.u-70)/92)%3
if(lane===row.safe){refill(p,row.blue);p.boost=.55;p.slow=0;tone(760)}
else if(!flight(p,p.pos)&&(row.both||lane===row.block)){p.slow=.9;p.boost=0;tone(122)}
}
return time})
let [a,b]=drivers
if(!a.broken&&!b.broken&&!flight(a,a.pos)&&!flight(b,b.pos)&&Math.abs(a.u-b.u)<56&&Math.abs(a.pos-b.pos)<84&&((a.nitro>0)!==(b.nitro>0))){
let hit=a.nitro>0?b:a
hit.broken=3;hit.boost=hit.slow=0;tone(75)
}
let first=Math.min(...times)
clockTime+=Math.min(dt,first)
if(first<=dt||clockTime>=limit){
result=first>dt?'timeout':Math.abs(times[0]-times[1])<.00001?'tie':times[0]<times[1]?'P1':'P2'
state='done';tone(990);ui()}}
function poly(color,...points){c.fillStyle=color;c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);c.closePath();c.fill()}
function shade(y,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,j)=>g.addColorStop(j/(colors.length-1),v));return g}
function paintCar(m,body,tire,wing){
let roof=[-32,-44,-56][m],w=[16,29,36][m],metal=shade(-18,45,'#fff7df',body,body,'#421e2422','#080f18')
for(let a of [-1,1]){
c.save();c.scale(a,1)
let tw=m===0?25:19
rect(53-tw,-11,tw,42,shade(-11,42,'#41444a','#10141a','#06080c'),5)
for(let j=0;j<5;j++)rect(55-tw+j*(tw-5)/4,-6,1,34,'#0009',0)
rect(50,-5,1.5,29,tire,1)
poly('#0b1017',24,-20,53,-27,54,-23,29,-15)
rect(47,-31,12,6,body,2)
c.restore()}
poly(body,-45,-9,-w,roof+3,-w+6,roof,w-6,roof,w,roof+3,45,-9)
poly(shade(roof,34,'#bad0d7','#405668','#0c1720','#060c13'),-w-6,-12,-w+2,roof+5,w-2,roof+5,w+6,-12)
poly('#fff3',-w,roof+6,w-2,roof+5,w,roof+9,-w/2,roof+13)
rect(-w+4,roof+1,2*w-8,1.6,'#fff9')
if(m===0){rect(-5,roof-6,10,13,'#202531');rect(-4,roof-6,8,3,body)}
let b=m===0?32:49
poly(body,-b,-8,-b+7,-18,b-7,-18,b,-8,b-3,17,b-11,24,11-b,24,3-b,17)
poly(metal,-b,-8,-b+7,-18,b-7,-18,b,-8,b-3,17,b-11,24,11-b,24,3-b,17)
poly('#10151c',-b+2,-6,b-2,-6,b-6,5,6-b,5)
for(let a of [-1,1]){
c.save();c.scale(a,1)
poly('#fff6',b-12,-17,b-6,-16,b,-8,b-4,-9)
c.shadowBlur=7;c.shadowColor='#ff1c00';poly('#ff2417',6,0,b-4,-5,b-7,1,7,3);rect(b-19,-2,12,1.4,'#fff1c9')
c.restore()}
poly('#080e15',-b+2,17,-b+12,11,b-12,11,b-2,17,b-7,25,7-b,25)
for(let j=-2;j<=2;j++)rect(j*6,17,2,10,'#383f48',0)
for(let a of [-19,19]){dot(a,19,5,'#adb1b4');dot(a,19,3.7,'#090a0b')}
rect(-11,6,22,8,'#e2e4dc',1);c.fillStyle='#111820';c.font='bold 6px monospace';c.textAlign='center';c.fillText('SR  0'+(m+1),0,12)
let v=s.fleet[m][2]===4?39:54,y=m===0?-29:-21
for(let a of [-23,23])rect(a,y,3,20,'#12161d',1)
poly('#11151a',-v,y-3,v,y-3,v-5,y+3,5-v,y+3)
rect(-v,y-3,v*2,2,wing,0)
for(let a of [-v,v-3])rect(a,y-5,4,11,'#15171c',1)
if(m===2){dot(0,-4,18,'#171b20');dot(0,-4,12,'#57606c');dot(0,-4,9,'#181f29');dot(0,-4,4,'#acb5ba')}
}
