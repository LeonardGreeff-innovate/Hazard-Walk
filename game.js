{
const $=i=>document.getElementById(i),mem={get(){try{return JSON.parse(localStorage.hazardwalk)||{}}catch{return{}}},set(o){try{localStorage.hazardwalk=JSON.stringify({...mem.get(),...o})}catch{}}};
const LIMIT=480,PASS=50,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
let pref=mem.get(),site='office',S=null,mode='menu',look=pref.look||'grey',me,run=null,near=null,cam={x:0,z:0,k:1},sound=pref.sound!==false,clock=0,last=0,goal=null,cool=0,hintT=0,open=null;
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch{$('sites').innerHTML='<p>This device could not start 3D graphics. Try a different browser, such as Chrome or Safari.</p>'}
if(R){
const phone=matchMedia('(pointer:coarse)').matches;
R.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.6:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const W=new T.Scene(),C=new T.PerspectiveCamera(38,1,.5,140);
W.add(new T.HemisphereLight(0xffffff,0xb7a58a,2.1));const sun=new T.DirectionalLight(0xfff3da,2.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;W.add(sun,sun.target);
// markers: ring under the thing you are next to, hint arrow, result ticks
const ring=new T.Mesh(new T.RingGeometry(.95,1.15,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffd21f,transparent:true,opacity:.95,depthTest:false}));ring.visible=false;ring.renderOrder=5;
const arrow=new T.Mesh(new T.ConeGeometry(.42,1,4).rotateX(Math.PI),new T.MeshBasicMaterial({color:0xffd21f}));arrow.visible=false;W.add(ring,arrow);
const flag=ok=>{const c=document.createElement('canvas');c.width=c.height=96;const k=c.getContext('2d');k.fillStyle=ok?'#08783b':'#bf1f1b';k.beginPath();k.arc(48,48,46,0,7);k.fill();k.strokeStyle='#fff';k.lineWidth=11;k.lineCap='round';k.beginPath();if(ok){k.moveTo(27,50);k.lineTo(42,65);k.lineTo(70,33)}else{k.moveTo(32,32);k.lineTo(64,64);k.moveTo(64,32);k.lineTo(32,64)}k.stroke();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.SpriteMaterial({map:t})},FL=[flag(0),flag(1)];
// sound: a few short tones, no files
let ac;const beep=(...n)=>{if(!sound)return;try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();n.forEach(([f,d],i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})}catch{}};
const snd={ok:()=>beep([523,.2],[659,.2],[784,.35]),no:()=>beep([220,.25],[165,.4]),hit:()=>beep([110,.5],[90,.5]),tap:()=>beep([440,.08])};

const free=o=>{o.traverse(m=>{if(m.isMesh&&!Object.values(cg).includes(m.geometry)&&m.geometry!==G.b&&m.geometry!==G.s)m.geometry.dispose();if(m.material?.map&&!FL.includes(m.material))m.material.map.dispose()})};
function load(id){if(S){W.remove(S.root);free(S.root)}site=id;S=makeSite(id);W.add(S.root);W.background=new T.Color(SITES[id].sky);W.fog=new T.Fog(SITES[id].sky,48,110);dress()}
function dress(){if(me)me.parent?.remove(me);const L=LOOKS[look],out=site!='office';me=Person(S.root,{...L,top:out?0xc8e619:0x0a55a0,plain:!out,hat:out?0xffffff:0});if(run)me.position.set(run.x,0,run.z);else me.position.set(S.start[0],0,S.start[1])}
function solve(i,ok,quiet){const it=S.items.find(q=>q.k==i);if(it.h){it.bad.visible=false;it.good.visible=true;S.done[i]=1}const s=new T.Sprite(FL[+ok]);s.scale.setScalar(.75);s.position.set(it.x,3.3,it.z+.3);s.userData.keep=1;S.root.add(s);it.mark=s}

/* menu */
const best=()=>mem.get().best||{};
function menu(){mode='menu';run=null;$('hud').hidden=$('joy').hidden=$('act').hidden=$('card').hidden=$('done').hidden=true;$('menu').hidden=false;ring.visible=arrow.visible=false;const b=best();
 $('sites').innerHTML=Object.entries(SITES).map(([k,s])=>`<button data-s="${k}" class="${k==site?'on':''}" aria-pressed="${k==site}"><b>${s.n}</b><span>${s.d}</span><i>${b[k]!=null?`Best<br><b>${b[k]|0}%</b>`:''}</i></button>`).join('');
 $('who').innerHTML=Object.entries(LOOKS).map(([k,l])=>`<button data-w="${k}" class="${k==look?'on':''}" aria-pressed="${k==look}">${l.n}</button>`).join('');$('start').disabled=false;$('start').textContent='Start: '+SITES[site].n}
$('sites').onclick=e=>{const b=e.target.closest('[data-s]');if(b&&b.dataset.s!=site){load(b.dataset.s);menu()}};
$('who').onclick=e=>{const b=e.target.closest('[data-w]');if(b){look=b.dataset.w;mem.set({look});dress();menu()}};
$('name').value=pref.name||'';$('name').oninput=e=>mem.set({name:e.target.value});if(pref.timed===false)$('timed').checked=false;$('timed').onchange=e=>mem.set({timed:e.target.checked});
$('start').onclick=()=>{snd.tap();begin()};

function begin(old){load(old?.site||site);run=old||{site,x:S.start[0],z:S.start[1],t:0,score:0,near:0,hints:0,res:{},hit:{},timed:$('timed').checked};for(const k in run.res)solve(k,run.res[k].ok);dress();me.rotation.y=Math.PI;cam.x=run.x;cam.z=run.z;
 mode='play';$('menu').hidden=$('done').hidden=$('card').hidden=true;$('hud').hidden=$('joy').hidden=false;$('tBox').hidden=!run.timed;goal=null;hud();if(!old)toast(phone?'Use the joystick, or tap where you want to walk.':'Move with the arrow keys or WASD, or click where you want to walk. Press E to check something.',5)}
const H=()=>S.items.filter(i=>i.h),max=()=>H().length*200+S.items.filter(i=>!i.h).length*50;
function hud(){$('hF').textContent=H().filter(i=>run.res[i.k]).length+'/'+H().length;$('hS').textContent=run.score;const l=Math.max(0,LIMIT-run.t);$('hT').textContent=(l/60|0)+':'+String(l%60|0).padStart(2,'0')}
let tt;function toast(m,s=3,hit){const e=$('toast');e.textContent=m;e.className='toast'+(hit?' hit':'');e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,s*1000)}
$('mute').onclick=()=>{sound=!sound;mem.set({sound});lab();snd.tap()};const lab=()=>{$('mute').textContent=sound?'Sound':'Muted';$('mute').setAttribute('aria-label',sound?'Turn sound off':'Turn sound on')};lab();
$('hint').onclick=()=>{const q=H().filter(i=>!run.res[i.k]).sort((a,b)=>Math.hypot(a.x-run.x,a.z-run.z)-Math.hypot(b.x-run.x,b.z-run.z))[0];if(!q)return toast('You have checked every hazard. Look for anything else, or finish.');run.hints++;run.score-=25;hintT=6;arrow.userData.i=q;hud();toast(`Check the area ${dir(q)}. That cost 25 points.`)};
const dir=q=>{const a=q.x-run.x,b=q.z-run.z,v=b<-2?'ahead':b>2?'behind':'',h=a<-2?'left':a>2?'right':'';return v&&h?`${v} and to the ${h}`:h?`to the ${h}`:v?v+(v=='behind'?' you':''):'right beside you'};

