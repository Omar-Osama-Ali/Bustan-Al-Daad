import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const places = [
  {id:'fountain',name:'نافورة الفصاحة',x:0,z:-7,color:0x78b9b2,icon:'⛲'},
  {id:'library',name:'مكتبة الضاد',x:-8,z:-1,color:0xc79b5a,icon:'📚'},
  {id:'rhetoric',name:'حديقة البلاغة',x:8,z:-1,color:0xc77e88,icon:'🌺'},
  {id:'heritage',name:'ركن التراث',x:0,z:8,color:0xb99b70,icon:'🏛️'}
];
export function createGarden(root,onNear){
  const scene=new THREE.Scene(); scene.background=new THREE.Color(0xc5dfd0); scene.fog=new THREE.Fog(0xc5dfd0,24,58);
  const camera=new THREE.PerspectiveCamera(48,1,.1,100); camera.position.set(0,13,19);
  const renderer=new THREE.WebGLRenderer({antialias:!matchMedia('(max-width: 700px)').matches,alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; root.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xf4fff5,0x65785d,2)); const sun=new THREE.DirectionalLight(0xffedcf,2.5); sun.position.set(-8,18,10); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);
  const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
  const ground=new THREE.Mesh(new THREE.CircleGeometry(24,64),mat(0x789b68)); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
  const inner=new THREE.Mesh(new THREE.CircleGeometry(13,64),mat(0x9eb681)); inner.rotation.x=-Math.PI/2; inner.position.y=.015; scene.add(inner);
  // Sandstone path ring and four short radial paths.
  const pathMat=mat(0xd8c49b); const ring=new THREE.Mesh(new THREE.RingGeometry(10.7,12.1,64),pathMat); ring.rotation.x=-Math.PI/2; ring.position.y=.04; scene.add(ring);
  for(let i=0;i<4;i++){const path=new THREE.Mesh(new THREE.BoxGeometry(2.2,.08,8),pathMat);path.position.set(i===1? -5.8:i===3?5.8:0,.05,i===0?-8:i===2?8:0);path.rotation.y=i%2?Math.PI/2:0;scene.add(path);}
  // Low-poly trees, shrubs and patterned garden lamps.
  function tree(x,z,scale=1){const g=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.28*scale,1.7*scale,7),mat(0x795239));trunk.position.y=.85*scale;trunk.castShadow=true;g.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((1.05-i*.13)*scale,1),mat([0x477d50,0x568c58,0x6d9a5b][i]));crown.position.set((i-1)*.28*scale,(1.8+i*.38)*scale,0);crown.castShadow=true;g.add(crown);}g.position.set(x,0,z);scene.add(g);return g;}
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2,r=16+(i%3)*1.3;tree(Math.cos(a)*r,Math.sin(a)*r,.7+(i%4)*.08);}
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const lamp=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,1.5,8),mat(0x6b5137));pole.position.y=.75;lamp.add(pole);const glow=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),new THREE.MeshStandardMaterial({color:0xffd98a,emissive:0x8a5b19,emissiveIntensity:.45}));glow.position.y=1.55;lamp.add(glow);lamp.position.set(Math.cos(a)*11.4,0,Math.sin(a)*11.4);scene.add(lamp);}
  // Central knowledge tree.
  const central=tree(0,0,1.65); central.position.y=0;
  const fountain=new THREE.Group();const basin=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2.05,.45,32),mat(0xd0b78b));basin.position.y=.24;fountain.add(basin);const water=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.55,.12,32),new THREE.MeshStandardMaterial({color:0x71bfc1,metalness:.2,roughness:.25}));water.position.y=.5;fountain.add(water);fountain.position.set(0,0,-7);scene.add(fountain);
  const markers=[];
  places.forEach((p)=>{const group=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.45,.5,8),mat(0xd9c7a0));base.position.y=.25;group.add(base);const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.65,.8,2.1,8),mat(p.color));pillar.position.y=1.45;group.add(pillar);const cap=new THREE.Mesh(new THREE.ConeGeometry(.85,.7,8),mat(0xead8ad));cap.position.y=2.85;group.add(cap);group.position.set(p.x,0,p.z);scene.add(group);markers.push({ ...p,group });});
  // Player avatar: stylised traveller.
  const player=new THREE.Group();const robe=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.8,4,8),mat(0xeee4c9));robe.position.y=.75;player.add(robe);const head=new THREE.Mesh(new THREE.SphereGeometry(.29,16,12),mat(0xb77f58));head.position.y=1.55;player.add(head);const turban=new THREE.Mesh(new THREE.SphereGeometry(.32,16,8),mat(0x3e6650));turban.scale.y=.55;turban.position.y=1.78;player.add(turban);player.position.set(0,0,4);scene.add(player);
  const keys=new Set();let drag=null;let yaw=0;const moveButtons=new Set();
  const down=e=>keys.add(e.key.toLowerCase()),up=e=>keys.delete(e.key.toLowerCase());window.addEventListener('keydown',down);window.addEventListener('keyup',up);
  root.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};root.setPointerCapture?.(e.pointerId);});root.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag.x)*.004;drag={x:e.clientX,y:e.clientY};});root.addEventListener('pointerup',()=>drag=null);
  document.querySelectorAll('[data-move]').forEach(btn=>{const m=btn.dataset.move;btn.addEventListener('pointerdown',e=>{e.preventDefault();moveButtons.add(m);});['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,()=>moveButtons.delete(m)));});
  const clock=new THREE.Clock();let nearest=null;const resize=()=>{const w=root.clientWidth||640,h=root.clientHeight||420;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};new ResizeObserver(resize).observe(root);resize();
  function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);let forward=(keys.has('w')||keys.has('arrowup')||moveButtons.has('forward')?1:0)-(keys.has('s')||keys.has('arrowdown')||moveButtons.has('back')?1:0);let side=(keys.has('d')||keys.has('arrowright')||moveButtons.has('right')?1:0)-(keys.has('a')||keys.has('arrowleft')||moveButtons.has('left')?1:0);const len=Math.hypot(forward,side)||1;forward/=len;side/=len;if(forward||side){const speed=keys.has('shift')?7:4;const dx=(side*Math.cos(yaw)-forward*Math.sin(yaw))*speed*dt;const dz=(side*Math.sin(yaw)+forward*Math.cos(yaw))*speed*dt;player.position.x=THREE.MathUtils.clamp(player.position.x+dx,-20,20);player.position.z=THREE.MathUtils.clamp(player.position.z+dz,-20,20);player.rotation.y=Math.atan2(dx,dz);robe.position.y=.75+Math.abs(Math.sin(performance.now()*.012))*.05;}
    const desired=new THREE.Vector3(player.position.x+Math.sin(yaw)*13,11,player.position.z+Math.cos(yaw)*15);camera.position.lerp(desired,.06);camera.lookAt(player.position.x,0,player.position.z-1);
    nearest=null;let best=4.4;for(const p of markers){const d=Math.hypot(player.position.x-p.x,player.position.z-p.z);if(d<best){best=d;nearest=p;}}onNear(nearest);renderer.render(scene,camera);}
  animate();
  return {getNearest:()=>nearest,dispose(){window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);renderer.dispose();root.innerHTML='';}};
}
