const $=id=>document.getElementById(id), world=$('world'),hero=$('hero'),modal=$('modal')
let s={loc:0,mile:0,log:[],seen:{}},x,y,path=[],action,timer,advance
function place(el,a,b){el.style.left=a/7.6+'%';el.style.top=b/4.27+'%'}
function toast(t){clearTimeout(timer);$('hint').textContent=t;timer=setTimeout(()=>$('hint').textContent='',4500)}
function scene(){
let [img,name,goal,pos,spots]=scenes[s.loc];[x,y]=pos
world.style.backgroundImage='url(art/'+img+'.png)'
hud();hero.hidden=s.loc===2;world.className=img;ambience();world.animate([{opacity:.1},{opacity:1}],850)
world.querySelectorAll('button').forEach(el=>el.remove())
for(let [label,a,b,w,h,u,v,id] of spots){
let el=document.createElement('button');el.className='spot';el.innerHTML='<b>'+label+'</b>';el.setAttribute('aria-label',label)
if(a<92)el.classList.add('west')
el.dataset.key=id;place(el,a,b);el.style.width=w/7.6+'%';el.style.height=h/4.27+'%';el.onclick=e=>{e.stopPropagation();walk(u,v,id)};world.append(el)}
hud();draw()}
function draw(){place(hero,x,y);hero.style.width=([44,68,50,66][s.loc]+y*.17)/7.6+'%'}
function walk(a,b,id){
if(s.loc===2){if(id)talk(id);else toast('Stay seated　 /　 Look for glints');return}
let plan=route(floors[s.loc],[x,y],[a,b])
if(!plan.length){toast('No footing there　 /　 Try the open ground');return}
path=plan;action=id;place($('dest'),a,b);$('dest').style.display='block';toast('')}
let prev=0
function frame(t){
let d=Math.min(50,t-prev)*.074;prev=t
if(path.length&&!modal.innerHTML){
let [a,b]=path[0],dx=a-x,dy=b-y,l=Math.hypot(dx,dy)
if(Math.abs(dx)>1)hero.style.transform='translate(-50%,-100%) scaleX('+Math.sign(dx)+')'
hero.style.backgroundPosition=[50,0,100,0][Math.floor(t/150)%4]+'% 50%'
if(l<=d){x=a;y=b;path.shift();if(!path.length){hero.style.backgroundPosition='0 50%';$('dest').style.display='none';if(action)talk(action)}}
else{x+=dx*d/l;y+=dy*d/l}draw()}
requestAnimationFrame(frame)}
function block(v){world.inert=v;$('tools').inert=v}
function closePanel(){block(false);modal.innerHTML='';advance=null;modal.className=''}
world.onclick=e=>{let r=world.getBoundingClientRect();walk((e.clientX-r.left)*760/r.width,(e.clientY-r.top)*427/r.height)}
const c=$('rain'),ctx=c.getContext('2d');c.width=1520;c.height=854
let drops=Array.from({length:320},()=>[Math.random()*1600,Math.random()*900,Math.random()*5+3])
setInterval(()=>{ctx.clearRect(0,0,1520,854);ctx.strokeStyle='#ffefd529';ctx.beginPath();for(let z of drops){z[0]=(z[0]+1600-z[2]*.32)%1600;z[1]=(z[1]+z[2]*2)%900;ctx.moveTo(z[0]-30,z[1]);ctx.lineTo(z[0]-30-z[2]*.45,z[1]+z[2]*2.7)}ctx.stroke()},40)
requestAnimationFrame(frame)
const saveKey='velska-v1'
function hud(){
 const [,name,time]=scenes[s.loc]
 $('task').innerHTML='<span>'+time+'　 /　'+name+'　 '+['● ○ ○ ○','● ● ○ ○','● ● ● ○','● ● ● ●'][s.loc]+'</span><strong>'+objective()+'</strong>'
 $('phone').textContent=s.call?'Phone':'Phone • 1'
 for(let el of world.querySelectorAll('button'))el.classList.toggle('read',!!s.seen[el.dataset.key])
 try{localStorage.setItem(saveKey,JSON.stringify(s))}catch{}
}
function note(key,t){s[key]=true;if(!s.log.includes(t))s.log.push(t);hud()}
function travel(n){
 closePanel();s.loc=n;scene();toast(scenes[n][2]+'　 •　 '+scenes[n][1]+'　 /　 New notebook page [J]')
 if(n===2)play(scripts.depart())
}
function talk(id){toast('');play([...scripts[id](),()=>{s.seen[id]=1;hud()}])}
// Entries are narration, subtitled speech, choices, or lazy scene changes.
function play(q){
 closePanel()
 if(!q.length)return
 let item=q.shift()
 if(typeof item==='function'){let more=item();if(!modal.innerHTML)play([...(more||[]),...q]);return}
 block(true)
 let [i,line,en]=typeof item==='string'?item.split('|'):[null,null,item.text]
 if(en===undefined){en=i;i=null}
 modal.innerHTML='<article>'+(i!==null?'<aside style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></aside>':'')+'<section><small>'+(i!==null?names[i]:scenes[s.loc][1]+'　 /　 '+scenes[s.loc][2])+'</small><button class=close aria-label="Close">×</button>'+(line?'<em>'+line+'</em>':'')+'<p>'+en+'</p><div></div></section></article>'
 modal.querySelector('.close').onclick=closePanel
 function button(label,fn,choice=false){let b=document.createElement('button');b.textContent=label;b.onclick=fn;if(choice)b.className='choice';modal.querySelector('section div').append(b)}
 if(item.options)Object.entries(item.options).forEach(([label,seq])=>button(label,()=>play([...(typeof seq==='function'?[seq]:seq),...q]),true))
 else{advance=()=>play(q);button(q.length?'Continue　 →':'Close',advance)}
}
function journal(){
 block(true);modal.className='book'
 modal.innerHTML='<article><section><button class=close aria-label="Close">×</button><small>Pocket notes　 /　 Line 07</small><p>'+scenes.map((a,i)=>i===s.loc?'<b>'+a[1]+'</b>':a[1]).join('　›　')+'</p><hr><p>'+objective()+'</p>'+'<small>Click ground to walk • Glints mark people and clues</small><p>Enter advances　 /　 Esc closes　 /　 J for notes</p><button id=pocket>Check coat pockets</button><hr><small>Loose pages　 /　 Memories</small>'+memories.slice(0,s.loc+1).map(([name],i)=>'<button class=choice id=page'+i+'>'+name+(s.seen['page'+i]?'　✓':'')+'</button>').join('')+'<hr>'+s.log.slice().reverse().map(t=>'<p>– '+t+'</p>').join('')+'</section></article>'
 modal.querySelector('.close').onclick=closePanel;$('pocket').onclick=()=>talk('pocket')
 for(let i=0;i<=s.loc;i++)$('page'+i).onclick=()=>play([...memories[i][1],()=>{s.seen['page'+i]=1;hud();journal()}])
}
$('notes').onclick=journal;$('phone').onclick=()=>talk('phone')
document.onkeydown=e=>{
 if(!$('cover').hidden){
 if(e.key==='Escape')closePanel()
 if(e.key.toLowerCase()==='j'&&(!modal.innerHTML||modal.className==='book'))modal.innerHTML?closePanel():journal()
 if(e.key==='Enter'&&advance&&!e.target.matches('button')){e.preventDefault();advance()}
 }}
function begin(){ $('cover').hidden=true;scene();hud() }
$('start').onclick=()=>{begin();play(scripts.wake())}
try{let saved=JSON.parse(localStorage.getItem(saveKey));if(saved){$('resume').hidden=false;$('resume').onclick=()=>{s=saved;begin()}}}catch{}
