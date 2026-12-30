const $=s=>document.querySelector(s)
const icon=id=>'<svg><use href="#'+id+'"/></svg>'
const projects=[
 ['Redrob Ranker','redrob-ranker','AI & ML','Python · Pyodide · scikit-learn','#e4dfff','Compare a job description with 24 fictional profiles or import up to 500 of your own. The Python ranker runs in a browser worker, combines skill and experience scores with text similarity, and explains each result in an exportable table.'],
 ['FallSense AI','fallsenseai','AI & ML','Python · OpenCV · YOLOv8','#cde5ff','My Python pipeline uses 17 body keypoints and a random forest to classify five postures. The separate browser demo uses MediaPipe to visualize posture from a webcam. It is an experiment, with no emergency alerts.','FallSenseAI'],
 ['SMS Spam Classifier','sms-spam-classifier','AI & ML','Python · TF-IDF · JavaScript','#dff1c7','Try a sample or paste a text message to see which words influence the prediction. I trained a logistic regression model and moved inference into JavaScript so messages stay on your device. The model achieved 97.4% precision and 94.1% recall on 1,017 scored test messages.'],
 ['PrimeTrade','primetrade-tasks','Web apps','Node.js · Express · MongoDB','#ffe3bf','Search tasks, change their status and explore the dashboard with sample data. The repository contains the full API with 16 endpoints, role-based access, token authentication and server-side pagination.','primetrade-api'],
 ['Neural City Dashboard','neural-city-dashboard','Data tools','pandas · JavaScript · Chart.js','#d1eae7','Explore a snapshot of 262 cities. I prepared the data with pandas and built a searchable table and charts to compare cities without writing a query.'],
 ['HealthTrack','healthtrack-web','Web apps','Flask · MySQL · Chart.js','#e8dcff','Explore the patient and doctor dashboards with sample records. The project includes health charts, messaging and report exports. Use fictional data in the demo.','healthtrackweb'],
 ['Log Report','log-report','Data tools','Python · JavaScript · JSON','#ffdfca','Find the most requested path and count requests and unique IP addresses in Apache access logs. The browser version processes the file locally and exports a JSON summary. The repository includes the Python implementation.'],
 ['Nidhi','personal-finance','Web apps','HTML · JSP · MySQL','#daedff','A team project for managing personal finances. I worked on the HTML front end for the Java and MySQL application. The demo lets you explore the interface in your browser.','PERSONAL-FINANCE-MANAGER'],
 ['CSA Market','csa-market','Web apps','Node.js · Express · MySQL','#deeec5','Explore a farm marketplace from the buyer and farmer perspectives. The demo shows both sides of the marketplace with sample data, and the repository includes the Express and MySQL application.','CSA']
]
const modal=$('#modal')
function show([title,id,category,stack,color,description,repo=id]){
 const live=id==='redrob-ranker'?'https://prathamkishor1.github.io/redrob-ranker/':'https://'+id+'-prathamkishor1.netlify.app/'
 $('#detail').innerHTML='<img src="assets/'+id+'.jpg" alt="'+title+' interface"><h2 id="project-title">'+title+'</h2><small>'+stack+'</small><p>'+description+'</p><div class="actions"><a class="pill blue" target="_blank" rel="noopener" href="'+live+'">Live demo '+icon('arrow')+'</a><a class="pill outline" target="_blank" rel="noopener" href="https://github.com/prathamkishor1/'+repo+'">GitHub '+icon('gh')+'</a></div>'
 modal.showModal();modal.scrollTop=0
}
$('#dismiss').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
let expanded=false,category='All'
const more=$('#more')
function render(){
 const list=projects.filter(p=>category==='All'||category===p[2])
 more.hidden=list.length<=4
 more.innerHTML=expanded?'Show fewer ↑':'More projects '+icon('down')
 more.setAttribute('aria-expanded',expanded)
 $('#cards').replaceChildren(...list.slice(0,expanded?list.length:4).map(p=>{
 const [title,id,,stack,color]=p,b=document.createElement('button');b.className='card'
 b.innerHTML='<span class="shot" style="background:'+color+'"><img loading="lazy" src="assets/'+id+'.jpg" alt=""></span><strong>'+title+icon('arrow')+'</strong><span>'+stack+'</span>'
 b.onclick=()=>show(p)
 b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',(0.5-(e.clientY-r.y)/r.height)*10+'deg');b.style.setProperty('--y',((e.clientX-r.x)/r.width-.5)*11+'deg')}
 return b}))
}
render()
more.onclick=()=>{expanded=!expanded;render();if(!expanded)$('#projects').scrollIntoView();else $('#cards').children[4].focus({preventScroll:true})}
const filters=document.querySelectorAll('.filters button')
filters.forEach(b=>b.onclick=()=>{filters.forEach(x=>x.setAttribute('aria-pressed',x===b));category=b.textContent;expanded=false;render()})
$('#year').textContent=new Date().getFullYear()
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('.email a').textContent);$('#copied').textContent='Copied!'}catch{$('#copied').textContent='Select the address to copy it'}setTimeout(()=>$('#copied').textContent='',2300)}
function theme(dark){document.documentElement.classList.toggle('dark',dark);$('#theme').setAttribute('aria-pressed',dark);$('#theme').innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':moon}
const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
function refresh(){ $('#local').textContent=time.format(new Date())+' IST' }
refresh();setInterval(refresh,15000)
const moon=$('#theme').innerHTML
try{theme(localStorage.theme!=='light')}catch{}
$('#theme').onclick=()=>{theme(!document.documentElement.classList.contains('dark'));try{localStorage.theme=document.documentElement.className||'light'}catch{}}
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const group=document.createElement('div')
group.innerHTML=['Python','JavaScript','Java','OpenCV','Node.js','MySQL','scikit-learn','Flask','MongoDB','Three.js'].map(x=>icon('star')+x).join('')
const twin=group.cloneNode(true);twin.setAttribute('aria-hidden',true);$('#belt').append(group,twin)
const motion=$('#motion'),pause=motion.innerHTML
function toggle(stop){
 document.body.classList.toggle('paused',stop)
 motion.innerHTML=stop?'<svg viewBox="0 0 24 24"><path d="M6 4v16l14-8Z"/></svg>':pause
 motion.title=stop?'Play animation':'Pause animation';motion.setAttribute('aria-label',motion.title)
 document.dispatchEvent(new Event('motion'))
}
toggle(matchMedia('(prefers-reduced-motion: reduce)').matches)
motion.onclick=()=>toggle(!document.body.classList.contains('paused'))
import('./scene.js').then(m=>m.start($('#world'))).catch(()=>{$('.hint').hidden=true;$('#world').style.cursor='auto'})
const credentials=[...document.querySelectorAll('#certList li')]
const searchCert=$('#certSearch'),topicCert=$('#certTopic'),toggleCert=$('#certToggle')
let allCerts=false
function displayCerts(){
 const words=searchCert.value.toLowerCase().trim().split(/\s+/)
 const results=credentials.filter(row=>{
  const text=row.textContent.toLowerCase()
  return (!topicCert.value||row.dataset.topic===topicCert.value)&&words.every(word=>text.includes(word))
 })
 const visible=allCerts||searchCert.value.trim()||topicCert.value?results:results.slice(0,8)
 credentials.forEach(row=>row.hidden=!visible.includes(row))
 $('#certCount').textContent=results.length?'Showing '+visible.length+' of '+results.length+' matching credentials':'No matches. Try another title, issuer or topic.'
 toggleCert.hidden=!!(topicCert.value||searchCert.value.trim())
 toggleCert.setAttribute('aria-expanded',allCerts)
 toggleCert.textContent=allCerts?'Show fewer':'Show all '+credentials.length+' credentials'
}
searchCert.oninput=topicCert.onchange=()=>{allCerts=false;displayCerts()}
toggleCert.onclick=()=>{
 allCerts=!allCerts
 displayCerts()
 if(!allCerts)$('#certifications').scrollIntoView()
 else {const next=credentials[8];next.tabIndex=-1;next.focus({preventScroll:true});next.scrollIntoView({block:'center'})}
}
displayCerts()

