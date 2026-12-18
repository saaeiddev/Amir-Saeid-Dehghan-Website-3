import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const $ = (selector) => document.querySelector(selector);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const damp = (a, b, lambda, dt) => THREE.MathUtils.damp(a, b, lambda, dt);

const projects = [
  {name:'Interactive 3D Childhood Game Nostalgia',category:'GAMES · 3D WORLD',description:'A playful interactive 3D journey through the games and memories that shaped a generation.',url:'https://saaeiddev.github.io/Video-Game-Nostalgia-/',asset:'console'},
  {name:'3D Car Engine Explorer',category:'AUTOMOTIVE · ENGINEERING',description:'Explore a detailed 3D car engine and its mechanical systems.',url:'https://amirsaeiddehghan.ir/engine-lab/',asset:'carProject'},
  {name:'3D Human Brain Atlas',category:'NEUROSCIENCE · 3D ANATOMY',description:'An interactive atlas for exploring the human brain and its structures.',url:'https://saaeiddev.github.io/Neuro-Vista/neurovista-atlas/#/',asset:'brain'},
  {name:'Galaxy Velocity: Combat Racers',category:'GAME · RACING',description:'A playable sci-fi combat racing experience.',url:'https://saaeiddev.github.io/Galaxy-Velocity-Combat-Racers/',asset:'carProject'},
  {name:'Azadi Studio',category:'CREATIVE STUDIO',description:'A creative studio for ideas, visual storytelling and digital experiences.',url:'https://azadistudio.ir/',asset:'camera'},
  {name:'Interactive 3D Human Eye Anatomy',category:'ANATOMY · EDUCATION',description:'An interactive 3D exploration of the human eye and visual system.',url:'https://saaeiddev.github.io/Eye/#top',asset:'eye'},
  {name:'Interactive 3D Video Game Museum',category:'GAMES · DIGITAL MUSEUM',description:'A digital museum celebrating video game history, hardware and culture.',url:'https://saaeiddev.github.io/Interactive-Museum-of-Games/#games',asset:'controller'},
  {name:'Iranian Dubbing Artists Gallery',category:'CINEMA · VOICE',description:'An interactive gallery dedicated to Iranian dubbing artists.',url:'https://saaeiddev.github.io/Doobleh/',asset:'mic'},
  {name:'My Cat',category:'PERSONAL · 3D EXPERIENCE',description:'A small interactive 3D experience inspired by Mocha.',url:'https://saaeiddev.github.io/my-cat/',asset:'cat'},
  {name:'GearWorks — Auto Service',category:'AUTOMOTIVE · 3D',description:'A cinematic interactive automotive workshop experience.',url:'https://saaeiddev.github.io/GearWorks-/',asset:'carProject'},
  {name:'MindWave — Neurofeedback Platform',category:'NEUROSCIENCE · WEB APP',description:'An interactive neurofeedback platform and dashboard concept.',url:'https://saaeiddev.github.io/MindWave/?v=601881e#Dashboard',asset:'brain'},
  {name:'Device Repair — 3D Hardware Explorer',category:'TECHNOLOGY · EDUCATION',description:'Explore the components and systems inside everyday devices.',url:'https://saaeiddev.github.io/Device-Repair-/',asset:'phone'},
  {name:'AMIR SAEID DEHGHAN — PERSONAL DESKTOP',category:'PERSONAL WEBSITE · MACOS',description:'A desktop-inspired personal portfolio with folders, windows and interactive navigation.',url:'https://saaeiddev.github.io/Amir-Saeid-Dehghan-Website-2-/',asset:'controller'},
  {name:'Camera — Interactive 3D Camera Explorer',category:'PHOTOGRAPHY · 3D',description:'Explore a detailed interactive camera experience.',url:'https://saaeiddev.github.io/Camera/',asset:'camera'},
  {name:'Lovely iPhone — Interactive 3D iPhone Experience',category:'TECHNOLOGY · 3D',description:'An interactive 3D exploration of the iPhone.',url:'https://saaeiddev.github.io/Lovely-iPhone-/',asset:'phone'},
  {name:'My Health — Personal Wellness & Joy App',category:'WELLNESS · WEB APP',description:'A personal wellness and lifestyle web experience.',url:'https://saaeiddev.github.io/My-Health-App-/',asset:'brain'},
  {name:'IVI — Interactive 3D Vehicle Simulator',category:'AUTOMOTIVE · SIMULATION',description:'Explore a 3D vehicle, engine bay and diagnostic systems.',url:'https://saaeiddev.github.io/IVI/',asset:'carProject'},
  {name:'SAEID & MOCHA',category:'GAME · ENDLESS RUNNER',description:'A playable jetpack endless-runner adventure.',url:'https://saaeiddev.github.io/Saeid-Mocha-/',asset:'cat'},
  {name:'World Explorer — Interactive 3D Globe',category:'GEOGRAPHY · 3D',description:'An interactive globe for exploring our world and its countries.',url:'https://saaeiddev.github.io/World-Explorer-/',asset:'globe'},
  {name:'3D Product Manual — Interactive Product Explorer',category:'PRODUCT · 3D',description:'An interactive 3D product manual and exploration experience.',url:'https://saaeiddev.github.io/3D-Product-Manual-Project/',asset:'phone'},
  {name:'3D Automotive Dashboard Lab',category:'AUTOMOTIVE · INTERFACE',description:'An interactive 3D automotive cockpit and dashboard experience.',url:'https://saaeiddev.github.io/3D-Automotive-Dashboard-Lab/',asset:'carProject'},
  {name:'Chaos Legends',category:'GAME · 3D ACTION',description:'A playable third-person fantasy action shooter.',url:'https://saaeiddev.github.io/Chaos-Legends/',asset:'robot'},
  {name:'AI Playground — Interactive 3D Neural Network Lab',category:'AI · NEURAL NETWORKS',description:'Explore artificial neurons and neural network systems in 3D.',url:'https://saaeiddev.github.io/AI-Playground-/',asset:'brain'},
  {name:'NeuroSeed AI — Iris Neural Network Lab',category:'AI · MACHINE LEARNING',description:'An interactive iris classification and neuron explorer.',url:'https://saaeiddev.github.io/NeuroSeed-Iris-AI/',asset:'eye'},
  {name:'Neuroforge — AI MRI Analyzer',category:'AI · MEDICAL IMAGING',description:'An interactive 3D MRI viewer and anatomical atlas concept.',url:'https://saaeiddev.github.io/AI-MRI-Analyzer/',asset:'brain'},
  {name:'Investverse — Interactive 3D Investment World',category:'FINANCE · 3D',description:'Explore investment methods through an interactive 3D world.',url:'https://saaeiddev.github.io/Investverse/',asset:'atom'},
  {name:'Robotics Nexus — Interactive 3D Robotics Lab',category:'ROBOTICS · 3D',description:'Explore and learn with interactive robotic systems.',url:'https://saaeiddev.github.io/Robotics-Lab-3D/',asset:'robot'},
  {name:'Game Mechanics Lab — Interactive 3D Game Development Lab',category:'GAME DEVELOPMENT · 3D',description:'Explore physics, character controls and game AI.',url:'https://saaeiddev.github.io/Game-Mechanics-Lab/',asset:'controller'},
  {name:'Cozy Game Station — Interactive Gaming Experience',category:'GAMES · INTERACTIVE',description:'Explore game genres in a cozy rainy-night setting.',url:'https://saaeiddev.github.io/Cozy-Game-Station/',asset:'console'},
  {name:'ATOM — The Structure of Matter',category:'SCIENCE · 3D',description:'Explore atomic models, orbitals and the periodic table.',url:'https://saaeiddev.github.io/Atom/',asset:'atom'},
  {name:'3D Biology Class — Interactive Biology Lab',category:'BIOLOGY · EDUCATION',description:'Explore cells, neurons and biology in an interactive 3D lab.',url:'https://saaeiddev.github.io/3d-biology-class-/',asset:'brain'},
  {name:'Saeid Words — Personal Dictionary',category:'LANGUAGE · WEB APP',description:'A personal interactive dictionary for words and meanings.',url:'https://saaeiddev.github.io/Saeid-Words/',asset:'book'},
  {name:'NeuroVerse — Human Mind & Artificial Intelligence',category:'AI · NEUROSCIENCE',description:'An interactive experience connecting the human brain and artificial intelligence.',url:'https://saaeiddev.github.io/Neuro-verse/',asset:'brain'},
  {name:'Generative AI — Interactive Learning Playground',category:'AI · EDUCATION',description:'Explore generative AI types, models and how they work.',url:'https://saaeiddev.github.io/Generative-AI/',asset:'atom'},
  {name:'Saeid House — Interactive 3D Dollhouse',category:'3D · ARCHITECTURE',description:'Explore a cozy interactive 3D home.',url:'https://saaeiddev.github.io/Saeid-House/',asset:'house'}
];