/* checking something */
const mix=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const card=h=>{const c=$('card');c.innerHTML=h;c.hidden=false;c.scrollTop=0;c.querySelector('button')?.focus({preventScroll:true})};
function inspect(i){if(run.res[i.k])return;snd.tap();mode='card';open=i;goal=null;$('act').hidden=$('joy').hidden=$('toast').hidden=true;
 card(`<h2>${i.n}</h2><p>${i.see}</p><h3>Is this safe?</h3><div class="two"><button class="hz" data-a="hz">Hazard</button><button class="sf" data-a="sf">Looks safe</button></div><button data-a="back">Go back and look again</button>`)}
function settle(ok,pts,t,extra=''){const i=open;run.res[i.k]={ok,t};run.score+=pts;solve(i.k,ok);ok?snd.ok():snd.no();hud();
 card(`<div class="res ${ok?'':'no'}"><h2>${t}</h2><p>${pts>0?'+':''}${pts} points${i.h?(i.act=='fix'?'. This one you can fix yourself.':'. This one you stop and report.'):''}</p></div>${extra}<p>${i.why}</p><dl>${i.law?`<div><dt>The law</dt><dd>${i.law}</dd></div>`:''}<div><dt>From the training</dt><dd>${i.deck}</dd></div></dl><button class="go" data-a="next">Carry on</button>`)}
