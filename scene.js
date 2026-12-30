import * as T from './lib/three.module.min.js'
export function start(canvas) {
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-320,320,290,-290,1,2000)
 camera.position.z=900
 const studio=document.createElement('canvas');studio.width=1024;studio.height=512
 const ctx=studio.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512)
 ;['#eee','#aaa','#393941','#050509','#999','#eee'].forEach((c,i)=>g.addColorStop([0,.39,.48,.52,.62,1][i],c))
 ctx.fillStyle=g;ctx.fillRect(0,0,1024,512)
 for(let i=0;i<5;i++){
 ctx.fillStyle='#080812';ctx.fillRect(200*i,50,60,270)
 ctx.fillStyle='white';ctx.fillRect(200*i+70,80,100,140);ctx.fillRect(200*i+70,260,15,110)}
 scene.environment=new T.CanvasTexture(studio);scene.environment.mapping=T.EquirectangularReflectionMapping
 const light=new T.DirectionalLight(0xffffff,2.2);light.position.set(-3,6,4)
 scene.add(light,new T.HemisphereLight(0xffffff,0xaaaaff,.65))
 const mask=new T.Mesh(new T.PlaneGeometry(300.8,377),new T.MeshBasicMaterial({colorWrite:false}))
 mask.rotation.z=-7*Math.PI/180;mask.renderOrder=-1;scene.add(mask)
 const actors=[]
 function add(geom,color,x,y,z,rx,ry,rz,metalness=.12){
 const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({color,metalness,roughness:metalness>.8?.109:.235}))
 scene.add(mesh);actors.push({mesh,x,y,z,rx,ry,rz})}
 const ring=new T.TorusGeometry(85,36,48,768)
 const pos=ring.attributes.position
 for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),y=pos.getY(i),a=Math.atan2(y,x),r=85,s=1+.024*Math.cos(a*96)
 pos.setXYZ(i,x*s+r*Math.cos(a)*(1-s),y*s+r*Math.sin(a)*(1-s),pos.getZ(i)*s)}
 ring.computeVertexNormals()
 add(ring,0x1836ff,-157,91,-150,.48,-.64,.2)
 const star=new T.Shape()
 for(let i=0;i<8;i++){
 const a=Math.PI*i/4,c=Math.cos(a),s=Math.sin(a)
 star[i?'lineTo':'moveTo'](59*c+9*s,59*s-9*c)
 star.absarc(59*c,59*s,9,a-Math.PI/2,a+Math.PI/2,false)
 star.lineTo(22*c-9*s,22*s+9*c)}
 star.closePath()
 add(new T.ExtrudeGeometry(star,{depth:12,bevelThickness:9,bevelSize:7,bevelSegments:10,curveSegments:12}).center(),0xc1fa12,171,148,120,-.29,.42,.31)
 add(new T.TorusKnotGeometry(57,20,250,40),0xffffff,166,-120,155,.26,-.5,.6,1)
 add(new T.SphereGeometry(49,64,48),0xff5707,-181,-104,110,0,0,0)
 add(new T.SphereGeometry(16,40,32),0x243cff,265,35,95,0,0,0)
 let t=0,dx=0,dy=0,u=0,v=0,drag,visible=true,frame,last
 function draw(){
 actors.forEach(({mesh,x,y,z,rx,ry,rz},i)=>{
 const w=t*.75+i*1.7
 mesh.position.set(x+Math.sin(w)*5+u*z*.07,y+Math.cos(w)*9+v*z*.07,z)
 mesh.rotation.set(rx+dy+Math.sin(w)*.14+v*.18,ry+dx+Math.cos(w)*.17+u*.22,rz+t*[.08,-.16,.19,0,0][i])})
 renderer.render(scene,camera)}
 function animate(now){t+=Math.min((now-last)/1000,.05);last=now;draw();frame=requestAnimationFrame(animate)}
 function toggle(){cancelAnimationFrame(frame);last=performance.now();if(visible&&!document.body.classList.contains('paused')&&!document.hidden)frame=requestAnimationFrame(animate)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;toggle()}).observe(canvas)
 document.addEventListener('visibilitychange',toggle);document.addEventListener('motion',toggle)
 new ResizeObserver(()=>{renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw();canvas.classList.add('ready')}).observe(canvas)
 canvas.onpointerdown=e=>{drag=e;canvas.setPointerCapture(e.pointerId)}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onpointermove=e=>{
 if(drag){dx+=(e.clientX-drag.clientX)*.017;dy+=(e.clientY-drag.clientY)*.017;drag=e;draw()}
 else if(!document.body.classList.contains('paused')){u=e.offsetX/canvas.clientWidth-.5;v=.5-e.offsetY/canvas.clientHeight}}
 canvas.onwebglcontextlost=()=>{cancelAnimationFrame(frame);canvas.classList.remove('ready');document.querySelector('.hint').hidden=true}
}