const courses = [
  ['High School Diploma in Mathematics and Physics','Mathematics & Physics'],
  ['Bachelor’s Degree in Directing','Islamic Azad University'],
  ['Network+','Tehran Technical Complex'],
  ['Python Programming Language','Tehran Technical Complex'],
  ['Fundamentals of Digital Marketing','Google'],
  ['UI Design','Faradars'],
  ['Cognitive Science','Faradars'],
  ['Applied AI Foundations','OpenAI'],
  ['International Driving Permit (IDP)','Touring & Automobile Club of the Islamic Republic of Iran'],
  ['Filmmaking with Majid Barzegar','Karnameh Institute'],
  ['Advanced Film Directing with Shahram Mokri','Karnameh Institute'],
  ['Apple Teacher','Apple Education']
];

const socials = [
  ['Instagram','https://instagram.com/saeidartz'],
  ['Behance','https://behance.net/amirsaeid'],
  ['YouTube','https://youtube.com/@saeidworld'],
  ['LinkedIn','https://linkedin.com/in/amirsaeiddehghan'],
  ['GitHub','https://github.com/saaeiddev'],
  ['SoundCloud','https://on.soundcloud.com/F6xwAihrUE5XmLXfnP']
];

const sections = [
  {id:'about',label:'ABOUT ME',x:-42,z:-34,asset:'brain'},
  {id:'expertise',label:'EXPERTISE',x:0,z:-53,asset:'camera'},
  {id:'courses',label:'COURSES & CERTIFICATIONS',x:42,z:-34,asset:'atom'},
  {id:'portfolio',label:'PORTFOLIO',x:-47,z:28,asset:'camera'},
  {id:'projects',label:'WEBSITES & PROJECTS',x:0,z:48,asset:'controller'},
  {id:'books',label:'MY BOOKS',x:47,z:28,asset:'book'},
  {id:'contact',label:'CONTACT',x:0,z:80,asset:'mic'}
];

const ASSETS = {
  car:'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CarConcept/glTF-Binary/CarConcept.glb',
  carProject:'https://cdn.mint.gg/owned-artifacts/ccf62d51ba387661730e1a3e973722a0258295c9f859d4754fec6b9f4bd6a578',
  brain:'https://cdn.mint.gg/owned-artifacts/3d9baedfa0048146c5822d10afe9e1b92935e15fc7d230970c889ad32eab848c',
  eye:'https://cdn.mint.gg/owned-artifacts/b73fb12ed8b3bcd9817ca430bfd30ef80fc65a09293ab2f33a143c9448b9a98e',
  camera:'https://cdn.mint.gg/owned-artifacts/45f15de2d2c7a75fcec0af6fe8ba571bacf1ff18066f5be2dd3eb19b096226e9',
  phone:'https://cdn.mint.gg/owned-artifacts/ec7f5b6d79656671c37aaf863fd7a62217c9797d8bd777b9098d5b166f30bc88',
  cat:'https://cdn.mint.gg/owned-artifacts/3b07f06ba460af719ca45d6c130193b6f233ff546e128d97edc210a32ddabd0e',
  console:'https://cdn.mint.gg/owned-artifacts/f2a293a6324465dffb1c081d89b4512f48d47f6e8666d59db04ed4a45c820275',
  controller:'https://cdn.mint.gg/owned-artifacts/fc4b4a68414be0ad8043010a1773fbcaa042e2bb271ae650c9c58ac8496d4228',
  tree:'https://cdn.mint.gg/owned-artifacts/6a02fd713080a1a56221b765844fe32163035159d353650b1b3040e59a5c981e',
  atom:'https://cdn.mint.gg/owned-artifacts/c3a40d2c25163225c421f5ddbb4c246fd2e92eb123ce73c53ca9164160e2bf77',
  robot:'https://cdn.mint.gg/owned-artifacts/091afbc560cd147177475ecb1af74c926c888c2cef8885e4638ea15d9036c997',
};

const scene = new THREE.Scene();
scene.background = null;
scene.fog = new THREE.Fog(0xb9cbb6, 118, 255);

const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 650);
const renderer = new THREE.WebGLRenderer({
  canvas:$('#scene'),
  antialias:true,
  alpha:false,
  powerPreference:'high-performance'
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = false;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const pmremGenerator = new THREE.PMREMGenerator(renderer);
const studioEnvironment = new RoomEnvironment(renderer);
scene.environment = pmremGenerator.fromScene(studioEnvironment, .035).texture;
studioEnvironment.dispose();
pmremGenerator.dispose();
const sky = new Sky();
sky.scale.setScalar(500);
scene.add(sky);
const skyUniforms = sky.material.uniforms;
skyUniforms.turbidity.value = 7.5;
skyUniforms.rayleigh.value = 2.3;
skyUniforms.mieCoefficient.value = .0038;
skyUniforms.mieDirectionalG.value = .82;
const sunDirection = new THREE.Vector3().setFromSphericalCoords(
  1, THREE.MathUtils.degToRad(76), THREE.MathUtils.degToRad(218)
);
skyUniforms.sunPosition.value.copy(sunDirection);

scene.add(new THREE.HemisphereLight(0xfff7e7, 0x65745c, 1.7));
const sun = new THREE.DirectionalLight(0xfff0d7, 3.1);
sun.position.copy(sunDirection.clone().multiplyScalar(85));
sun.castShadow = false;
sun.shadow.mapSize.set(512,512);
sun.shadow.camera.left = -110;
sun.shadow.camera.right = 110;
sun.shadow.camera.top = 110;
sun.shadow.camera.bottom = -110;
sun.shadow.bias = -0.00025;
scene.add(sun);



// Use the HTML image decoder for embedded GLB textures. This avoids ImageBitmap stalls in mobile WebKit and some GPU-backed browsers.
if ('createImageBitmap' in window) window.createImageBitmap = undefined;
const loader = new GLTFLoader();
const templates = Object.create(null);
const fittedModelCache = new Map();
const sectionObjects = [];
const spinObjects = [];
const modelRoots = [];
const projectObjects = [];
const projectInstancedObjects = [];
const clock = new THREE.Clock();
const keys = Object.create(null);
let started = false;
let worldReady = false;
let carRig = null;
let carBody = null;
let carWheels = [];
let frontWheels = [];
let velocity = 0;
let heading = 0;
let steer = 0;
let carBob = 0;
let cameraOrbit = 0;
let cameraPitch = .36;
let selectedProject = null;
const discovered = new Set();
let pointerDown = null;
let dragActive = false;
let lastPointerMove = 0;
let engineAudio = null;
let soundEnabled = false;
const treeCanopies = [];

function updateLoading(percent, status) {
  const progress = $('#load-progress');
  const label = $('#load-status');
  if (progress) progress.style.width = clamp(percent, 0, 100) + '%';
  if (label && status) label.textContent = status;
}

function loadAsset(key) {
  if (templates[key]) return Promise.resolve(templates[key]);
  const url = ASSETS[key];
  if (!url) return Promise.resolve(null);
  return loader.loadAsync(url).then(gltf => {
    templates[key] = gltf.scene;
    templates[key].userData.animations = gltf.animations || [];
    return templates[key];
  }).catch(error => {
    console.warn('3D asset could not be loaded:', key, error);
    return null;
  });
}

function createFallbackCar() {
  const group = new THREE.Group();
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x263e39, metalness: .55, roughness: .24, clearcoat: 1, clearcoatRoughness: .13
  });
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x243e49, metalness: .25, roughness: .12, clearcoat: 1, transparent: true, opacity: .94
  });
  const tireMaterial = new THREE.MeshStandardMaterial({color: 0x111615, roughness: .94});
  const chromeMaterial = new THREE.MeshStandardMaterial({color: 0xb9b7a6, metalness: .78, roughness: .22});
  const shell = new THREE.Mesh(new THREE.BoxGeometry(2.08, .58, 4.35), bodyMaterial);
  shell.position.y = .79; group.add(shell);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.98, .2, 1.13), bodyMaterial);
  hood.position.set(0, 1.06, 1.35); group.add(hood);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.68, .67, 1.88), glassMaterial);
  cabin.position.set(0, 1.33, -.12); group.add(cabin);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.6, .12, 1.55), bodyMaterial);
  roof.position.set(0, 1.72, -.12); group.add(roof);
  const front = new THREE.Mesh(new THREE.BoxGeometry(1.7, .16, .1), chromeMaterial);
  front.position.set(0, .65, 2.2); group.add(front);
  for (const x of [-.72, .72]) {
    const light = new THREE.Mesh(new THREE.BoxGeometry(.36, .14, .05), new THREE.MeshStandardMaterial({
      color: 0xffe6ac, emissive: 0xffd27d, emissiveIntensity: 1.4, roughness: .2
    }));
    light.position.set(x, .88, 2.19); group.add(light);
  }
  for (const x of [-1, 1]) for (const z of [-1.55, 1.62]) {
    const wheel = new THREE.Group();
    wheel.position.set(x, .48, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(.46, .46, .28, 32), tireMaterial);
    tire.rotation.z = Math.PI / 2; tire.castShadow = true; wheel.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .3, 28), chromeMaterial);
    rim.rotation.z = Math.PI / 2; wheel.add(rim);
    group.add(wheel);
    carWheels.push({node: wheel, base: wheel.rotation.clone()});
    if (z > 0) frontWheels.push({node:wheel,base:wheel.rotation.clone(),axis:'y'});
  }
  group.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return group;
}

