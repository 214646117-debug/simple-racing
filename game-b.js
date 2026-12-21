const grain=document.createElement('canvas');grain.width=grain.height=256
let gc=grain.getContext('2d')
for(let j=0;j<21000;j++){gc.fillStyle=j%2?'#fff2':'#0004';gc.fillRect(Math.random()*256,Math.random()*256,1,1)}
let asphalt=c.createPattern(grain,'repeat'),landscapes={}
function vista(level){
if(level===1){
rect(0,0,600,200,shade(0,200,'#1678af','#86deed','#fff3c9'),0)
dot(428,107,25,'#fff6c8')
for(let j=0;j<24;j++){let u=Math.random()*600,v=50+Math.random()*60;for(let a=-2;a<=2;a++)dot(u+a*11,v,14-4*Math.abs(a),'#ffffff52')}
rect(0,146,600,54,shade(146,54,'#277fac','#32c5cb','#a6eddb'),0)
for(let j=0;j<330;j++)rect(Math.random()*600,147+Math.random()*52,Math.random()*34,1,'#ffffff77')
for(let a of [103,377,513]){poly('#fffcf5',a,166,a+12,134,a+12,166);poly('#314a5e',a-3,167,a+21,167,a+16,171,a+2,171)}
}else if(level===2){
rect(0,0,600,200,shade(0,200,'#523f68','#fd8856','#ffcd76'),0);dot(198,132,42,'#ffecaf')
for(let j=0;j<3;j++)for(let u=0;u<600;u++){
let y=142+j*22+Math.sin(u*.033+j)*12-((u+60*j)%225<83?51-j*8:0)+Math.random()*4
rect(u,y,1.1,200,['#bd6248','#904133','#652e26'][j],0)}
}else{
rect(0,0,600,200,shade(0,200,'#040919','#232454','#b65187'),0)
for(let j=0;j<200;j++)dot(Math.random()*600,Math.random()*130,.65,'#ffffffad')
dot(421,80,17,'#d6ecff')
for(let l=0;l<3;l++)for(let u=0;u<600;){
let w=13+Math.random()*29,h=24+Math.random()*(120-l*33)
rect(u,200-h,w,h,['#33365b','#1a2342','#0c1429'][l],0)
rect(u,200-h,w,2,u%3>2?'#f05dba':'#4dbad1',0)
for(let a=3;a<w-3;a+=5)for(let b=6;b<h;b+=7)if(Math.random()<.42)rect(u+a,200-h+b,2,3,Math.random()<.5?'#ffd896':'#75c0ed',0)
u+=w+2}}
}
function roadside(){
if(!s.scene)return pine()
if(s.scene===1){
poly('#785335',-6,0,4,0,15,-92,8,-92)
c.translate(11,-90)
for(let j=0;j<10;j++){c.rotate(.61);let w=32+(j%3)*9;poly(j%2?'#206343':'#408347',0,0,w*.48,-10,w,-3,w*.63,-1,w*.69,4,w*.3,4)}
}else if(s.scene===2){
rect(-6,-85,12,85,'#365544',6);rect(-24,-47,25,10,'#365544');rect(-24,-63,10,24,'#365544');rect(0,-32,22,9,'#43654b');rect(13,-49,10,25,'#43654b');rect(-4,-80,2,78,'#88a259')
}else{
rect(-2,-112,4,112,'#080f21');rect(-12,-112,24,6,'#b8efff')
let g=c.createRadialGradient(0,-108,2,0,-108,34);g.addColorStop(0,'#94eaffcc');g.addColorStop(1,'#56bfff00');dot(0,-108,34,g)
}}
function choices(){
let live=dual?['race','count','hold'].includes(state):['run','pause'].includes(mode)
function list(key,label,options,value,locked){
return '<label>'+label+' <select id="'+key+'" '+(locked?'disabled':'')+' onchange="s.'+key+'=+this.value;save();this.blur()">'+options.map((o,j)=>'<option value="'+j+'" '+(j===value?'selected':'')+'>'+o[s.en?1:0]+'</option>').join('')+'</select></label>'}
$('options').innerHTML=list('scene',tr('风景','Scenery'),[['山林','Alpine'],['海岸','Coast'],['落日峡谷','Canyon'],['城市夜景','Night city']],s.scene,false)+list('route',tr('赛道','Track'),[['经典公路','Classic'],['高速长直道','Speedway'],['连续短弯','Chicane'],['纯直线','Drag strip']],live?(dual?duelRoute:soloRoute):s.route,live)
}

