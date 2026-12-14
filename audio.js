// Filtered air, motor harmonics and irregular near-field sounds. No autoplay.
let audio,master,noise,voices=[],eventTimer,on=false
function voice(freq,level,kind='sine',width=1,life=0,drift=0){
 const t=audio.currentTime, gain=audio.createGain()
 let source,filter
 if(kind==='air'){
 source=audio.createBufferSource();source.buffer=noise;source.loop=true
 filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=width
 source.connect(filter).connect(gain)
 }else{
 source=audio.createOscillator();source.type=kind;source.frequency.value=freq;source.connect(gain)
 }
 gain.connect(master)
 gain.gain.value=0;gain.gain.linearRampToValueAtTime(level,t+(life?life*.22:1.6))
 if(drift){
 let wobble=audio.createOscillator(),depth=audio.createGain()
 wobble.frequency.value=.043+Math.random()*.16;depth.gain.value=drift
 wobble.connect(depth).connect((filter||source).frequency);wobble.start();voices.push(wobble)
 }
 source.start(t,kind==='air'?Math.random()*5:0)
 if(life){gain.gain.exponentialRampToValueAtTime(.00001,t+life);source.stop(t+life+.1)}
 else voices.push(source)
}
function ambience(){
 clearTimeout(eventTimer)
 voices.forEach(v=>v.stop(audio.currentTime+.5));voices=[]
 if(!on)return
 let now=audio.currentTime
 if(master){master.gain.setTargetAtTime(0,now,.09)}
 master=audio.createGain();master.gain.value=.5;master.connect(audio.destination)
 const l=s.loc
 voice(4200,[.043,.058,.013,.024][l],'air',.6,0,500)
 voice(192,[.24,.32,.38,.16][l],'air',.65,0,67)
 if(!l){voice(1170,.09,'air',2,0,540);voice(100,.009,'sine',1,0,1)}
 if(l===1||l===2){voice(98,.025,'triangle',1,0,3);voice(296,.009,'sine',1,0,7);voice(1150,.023,'air',16,0,330)}
 if(l===2){voice(59,.046,'sine',1,0,9);voice(450,.12,'air',3,0,140)}
 if(l===3){voice(145,.06,'air',5,0,20);voice(195,.013,'sine',1,0,.4)}
 function event(){
 let r=Math.random()
 if(l===2){voice(83+r*32,.06,'sine',1,.26);voice(600,.09,'air',1,.17)}
 else if(r<.46)voice(320+r*330,.22,'air',.7,4.6)
 else{voice(750+Math.random()*900,.017,'sine',1,.16);voice(2700,.054,'air',1,.1)}
 if(r>.83)for(let f of [146.83,220,329.63])voice(f*(l===3?1.12246:1),.012,'sine',1,6+r)
 eventTimer=setTimeout(event,(l===2?820:2400)*(1+Math.random()*2))
 }
 event()
}
document.getElementById('sound').onclick=async function(){
 if(!audio){
 audio=new AudioContext()
 noise=audio.createBuffer(1,audio.sampleRate*13,audio.sampleRate)
 let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 }
 on=!on;this.textContent=on?'Sound on':'Sound off'
 if(on)await audio.resume();else await audio.suspend()
 ambience()
}