function createVehicleWheelAssemblies(size) {
  const tireMaterial = new THREE.MeshStandardMaterial({color:0x171b19,roughness:.9,metalness:.02});
  const rubberSide = new THREE.MeshStandardMaterial({color:0x27302c,roughness:.72,metalness:.1});
  const rimMaterial = new THREE.MeshStandardMaterial({color:0xc5c9bd,metalness:.86,roughness:.24});
  const innerMaterial = new THREE.MeshStandardMaterial({color:0x26332d,metalness:.72,roughness:.3});
  const radius = Math.max(.36,Math.min(.48,size.y*.32));
  const halfWidth = size.x*.425;
  const axleOffset = size.z*.30;
  const width = .29;
  for (const z of [-axleOffset,axleOffset]) {
    for (const x of [-halfWidth,halfWidth]) {
      const steering = new THREE.Group();
      steering.position.set(x,radius*.94,z);
      carRig.add(steering);
      const wheel = new THREE.Group();
      steering.add(wheel);
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,width,40,1),tireMaterial);
      tire.rotation.z = Math.PI/2;
      tire.castShadow = false;
      wheel.add(tire);
      for (const side of [-1,1]) {
        const face = new THREE.Mesh(new THREE.CylinderGeometry(radius*.73,radius*.73,.028,36),innerMaterial);
        face.rotation.z = Math.PI/2;
        face.position.x = side*(width*.46);
        wheel.add(face);
        const lip = new THREE.Mesh(new THREE.TorusGeometry(radius*.68,.035,8,40),rimMaterial);
        lip.rotation.y = Math.PI/2;
        lip.position.x = side*(width*.53);
        wheel.add(lip);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius*.2,radius*.2,.06,24),rimMaterial);
        hub.rotation.z = Math.PI/2;
        hub.position.x = side*(width*.55);
        wheel.add(hub);
        for (let k=0;k<5;k++) {
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(.045,.055,radius*1.02),rimMaterial);
          spoke.rotation.x = k*Math.PI*2/5;
          spoke.position.x = side*(width*.535);
          wheel.add(spoke);
        }
      }
      wheel.traverse(o=>{if(o.isMesh)o.castShadow=false});
      carWheels.push({node:wheel,base:wheel.rotation.clone()});
      if (z>0) frontWheels.push({node:steering,base:steering.rotation.clone(),axis:'y'});
    }
  }
}

function buildCar(source) {
  carWheels = [];
  frontWheels = [];
  carRig = new THREE.Group();
  carRig.position.set(14,.15,-19);
  heading=-.65;
  scene.add(carRig);
  let model;
  if (source) {
    model = source.clone(true);
    // Keep the Khronos CarConcept in its authored glTF Y-up orientation.
    model.rotation.x = 0;
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 4.9 / Math.max(size.x,size.z,.001);
    model.scale.setScalar(scale);
    model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
    model.updateMatrixWorld(true);
    model.traverse(o=>{
      if(!o.isMesh)return;
      o.castShadow=false;o.receiveShadow=false;
      if(o.name&&/^(BodyHood|BodyRoofPanel|BodyDoor[LR]Color|BodyRearPanelsColor|BodyPanelsColor)/i.test(o.name)){
        const paint=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();
        const paintSlots=Array.isArray(paint)?paint:[paint];
        paintSlots.forEach(m=>{
          if(m.color)m.color.setHex(0x4d7f85);
          if('metalness' in m)m.metalness=.72;
          if('roughness' in m)m.roughness=.24;
          if('clearcoat' in m)m.clearcoat=1;
          m.needsUpdate=true;
        });
        o.material=paint;
      }
      if(o.name&&/^Wheel(Front|Rear)/i.test(o.name)){
        carWheels.push({node:o,base:o.rotation.clone()});
        if(/^WheelFront/i.test(o.name))frontWheels.push({node:o,base:o.rotation.clone(),axis:'z'});
      }
    });
    carRig.add(model);
    // The model includes detailed wheel groups. Only add a clean rim/tire rig if a future asset lacks them.
    if(carWheels.length===0)createVehicleWheelAssemblies(size.clone().multiplyScalar(scale));
  } else {
    model = createFallbackCar();
    carRig.add(model);
  }
  carBody = model;
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.45,40),
    new THREE.MeshBasicMaterial({color:0x283a30,transparent:true,opacity:.22,depthWrite:false})
  );
  shadow.rotation.x=-Math.PI/2;shadow.scale.set(1,1.65,1);shadow.position.set(0,.015,0);carRig.add(shadow);
}

const materials = {
  grass:new THREE.MeshStandardMaterial({color:0x79986c,roughness:1}),
  grassLight:new THREE.MeshStandardMaterial({color:0x9aaf7b,roughness:1}),
  earth:new THREE.MeshStandardMaterial({color:0xd6b88d,roughness:1}),
  asphalt:new THREE.MeshStandardMaterial({color:0x394640,roughness:0.93}),
  concrete:new THREE.MeshStandardMaterial({color:0xd8ccb2,roughness:0.88}),
  cream:new THREE.MeshStandardMaterial({color:0xf1e5c9,roughness:0.7}),
  dark:new THREE.MeshStandardMaterial({color:0x263932,roughness:0.45,metalness:0.25}),
  brass:new THREE.MeshStandardMaterial({color:0xc59a5d,metalness:0.68,roughness:0.27}),
  glass:new THREE.MeshPhysicalMaterial({color:0xa8c9bf,metalness:0.08,roughness:0.13,transmission:0.18,transparent:true,opacity:0.82,clearcoat:1}),
  coral:new THREE.MeshStandardMaterial({color:0xc87557,roughness:0.45}),
  green:new THREE.MeshStandardMaterial({color:0x536f55,roughness:0.8})
};

function createGroundTexture(){
  const c=document.createElement('canvas');c.width=512;c.height=512;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#829970';ctx.fillRect(0,0,512,512);
  for(let i=0;i<16000;i++){
    const x=Math.random()*512,y=Math.random()*512,a=.025+Math.random()*.055;
    ctx.fillStyle='rgba(40,62,37,'+a+')';ctx.fillRect(x,y,1+Math.random()*2,1+Math.random()*2);
  }
  for(let i=0;i<85;i++){
    const x=Math.random()*512,y=Math.random()*512,r=12+Math.random()*52;
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba(205,218,158,.2)');g.addColorStop(1,'rgba(205,218,158,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(18,18);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  return tex;
}

const ground = new THREE.Mesh(new THREE.PlaneGeometry(420,420),new THREE.MeshStandardMaterial({map:createGroundTexture(),roughness:1}));
ground.rotation.x=-Math.PI/2;ground.position.y=-.3;ground.receiveShadow=true;scene.add(ground);

function addHillRing(){
  // Smooth, irregular terrain forms a distant natural horizon rather than low-poly rock shapes.
  const colors=[0x839b70,0x90a77b,0xa0b184,0x718b66,0x9ca981];
  for(let i=0;i<24;i++){
    const angle=i/24*Math.PI*2;
    const radius=162+(i%4)*5+Math.random()*6;
    const height=13+Math.random()*14;
    const geometry=new THREE.SphereGeometry(1,48,32);
    const positions=geometry.attributes.position;
    for(let j=0;j<positions.count;j++){
      const x=positions.getX(j),y=positions.getY(j),z=positions.getZ(j);
      const ripple=Math.sin(x*7.1+y*3.7+z*4.4)*.018+Math.sin(z*10.5-y*5.2)*.012;
      const scale=1+ripple;
      positions.setXYZ(j,x*scale,y*scale,z*scale);
    }
    geometry.computeVertexNormals();
    const hill=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:colors[i%colors.length],roughness:1}));
    hill.position.set(Math.cos(angle)*radius,-.4,Math.sin(angle)*radius);
    hill.scale.set(22+Math.random()*13,height,20+Math.random()*14);
    hill.rotation.y=Math.random()*Math.PI*2;
    hill.castShadow=false;hill.receiveShadow=false;scene.add(hill);
  }
}

function makeRoad(points,width=7){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(p[0],0,p[1])),false,'catmullrom',.16);
  const segments=110,verts=[],uv=[],indices=[];
  for(let i=0;i<=segments;i++){
    const t=i/segments,p=curve.getPointAt(t),tan=curve.getTangentAt(t);
    const n=new THREE.Vector3(-tan.z,0,tan.x).normalize();
    const l=p.clone().addScaledVector(n,width/2),r=p.clone().addScaledVector(n,-width/2);
    verts.push(l.x,.025,l.z,r.x,.025,r.z);
    uv.push(t*18,0,t*18,1);
    if(i<segments){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2)}
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,materials.asphalt);mesh.receiveShadow=true;scene.add(mesh);
  const edgeMat=new THREE.MeshStandardMaterial({color:0xf0d9af,roughness:.85});
  const leftPts=[],rightPts=[];
  for(let i=0;i<=segments;i+=4){
    const t=i/segments,p=curve.getPointAt(t),tan=curve.getTangentAt(t),n=new THREE.Vector3(-tan.z,0,tan.x).normalize();
    leftPts.push(p.clone().addScaledVector(n,width/2-.12).setY(.055));
    rightPts.push(p.clone().addScaledVector(n,-width/2+.12).setY(.055));
  }
  const edge1=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftPts),leftPts.length-1,.055,5,false),edgeMat);
  const edge2=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightPts),rightPts.length-1,.055,5,false),edgeMat);
  scene.add(edge1,edge2);
  const dashMat=new THREE.MeshStandardMaterial({color:0xf2e5c8,emissive:0x403b2f,emissiveIntensity:.1});
  for(let i=0;i<segments;i+=12){
    const p=curve.getPointAt(i/segments),tan=curve.getTangentAt(i/segments);
    const dash=new THREE.Mesh(new THREE.BoxGeometry(.11,.025,1.2),dashMat);
    dash.position.set(p.x,.06,p.z);dash.rotation.y=Math.atan2(tan.x,tan.z);scene.add(dash);
  }
}