function landscape(level){
if(landscapes[level])return landscapes[level]
let img=document.createElement('canvas');img.width=1200;img.height=400
let old=c;c=img.getContext('2d');c.scale(2,2)
rect(0,0,600,200,shade(0,200,['#426c92','#796a7e','#315d74','#61748a','#2c6992'][level%5],'#aec5d0','#ffdaae'),0)
let light=c.createRadialGradient(442,120,6,442,120,115);light.addColorStop(0,'#fffce1');light.addColorStop(.2,'#ffdfa496');light.addColorStop(1,'#ffe1bf00');rect(0,0,600,200,light,0)
for(let j=0;j<120;j++){let u=Math.random()*600,v=Math.random()*125;rect(u,v,Math.random()*140,Math.random()*3,'#fff4df21')}
for(let l=0;l<4;l++){
let col=['#9096a3','#73849a','#516578','#364b52'][l]
for(let u=0;u<600;u++){
let r=Math.abs(u-300)/300,y=177+l*7-r*(75-l*9+24*Math.sin(u*.024+l*3+level)+9*Math.cos(u*.089+l)+4*Math.cos(u*.27))+Math.random()*3
rect(u,y,1.1,200,col,0)
if(l===0&&y<120)rect(u,y,1,Math.random()*6+(120-y)*.18,'#ffede0a0',0)
if(l===3&&r>.19){let h=Math.random()*22;poly('#273f43',u-3,y+6,u,y-h,u+3,y+6)}
}}
if(level)vista(level);c=old;return landscapes[level]=img}
function pine(){
rect(-2,-92,4,92,'#392f25',0)
for(let i=0;i<10;i++){let w=28-i*2.45,y=-19-i*10
poly('#172f31',-w,y,0,y-39,w,y-4,0,y-10)
poly('#375544',0,y-39,w,y-4,5,y-13)
for(let j=0;j<5;j++)poly('#233e37',-w+j*w*.4,y+3,0,y-32,-w+j*w*.4+7,y-7)}}

// World-space centreline: long straights connected by eased left/right bends.
function currentRoute(){return dual?(['race','hold','count'].includes(state)?duelRoute:s.route):(['run','pause'].includes(mode)?soloRoute:s.route)}
function segment(z){
let trackId=currentRoute()
if(trackId===3)return [0,0]
let [period,start,length]=[[dual?1540:1640-L*34,690,510],[2840,1420,790],[1060,440,390]][trackId],j=Math.floor(z/period)
return [j,Math.max(0,Math.min(1,(z-j*period-start)/length))]}
function centre(z){let [j,t]=segment(z),v=t*t*(3-2*t);return (j%2?1-v:v)*(dual?310:235)*[1,.77,.9,0][currentRoute()]}
function bend(z){let [j,t]=segment(z);return (j%2?-1:1)*4*t*(1-t)}
function drive(p,i,u,z,speed,dt){
let turn=direction(i),lo=dual?70:180,hi=600-lo
p.turn=turn
let dx=turn*(dual?445:535)*dt
function relative(v){return u+dx+centre(z)-centre(z+v*dt)}
if(relative(speed)<lo-.001||relative(speed)>hi+.001)speed*=.72
let next=Math.min(hi,Math.max(lo,relative(speed)))
if(dual)p.u=next;else x=next
return speed}
function drift(i){
if(dual?state!=='race':mode!=='run'||i)return
let p=dual?drivers[i]:soloTank,z=dual?p.pos:d
if(direction(i)!==Math.sign(bend(z))||p.broken||flight(p,z)||p.slide>0||Math.abs(bend(z))<.24)return
p.slide=1.1;p.dir=Math.sign(bend(z));tone(208)}
function slideStep(p,z,dt){
if(!p.slide)return 1
p.slide=Math.max(0,p.slide-dt)
if(direction(dual?drivers.indexOf(p):0)!==p.dir||p.broken||flight(p,z)||p.dir*bend(z)<=0)p.slide=0
return p.slide?1.12:1}
function driftFX(p,z){
let a=p.dir*Math.sin(Math.PI*p.slide/1.1)
for(let j of [-1,1]){
c.beginPath();c.moveTo(40*j,0);c.quadraticCurveTo(45*j-a*20,35,55*j+a*53,106);c.lineWidth=7;c.strokeStyle='#080b1066';c.stroke()
for(let k=0;k<10;k++){let f=(k/10+z/170)%1;dot(41*j-a*22+j*f*32,4+f*25-12*Math.sin(f*5),5+f*18,'rgba(224,233,241,'+(.34*(1-f))+')')}}
c.translate(-a*14,0);c.transform(1,0,-a*.39,1,0,0)}