$('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,i=open;
 if(a=='back')return shut();
 if(a=='next'){shut();if(S.items.every(q=>run.res[q.k]))finish();else if(H().every(q=>run.res[q.k])&&!run.told){run.told=1;toast('That is every hazard checked. Finish when you are ready.',4)}return}
 if(a=='sf')return i.h?(run.near++,settle(false,-50,'That was a hazard',`<p><b>What to do:</b> ${i.o[0]}.</p>`)):settle(true,50,'Correct, this is safe');
 if(a=='hz'){if(!i.h)return settle(false,-50,'False alarm, this is safe');snd.tap();return card(`<h2>${i.n}</h2><h3>What do you do?</h3><div class="ops">${mix(3).map(n=>`<button data-a="o${n}">${i.o[n]}</button>`).join('')}</div>`)}
 if(a=='o0')return settle(true,200,i.act=='fix'?'Fixed':'Made safe and reported',`<p><b>${i.o[0]}.</b></p>`);
 run.near++;settle(false,50,'Hazard spotted, wrong action',`<p><b>What to do:</b> ${i.o[0]}.</p>`)};
function shut(){$('card').hidden=true;$('joy').hidden=false;mode='play';open=null;keys.clear();$('c').focus?.()}
$('act').onclick=()=>near&&inspect(near);

/* results */
let sure=0;$('end').onclick=()=>{const l=H().filter(i=>!run.res[i.k]).length;if(l&&Date.now()-sure>4000){sure=Date.now();return toast(`${l} hazard${l>1?'s are':' is'} still out there. Press Finish again to end the walk.`,4)}finish()};
// Home: straight there if nothing has been checked yet, otherwise ask for a second press so a walk is not lost by accident
let leave=0;const home=()=>{shut();load(site);menu()};if($('home'))$('home').onclick=()=>{if(Object.keys(run.res).length&&Date.now()-leave>4000){leave=Date.now();return toast('Press Home again to leave. This walk will not be saved.',4)}leave=0;$('toast').hidden=true;snd.tap();home()};
function finish(late){if(mode=='done')return;mode='done';const pc=Math.max(0,Math.min(100,Math.floor(run.score/max()*100))),ok=pc>=PASS,b=best(),nm=($('name').value||'').trim()||'No name entered',d=new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
 if(!(b[site]>=pc)){b[site]=pc;mem.set({best:b})}for(const q of['hud','joy','act','card','toast'])$(q).hidden=true;ok?snd.ok():snd.no();
 const good=H().filter(i=>run.res[i.k]?.ok).length,ids=Object.keys(SITES),nx=ids[(ids.indexOf(site)+1)%3],m=(run.t/60|0)+' min '+(run.t%60|0)+' s';
 $('done').innerHTML=`<div class="pass ${ok?'':'fail'}"><header><h2>${ok?'Passed':late?'Time is up':'Not passed yet'}</h2><p>${ok?'Good eye. Show this card to your trainer.':`The pass mark is ${PASS}%. Read the points below, then walk it again.`}</p></header><div class="in"><span class="big">${pc}%</span><div>Name<b>${esc(nm)}</b></div><div>Site<b>${SITES[site].n}</b></div><div>Hazards dealt with<b>${good} of ${H().length}</b></div><div>Near misses<b>${run.near}</b></div><div>Time<b>${m}</b></div><div>Date<b>${d}</b></div></div></div>
 <div class="btns"><button class="go" id="again">Walk it again</button><button id="nx">Next: ${SITES[nx].n}</button><button id="cp">Copy result</button><button id="mn">Home</button></div><h2>What was on site</h2><div class="rows">${[...S.items].sort((p,q)=>(run.res[p.k]?.ok||0)-(run.res[q.k]?.ok||0)).map(i=>{const r=run.res[i.k];return`<details><summary>${i.n}<span class="${r?.ok?'y':'n'}">${r?r.t:i.h?'Missed hazard':'Not checked, safe'}</span></summary><div><p>${i.see}</p>${i.h?`<p><b>${i.o[0]}.</b></p>`:''}<p>${i.why}</p>${i.law?`<p>${i.law}</p>`:''}</div></details>`}).join('')}</div>`;
 $('done').hidden=false;$('done').scrollTop=0;$('again').onclick=()=>begin();$('mn').onclick=()=>{load(site);menu()};$('nx').onclick=()=>{site=nx;begin()};
 $('cp').onclick=async()=>{const s=`Hazard walk: ${nm}, ${SITES[site].n}, ${pc}% (${ok?'pass':'not passed'}), ${good} of ${H().length} hazards, ${run.near} near misses, ${m}, ${d}`;try{await navigator.clipboard.writeText(s);$('cp').textContent='Copied'}catch{$('cp').textContent='Take a screenshot instead'}}}