makeRoad([[-2,103],[-4,72],[0,44],[1,12],[0,-18],[1,-55],[0,-84]],8);
makeRoad([[14,-19],[11,-13],[7,-8],[3,-3],[0,0]],8);
function makeProjectRingRoad(radius=103,width=8){
  const road=new THREE.Mesh(new THREE.RingGeometry(radius-width/2,radius+width/2,192),materials.asphalt);
  road.rotation.x=-Math.PI/2;road.position.y=.035;road.receiveShadow=true;scene.add(road);
  for(const r of [radius-width/2+.12,radius+width/2-.12]){
    const edge=new THREE.Mesh(new THREE.TorusGeometry(r,.06,7,192),materials.cream);
    edge.rotation.x=Math.PI/2;edge.position.y=.075;scene.add(edge);
  }
  const dashMat=new THREE.MeshStandardMaterial({color:0xe5d8ba,roughness:.85});
  for(let i=0;i<72;i++){
    const a=i/72*Math.PI*2;
    const dash=new THREE.Mesh(new THREE.BoxGeometry(.14,.025,3.4),dashMat);
    dash.position.set(Math.cos(a)*radius,.075,Math.sin(a)*radius);
    dash.rotation.y=-a;scene.add(dash);
  }
}
makeRoad([[-67,-1],[-42,0],[-18,1],[0,0],[26,0],[50,1],[68,1]],7.5);
makeRoad([[-78,-18],[-53,-33],[-27,-45],[0,-53],[27,-45],[53,-33],[78,-18]],7);
makeRoad([[-78,42],[-51,29],[-25,18],[0,16],[26,20],[52,31],[78,44]],7);
makeRoad([[-62,-72],[-41,-60],[-19,-57],[0,-63],[20,-57],[43,-60],[62,-72]],6.5);
makeRoad([[-62,75],[-37,62],[-17,58],[0,62],[19,58],[39,62],[62,75]],7);
makeRoad([[0,-72],[0,-88],[0,-104]],8);
makeProjectRingRoad(103,8);
makeRoad([[64,1],[61,14],[68,26],[83,34],[101,39],[108,43]],8);
makeRoad([[67,-48],[87,-55],[112,-56],[137,-48]],6.5);

// Open natural terrain between the main road and the project loop; no repeated decorative disks.

function makeSprite(text,sub='',wide=600){
  const c=document.createElement('canvas');c.width=wide;c.height=128;
  const ctx=c.getContext('2d');
  ctx.fillStyle='rgba(34,52,43,.94)';ctx.fillRect(0,0,wide,128);
  ctx.fillStyle='#e8d7b5';ctx.fillRect(0,0,8,128);
  ctx.fillStyle='#e5efbe';ctx.font='bold 27px Manrope, sans-serif';ctx.textAlign='left';
  ctx.fillText(String(text).toUpperCase(),30,54,wide-54);
  ctx.fillStyle='#c4c6a7';ctx.font='15px "DM Mono", monospace';ctx.fillText(String(sub).toUpperCase(),30,91,wide-54);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const material=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false});
  const sprite=new THREE.Sprite(material);sprite.scale.set(wide/82,2.1,1);return sprite;
}
function addRing(x,z,r,color=0xd9ed91,y=.18){
  const mesh=new THREE.Mesh(new THREE.TorusGeometry(r,.075,8,64),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.2,metalness:.35,roughness:.4}));
  mesh.rotation.x=Math.PI/2;mesh.position.set(x,y,z);scene.add(mesh);return mesh;
}
function addLamp(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.07,.12,3.6,12),materials.dark);
  post.position.y=1.8;post.castShadow=false;g.add(post);
  const arm=new THREE.Mesh(new THREE.TorusGeometry(.52,.065,8,18,Math.PI),materials.brass);
  arm.rotation.z=Math.PI;arm.position.set(0,3.45,0);g.add(arm);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(.38,.24,.22,18),materials.brass);
  shade.position.set(0,3.5,-.43);g.add(shade);
  const glowMat=new THREE.MeshStandardMaterial({color:0xffe1a4,emissive:0xffc86e,emissiveIntensity:2.2,roughness:.35});
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),glowMat);
  glow.position.set(0,3.22,-.43);g.add(glow);
}

function makeHub(section){
  const g=new THREE.Group();g.position.set(section.x,0,section.z);scene.add(g);sectionObjects.push(g);
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(7.3,7.7,.55,48),materials.concrete);pad.position.y=.1;pad.receiveShadow=true;pad.castShadow=true;g.add(pad);
  const under=new THREE.Mesh(new THREE.CylinderGeometry(6.95,6.95,.12,48),materials.brass);under.position.y=.43;g.add(under);
  const floor=new THREE.Mesh(new THREE.CylinderGeometry(6.7,6.7,.1,48),materials.cream);floor.position.y=.51;g.add(floor);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(6.55,.11,8,64),new THREE.MeshStandardMaterial({color:0x8eab70,emissive:0x5d7046,emissiveIntensity:.22}));ring.rotation.x=Math.PI/2;ring.position.y=.58;g.add(ring);
  const pylons=[];
  for(const x of [-4.8,4.8]){
    const p=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,4.8,16),materials.dark);p.position.set(x,2.9,-1.4);p.castShadow=true;g.add(p);pylons.push(p);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(.22,14,12),materials.brass);cap.position.set(x,5.35,-1.4);g.add(cap);
  }
  const archCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.8,5.1,-1.4),new THREE.Vector3(-4.2,6.4,-1.4),new THREE.Vector3(0,7,-1.4),new THREE.Vector3(4.2,6.4,-1.4),new THREE.Vector3(4.8,5.1,-1.4)
  ]);
  const arch=new THREE.Mesh(new THREE.TubeGeometry(archCurve,50,.19,12,false),materials.brass);arch.castShadow=true;g.add(arch);
  const label=makeSprite(section.label,'DISCOVER THIS DESTINATION',620);label.position.set(0,8.4,-1.4);label.scale.set(11,2.25,1);g.add(label);
  const beam=new THREE.Mesh(new THREE.BoxGeometry(7.8,.12,.14),materials.coral);beam.position.set(0,5.1,-1.4);g.add(beam);
  const smallRing=addRing(section.x,section.z,4.7,0xe4efb2,.68);
  const step=new THREE.Mesh(new THREE.CylinderGeometry(2.9,3.25,.38,32),materials.dark);step.position.set(0,.72,2.1);step.castShadow=true;g.add(step);
  const stepTop=new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.7,.12,32),materials.brass);stepTop.position.set(0,.98,2.1);g.add(stepTop);
  const target=new THREE.Group();target.position.set(0,1.1,2.1);g.add(target);target.userData.section=section;
  g.userData.section=section;
  return g;
}