function rear(p,z,m,i){
let [body,tire,wing]=s.fleet[m].map(j=>parts[j][3]),t=flight(p,z),h=4*t*(1-t)
c.fillStyle='#20314466';c.beginPath();c.ellipse(0,0,55,10,0,0,7);c.fill()
c.save();if(p.slide&&!p.broken&&!t)driftFX(p,z);c.translate(0,-33-h*87);c.rotate(t*2*Math.PI+(p.turn||0)*.055)
if(p.broken>0){
let f=Math.min(1,(3-p.broken)*4,p.broken*3)
for(let j=0;j<16;j++){let a=j*2.4,r=(35+j*2)*f;c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r);c.rotate(a*f);brick(-11,-7,22,15,[body,tire,wing][j%3],2,1);c.restore()}
}else{
if(i<0&&flash>0)c.globalAlpha=.6
paintCar(m,body,tire,wing)
if(p.nitro>0){c.save();c.translate(0,-42);jets();c.restore()}
}
c.restore()
if(i>=0){let label='P'+(i+1)+(p.broken>0?' · '+Math.ceil(p.broken)+'s':''),y=-95-h*87
rect(-34,y,68,23,i?'#1467c9':'#d74726',8);c.fillStyle='white';c.font='bold 17px system-ui';c.textAlign='center';c.fillText(label,0,y+17)}
}
function chase(only=-1){
let split=only>=0,top=split?122:0,bottom=split?590:660
let horizon=top+(split?110:188),base=bottom-(split?70:153)
let focus=dual?(split?drivers[only].pos:Math.min(...drivers.map(p=>p.pos))):d
let cam=dual?(split?drivers[only].u:(drivers[0].u+drivers[1].u)/2):x
let width=dual?92:120,count=dual?6:3,zoom=split?.86:1.38
let origin=centre(focus)
function curve(z){return centre(z)-origin}
let k=z=>350/(350+z-focus),X=(u,z)=>300+(u-300-(cam-300)*(split?.93:.62)+curve(z))*zoom*k(z),Y=z=>horizon+(base-horizon)*k(z)
c.save();c.beginPath()
if(split){c.rect(only*300,top,300,bottom-top);c.clip();c.translate(only*300-150,0)}
else{c.rect(0,top,600,bottom-top);c.clip()}
c.drawImage(landscape(s.scene),0,top,600,horizon-top)
rect(0,horizon,600,bottom-horizon,shade(horizon,bottom-horizon,...[[ '#938967','#706d44','#263d2f'],['#fff2c7','#e6c186','#b49861'],['#eea25e','#be6538','#803b26'],['#392846','#172139','#080f1f']][s.scene]),0)
let edge=300-count*width/2
let depths=[focus-210]
for(let v=focus-175;v<=focus+3500;v+=35)depths.push(v)
depths.push(focus+50000)
function ribbon(u,v,col,h=0,h2=0){
c.fillStyle=col;c.beginPath()
for(let z of depths)c.lineTo(X(u,z),Y(z)-k(z)*h)
for(let j=depths.length-1;j>=0;j--){let z=depths[j];c.lineTo(X(v,z),Y(z)-k(z)*h2)}
c.closePath();c.fill()}
function strip(u,v,a,b,color){poly(color,X(u,a),Y(a),X(v,a),Y(a),X(v,b),Y(b),X(u,b),Y(b))}
ribbon(edge,600-edge,shade(horizon,bottom-horizon,'#a6a6a1','#5a6066','#383d42','#20262b'))
for(let j=0;j<count;j++)for(let side of [-21,21]){
let u=edge+width*(j+.5)+side;ribbon(u-7,u+7,'#080b1018')}
c.save();c.globalAlpha=.48;c.translate(0,focus%256);rect(0,horizon-focus%256,600,bottom-horizon,asphalt,0);c.restore()
for(let a of [edge-22,622-edge])for(let [h,col] of [[0,'#2b333a'],[6,'#bfc5c4'],[10,'#475158'],[14,'#d6d9d3']])ribbon(a,a,col,h,h+5)
let objects=[]
function add(u,z,fn){if(z>=focus-152&&z<focus+1750)objects.push({u,z,fn})}
for(let j=Math.floor(focus/70)+45;j>=Math.floor(focus/70)-3;j--){
let z=j*70
for(let a of [edge-14,600-edge])strip(a,a+14,z,z+70,j%2?(s.scene===3?'#e33baf':'#bc3630'):(s.scene===3?'#54dfff':'#fff4cd'))
for(let a=1;a<count;a++){let b=edge+a*width;strip(b-1.7,b+1.7,z,z+34,'#fff8de')}
if(j%2===0)for(let a of [edge-65,665-edge])add(a,z,roadside)
}
let end=dual?finishLine:7030
if(end>focus-160)for(let j=0;j<count*4;j++)for(let r=0;r<2;r++)strip(edge+j*width/4,edge+(j+1)*width/4,end+r*22,end+r*22+22,(j+r)%2?'white':'#233342')
function thing(a,z,coin,blue,ramp){
add(edge+(a+.5)*width,z,()=>{
if(z<focus)c.globalAlpha=Math.max(0,1-(focus-z)/42)
if(ramp){poly('#155e69',-43,0,43,0,36,-43,-36,-43);c.scale(.92,.62);rampTile(0,-35,1)}
else {c.translate(0,coin?-32:-20);drawItem(-1.5,0,coin,blue)}})}
if(dual){
for(let row of track)for(let offset of [0,3]){
if(row.ramp)thing(offset+row.block,row.z-135,false,false,true)
for(let a=0;a<3;a++)if(a===row.safe||row.both||a===row.block){
if(a===row.safe&&row.z<focus)continue
thing(offset+a,row.z,a===row.safe,row.blue)}}
drivers.forEach((p,i)=>add(p.u,p.pos,()=>{c.scale(.72,.72);rear(p,p.pos,models[i],i)}))
}else{
if(mode==='home'){for(let j=1;j<=6;j++)thing(1,j*148,true,j%3===2);thing(0,310,false);thing(0,205,false,false,true);thing(2,165,false)}
else for(let o of items)if(!o.used)thing(o.a,488-o.y,o.coin,o.blue,o.ramp)
add(x,d,()=>rear(soloTank,d,s.model,-1))}
for(let o of objects.sort((a,b)=>b.z-a.z)){
let f=zoom*k(o.z);c.save();c.translate(X(o.u,o.z),Y(o.z));c.scale(f,f);o.fn();c.restore()}
c.restore()}
function drawDuel(){
$('timer').textContent=Math.ceil(limit-Math.max(0,clockTime))+' s'+(['race','count'].includes(state)?' Ⅱ':'')
rect(0,0,600,660,'#101822',0)
chase(0);chase(1);rect(298,122,4,468,"#101822",0)
drivers.forEach((p,i)=>{
let col=i?'#529ee4':'#f47758',a=i*300
gauge(p,a+150,87)
rect(a+22,109,256,8,'#142f42');rect(a+22,109,Math.max(1,256*p.pos/finishLine),8,col)
c.font='bold 17px system-ui';c.fillStyle='white';c.textAlign='center'
c.fillText(Math.min(100,Math.floor(100*p.pos/finishLine))+'%',a+(i?95:205),49)
})
if(['ready','hold','count'].includes(state)){
rect(152,274,296,84,'#101822ed',20);c.fillStyle='white';c.font='bold 32px system-ui';c.textAlign='center';c.fillText(state==='count'?Math.ceil(-clockTime):state==='ready'?tr('点击开始竞赛','Start duel'):tr('已暂停 · 继续','Paused · Resume'),300,327)}}
$('road').onclick=()=>{if(dual&&['ready','hold'].includes(state))duelAction()}

