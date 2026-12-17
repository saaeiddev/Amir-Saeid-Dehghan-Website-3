import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $=s=>document.querySelector(s);
const projects=[
["Interactive 3D Childhood Game Nostalgia","Games · 3D World","A playful interactive 3D journey through the games and memories that shaped a generation.","https://saaeiddev.github.io/Video-Game-Nostalgia-/","console"],
["3D Car Engine Explorer","Automotive · Engineering","Explore a detailed 3D car engine and its mechanical systems.","https://amirsaeiddehghan.ir/engine-lab/","engine"],
["3D Human Brain Atlas","Neuroscience · 3D Anatomy","An interactive atlas for exploring the human brain and its structures.","https://saaeiddev.github.io/Neuro-Vista/neurovista-atlas/#/","brain"],
["Galaxy Velocity: Combat Racers","Game · Racing","A playable sci-fi combat racing experience.","https://saaeiddev.github.io/Galaxy-Velocity-Combat-Racers/","race"],
["Azadi Studio","Creative Studio","A creative studio for ideas, visual storytelling and digital experiences.","https://azadistudio.ir/","film"],
["Interactive 3D Human Eye Anatomy","Anatomy · Education","An interactive 3D exploration of the human eye and visual system.","https://saaeiddev.github.io/Eye/#top","eye"],
["Interactive 3D Video Game Museum","Games · Digital Museum","A digital museum celebrating video game history, hardware and culture.","https://saaeiddev.github.io/Interactive-Museum-of-Games/#games","arcade"],
["Iranian Dubbing Artists Gallery","Cinema · Voice","An interactive gallery dedicated to Iranian dubbing artists.","https://saaeiddev.github.io/Doobleh/","mic"],
["My Cat","Personal · 3D Experience","A small interactive 3D experience inspired by Mocha.","https://saaeiddev.github.io/my-cat/","cat"],
["GearWorks — Auto Service","Automotive · 3D","A cinematic interactive automotive workshop experience.","https://saaeiddev.github.io/GearWorks-/","wrench"],
["MindWave — Neurofeedback Platform","Neuroscience · Web App","An interactive neurofeedback platform and dashboard concept.","https://saaeiddev.github.io/MindWave/?v=601881e#Dashboard","brain"],
["Device Repair — 3D Hardware Explorer","Technology · Education","Explore the components and systems inside everyday devices.","https://saaeiddev.github.io/Device-Repair-/","phone"],
["AMIR SAEID DEHGHAN — PERSONAL DESKTOP","Personal Website · macOS","A desktop-inspired personal portfolio with folders, windows and interactive navigation.","https://saaeiddev.github.io/Amir-Saeid-Dehghan-Website-2-/","desktop"],
["Camera — Interactive 3D Camera Explorer","Photography · 3D","Explore a detailed interactive camera experience.","https://saaeiddev.github.io/Camera/","camera"],
["Lovely iPhone — Interactive 3D iPhone Experience","Technology · 3D","An interactive 3D exploration of the iPhone.","https://saaeiddev.github.io/Lovely-iPhone-/","phone"],
["My Health — Personal Wellness & Joy App","Wellness · Web App","A personal wellness and lifestyle web experience.","https://saaeiddev.github.io/My-Health-App-/","heart"],
["IVI — Interactive 3D Vehicle Simulator","Automotive · Simulation","Explore a 3D vehicle, engine bay and diagnostic systems.","https://saaeiddev.github.io/IVI/","car"],
["SAEID & MOCHA","Game · Endless Runner","A playable jetpack endless-runner adventure.","https://saaeiddev.github.io/Saeid-Mocha-/","cat"],
["World Explorer — Interactive 3D Globe","Geography · 3D","An interactive globe for exploring our world and its countries.","https://saaeiddev.github.io/World-Explorer-/","globe"],
["3D Product Manual — Interactive Product Explorer","Product · 3D","An interactive 3D product manual and exploration experience.","https://saaeiddev.github.io/3D-Product-Manual-Project/","box"],
["3D Automotive Dashboard Lab","Automotive · Interface","An interactive 3D automotive cockpit and dashboard experience.","https://saaeiddev.github.io/3D-Automotive-Dashboard-Lab/","dashboard"],
["Chaos Legends","Game · 3D Action","A playable third-person fantasy action shooter.","https://saaeiddev.github.io/Chaos-Legends/","sword"],
["AI Playground — Interactive 3D Neural Network Lab","AI · Neural Networks","Explore artificial neurons and neural network systems in 3D.","https://saaeiddev.github.io/AI-Playground-/","brain"],
["NeuroSeed AI — Iris Neural Network Lab","AI · Machine Learning","An interactive iris classification and neuron explorer.","https://saaeiddev.github.io/NeuroSeed-Iris-AI/","flower"],
["Neuroforge — AI MRI Analyzer","AI · Medical Imaging","An interactive 3D MRI viewer and anatomical atlas concept.","https://saaeiddev.github.io/AI-MRI-Analyzer/","scan"],
["Investverse — Interactive 3D Investment World","Finance · 3D","Explore investment methods through an interactive 3D world.","https://saaeiddev.github.io/Investverse/","chart"],
["Robotics Nexus — Interactive 3D Robotics Lab","Robotics · 3D","Explore and learn with interactive robotic systems.","https://saaeiddev.github.io/Robotics-Lab-3D/","robot"],
["Game Mechanics Lab — Interactive 3D Game Development Lab","Game Development · 3D","Explore physics, character controls and game AI.","https://saaeiddev.github.io/Game-Mechanics-Lab/","controller"],
["Cozy Game Station — Interactive Gaming Experience","Games · Interactive","Explore game genres in a cozy rainy-night setting.","https://saaeiddev.github.io/Cozy-Game-Station/","console"],
["ATOM — The Structure of Matter","Science · 3D","Explore atomic models, orbitals and the periodic table.","https://saaeiddev.github.io/Atom/","atom"],
["3D Biology Class — Interactive Biology Lab","Biology · Education","Explore cells, neurons and biology in an interactive 3D lab.","https://saaeiddev.github.io/3d-biology-class-/","cell"],
["Saeid Words — Personal Dictionary","Language · Web App","A personal interactive dictionary for words and meanings.","https://saaeiddev.github.io/Saeid-Words/","book"],
["NeuroVerse — Human Mind & Artificial Intelligence","AI · Neuroscience","An interactive experience connecting the human brain and artificial intelligence.","https://saaeiddev.github.io/Neuro-verse/","brain"],
["Generative AI — Interactive Learning Playground","AI · Education","Explore generative AI types, models and how they work.","https://saaeiddev.github.io/Generative-AI/","ai"],
["Saeid House — Interactive 3D Dollhouse","3D · Architecture","Explore a cozy interactive 3D home.","https://saaeiddev.github.io/Saeid-House/","house"]
];
const courses=[
["High School Diploma in Mathematics and Physics","Mathematics & Physics"],["Bachelor’s Degree in Directing","Islamic Azad University"],["Network+","Tehran Technical Complex"],["Python Programming Language","Tehran Technical Complex"],["Fundamentals of Digital Marketing","Google"],["UI Design","Faradars"],["Cognitive Science","Faradars"],["Applied AI Foundations","OpenAI"],["International Driving Permit (IDP)","Touring & Automobile Club of the Islamic Republic of Iran"],["Filmmaking with Majid Barzegar","Karnameh Institute"],["Advanced Film Directing with Shahram Mokri","Karnameh Institute"],["Apple Teacher","Apple Education"]
];
const links=[["Instagram","https://instagram.com/saeidartz"],["Behance","https://behance.net/amirsaeid"],["YouTube","https://youtube.com/@saeidworld"],["LinkedIn","https://linkedin.com/in/amirsaeiddehghan"],["GitHub","https://github.com/saaeiddev"],["SoundCloud","https://on.soundcloud.com/F6xwAihrUE5XmLXfnP"]];
const sections=[
{id:"about",label:"ABOUT ME",x:-33,z:-28},{id:"expertise",label:"EXPERTISE",x:0,z:-35},{id:"courses",label:"COURSES & CERTIFICATIONS",x:34,z:-26},
{id:"portfolio",label:"PORTFOLIO",x:-34,z:22},{id:"projects",label:"WEBSITES & PROJECTS",x:0,z:32},{id:"books",label:"MY BOOKS",x:34,z:22},{id:"contact",label:"CONTACT",x:0,z:58}
];
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ac8d0);scene.fog=new THREE.FogExp2(0x9ac8d0,.009);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,700);
const renderer=new THREE.WebGLRenderer({canvas:$('#scene'),antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
scene.add(new THREE.HemisphereLight(0xe9f8ff,0x6e725d,2.1));
const sun=new THREE.DirectionalLight(0xfff2d7,3.2);sun.position.set(-35,70,30);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;scene.add(sun);
const mat=(color,rough=.7,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(260,260),mat(0x779b83));ground.rotation.x=-Math.PI/2;ground.position.y=-.18;ground.receiveShadow=true;scene.add(ground);
const grid=new THREE.GridHelper(250,100,0x638b7d,0x89a99a);grid.position.y=-.15;grid.material.transparent=true;grid.material.opacity=.2;scene.add(grid);
function box(parent,x,y,z,sx,sy,sz,color,round=0){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color,.45));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function cyl(parent,x,y,z,r1,r2,h,color,seg=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),mat(color));m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function makeTree(x,z,scale=1){const g=new THREE.Group();cyl(g,0,1.1,0,.18,.26,2.2,0x73583d,8);for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.IcosahedronGeometry((1.1-i*.16)*scale,1),mat([0x5c9271,0x79a77a,0x9dbb83][i]));t.position.set((i-1)*.22,(2.1+i*.62)*scale,0);t.castShadow=true;g.add(t)}g.position.set(x,0,z);scene.add(g)}
for(let i=0;i<65;i++){const x=(Math.random()-.5)*210,z=(Math.random()-.5)*210;if(Math.abs(x)<48&&Math.abs(z)<70)continue;makeTree(x,z,.65+Math.random()*.65)}
// Playful, architected landscape: roads, pastel landmarks and seven portfolio districts.
const roadMat=mat(0x343f48,.94);function road(x,z,w,d){const r=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),roadMat);r.position.set(x,-.08,z);r.receiveShadow=true;scene.add(r);for(let p=-d/2+2;p<d/2;p+=5){const dash=new THREE.Mesh(new THREE.BoxGeometry(.13,.02,1.8),mat(0xd7d9bd));dash.position.set(x,.0,z+p);scene.add(dash)}}
road(0,0,12,150);road(0,0,120,12);
for(const s of sections){const pad=new THREE.Mesh(new THREE.CylinderGeometry(9,10,.7,32),mat(0xd7c6a0));pad.position.set(s.x,-.1,s.z);pad.receiveShadow=true;pad.castShadow=true;scene.add(pad);const ring=new THREE.Mesh(new THREE.TorusGeometry(8.4,.12,8,64),new THREE.MeshStandardMaterial({color:0xd8ff67,emissive:0x8ea83a,emissiveIntensity:.55}));ring.rotation.x=Math.PI/2;ring.position.set(s.x,.32,s.z);scene.add(ring);for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,2.4,8),mat(0x445b65));p.position.set(s.x+Math.cos(i*Math.PI/2)*7.3,1.2,s.z+Math.sin(i*Math.PI/2)*7.3);scene.add(p);const l=new THREE.PointLight(0xd8ff67,1.1,7);l.position.set(p.position.x,2.5,p.position.z);scene.add(l)}}
function makeLabel(text){const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='rgba(16,25,33,.88)';ctx.fillRect(0,0,512,96);ctx.strokeStyle='#d8ff67';ctx.lineWidth=3;ctx.strokeRect(2,2,508,92);ctx.fillStyle='#d8ff67';ctx.font='bold 26px Manrope';ctx.textAlign='center';ctx.fillText(text.toUpperCase(),256,58);const tex=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));s.scale.set(8,1.5,1);return s}
sections.forEach(s=>{const label=makeLabel(s.label);label.position.set(s.x,4.6,s.z);scene.add(label)});
function projectModel(type){const g=new THREE.Group();const gold=mat(0xd8ff67,.3,.25),dark=mat(0x253744,.38,.2),white=mat(0xdce8e8,.25,.1),blue=mat(0x5daac2,.25,.2),orange=mat(0xf08d55,.35,.1);
const sph=(x,y,z,r,c=blue)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),c);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
if(type==='brain'){sph(-.45,.7,0,.62,white);sph(.35,.7,0,.62,white);for(let i=0;i<18;i++){const a=i*2.4;sph(Math.cos(a)*.62,.7+Math.sin(a*1.7)*.42,Math.sin(a)*.55,.07,gold)}}
else if(type==='globe'){const m=new THREE.Mesh(new THREE.SphereGeometry(.95,28,20),blue);g.add(m);for(let i=0;i<5;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.96,.018,5,60),gold);t.rotation.set(Math.PI/2,0,i*.38);g.add(t)}}
else if(type==='eye'){sph(0,.7,0,.9,white);sph(0,.7,.73,.43,blue);sph(0,.7,1.02,.2,dark)}
else if(type==='engine'||type==='wrench'){box(g,0,.7,0,1.3,1.1,1.1,dark);for(let i=0;i<4;i++){cyl(g,-.45+i*.3,1.45,0,.12,.12,.9,orange,12)}}
else if(type==='car'||type==='race'||type==='dashboard'){box(g,0,.5,0,2.2,.65,1.2,orange);const roof=box(g,0,1.02,-.05,1.1,.48,1,blue);for(const x of [-.7,.7])for(const z of [-.57,.57]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.17,20),dark);w.rotation.x=Math.PI/2;w.position.set(x,.28,z);g.add(w)}}
else if(type==='robot'||type==='controller'||type==='arcade'){box(g,0,.7,0,.8,1.25,.55,blue);sph(0,1.55,0,.42,white);for(const x of [-.62,.62]){cyl(g,x,.6,0,.12,.12,.85,gold,12)}}
else if(type==='camera'){box(g,0,.65,0,1.5,.9,.8,dark);cyl(g,0,.68,.5,.42,.42,.28,blue,24);cyl(g,0,.68,.67,.23,.23,.08,gold,24)}
else if(type==='atom'||type==='cell'||type==='flower'){sph(0,.7,0,.3,gold);for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.85,.035,8,40),blue);t.rotation.set(i*.9,i*1.1,0);g.add(t)}}
else if(type==='house'){const base=box(g,0,.65,0,1.6,1.3,1.4,white);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.25,.9,4),orange);roof.rotation.y=Math.PI/4;roof.position.y=1.75;g.add(roof);box(g,0,.45,.72,.4,.75,.05,dark)}
else if(type==='film'||type==='mic'){box(g,0,.8,0,1.1,.9,.25,dark);for(let x=-.55;x<=.55;x+=.18)for(let y=.5;y<=1.1;y+=.2){const q=new THREE.Mesh(new THREE.CircleGeometry(.045,8),gold);q.position.set(x,y,.14);g.add(q)}}
else if(type==='cat'){sph(-.25,.6,0,.42,orange);sph(.25,.6,0,.42,orange);sph(0,1,0,.48,orange);for(const x of [-.3,.3]){const ear=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,4),orange);ear.position.set(x,1.43,0);g.add(ear)}}
else if(type==='phone'||type==='desktop'||type==='scan'||type==='ai'||type==='box'||type==='book'||type==='heart'||type==='chart'){const m=box(g,0,.8,0,.95,1.55,.22,dark);const screen=box(g,0,.84,.13,.79,1.2,.025,type==='heart'?0xef8490:blue);if(type==='ai'){for(let i=0;i<6;i++)sph((Math.random()-.5)*1,.8+Math.random(),.35,.08,gold)}}
else if(type==='sword'){const blade=box(g,0,1,0,.18,1.7,.16,white);blade.rotation.z=.2;box(g,0,.25,0,.75,.13,.25,gold)}
else {sph(0,.7,0,.72,blue);for(let i=0;i<4;i++){const b=box(g,Math.cos(i*1.57)*.7,.7,Math.sin(i*1.57)*.7,.35,.35,.35,gold);b.rotation.y=i}}
const base=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.55,.22,32),mat(0x273641));base.position.y=.12;base.receiveShadow=true;g.add(base);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
const projectObjects=[];
projects.forEach((p,i)=>{const angle=(i%9)/9*Math.PI*2;const ring=Math.floor(i/9);const x=Math.cos(angle)*(22+ring*15)+(ring%2?8:-8);const z=Math.sin(angle)*(22+ring*15)+(ring%2?-12:10);const group=projectModel(p[4]);group.position.set(x,0,z);group.scale.setScalar(1.15);group.userData.project=i;scene.add(group);const label=makeLabel(p[0].split(' — ')[0].slice(0,25));label.scale.set(6.2,1.15,1);label.position.set(x,3.7,z);scene.add(label);projectObjects.push(group)});
const car=new THREE.Group();scene.add(car);car.position.set(0,.15,7);
function buildFallbackCar(){const body=mat(0xb8d2d8,.22,.55),glass=new THREE.MeshPhysicalMaterial({color:0x172e3b,metalness:.45,roughness:.12,clearcoat:1}),rubber=mat(0x111519,.85),chrome=mat(0xc5d2d0,.22,.8),lamp=new THREE.MeshStandardMaterial({color:0xf7f2d8,emissive:0xffedb0,emissiveIntensity:2});
const shell=new THREE.Mesh(new THREE.BoxGeometry(2.05,.62,4.25),body);shell.position.y=.78;shell.castShadow=true;car.add(shell);
const hood=new THREE.Mesh(new THREE.BoxGeometry(1.92,.22,1.05),body);hood.position.set(0,1.03,-1.5);car.add(hood);
const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.65,.68,1.95),glass);cabin.position.set(0,1.35,.05);cabin.castShadow=true;car.add(cabin);
const roof=new THREE.Mesh(new THREE.BoxGeometry(1.62,.12,1.65),body);roof.position.set(0,1.72,.02);car.add(roof);
const bumper=box(car,0,.55,-2.16,2.05,.18,.16,0x25323a);box(car,0,.55,2.16,2.05,.18,.16,0x25323a);
for(const z of [-1.85,1.65])for(const x of [-1,1]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.28,32),rubber);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.48,z);wheel.castShadow=true;car.add(wheel);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.3,24),chrome);hub.rotation.z=Math.PI/2;hub.position.copy(wheel.position);car.add(hub)}
for(const x of [-.68,.68]){const h=new THREE.Mesh(new THREE.BoxGeometry(.42,.2,.06),lamp);h.position.set(x,.86,-2.15);car.add(h)}
box(car,0,.75,-2.25,1.25,.16,.06,0x19252c);const stripe=box(car,0,1.1,-1.5,.09,.015,1.1,0xd8ff67);return car}
const fallback=buildFallbackCar();fallback.visible=true;
let carModel=null;
const loader=new GLTFLoader();loader.load('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CarConcept/glTF-Binary/CarConcept.glb',g=>{carModel=g.scene;const b=new THREE.Box3().setFromObject(carModel);const size=b.getSize(new THREE.Vector3());const scale=4.4/Math.max(size.x,size.y,size.z);carModel.scale.setScalar(scale);const center=b.getCenter(new THREE.Vector3());carModel.position.set(-center.x*scale,-b.min.y*scale,-center.z*scale);carModel.rotation.y=Math.PI;carModel.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});car.add(carModel);fallback.visible=false;$('#load-status').textContent='VEHICLE MODEL LOADED'},undefined,()=>{$('#load-status').textContent='WORLD READY'});
const keys={};let started=false,speed=0,steer=0,heading=0,vertical=0,jumping=false,selected=null,discovered=new Set();const clock=new THREE.Clock();const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
function notify(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(notify.t);notify.t=setTimeout(()=>el.classList.remove('show'),2200)}
function showProject(i){const p=projects[i];if(!p)return;selected=i;discovered.add(i);$('#project-tag').textContent=p[1];$('#project-title').textContent=p[0];$('#project-description').textContent=p[2];$('#project-link').href=p[3];$('#project-card').classList.add('open');$('#project-number').textContent=String(i+1).padStart(2,'0');$('#discovered-count').textContent=String(discovered.size).padStart(2,'0')+' / 34';notify('PROJECT DISCOVERED')}
function closeProject(){$('#project-card').classList.remove('open');selected=null}
function contentFor(id){const wrap=(eyebrow,title,body)=>'<div class="eyebrow">'+eyebrow+'</div><h2>'+title+'</h2>'+body;
if(id==='about')return wrap('01 / THE ARTIST','AMIR SAEID<br>DEHGHAN','<p>Amir Saeid Dehghan is a Multimedia Artist born in Tehran in 1998. He studied Directing at Islamic Azad University, developing his creative practice across visual storytelling, digital art, graphic design, cinematography, animation, VFX and interactive experiences.</p><p>His work explores the intersection of art and technology, transforming ideas into cinematic visual experiences and imaginative digital worlds.</p><div class="socials">'+links.map(x=>'<a href="'+x[1]+'" target="_blank" rel="noopener">'+x[0]+' ↗</a>').join('')+'</div>');
if(id==='expertise')return wrap('02 / CRAFT','EXPERTISE','<div class="modal-grid">'+[['Art Direction','Creative concepts, visual identities and cinematic worlds.'],['Motion & VFX','Animation, visual effects and dynamic imagery.'],['Digital & UI','Interactive interfaces and digital experiences.']].map(x=>'<div class="info-card"><small>CREATIVE PRACTICE</small><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>').join('')+'</div>');
if(id==='courses')return wrap('03 / LEARNING','COURSES & CERTIFICATIONS','<div class="modal-grid">'+courses.map((x,i)=>'<div class="info-card"><small>'+String(i+1).padStart(2,'0')+' / CERTIFICATION</small><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>').join('')+'</div>');
if(id==='portfolio')return wrap('04 / SELECTED WORK','PORTFOLIO','<div class="modal-grid">'+[['Visual Design','Creative Worlds'],['Motion / VFX','Cinematic Motion'],['Technology','Digital Futures'],['Interactive','Creative Universe']].map(x=>'<div class="info-card"><small>'+x[0]+'</small><h3>'+x[1]+'</h3><p>Visual storytelling and creative exploration.</p></div>').join('')+'</div>');
if(id==='projects')return wrap('05 / DIGITAL WORLDS','MY WEBSITES & PROJECTS','<p>Every project is a destination in this world. Select any project marker or open it directly below.</p><div class="modal-grid">'+projects.map((p,i)=>'<a class="info-card" href="'+p[3]+'" target="_blank" rel="noopener"><small>'+String(i+1).padStart(2,'0')+' / '+p[1]+'</small><h3>'+p[0]+'</h3><p>'+p[2]+'</p></a>').join('')+'</div>');
if(id==='books')return wrap('06 / PUBLICATION','MY BOOKS','<div class="info-card"><small>BOOK PROJECT · IN DEVELOPMENT</small><h3>Multimedia</h3><p>A book by Amir Saeid Dehghan exploring multimedia art, visual storytelling, creativity and the intersection of art and technology.</p><a href="https://saaeiddev.github.io/Multimedia-Article/index.html" target="_blank" rel="noopener">EXPLORE MULTIMEDIA ↗</a></div>');
return wrap('07 / GET IN TOUCH','LET’S CREATE<br>SOMETHING EXTRAORDINARY.','<p>For creative direction, multimedia projects, visual design and collaborations.</p><p><a href="mailto:hello@amirsaeiddehghan.ir">hello@amirsaeiddehghan.ir ↗</a></p><div class="socials">'+links.map(x=>'<a href="'+x[1]+'" target="_blank" rel="noopener">'+x[0]+' ↗</a>').join('')+'</div>');
}
function openSection(id){$('#modal-content').innerHTML=contentFor(id);$('#modal-backdrop').classList.add('open');$('#side-menu').classList.remove('open');$('#map-panel').classList.remove('open');}
function nearestProject(){let best=-1,dist=1e9;projects.forEach((p,i)=>{const o=projectObjects[i];const d=car.position.distanceTo(o.position);if(d<dist){dist=d;best=i}});if(dist<8)showProject(best);else notify('GET CLOSER TO A PROJECT MARKER')}
function activate(){let best=null,dist=1e9;for(const s of sections){const d=Math.hypot(car.position.x-s.x,car.position.z-s.z);if(d<dist){dist=d;best=s}}if(best&&dist<10)openSection(best.id);else nearestProject()}
function goto(x,z){const dx=x-car.position.x,dz=z-car.position.z;heading=Math.atan2(-dx,-dz);speed=0;notify('DESTINATION SET')}
$('#map-list').innerHTML=sections.map(s=>'<button class="map-row" data-dest="'+s.id+'">'+s.label+' <span>↗</span></button>').join('');
$('#map-list').addEventListener('click',e=>{const b=e.target.closest('[data-dest]');if(!b)return;const s=sections.find(x=>x.id===b.dataset.dest);if(s)goto(s.x,s.z);$('#map-panel').classList.remove('open')});
$('#start-drive').addEventListener('click',()=>{started=true;$('#intro').classList.add('hidden');$('#hud').classList.add('visible');$('#controls-hint').classList.add('visible');$('#mobile-controls').classList.add('visible');notify('YOU ARE IN CONTROL — EXPLORE THE WORLD')});
$('#brand-home').addEventListener('click',e=>{e.preventDefault();car.position.set(0,.15,7);heading=0;speed=0;started=false;$('#intro').classList.remove('hidden');$('#hud').classList.remove('visible');$('#controls-hint').classList.remove('visible');$('#mobile-controls').classList.remove('visible');closeProject();$('#modal-backdrop').classList.remove('open')});
$('#menu-toggle').onclick=()=>$('#side-menu').classList.add('open');$('#close-menu').onclick=()=>$('#side-menu').classList.remove('open');
$('#side-menu').addEventListener('click',e=>{const b=e.target.closest('[data-section]');if(b)openSection(b.dataset.section)});
$('#map-toggle').onclick=()=>$('#map-panel').classList.toggle('open');$('#sound-toggle').onclick=()=>{const on=$('#sound-state').textContent==='OFF';$('#sound-state').textContent=on?'ON':'OFF';notify(on?'SOUND ENABLED':'SOUND MUTED')};
$('#modal-close').onclick=()=>$('#modal-backdrop').classList.remove('open');$('#modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')$('#modal-backdrop').classList.remove('open')});$('#project-close').onclick=closeProject;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$('#'+b.dataset.close).classList.remove('open'));
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key==='Enter'&&started)activate();if(e.key.toLowerCase()==='m')$('#map-panel').classList.toggle('open');if(e.key==='Escape'){closeProject();$('#modal-backdrop').classList.remove('open');$('#side-menu').classList.remove('open');$('#map-panel').classList.remove('open')}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('.mobile-controls button').forEach(b=>{const k=b.dataset.key.toLowerCase();b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))});
$('#scene').addEventListener('pointerdown',e=>{if(!started)return;pointer.x=(e.clientX/innerWidth)*2-1;pointer.y=-(e.clientY/innerHeight)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(projectObjects,true);if(hits.length){let o=hits[0].object;while(o&&!Number.isInteger(o.userData.project))o=o.parent;if(o)showProject(o.userData.project)}});
function update(dt){if(!started)return;const forward=keys.w||keys.arrowup,back=keys.s||keys.arrowdown,left=keys.a||keys.arrowleft,right=keys.d||keys.arrowright,boost=keys.shift;
const target=forward? (boost?24:13):back?-8:0;speed=THREE.MathUtils.damp(speed,target,forward||back?2.2:1.6,dt);steer=THREE.MathUtils.damp(steer,(left?1:0)-(right?1:0),5,dt);if(Math.abs(speed)>.15)heading+=steer*dt*(.8+Math.abs(speed)*.055)*Math.sign(speed);
car.rotation.y=heading;car.position.x+=-Math.sin(heading)*speed*dt;car.position.z+=-Math.cos(heading)*speed*dt;car.position.x=THREE.MathUtils.clamp(car.position.x,-112,112);car.position.z=THREE.MathUtils.clamp(car.position.z,-112,112);
if(keys[' ']&&!jumping){jumping=true;vertical=7}if(jumping){car.position.y+=vertical*dt;vertical-=18*dt;if(car.position.y<=.15){car.position.y=.15;jumping=false;vertical=0}}
$('#speed-value').textContent=String(Math.round(Math.abs(speed)*7)).padStart(3,'0');
}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);update(dt);const target=new THREE.Vector3(car.position.x,car.position.y+1.1,car.position.z);const behind=new THREE.Vector3(Math.sin(heading)*10,6.3,Math.cos(heading)*10);camera.position.lerp(target.clone().add(behind),1-Math.pow(.001,dt));camera.lookAt(target.clone().add(new THREE.Vector3(0,.5,0)));for(const p of projectObjects){p.rotation.y+=dt*.15}renderer.render(scene,camera)}
animate();
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2))}addEventListener('resize',resize);
$('#load-progress').style.width='100%';setTimeout(()=>$('#loading').classList.add('done'),900);