/* input */
const keys=new Set(),K={ArrowUp:'u',w:'u',ArrowDown:'d',s:'d',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'};
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;const k=K[e.key]||K[e.key.toLowerCase()];
 if(mode=='play'){if(k){keys.add(k);goal=null;e.preventDefault()}if(e.key.toLowerCase()=='e'&&near&&!e.repeat){e.preventDefault();inspect(near)}}
 else if(mode=='card'){if(e.key=='Escape')$('card').querySelector('[data-a=back]')?.click();const n=+e.key;if(n&&!e.repeat)$('card').querySelectorAll('button')[n-1]?.click()}});
addEventListener('keyup',e=>{const k=K[e.key]||K[e.key.toLowerCase()];k&&keys.delete(k)});addEventListener('blur',()=>keys.clear());
const joy={x:0,y:0,id:null},J=$('joy'),jm=e=>{const r=J.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/48,y=(e.clientY-r.top-r.height/2)/48;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;J.firstElementChild.style.transform=`translate(${x*36}px,${y*36}px)`},ju=()=>{joy.x=joy.y=0;joy.id=null;J.firstElementChild.style.transform=''};
J.onpointerdown=e=>{joy.id=e.pointerId;J.setPointerCapture(e.pointerId);goal=null;jm(e)};J.onpointermove=e=>e.pointerId===joy.id&&jm(e);J.onpointerup=J.onpointercancel=J.onlostpointercapture=ju;
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),hitP=new T.Vector3();
$('c').onpointerdown=e=>{if(mode!='play')return;ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),C);if(ray.ray.intersectPlane(pl,hitP)){goal={x:hitP.x,z:hitP.z,s:0};if(near&&Math.hypot(near.x-hitP.x,near.z-hitP.z)<1.6)inspect(near)}};
document.addEventListener('gesturestart',e=>e.preventDefault());

/* movement and drawing */
const RAD=.36,blocked=(x,z)=>S.solids.some(s=>{if(s.when){const d=!!S.done[s.it];if(s.when=='bad'?d:!d)return false}return x>s.x0-RAD&&x<s.x1+RAD&&z>s.z0-RAD&&z<s.z1+RAD});
function step(dt){let x=(keys.has('r')?1:0)-(keys.has('l')?1:0)+joy.x,z=(keys.has('d')?1:0)-(keys.has('u')?1:0)+joy.y;
 if(!x&&!z&&goal){x=goal.x-run.x;z=goal.z-run.z;if(Math.hypot(x,z)<.15||goal.s>.4){goal=null;x=z=0}}
 const l=Math.hypot(x,z);if(l>.08){const v=4.6*dt*Math.min(1,l)/l,ox=run.x,oz=run.z,stuck=blocked(ox,oz);if(stuck||!blocked(ox+x*v,oz))run.x+=x*v;if(stuck||!blocked(run.x,oz+z*v))run.z+=z*v;
  run.x=Math.max(-S.W/2+.6,Math.min(S.W/2-.6,run.x));run.z=Math.max(-S.D/2+.6,Math.min(S.D/2-.6,run.z));if(goal)goal.s=Math.hypot(run.x-ox,run.z-oz)<.02?goal.s+dt:0;
  let a=Math.atan2(x,z)-me.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));me.rotation.y+=a*Math.min(1,dt*12);const s=Math.sin(clock*10.5)*.65;me.L[0].rotation.x=s;me.L[1].rotation.x=-s;me.A[0].rotation.x=-s*.8;me.A[1].rotation.x=s*.8;me.position.y=Math.abs(Math.cos(clock*10.5))*.05}
 else{for(const p of[...me.L,...me.A])p.rotation.x*=.8;me.position.y=0}
 cool-=dt;for(const q of S.zones)if(cool<=0&&!run.res[q.id]&&Math.hypot(q.x-run.x,q.z-run.z)<q.r){cool=2;goal=null;let a=Math.atan2(run.x-q.x,run.z-q.z);for(let k=0;k<16;k++){const b=a+(k%2?1:-1)*(k>>1)*.4,nx=q.x+Math.sin(b)*(q.r+1.1),nz=q.z+Math.cos(b)*(q.r+1.1);if(!blocked(nx,nz)&&Math.abs(nx)<S.W/2-.6&&Math.abs(nz)<S.D/2-.6){run.x=nx;run.z=nz;break}}
  if(!run.hit[q.id]){run.hit[q.id]=1;run.near++;run.score-=50}snd.hit();navigator.vibrate?.(200);toast('Near miss. '+q.msg,3.5,1);hud()}
 me.position.x=run.x;me.position.z=run.z;
 near=null;let b=9;for(const i of S.items){if(run.res[i.k])continue;const d=Math.hypot(i.x-run.x,i.z-run.z)/i.r;if(d<1&&d<b){b=d;near=i}}
 const A=$('act');A.hidden=!near;if(near){const w='Check: '+near.n;if(A.textContent!=w)A.textContent=w}
 if(run.timed){const o=run.t|0;run.t+=dt;if((run.t|0)!=o)hud();if(run.t>=LIMIT)finish(1)}else run.t+=dt}