function createPlinth(group,index){
  // Two clean architectural elements keep each landmark readable without dozens of tiny meshes.
  const base=new THREE.Mesh(new THREE.CylinderGeometry(1.72,1.95,.42,36),materials.concrete);
  base.position.y=.21;base.receiveShadow=false;base.castShadow=false;group.add(base);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.58,.065,7,48),materials.brass);
  ring.rotation.x=Math.PI/2;ring.position.y=.44;group.add(ring);
  const label=makeSprite(projects[index].name,projects[index].category,640);
  label.scale.set(9.1,1.85,1);label.position.set(0,4.2,0);group.add(label);
}
function fitClone(template,targetSize){
  if(!template)return null;
  const cacheKey=String(Object.keys(templates).find(k=>templates[k]===template)||'model')+'_'+targetSize;
  let prepared=fittedModelCache.get(cacheKey);
  if(!prepared){
    prepared=template.clone(true);
    const box=new THREE.Box3().setFromObject(prepared);
    const size=box.getSize(new THREE.Vector3());
    const center=box.getCenter(new THREE.Vector3());
    const scale=targetSize/Math.max(size.x,size.y,size.z,0.001);
    prepared.scale.setScalar(scale);
    prepared.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale);
    prepared.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
    fittedModelCache.set(cacheKey,prepared);
  }
  return prepared.clone(true);
}
function projectPosition(i){
  const cols=7,rows=Math.ceil(projects.length/cols),col=i%cols,row=Math.floor(i/cols);
  const angle=(i/projects.length)*Math.PI*2;
  const radius=111;
  const x=Math.cos(angle)*radius;
  const z=Math.sin(angle)*radius;
  return [x,z];
}
function createProjectObject(index){
  const p=projects[index],pos=projectPosition(index);
  const g=new THREE.Group();g.position.set(pos[0],0,pos[1]);g.userData.project=index;
  scene.add(g);createPlinth(g,index);
  const holder=new THREE.Group();holder.position.y=.57;g.add(holder);
  // The books, globe and house use authored procedural 3D objects; all other projects are hydrated from GLB.
  if(['globe','book','house','mic'].includes(p.asset)){
    const model=createCustomProjectModel(p.asset);
    model.scale.setScalar(.95);model.position.y=.35;holder.add(model);
    holder.userData.loadedAsset=p.asset;
  }else{
    const marker=new THREE.Mesh(new THREE.IcosahedronGeometry(.58,1),materials.coral);
    marker.position.y=1.05;marker.userData.fallbackMarker=true;holder.add(marker);
  }
  projectObjects.push(g);
}
function hydrateProjectModels(){
  const groups=new Map();
  projects.forEach((p,index)=>{
    if(['globe','book','house'].includes(p.asset)||!templates[p.asset])return;
    if(!groups.has(p.asset))groups.set(p.asset,[]);
    groups.get(p.asset).push(index);
  });
  for(const [asset,indices] of groups){
    const prepared=fitClone(templates[asset],2.55);
    prepared.position.y+=.08;
    prepared.updateMatrixWorld(true);
    const meshes=[];
    prepared.traverse(object=>{if(object.isMesh)meshes.push(object)});
    if(!meshes.length)continue;
    // Remove loading markers or any early copies; one instanced group now represents every project of this type.
    for(const index of indices){
      const holder=projectObjects[index]?.children.find(child=>child.type==='Group');
      if(!holder)continue;
      while(holder.children.length)holder.remove(holder.children[0]);
    }
    const placement=new THREE.Matrix4();
    const instanceTransform=new THREE.Matrix4();
    for(const mesh of meshes){
      const batch=new THREE.InstancedMesh(mesh.geometry,mesh.material,indices.length);
      batch.userData.projectIndices=indices.slice();
      batch.castShadow=false;batch.receiveShadow=false;batch.frustumCulled=true;
      indices.forEach((projectIndex,instanceIndex)=>{
        const position=projectObjects[projectIndex].position;
        placement.makeTranslation(position.x,.65,position.z);
        instanceTransform.copy(placement).multiply(mesh.matrixWorld);
        batch.setMatrixAt(instanceIndex,instanceTransform);
      });
      batch.instanceMatrix.needsUpdate=true;
      batch.computeBoundingSphere();
      scene.add(batch);
      projectInstancedObjects.push(batch);
    }
  }
}
function placeProjects(){
  projects.forEach((p,i)=>createProjectObject(i));
}
function createCustomProjectModel(type){
  const g=new THREE.Group();
  if(type==='book'){
    const cover=new THREE.Mesh(new THREE.BoxGeometry(1.7,.28,2.35),new THREE.MeshStandardMaterial({color:0x8f4d3b,roughness:.65}));
    cover.position.y=.22;cover.castShadow=true;g.add(cover);
    const pages=new THREE.Mesh(new THREE.BoxGeometry(1.58,.23,2.22),new THREE.MeshStandardMaterial({color:0xf4e8c9,roughness:.95}));
    pages.position.set(.035,.25,0);g.add(pages);
    const spine=new THREE.Mesh(new THREE.BoxGeometry(.12,.32,2.36),materials.brass);spine.position.set(-.8,.22,0);g.add(spine);
    for(let i=0;i<3;i++){const line=new THREE.Mesh(new THREE.BoxGeometry(.9,.018,.025),materials.brass);line.position.set(.1,.38,-.48+i*.32);g.add(line)}
    const emblem=new THREE.Mesh(new THREE.CircleGeometry(.23,24),materials.brass);emblem.position.set(.1,.39,.65);g.add(emblem);
  }else if(type==='house'){
    const walls=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.45,1.65),new THREE.MeshStandardMaterial({color:0xe5d7bb,roughness:.8}));walls.position.y=.95;walls.castShadow=true;g.add(walls);
    const roof=new THREE.Mesh(new THREE.ConeGeometry(1.55,.9,4),new THREE.MeshStandardMaterial({color:0x9b5b45,roughness:.7}));roof.position.y=2.12;roof.rotation.y=Math.PI/4;roof.scale.set(1,1,1.1);roof.castShadow=true;g.add(roof);
    const door=new THREE.Mesh(new THREE.BoxGeometry(.42,.92,.06),materials.dark);door.position.set(0,.57,.85);g.add(door);
    for(const x of [-.62,.62]){const win=new THREE.Mesh(new THREE.BoxGeometry(.45,.45,.07),new THREE.MeshStandardMaterial({color:0x84aaa5,metalness:.25,roughness:.18}));win.position.set(x,1.05,.86);g.add(win);const cross=new THREE.Mesh(new THREE.BoxGeometry(.04,.5,.08),materials.cream);cross.position.set(x,1.05,.9);g.add(cross)}
    const chimney=new THREE.Mesh(new THREE.BoxGeometry(.26,.65,.28),materials.coral);chimney.position.set(.55,2.2,-.36);g.add(chimney);
  }else if(type==='mic'){
    const micBody=new THREE.Mesh(new THREE.CylinderGeometry(.23,.29,.96,32),new THREE.MeshStandardMaterial({color:0x26373b,metalness:.72,roughness:.24}));
    micBody.position.y=1.22;micBody.castShadow=true;g.add(micBody);
    const grille=new THREE.Mesh(new THREE.SphereGeometry(.39,36,28),new THREE.MeshStandardMaterial({color:0xaebcb5,metalness:.82,roughness:.28,wireframe:true}));
    grille.scale.y=1.1;grille.position.y=2.08;g.add(grille);
    const headCore=new THREE.Mesh(new THREE.SphereGeometry(.35,32,24),new THREE.MeshStandardMaterial({color:0x657b79,metalness:.65,roughness:.32}));
    headCore.scale.y=1.08;headCore.position.y=2.08;g.add(headCore);
    for(const y of [1.85,2.08,2.31]){
      const band=new THREE.Mesh(new THREE.TorusGeometry(.355,.025,7,40),materials.brass);
      band.rotation.x=Math.PI/2;band.position.y=y;g.add(band);
    }
    const collar=new THREE.Mesh(new THREE.CylinderGeometry(.31,.25,.12,32),materials.brass);
    collar.position.y=1.58;g.add(collar);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.3,.38,.16,32),materials.dark);
    base.position.y=.72;g.add(base);
    const switchPlate=new THREE.Mesh(new THREE.BoxGeometry(.12,.19,.045),materials.coral);
    switchPlate.position.set(.22,1.2,.02);g.add(switchPlate);
  }else if(type==='globe'){
    const earth=new THREE.Group();g.add(earth);
    const earthMat=new THREE.MeshStandardMaterial({color:0x8bb2a8,metalness:.04,roughness:.7});
    const ocean=new THREE.Mesh(new THREE.SphereGeometry(1.18,64,48),earthMat);ocean.castShadow=true;earth.add(ocean);
    const earthTex=new THREE.TextureLoader().load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',tex=>{tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;earthMat.map=tex;earthMat.color.set(0xffffff);earthMat.needsUpdate=true});
    const rings=[new THREE.Mesh(new THREE.TorusGeometry(1.26,.025,8,80),materials.brass),new THREE.Mesh(new THREE.TorusGeometry(1.26,.018,8,80),materials.cream)];
    rings[0].rotation.x=Math.PI/2;rings[1].rotation.set(.55,.3,.2);rings.forEach(r=>earth.add(r));
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.28,.42,.45,28),materials.brass);base.position.y=-1.38;earth.add(base);
    earth.userData.spin=true;g.userData.spinObject=earth;spinObjects.push(earth);
  }
  return g;
}
function addHubDisplays(){
  sections.forEach(section=>{
    const hub=sectionObjects.find(o=>o.userData.section.id===section.id);if(!hub)return;
    const stand=new THREE.Group();stand.position.set(0,1.1,2.1);stand.userData.sectionDisplay=true;hub.add(stand);
    const template=templates[section.asset];
    if(template){
      const model=fitClone(template,2.65);stand.add(model);stand.userData.loadedAsset=section.asset;
      modelRoots.push({object:model,phase:section.x*.03,baseY:model.position.y});
    }else{
      stand.add(createCustomProjectModel(section.asset));
    }
  });
}
function hydrateHubDisplays(){
  sections.forEach(section=>{
    const hub=sectionObjects.find(o=>o.userData.section.id===section.id);if(!hub)return;
    const stand=hub.children.find(o=>o.userData.sectionDisplay);if(!stand)return;
    const template=templates[section.asset];
    if(!template||stand.userData.loadedAsset===section.asset)return;
    while(stand.children.length)stand.remove(stand.children[0]);
    const model=fitClone(template,2.65);stand.add(model);stand.userData.loadedAsset=section.asset;
    modelRoots.push({object:model,phase:section.x*.03,baseY:model.position.y});
  });
}

