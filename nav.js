// Floor boundaries in painting coordinates. Concave corners double as route nodes.
const floors=[
[[25,239],[175,187],[360,151],[678,98],[682,178],[635,187],[575,209],[572,257],[686,272],[646,324],[544,383],[330,361],[225,412],[115,400],[145,380],[271,359],[330,319],[183,275],[63,256]],
[[30,328],[150,286],[148,152],[211,151],[282,184],[555,242],[665,259],[740,239],[732,410],[340,408],[332,382],[192,352],[254,329],[256,309],[186,323],[181,350],[81,335],[40,403]],
null,
[[69,252],[211,237],[349,241],[331,197],[403,219],[432,255],[562,272],[706,351],[735,408],[252,399],[245,342],[161,308],[128,273]]
]
function inside(poly,x,y){
 let ok=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 let [a,b]=poly[i],[c,d]=poly[j]
 if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok
 }
 return ok
}
function route(poly,start,end){
 if(!inside(poly,...end))return []
 const nodes=[start,end,...poly],dist=nodes.map(()=>Infinity),used=new Set(),parent=[]
 dist[0]=0
 function clear([a,b],[c,d],len){
 for(let k=1;k<len;k+=2){
 let u=a+(c-a)*k/len,v=b+(d-b)*k/len
 if(!inside(poly,u,v)&&!inside(poly,u+1,v+1)&&!inside(poly,u-1,v-1)&&!inside(poly,u-1,v+1)&&!inside(poly,u+1,v-1))return false
 }return true}
 while(true){
 let i=-1
 dist.forEach((v,j)=>{if(!used.has(j)&&v<(dist[i]??Infinity))i=j})
 if(i<0)return []
 if(i===1){let out=[];while(i){out.unshift(nodes[i]);i=parent[i]}return out}
 used.add(i)
 nodes.forEach(([a,b],j)=>{
 const len=Math.hypot(nodes[i][0]-a,nodes[i][1]-b)
 if(!used.has(j)&&dist[i]+len<dist[j]&&clear(nodes[i],nodes[j],len)){dist[j]=dist[i]+len;parent[j]=i}
 })
 }
}
