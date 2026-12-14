const fs=require('fs'),vm=require('vm'),assert=require('assert')
let els={},buttons=[],spots=[],tick=0
function element(id){
return {style:{},dataset:{},classList:{toggle(){},add(){}},setAttribute(){},animate(){},remove(){},getContext:()=>({}),querySelectorAll:()=>spots,querySelector:()=>({append:b=>buttons.push(b)}),append(b){spots.push(b)},set innerHTML(v){if(id==='modal')buttons=[];this.html=v},get innerHTML(){return this.html||''}}
}
const env={console,document:{createElement:()=>element(),getElementById:id=>els[id]??=element(id)},setTimeout(){},clearTimeout(){},setInterval(){},requestAnimationFrame(){},localStorage:{setItem(){},getItem(){},removeItem(){}},location:{reload(){}}}
const run=code=>vm.runInNewContext(code,env)
for(let file of ['nav','story','memories','audio','game'])run(fs.readFileSync(file+'.js','utf8'))
function drain(choices=[]){
 let i=0
 while(buttons.length){
 let b=buttons[buttons.length===1?0:choices.shift()??0]
 assert(b,els.modal.html);b.onclick()
 assert(++i<100)
 }}
function visit(key,...choices){
 const btn=spots.findLast(b=>b.dataset.key===key);assert(btn,key)
 btn.onclick({stopPropagation(){}})
 let i=0;while(run('path.length')){run('frame('+ (tick+=50)+')');assert(++i<1000)}
 assert(buttons.length,key);drain(choices)
}
for(let alt of [false,true]){
run('s={loc:0,mile:0,log:[],seen:{}}');els.start.onclick();drain()
visit('worker',alt?1:0)
if(!alt){for(let id of ['car','pool','works','cart','tin','worker'])visit(id);assert(run('s.returned'));els.phone.onclick();drain();assert(run('s.honest'))}
visit('sign');assert(run('s.loc===1'))
if(!alt){visit('back');visit('sign');for(let id of ['mechanic','papers','bench','poles'])visit(id)}
visit('board');visit('conductor',alt?1:0);visit('bus');assert(run('s.loc===2'))
visit(alt?'reader':'girl');if(!alt)visit('ticket');visit('window');visit('window');visit('bell');assert(run('s.loc===3'))
if(!alt)for(let id of ['boy','auto','seat','chalk','birds'])visit(id)
for(let j=0;j<4;j++){els.notes.onclick();els['page'+j].onclick();drain();run('closePanel()')}visit('notices');visit('neighbor');visit('door',alt?1:0);assert(run('s.rang')===!alt)
console.log('PASS',alt,run('s.log.length'))
}
run(`
scenes.forEach(([,name,,pos,spots],i)=>{
 if(i===2)return
 const points=[pos,...spots.map(a=>a.slice(5,7))]
 for(let a of points)for(let b of points){
 if(!route(floors[i],a,b).length)throw Error(name+' unreachable '+b)
 }
})
`)
console.log('All approach points reachable')