function addTrees(){
  const bark=new THREE.MeshStandardMaterial({color:0x68503b,roughness:.93});
  const branchMat=new THREE.MeshStandardMaterial({color:0x76583e,roughness:.9});
  const pineMats=[0x385b42,0x456b49,0x52744d].map(color=>new THREE.MeshStandardMaterial({color,roughness:.96}));
  const leafMats=[0x456744,0x56794d,0x668657,0x78915d].map(color=>new THREE.MeshStandardMaterial({color,roughness:.96}));
  const trunkGeo=new THREE.CylinderGeometry(.2,.36,3.8,16,1);
  const pineGeos=[
    new THREE.ConeGeometry(1.75,2.65,32,12),
    new THREE.ConeGeometry(1.48,2.5,32,12),
    new THREE.ConeGeometry(1.16,2.28,32,12)
  ];
  const crownGeo=new THREE.SphereGeometry(1,24,18);
  function addBranch(parent,start,end,radius){
    const direction=end.clone().sub(start);
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius*.68,radius,direction.length(),10,1),branchMat);
    mesh.position.copy(start).add(end).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
    parent.add(mesh);
  }
  function createTree(index){
    const root=new THREE.Group();
    const height=3.8+(index%4)*.22;
    const trunk=new THREE.Mesh(trunkGeo,bark);
    trunk.position.y=1.9;root.add(trunk);
    const crown=new THREE.Group();crown.position.y=0;root.add(crown);
    if(index%3===0){
      for(let layer=0;layer<3;layer++){
        const pine=new THREE.Mesh(pineGeos[layer],pineMats[(index+layer)%pineMats.length]);
        pine.position.y=2.55+layer*1.02;
        pine.scale.setScalar(.94+(index%2)*.08);
        crown.add(pine);
      }
      const tip=new THREE.Mesh(new THREE.ConeGeometry(.28,.65,20,8),pineMats[(index+1)%pineMats.length]);
      tip.position.y=5.85;crown.add(tip);
    }else{
      const offsets=[
        [0,4.25,0,1.18,1.05,1.08],
        [-.82,3.72,.1,.9,.92,.88],
        [.84,3.83,-.05,.94,.98,.9],
        [-.25,4.75,.62,.88,.88,.82],
        [.46,4.62,-.6,.92,.9,.9],
        [-.72,4.45,-.58,.78,.82,.82],
        [.77,4.38,.62,.82,.82,.84]
      ];
      offsets.forEach((p,i)=>{
        const leaf=new THREE.Mesh(crownGeo,leafMats[(index+i)%leafMats.length]);
        leaf.position.set(p[0],p[1],p[2]);
        leaf.scale.set(p[3],p[4],p[5]);
        crown.add(leaf);
      });
      addBranch(root,new THREE.Vector3(0,2.35,0),new THREE.Vector3(-.8,3.45,.12),.15);
      addBranch(root,new THREE.Vector3(0,2.65,0),new THREE.Vector3(.88,3.55,-.08),.15);
      addBranch(root,new THREE.Vector3(0,2.85,0),new THREE.Vector3(.35,3.9,.62),.12);
      addBranch(root,new THREE.Vector3(0,2.75,0),new THREE.Vector3(-.45,4.0,-.64),.12);
    }
    root.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}});
    return {root,crown};
  }
  const spots=[
    [-28,-34],[-36,-10],[-31,18],[-30,45],[29,-36],[35,-12],[32,19],[31,45],
    [-57,-62],[-61,2],[-60,59],[58,-61],[63,1],[60,61],
    [-132,-76],[-145,8],[-126,84],[-77,142],[12,151],[86,137],[146,72],[151,-20],[132,-100],[-12,-146]
  ];
  spots.forEach((position,index)=>{
    const item=createTree(index);
    const scale=1.22+(index%5)*.13;
    item.root.scale.setScalar(scale);
    item.root.position.set(position[0],-.05,position[1]);
    scene.add(item.root);
    treeCanopies.push({object:item.crown,phase:index*.83,amount:.012+(index%3)*.004});
  });
}

function addGrassAndFlowers(){
  // Thousands of small environmental details are batched into instanced meshes (not individual draw calls).
  const bladeGeo=new THREE.ConeGeometry(.075,.62,5);
  const grassColors=[0x66835d,0x78936a,0x91a479,0x536f52,0xa5b184];
  const grassMaterials=grassColors.map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1}));
  const dummy=new THREE.Object3D();
  const totalPerColor=235;
  const grassInstances=grassMaterials.map(m=>{
    const mesh=new THREE.InstancedMesh(bladeGeo,m,totalPerColor);
    mesh.castShadow=false;mesh.receiveShadow=false;scene.add(mesh);return mesh;
  });
  const flowerGeo=new THREE.SphereGeometry(.105,8,6);
  const flowerMaterials=[0xd99a8a,0xe8d8ab,0xe9e4d4,0xb9c9a1].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.8}));
  const flowerInstances=flowerMaterials.map(m=>{
    const mesh=new THREE.InstancedMesh(flowerGeo,m,82);
    mesh.castShadow=false;mesh.receiveShadow=false;scene.add(mesh);return mesh;
  });
  const grassCounts=grassMaterials.map(()=>0),flowerCounts=flowerMaterials.map(()=>0);
  const nearHub=(x,z)=>sections.some(s=>Math.hypot(x-s.x,z-s.z)<12);
  const nearTrack=(x,z)=>Math.abs(Math.hypot(x,z)-99)<9 || Math.abs(x)<5 || Math.abs(z)<5;
  for(let i=0;i<4200;i++){
    const x=(Math.random()-.5)*300,z=(Math.random()-.5)*300,r=Math.hypot(x,z);
    if(r>154||r<20||nearHub(x,z)||nearTrack(x,z))continue;
    const kind=Math.floor(Math.random()*grassInstances.length);
    if(grassCounts[kind]>=totalPerColor)continue;
    dummy.position.set(x,.22,z);
    dummy.rotation.set((Math.random()-.5)*.16,Math.random()*Math.PI*2,(Math.random()-.5)*.16);
    const s=.65+Math.random()*.8;dummy.scale.set(s,s*(.65+Math.random()*.6),s);dummy.updateMatrix();
    grassInstances[kind].setMatrixAt(grassCounts[kind]++,dummy.matrix);
    if(Math.random()<.12){
      const f=Math.floor(Math.random()*flowerInstances.length);
      if(flowerCounts[f]<82){
        dummy.position.set(x,.61,z);dummy.rotation.set(0,Math.random()*Math.PI*2,0);
        const fs=.65+Math.random()*.65;dummy.scale.set(fs,fs*.6,fs);dummy.updateMatrix();
        flowerInstances[f].setMatrixAt(flowerCounts[f]++,dummy.matrix);
      }
    }
  }
  grassInstances.forEach((m,i)=>{m.count=grassCounts[i];m.instanceMatrix.needsUpdate=true});
  flowerInstances.forEach((m,i)=>{m.count=flowerCounts[i];m.instanceMatrix.needsUpdate=true});
}

function makeDisplaySign(text){
  const g=new THREE.Group();
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.06,.09,2.05,12),materials.dark);stem.position.y=1.05;g.add(stem);
  const board=new THREE.Mesh(new THREE.BoxGeometry(4.4,1.18,.2),materials.dark);board.position.y=2.18;board.castShadow=true;g.add(board);
  const plate=new THREE.Mesh(new THREE.BoxGeometry(4.22,1.02,.06),materials.cream);plate.position.set(0,2.18,.13);g.add(plate);
  const label=makeSprite(text,'PORTFOLIO DESTINATION',440);label.position.set(0,2.2,.2);label.scale.set(4.1,1,1);g.add(label);
  return g;
}

