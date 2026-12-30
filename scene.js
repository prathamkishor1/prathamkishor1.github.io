import * as T from './lib/three.module.min.js'
export function start(canvas) {
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-320,320,290,-290,1,2000)
 camera.position.z=900
 const mask=new T.Mesh(new T.CircleGeometry(165,128),new T.MeshBasicMaterial({colorWrite:false}))
 mask.renderOrder=-5;scene.add(mask)
 const tau=2*Math.PI
 const glow=document.createElement('canvas');glow.width=glow.height=128
 const c=glow.getContext('2d'),gradient=c.createRadialGradient(64,64,0,64,64,64)
 for(const [p,a] of [[0,1],[.04,.97],[.1,.55],[.22,.23],[.5,.07],[1,0]])gradient.addColorStop(p,'rgba(255,255,255,'+a+')')
 c.fillStyle=gradient;c.fillRect(0,0,128,128)
 const texture=new T.CanvasTexture(glow)
 function flare(parent,color,size){
 const s=new T.Sprite(new T.SpriteMaterial({map:texture,color,transparent:true,depthWrite:false}))
 s.scale.set(size,size,1);parent.add(s);return s}
 function curve(parent,pts,color,opacity){
 const material=new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false})
 parent.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),material))}
 const tracks=[]
 for(const [radius,tilt,angle,color,count] of [[282,-1.05,.39,0x39eaff,19],[263,-.88,-.61,0x9d73ff,9],[216,-.55,1.1,0x719cff,3]]){
 const pivot=new T.Group(),ring=new T.Group()
 scene.add(pivot);pivot.add(ring)
 for(let i=0;i<count;i++){
 const pts=[]
 for(let j=0;j<=320;j++){
 const a=j/320*tau,k=i/count-.5
 const r=radius+k*(14+13*Math.sin(4*a))
 pts.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,k*32*Math.cos(3*a)))}
 curve(ring,pts,color,i===0?.84:.16)}
 const lights=[]
 for(let i=0;i<4;i++){
 const bead=new T.Group();ring.add(bead)
 const dot=new T.Mesh(new T.SphereGeometry(i?2:4,18,16),new T.MeshBasicMaterial({color:0xffffff}));bead.add(dot)
 flare(bead,color,i?38:100);flare(bead,color,i?18:45)
 lights.push(bead)}
 tracks.push({pivot,ring,radius,tilt,angle,lights})}
 const cloud=new T.Group();scene.add(cloud)
 for(let j=0;j<3;j++){
 const points=[]
 for(let i=0;i<1800;i++){
 const a=Math.random()*tau,r=188+Math.random()**2*88
 points.push(Math.cos(a)*r,Math.sin(a)*r,(Math.random()-.5)*210)}
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(points,3))
 cloud.add(new T.Points(geom,new T.PointsMaterial({size:[1.1,1.6,2.4][j],color:[0x80ecff,0xb599ff,0x5dbaff][j],transparent:true,opacity:[.62,.46,.33][j],depthWrite:false})))}
 for(let i=0;i<120;i++){
 const a=tau*i/120,r=181,l=i%5===0?7:2
 curve(scene,[r,r+l].map(d=>new T.Vector3(Math.cos(a)*d,Math.sin(a)*d,0)),0x91dfff,.64)}
 let t=0,dx=0,dy=0,u=0,v=0,drag,visible=true,frame,last
 function draw(){
 tracks.forEach(({pivot,ring,radius,tilt,angle,lights},i)=>{
 pivot.rotation.z=angle+Math.sin(t*.29+i)*.085+dx*.36+u*.17
 ring.rotation.x=tilt+Math.sin(dy+v*.55+t*.2)*.085
 ring.rotation.z=t*.08+dx
 lights.forEach((bead,j)=>{
 const a=[3.27,.21,1.7][i]+j*tau/4+t*(.33+i*.08)
 bead.position.set(Math.cos(a)*radius,Math.sin(a)*radius,0)})})
 cloud.rotation.set(Math.sin(t*.17+dy)*.32,dx+t*.09+u*.22,t*.05)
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