let soloTank={launch:null,charge:0,nitro:0}
function ignite(i){
if(dual?state!=='race':mode!=='run'||i)return
let p=dual?drivers[i]:soloTank
if(p.broken||p.nitro>0||p.charge<1)return
p.nitro=p.charge*.5;p.charge=0;tone(320);setTimeout(()=>tone(670),80)
}
function indicators(){
for(let i=0;i<(dual?2:1);i++){
let el=$('tank'+i)
if(!el)continue
let p=dual?drivers[i]:soloTank,n=p.nitro
let btn=$('slide'+i),b=bend(dual?p.pos:d),can=Math.abs(b)>=.24
let mobile=navigator.maxTouchPoints>0;let desc=(mobile?tr('漂移','Drift'):(i?'↑':'W'))+(p.slide?' ◎':can?(b>0?' ↱':' ↰'):' ·')
if(btn.textContent!==desc)btn.textContent=desc
btn.style.background=p.slide?'#be4330':can?'#a45a09':'#526677'
let label=n>0?'⚡ '+n.toFixed(1):mobile?'⚡':('⚡ '+(i?'↓':'S'))
if(el.textContent!==label)el.textContent=label
el.style.background=n>0?'#0089f5':p.charge<1?'#526677':'#007a99'
}}
function refill(p,blue){p.charge=Math.min(4,p.charge+(blue?1:2))}
function gauge(p,u,y){
c.save();c.translate(u,y)
rect(-115,-16,230,32,'#202f40',12)
c.fillStyle='#fff';c.font='bold 17px system-ui';c.textAlign='center'
c.fillText(tr('氮气','N₂O'),-85,6)
c.fillText(p.charge*25+'%',83,6)
for(let j=0;j<4;j++)rect(-57+j*28,-8,25,16,p.charge>j?(p.charge===4?'#4fffe1':'#51caff'):'#496578',5)
c.restore()}
function jets(){
c.save()
c.shadowColor='#00cffc';c.shadowBlur=12
for(let a of [-19,19]){
let h=39+10*Math.sin(performance.now()*.045+a)
for(let [w,l,col] of [[11,h,'#007bff'],[8,h*.83,'#22ecff'],[4,h*.58,'#fff']]){
c.fillStyle=col;c.beginPath();c.moveTo(a-w,62);c.lineTo(a+w,62);c.lineTo(a+w*.65,76);c.lineTo(a,62+l);c.lineTo(a-w*.65,76);c.fill()}}
c.restore()}
function tanks(){
if(dual?!['race','count','hold'].includes(state):!['run','pause'].includes(mode))return
let pads=dual?document.querySelectorAll('.pad'):[$('controls')]
pads.forEach((pad,i)=>{
let el=document.createElement('button');el.id='tank'+i;el.className='nitro';el.onpointerdown=e=>{e.preventDefault();ignite(i)}
pad.insertBefore(el,pad.lastElementChild)
let slide=document.createElement('button');slide.id='slide'+i;slide.className='nitro';slide.onpointerdown=e=>{e.preventDefault();drift(i)}
pad.insertBefore(slide,el)
})
indicators()}
function ui(){document.body.classList.toggle('playing',dual?['count','race'].includes(state):mode==='run');choices();renderUI();tanks()}
function renderUI(){
document.documentElement.lang=s.en?'en':'zh-CN'
$('brand').textContent='Simple Racing';$('lang').textContent=tr('English','中文');$('audioBtn').textContent=s.sound?'🔊':'🔇'
$('switch').textContent=dual?tr('‹ 返回单人闯关','‹ Solo stages'):tr('🏁 双人竞赛','🏁 Two-player race')
if(dual){duelUI();if(['race','count'].includes(state)){$('timer').onclick=pauseDuel;$('timer').style.cursor='pointer'}return}
hud()
let run=mode==='run',pause=mode==='pause',active=run||pause,win=mode==='win',end=win||mode==='lost'
let action=run?tr('暂停改装','Pit stop'):pause?tr('继续比赛','Resume'):tr('开始比赛','Start race')
$('controls').innerHTML=end?'':'<button onpointerdown="pressTurn(event,0,-1)">←</button><button class=go onclick="act()">'+action+'</button><button onpointerdown="pressTurn(event,0,1)">→</button>'
$('modal').hidden=!end
if(end)$('modal').innerHTML='<h2>'+ (win?(L===9?tr('🏆 十关全通！','🏆 All clear!'):tr('🏁 顺利通关！','🏁 Stage clear!')):tr('再试一次吧！','Try again!'))+'</h2><p>'+score+' / '+goal()+' '+tr('积分','pts')+(reward>=0?'<br>🎁 '+tr('新零件已入库 · ','Unlocked · ')+part(reward):'')+'</p><button class=primary onclick="nextRace()">'+(win&&L<9?tr('下一关','Next stage'):tr('再跑一次','Race again'))+'</button><br><br><button onclick="home()"> '+tr('返回车库','Garage')+'</button>'
$('side').innerHTML=fleetUI()+'<div class=line><h2>'+tr('关卡地图','Stages')+'</h2><small>⚑ '+s.done+' / 10</small></div><div class=grid>'+names.map((_,i)=>'<button '+(i>s.done||active?'disabled ':'')+'class="'+(i===L?'on':'')+'" onclick="home('+i+')">'+(i<s.done?'✓':'')+num(i)+'</button>').join('')+'</div><div class=line><h2>'+tr('车辆改装','Garage')+'</h2><small>'+s.owned.length+' / 16</small></div><p>'+tr('点击零件即可装车，行驶中改装会自动暂停。','Tap a part to fit it. Changes pause the race.')+'</p>'+[tr('车身','Body'),tr('轮胎','Tires'),tr('尾翼','Wing')].map((a,k)=>a+'<div class=parts>'+s.owned.filter(i=>parts[i][0]===k).map(i=>'<button class="'+(s.fit[k]===i?'on':'')+'" onclick="fit('+k+','+i+')"><i style="background:'+parts[i][3]+'"></i>'+part(i)+'</button>').join('')+'</div>').join('')+'<hr><button class=primary onclick="act()">'+(end?tr('返回车库','Garage'):action)+'  ›</button><p>'+tr('按住 A / D 或屏幕箭头手动转向，松开直行，擦边减速，空格暂停。转向时按 W 漂移提速，按 S 开氮气，提速 50%，最长 2 秒，金币充 50%，蓝币充 25%，每格可加速 0.5 秒。两种币每枚均得 10 分，驶上绿色双箭头翻滚台可飞越路障，地面撞障碍掉一颗心。路程结束前达标即可过关，首次通关随机解锁一个新零件。','Hold A / D or touch arrows to steer. Release to go straight. Rails slow you down. Space pauses. Press W to drift on bends for extra speed. S gives 50% extra speed for 2s when full. Gold adds 50% nitro, blue adds 25%. Each segment gives 0.5s of boost. Each coin earns 10 points. Green ramps let you roll over barriers safely. Each ground crash costs one heart. Reach the target before the finish. First clears unlock a random part.')+'</p>'+(active?'<button onclick="home()">'+tr('退出本局','Quit race')+'</button>':'')
let mainCtx=c
for(let i=0;i<3;i++){c=$('preview'+i).getContext('2d');c.translate(68,74);c.rotate(.22);c.scale(.92,.92);car(i,true)}
c=mainCtx
}
$('lang').onclick=()=>{s.en=!s.en;save();ui()}
$('audioBtn').onclick=()=>{s.sound=!s.sound;tone(600);save();ui()}
function fit(k,i){if(mode==='run')mode='pause';s.fit[k]=i;save();tone(450+k*160);ui()}
function home(i=L){clearInput();soloTank.turn=0;soloTank.slide=0;soloTank.launch=null;soloTank.charge=soloTank.nitro=0;L=i;mode='home';lane=1;x=300;hp=3;flash=d=score=0;reward=-1;items=[];ui()}
function nextRace(){home(mode==='win'?Math.min(9,L+1):L);act()}
function act(){if(mode==='home'){soloRoute=s.route;
let a=1,streak=0,prev=1
for(let j=0;j<36;j++){
if(j>0&&(streak>=2||Math.random()<.34+L*.044)){
a=a===1?(Math.random()<.5?0:2):1;streak=0
}else streak++
let y=-j*184
let jump=j%6===3
if(jump&&a===prev)a=a===1?2:1
let rampLane=prev;prev=a
items.push({a,y,coin:true,blue:j%3===1})
if(j>0&&(jump||Math.random()<.72+L*.032)){
let b=jump?rampLane:(a+1+Math.floor(Math.random()*2))%3
if(jump)items.push({a:b,y:y+105,ramp:true})
items.push({a:b,y,coin:false})
if(j>=3&&Math.random()<.14+L*.059)items.push({a:3-a-b,y,coin:false})
}}
mode='run';tone(540)
}else if(mode==='run')mode='pause';else if(mode==='pause')mode='run';else return home()
ui();$('stage').scrollIntoView({block:'nearest'})}
const held=new Set(),fingers=new Map()
function clearInput(){held.clear();fingers.clear()}
function direction(i){
let n=Number(held.has(i?'ArrowRight':'KeyD'))-Number(held.has(i?'ArrowLeft':'KeyA'))
for(let [who,v] of fingers.values())if(who===i)n+=v
return Math.sign(n)}
function pressTurn(e,i,v){
e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId)
fingers.set(e.pointerId,[i,v])}
window.addEventListener('pointerup',e=>fingers.delete(e.pointerId),true)
window.addEventListener('pointercancel',e=>fingers.delete(e.pointerId),true)
window.addEventListener('blur',clearInput)
onkeyup=e=>held.delete(e.code)
onkeydown=e=>{
if(['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)){
if(dual||e.code.startsWith('Key')){e.preventDefault();held.add(e.code)}return}
if(e.code==='KeyW'||(dual&&e.code==='ArrowUp')){e.preventDefault();if(!e.repeat)drift(+(e.code==='ArrowUp'));return}
if(e.code==='KeyS'||(dual&&e.code==='ArrowDown')){e.preventDefault();if(!e.repeat)ignite(+(e.code==='ArrowDown'));return}
if(e.code==='Space'){e.preventDefault();if(!e.repeat)dual?duelAction():act()}}
document.onvisibilitychange=()=>{if(document.hidden&&dual&&['race','count'].includes(state))pauseDuel();if(document.hidden&&mode==='run'){mode='pause';ui()}}
function finish(ok){mode=ok?'win':'lost';if(ok&&L===s.done){let pool=parts.map((_,i)=>i).filter(i=>!s.owned.includes(i));reward=pool[Math.floor(Math.random()*pool.length)];s.owned.push(reward);s.done++;save()}tone(ok?980:96);ui()}
function rect(x,y,w,h,col,r=4){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function brick(x,y,w,h,col){rect(x,y,w,h,col,1);rect(x,y,w,h,shade(y,h,'#fff4','#0001','#0008'),1)}
function car(model){c.save();c.rotate(-.22);c.translate(0,12);c.scale(1.08,1.08);paintCar(model,...s.fleet[model].map(j=>parts[j][3]));c.restore()}
function launch(p,z){p.launch=z;tone(1080)}
function flight(p,z){return p.launch===null||z-p.launch>=225?0:Math.max(.001,(z-p.launch)/225)}
function rampTile(u,y,k){
c.save();c.translate(u,y);c.scale(k,k)
brick(-46,-34,92,68,'#155e69');brick(-38,-33,76,62,'#10b69f')
for(let i of [-44,36])brick(i,-33,8,61,'#ffd052')
for(let h of [-10,11]){
c.beginPath();c.moveTo(-23,h+6);c.lineTo(0,h-7);c.lineTo(23,h+6);c.lineWidth=8;c.strokeStyle='#fffde5';c.stroke()}
c.restore()}
function drawItem(a,y,coin,blue){let u=180+120*a
if(coin&&blue){dot(u,y+4,21,'#154eaa');dot(u,y,21,'#72e6ff');dot(u,y,16,'#1264ca');dot(u,y+2,14,'#249aff');rect(u-4,y-10,8,21,'#ccfaff');rect(u-10,y-18,16,3,'#fff')}
else if(coin){dot(u,y+4,21,'#ab6a24');dot(u,y,21,'#ffde58');dot(u,y,16,'#ed9f19');dot(u,y+2,14,'#ffc52f');rect(u-4,y-10,8,21,'#fff4a2');rect(u-10,y-18,16,3,'#fff9bf')}
else{brick(u-39,y-17,78,34,'#f36a3e',4,2);for(let j=-1;j<=1;j++){c.save();c.translate(u+j*24,y);c.rotate(.38);rect(-5,-17,10,34,'#fff6dc',1);c.restore()}}}
function frame(t){indicators();
if(dual){let elapsed=Math.max(0,(t-last)/1000);last=t;while(elapsed>0&&['race','count'].includes(state)){let step=Math.min(elapsed,1/120);tickDuel(step);elapsed-=step}drawDuel();requestAnimationFrame(frame);return}
let dt=Math.min(.05,(t-last)/1000);last=t
if(mode==='run'){
d+=dt*drive(soloTank,0,x,d,slideStep(soloTank,d,dt)*(250+L*18)*(soloTank.nitro>0?1.5:1),dt);soloTank.nitro=Math.max(0,soloTank.nitro-dt);flash-=dt
for(let o of items){let y=o.y+d;if(o.ramp){if(!o.used&&y>=488){o.used=true;if(Math.abs(x-180-o.a*120)<56)launch(soloTank,d)}continue}
if(!o.used&&Math.abs(y-488)<(o.coin?47:59)&&Math.abs(x-180-o.a*120)<(o.coin?51:69)){
o.used=true;if(o.coin){score+=10;refill(soloTank,o.blue);tone(840)}else if(!flight(soloTank,d)&&flash<=0){hp--;flash=.42;tone(115)}hud()
if(!hp||score>=goal()){finish(hp>0);break}}}
if(d>7030&&mode==='run')finish(false)}
chase();gauge(soloTank,300,90)
if(mode==='run'||mode==='pause'){rect(125,573,350,6,'#0003');rect(125,573,350*d/7030,6,'#ffda64')}
requestAnimationFrame(frame)}
ui();requestAnimationFrame(frame)