function addWorldArchitecture(){
  // A central welcoming plaza with concentric stone inlays and a large monogram marker.
  const plaza=new THREE.Mesh(new THREE.CylinderGeometry(10.6,11.1,.36,64),materials.concrete);plaza.position.set(0,-.04,0);plaza.receiveShadow=true;plaza.castShadow=true;scene.add(plaza);
  const plazaInlay=new THREE.Mesh(new THREE.CylinderGeometry(9.8,9.8,.08,64),materials.cream);plazaInlay.position.set(0,.19,0);scene.add(plazaInlay);
  addRing(0,0,9.4,0xb0bd88,.25);
  const sign=makeSprite('AMIR SAEID DEHGHAN','MULTIMEDIA ARTIST · 3D PORTFOLIO',760);
  sign.position.set(0,4.7,0);sign.scale.set(9.5,1.8,1);scene.add(sign);
  const signBase=new THREE.Mesh(new THREE.CylinderGeometry(2.25,2.65,.42,48),materials.dark);signBase.position.set(0,.42,0);signBase.castShadow=true;scene.add(signBase);
  const centralOrb=new THREE.Mesh(new THREE.SphereGeometry(.68,48,36),new THREE.MeshPhysicalMaterial({color:0xc7d7ad,metalness:.35,roughness:.18,clearcoat:1,clearcoatRoughness:.12}));centralOrb.position.set(0,1.35,0);centralOrb.castShadow=true;scene.add(centralOrb);
  const orbRing=new THREE.Mesh(new THREE.TorusGeometry(1.05,.035,8,80),materials.brass);orbRing.rotation.x=Math.PI/2;orbRing.position.set(0,1.35,0);scene.add(orbRing);
  sections.forEach(makeHub);
  for(let i=0;i<10;i++){
    const angle=i/10*Math.PI*2,r=15.6;
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.55+Math.random()*.45,1),i%2?materials.earth:materials.grassLight);
    rock.position.set(Math.cos(angle)*r,.2,Math.sin(angle)*r);rock.rotation.set(Math.random(),Math.random(),Math.random());rock.scale.y=.55;rock.castShadow=true;scene.add(rock);
  }
  // A warm glass-and-brass pavilion makes the portfolio feel like a destination, not a flat grid.
  const pavilion=new THREE.Group();pavilion.position.set(0,0,0);pavilion.scale.setScalar(.001);scene.add(pavilion);
  const floor=new THREE.Mesh(new THREE.CylinderGeometry(13,14,.55,48),materials.concrete);floor.position.y=.05;pavilion.add(floor);
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(9.5,10,.28,48),materials.dark);roof.position.y=7.6;pavilion.add(roof);
  const roofTop=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.12,48),materials.brass);roofTop.position.y=7.82;pavilion.add(roofTop);
  for(let i=0;i<12;i++){
    const a=i/12*Math.PI*2,x=Math.cos(a)*8.6,z=Math.sin(a)*8.6;
    const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,7.4,12),materials.glass);pillar.position.set(x,3.8,z);pillar.castShadow=true;pavilion.add(pillar);
    const bracket=new THREE.Mesh(new THREE.TorusGeometry(8.65,.07,6,64),materials.brass);bracket.rotation.x=Math.PI/2;bracket.position.y=7.36;pavilion.add(bracket);
  }
  const pavilionSign=makeSprite('THE CREATIVE PAVILION','A PLACE FOR IDEAS',540);pavilionSign.position.set(0,10,0);pavilionSign.scale.set(10.5,2.2,1);pavilion.add(pavilionSign);
}


function initMap(){
  $('#map-list').innerHTML=sections.map(s=>'<button class="map-row" data-dest="'+s.id+'">'+s.label+' <span>↗</span></button>').join('');
  $('#map-list').addEventListener('click',e=>{
    const b=e.target.closest('[data-dest]');if(!b)return;
    const s=sections.find(x=>x.id===b.dataset.dest);
    if(s)driveTo(s.x,s.z);
    $('#map-panel').classList.remove('open');
  });
}

function showProject(index){
  const p=projects[index];if(!p)return;
  selectedProject=index;discovered.add(index);
  $('#project-tag').textContent=p.category;
  $('#project-title').textContent=p.name;
  $('#project-description').textContent=p.description;
  $('#project-link').href=p.url;
  $('#project-number').textContent=String(index+1).padStart(2,'0')+' / 35';
  $('#discovered-count').textContent=String(discovered.size).padStart(2,'0')+' / 35';
  $('#project-card').classList.add('open');
  notify('PROJECT DISCOVERED');
}
function closeProject(){selectedProject=null;$('#project-card').classList.remove('open')}

function contentFor(id){
  const wrap=(eyebrow,title,body)=>'<div class="eyebrow">'+eyebrow+'</div><h2>'+title+'</h2>'+body;
  if(id==='about'){
    return wrap('01 / THE ARTIST','AMIR SAEID<br>DEHGHAN',
      '<p>Amir Saeid Dehghan is a Multimedia Artist born in Tehran in 1998. He studied Directing at Islamic Azad University, developing his creative practice across visual storytelling, digital art, graphic design, cinematography, animation, VFX and interactive experiences.</p><p>His work explores the intersection of art and technology, transforming ideas into cinematic visual experiences and imaginative digital worlds.</p><div class="socials">'+socials.map(x=>'<a href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+x[0]+' ↗</a>').join('')+'</div>');
  }
  if(id==='expertise'){
    return wrap('02 / CRAFT','EXPERTISE','<div class="modal-grid">'+[
      ['Art Direction','Creative concepts, visual identities and cinematic worlds.'],
      ['Motion & VFX','Animation, visual effects and dynamic imagery.'],
      ['Digital & UI','Interactive interfaces and digital experiences.']
    ].map(x=>'<div class="info-card"><small>CREATIVE PRACTICE</small><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>').join('')+'</div>');
  }
  if(id==='courses'){
    return wrap('03 / LEARNING','COURSES & CERTIFICATIONS','<div class="modal-grid">'+courses.map((x,i)=>'<div class="info-card"><small>'+String(i+1).padStart(2,'0')+' / CERTIFICATION</small><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>').join('')+'</div>');
  }
  if(id==='portfolio'){
    return wrap('04 / SELECTED WORK','PORTFOLIO','<div class="modal-grid">'+[
      ['VISUAL DESIGN','Creative Worlds','Creative concepts, visual identity and art direction.'],
      ['MOTION / VFX','Cinematic Motion','Animation, visual effects and cinematic storytelling.'],
      ['TECHNOLOGY','Digital Futures','Interactive technology and experimental digital forms.'],
      ['INTERACTIVE','Creative Universe','Web-based 3D worlds, games and playful experiences.']
    ].map(x=>'<div class="info-card"><small>'+x[0]+'</small><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div>').join('')+'</div>');
  }
  if(id==='projects'){
    return wrap('05 / DIGITAL WORLDS','MY WEBSITES & PROJECTS','<p>Every project is a destination in this world. Select any 3D object to inspect it, or open a project directly below.</p><div class="modal-grid">'+projects.map((p,i)=>'<a class="info-card" href="'+p.url+'" target="_blank" rel="noopener noreferrer"><small>'+String(i+1).padStart(2,'0')+' / '+p.category+'</small><h3>'+p.name+'</h3><p>'+p.description+'</p></a>').join('')+'</div>');
  }
  if(id==='books'){
    return wrap('06 / PUBLICATION','MY BOOKS','<div class="info-card"><small>BOOK PROJECT · IN DEVELOPMENT</small><h3>Multimedia</h3><p>A book by Amir Saeid Dehghan exploring multimedia art, visual storytelling, creativity and the intersection of art and technology.</p><a href="https://saaeiddev.github.io/Multimedia-Article/index.html" target="_blank" rel="noopener noreferrer">EXPLORE MULTIMEDIA ↗</a></div>');
  }
  return wrap('07 / GET IN TOUCH','LET’S CREATE<br>SOMETHING EXTRAORDINARY.','<p>For creative direction, multimedia projects, visual design and collaborations.</p><p><a href="mailto:hello@amirsaeiddehghan.ir">hello@amirsaeiddehghan.ir ↗</a></p><div class="socials">'+socials.map(x=>'<a href="'+x[1]+'" target="_blank" rel="noopener noreferrer">'+x[0]+' ↗</a>').join('')+'</div>');
}
function openSection(id){
  $('#modal-content').innerHTML=contentFor(id);
  $('#modal-backdrop').classList.add('open');
  $('#side-menu').classList.remove('open');
  $('#map-panel').classList.remove('open');
}
function notify(message){
  const el=$('#toast');el.textContent=message;el.classList.add('show');
  clearTimeout(notify.timer);notify.timer=setTimeout(()=>el.classList.remove('show'),2200);
}
function nearestDestination(){
  let best=null,distance=Infinity;
  sections.forEach(s=>{const d=Math.hypot(carRig.position.x-s.x,carRig.position.z-s.z);if(d<distance){distance=d;best=s}});
  return {section:best,distance};
}
function nearestProject(){
  let best=-1,distance=Infinity;
  projectObjects.forEach((o,i)=>{const d=Math.hypot(carRig.position.x-o.position.x,carRig.position.z-o.position.z);if(d<distance){distance=d;best=i}});
  return {index:best,distance};
}
function activate(){
  const s=nearestDestination();
  const p=nearestProject();
  if(s.distance<11&&(s.distance<p.distance+1)){openSection(s.section.id);return}
  if(p.distance<8){showProject(p.index);return}
  notify('DRIVE CLOSER TO A DESTINATION OR PROJECT');
}
function driveTo(x,z){
  const dx=x-carRig.position.x,dz=z-carRig.position.z;
  heading=Math.atan2(dx,dz);velocity=0;notify('DESTINATION MARKED — FOLLOW THE ROAD');
}

function createEngineAudio(){
  if(engineAudio)return engineAudio;
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return null;
  const ctx=new Ctx(),osc=ctx.createOscillator(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  osc.type='sawtooth';osc.frequency.value=58;filter.type='lowpass';filter.frequency.value=230;gain.gain.value=0;
  osc.connect(filter);filter.connect(gain);gain.connect(ctx.destination);osc.start();
  engineAudio={ctx,osc,filter,gain};return engineAudio;
}
function setSound(enabled){
  soundEnabled=enabled;$('#sound-state').textContent=enabled?'ON':'OFF';
  const audio=createEngineAudio();
  if(audio){
    if(audio.ctx.state==='suspended')audio.ctx.resume();
    audio.gain.gain.setTargetAtTime(enabled?.035:0,audio.ctx.currentTime,.12);
  }
}

function createFallbackMarker(type){
  const g=new THREE.Group();
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.8,.95,.22,28),materials.dark);base.position.y=.5;g.add(base);
  const color=type==='brain'?0xe2a6a2:type==='car'?0xc87557:0x96af87;
  const object=new THREE.Mesh(new THREE.IcosahedronGeometry(.8,2),new THREE.MeshStandardMaterial({color,roughness:.38,metalness:.18}));
  object.position.y=1.5;object.castShadow=true;g.add(object);return g;
}

function bindUI(){
  $('#start-drive').addEventListener('click',()=>{
    started=true;$('#intro').classList.add('hidden');$('#hud').classList.add('visible');$('#controls-hint').classList.add('visible');$('#mobile-controls').classList.add('visible');
    if(carRig){carRig.position.set(14,.15,-19);heading=-.65;velocity=0}
    notify('YOU ARE IN CONTROL — EXPLORE THE WORLD');
  });
  $('#brand-home').addEventListener('click',e=>{
    e.preventDefault();started=false;velocity=0;heading=0;
    if(carRig)carRig.position.set(14,.15,-19);heading=-.65;
    $('#intro').classList.remove('hidden');$('#hud').classList.remove('visible');$('#controls-hint').classList.remove('visible');$('#mobile-controls').classList.remove('visible');
    closeProject();$('#modal-backdrop').classList.remove('open');$('#side-menu').classList.remove('open');$('#map-panel').classList.remove('open');
  });
  $('#menu-toggle').onclick=()=>$('#side-menu').classList.add('open');
  $('#close-menu').onclick=()=>$('#side-menu').classList.remove('open');
  $('#side-menu').addEventListener('click',e=>{const b=e.target.closest('[data-section]');if(b)openSection(b.dataset.section)});
  $('#map-toggle').onclick=()=>$('#map-panel').classList.toggle('open');
  $('#sound-toggle').onclick=()=>setSound(!soundEnabled);
  $('#modal-close').onclick=()=>$('#modal-backdrop').classList.remove('open');
  $('#modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')$('#modal-backdrop').classList.remove('open')});
  $('#project-close').onclick=closeProject;
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$('#'+b.dataset.close).classList.remove('open'));

  addEventListener('keydown',e=>{
    const k=e.key.toLowerCase();keys[k]=true;
    if((k==='enter'||k==='e')&&started){e.preventDefault();activate()}
    if(k==='m')$('#map-panel').classList.toggle('open');
    if(k==='l')setSound(!soundEnabled);
    if(k==='escape'){closeProject();$('#modal-backdrop').classList.remove('open');$('#side-menu').classList.remove('open');$('#map-panel').classList.remove('open')}
    if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
  });
  addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
  document.querySelectorAll('.mobile-controls button').forEach(b=>{
    const k=b.dataset.key.toLowerCase();
    b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});
    ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));
  });
  $('#scene').addEventListener('pointerdown',e=>{
    if(!started)return;
    pointerDown={x:e.clientX,y:e.clientY,id:e.pointerId};dragActive=false;lastPointerMove=performance.now();
    $('#scene').setPointerCapture(e.pointerId);
  });
  $('#scene').addEventListener('pointermove',e=>{
    if(!pointerDown||pointerDown.id!==e.pointerId)return;
    const dx=e.clientX-pointerDown.x,dy=e.clientY-pointerDown.y;
    if(Math.abs(dx)+Math.abs(dy)>5)dragActive=true;
    if(dragActive){cameraOrbit-=dx*.004;cameraPitch=clamp(cameraPitch+dy*.002,-.05,.85);pointerDown.x=e.clientX;pointerDown.y=e.clientY}
  });
  $('#scene').addEventListener('pointerup',e=>{
    if(!pointerDown||pointerDown.id!==e.pointerId)return;
    const wasDrag=dragActive;pointerDown=null;
    if(!wasDrag&&started)pickProject(e.clientX,e.clientY);
  });
  $('#scene').addEventListener('pointercancel',()=>{pointerDown=null;dragActive=false});
}
function pickProject(x,y){
  const pointer=new THREE.Vector2((x/innerWidth)*2-1,-(y/innerHeight)*2+1);
  const ray=new THREE.Raycaster();ray.setFromCamera(pointer,camera);
  const hits=ray.intersectObjects([...projectObjects,...projectInstancedObjects],true);
  if(!hits.length)return;
  const hit=hits[0];
  const indices=hit.object.userData.projectIndices;
  if(Array.isArray(indices)&&Number.isInteger(hit.instanceId)){
    const projectIndex=indices[hit.instanceId];
    if(Number.isInteger(projectIndex))showProject(projectIndex);
    return;
  }
  let target=hit.object;
  while(target&&!Number.isInteger(target.userData.project))target=target.parent;
  if(target)showProject(target.userData.project);
}