const FOC={tele:[11.5,8,1.75],scaffold:[-11,-6.6,1.15],fuel:[10.8,1.5,.85],roof:[21.8,-4.2,1.35],post:[-12.8,12,1.3]};
const look3=new T.Vector3(),pos3=new T.Vector3(),lk=new T.Vector3();
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||0);last=now;if(document.hidden)return;if(mode!='done')clock+=dt;
 if(mode=='play')step(dt);if(mode!='done')for(const f of S.anims)f(clock,dt);
 const w=innerWidth,h=innerHeight,tall=h>w*1.05,narrow=w<=700;
 if(mode=='menu'){const a=calm?.35:.35+Math.sin(clock*.12)*.35,r=site=='office'?25:34,off=narrow?0:-r*.2;pos3.set(Math.sin(a)*r+off,r*.68,Math.cos(a)*r*(tall?1.35:1));look3.set(off,0,narrow?r*.42:0);C.position.copy(pos3);lk.copy(look3)}
 else if(mode=='card'){const i=open,F=FOC[i.k],fx=F?F[0]:i.x,fz=F?F[1]:i.z,big=F?F[2]:i.r>3?1.45:i.r<2.3?.8:1,sx=narrow?0:2.6*big;look3.set(fx+sx,.6,fz+(narrow?3.1*big:0));pos3.set(fx+sx,7*big*(narrow?1.35:1),fz+(narrow?3.1:0)*big+8.2*big*(narrow?1.2:1))}
 else{look3.set(run.x,1,run.z-(tall?1.2:.6));const k=tall?1.55:1.22;pos3.set(run.x,11.5*k,run.z+11*k)}
 const e=1-Math.exp(-dt*5);C.position.lerp(pos3,e);lk.lerp(look3,e);C.lookAt(lk);
 const fx=mode=='menu'?0:lk.x,fz=mode=='menu'?0:lk.z;sun.target.position.set(fx,0,fz);sun.position.set(fx-14,28,fz+15);
 ring.visible=mode=='play'&&!!near;if(near){ring.position.set(near.x,.06,near.z+.2);ring.scale.setScalar(1+Math.sin(clock*5)*.07)}
 if(mode=='play')hintT-=dt;arrow.visible=hintT>0&&mode=='play'&&!run.res[arrow.userData.i.k];if(arrow.visible){const i=arrow.userData.i;arrow.position.set(i.x,3.6+Math.sin(clock*5)*.25,i.z);arrow.rotation.y=clock*2}
 R.render(W,C)}
const size=()=>{R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};addEventListener('resize',size);size();
const boot=d=>{load(d?.run?.site||site);menu();if(d?.run)begin(d.run);requestAnimationFrame(frame);document.fonts?.ready.then(()=>{if(mode=='menu'){load(site);menu()}})};
boot();
}}