function updateCar(dt){
  if(!carRig)return;
  const up=keys.w||keys.arrowup,down=keys.s||keys.arrowdown;
  const left=keys.a||keys.arrowleft,right=keys.d||keys.arrowright;
  const boost=keys.shift,brake=keys.control||keys.b;
  let target=up?(boost?24:14):down?-7:0;
  if(brake)target=0;
  velocity=damp(velocity,target,up||down?2.6:brake?7:1.2,dt);
  steer=damp(steer,(right?1:0)-(left?1:0),4.8,dt);
  const forwardSign=velocity>=0?1:-1;
  if(Math.abs(velocity)>.12)heading+=steer*dt*(.66+Math.abs(velocity)*.047)*forwardSign;
  carRig.rotation.y=heading;
  const fx=Math.sin(heading),fz=Math.cos(heading);
  carRig.position.x+=fx*velocity*dt;
  carRig.position.z+=fz*velocity*dt;
  carRig.position.x=clamp(carRig.position.x,-165,165);
  carRig.position.z=clamp(carRig.position.z,-150,145);
  carBob+=dt*(5+Math.abs(velocity)*.6);
  carRig.position.y=.15+Math.sin(carBob)*.022*Math.min(1,Math.abs(velocity)/5);
  if(carWheels.length){
    const spin=velocity*dt*1.15;
    carWheels.forEach(w=>{
      w.node.rotation.x=w.base.x+spin;
      w.node.rotation.z=w.base.z;
    });
    frontWheels.forEach(w=>{w.node.rotation[w.axis]=w.base[w.axis]+steer*.24});
  }
  if(engineAudio&&soundEnabled){
    engineAudio.osc.frequency.setTargetAtTime(44+Math.abs(velocity)*4.1,engineAudio.ctx.currentTime,.08);
    engineAudio.filter.frequency.setTargetAtTime(130+Math.abs(velocity)*14,engineAudio.ctx.currentTime,.08);
  }
  $('#speed-value').textContent=String(Math.round(Math.abs(velocity)*6.2)).padStart(3,'0');
  const s=nearestDestination();
  if(s.section&&s.distance<12)$('#location-name').textContent=s.section.label;
  else $('#location-name').textContent='THE CREATIVE WORLD';
}

function updateCamera(dt){
  if(!carRig)return;
  const followHeading=heading+cameraOrbit;
  const distance=8.9;
  const height=3.9+cameraPitch*3.2;
  const target=new THREE.Vector3(carRig.position.x,carRig.position.y+1.1,carRig.position.z);
  const desired=new THREE.Vector3(
    carRig.position.x-Math.sin(followHeading)*distance,
    carRig.position.y+height,
    carRig.position.z-Math.cos(followHeading)*distance
  );
  camera.position.lerp(desired,1-Math.pow(.0008,dt));
  camera.lookAt(target.x,target.y+.38+cameraPitch*.65,target.z);
}

function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.1);
  updateCar(dt);updateCamera(dt);
  const t=clock.elapsedTime;
  treeCanopies.forEach(tree=>{tree.object.rotation.z=Math.sin(t*.42+tree.phase)*tree.amount;});
  modelRoots.forEach(m=>{m.object.position.y=m.baseY+Math.sin(t*1.15+m.phase)*.055});
  spinObjects.forEach(o=>{o.rotation.y+=dt*.12});
  renderer.render(scene,camera);
}

function resize(){
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.2));
}

async function boot(){
  bindUI();initMap();addWorldArchitecture();addGrassAndFlowers();
  const carPromise=loadAsset('car');
  const carModel=await carPromise;
  buildCar(carModel);
  addTrees();
  placeProjects();
  updateLoading(45,'THE WORLD IS READY');
  worldReady=true;
  animate();
  setTimeout(()=>$('#loading').classList.add('done'),350);

  const keysToLoad=['carProject','brain','eye','camera','phone','cat','console','controller','atom','robot'];
  let completed=0;
  const jobs=keysToLoad.map(async key=>{
    await loadAsset(key);
    completed++;
    updateLoading(45+completed/keysToLoad.length*55,'LOADING 3D COLLECTION '+completed+' / '+keysToLoad.length);
  });
  Promise.all(jobs).then(()=>{
    addHubDisplays();
    hydrateProjectModels();
    updateLoading(100,'WORLD READY');
  });
}
addEventListener('resize',resize);
boot().catch(error=>{
  console.error('Portfolio world failed to initialize',error);
  updateLoading(100,'WORLD READY · FALLBACK MODE');
  $('#loading').classList.add('done');
  if(!carRig)buildCar(null);
  placeProjects();
  animate();
});
