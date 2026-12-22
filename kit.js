// Small modelling kit: shapes, signs, people, and a baker that merges static shapes into one mesh so phones cope.
const T=THREE, G={b:new T.BoxGeometry(1,1,1),s:new T.SphereGeometry(1,14,10)};
G.b.translate(0,.5,0);
const mats={}, mat=(c,o=1)=>mats[c+'/'+o]??=new T.MeshLambertMaterial({color:c,transparent:o<1,opacity:o});
const add=(g,geo,c,x,y,z,o=1)=>{const m=new T.Mesh(geo,mat(c,o));m.position.set(x,y,z);m.castShadow=o==1;m.receiveShadow=true;g.add(m);return m};
const Bx=(g,w,h,d,c,x=0,y=0,z=0,ry=0,o=1)=>{const m=add(g,G.b,c,x,y,z,o);m.scale.set(w,h,d);m.rotation.y=ry;return m};
const cg={};
const Cy=(g,r1,r2,h,c,x=0,y=0,z=0,n=16,o=1)=>{const k=[r1,r2,h,n]+'';return add(g,cg[k]??=new T.CylinderGeometry(r1,r2,h,n).translate(0,h/2,0),c,x,y,z,o)};
const Sp=(g,r,c,x,y,z,o=1)=>{const m=add(g,G.s,c,x,y,z,o);m.scale.setScalar(r);return m};
const Rod=(g,a,b,r,c)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B);const m=Cy(g,r,r,1,c,...a,8);m.scale.y=L;m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return m};
const Gp=(p,x=0,y=0,z=0,ry=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
const Sign=(g,txt,w,h,bg,fg,x,y,z,ry=0,rx=0)=>{
  const c=document.createElement('canvas');c.width=Math.round(256*Math.min(4,w/h));c.height=256;const k=c.getContext('2d');
  k.fillStyle=bg;k.fillRect(0,0,c.width,256);k.strokeStyle=fg;k.lineWidth=8;k.strokeRect(10,10,c.width-20,236);
  const L=txt.split('\n');let s=Math.min(190/L.length,150);k.textAlign='center';k.textBaseline='middle';k.fillStyle=fg;
  do{k.font=`700 ${s}px Barlow,Arial,sans-serif`;s-=4}while(s>12&&L.some(l=>k.measureText(l).width>c.width-50));
  L.forEach((l,i)=>k.fillText(l,c.width/2,128+(i-(L.length-1)/2)*(s+10)));
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}));
  m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.userData.keep=1;g.add(m);return m};
const LOOKS={
  grey:{n:'Grey beard',skin:0xe8b796,beard:0xb9bcc0,hair:0},
  tail:{n:'Ponytail',skin:0xc98d66,hair:0x3a2318,tail:1},
  crop:{n:'Short hair',skin:0x7d4f35,hair:0x17120f}
};
function Person(p,o={}){
  const g=Gp(p,o.x||0,o.y||0,o.z||0,o.ry||0),skin=o.skin||0xdba47f,top=o.top||0xf08a1c,tr=o.legs||0x27364a;
  g.userData.keep=1;
  const leg=x=>{const l=Gp(g,x,.86,0);Bx(l,.2,.74,.22,tr,0,-.76,0);Bx(l,.22,.14,.36,0x2a211c,0,-.86,.05);return l};
  const L=[leg(-.13),leg(.13)], b=Gp(g,0,.86,0);
  Bx(b,.5,.6,.3,top,0,0,0);
  if(!o.plain){Bx(b,.515,.07,.315,0xe9edf0,0,.14,0);Bx(b,.07,.6,.315,0xe9edf0,-.16,.005,0);Bx(b,.07,.6,.315,0xe9edf0,.16,.005,0)}
  const arm=x=>{const a=Gp(b,x,.56,0);Bx(a,.15,.5,.17,top,0,-.5,0);Sp(a,.09,skin,0,-.56,0);return a};
  const A=[arm(-.33),arm(.33)], h=Gp(b,0,.62,0);
  Cy(h,.08,.09,.1,skin,0,-.02,0,10);Sp(h,.19,skin,0,.24,0).scale.set(.18,.21,.19);
  Sp(h,.024,0x1a1a1a,-.07,.27,.175);Sp(h,.024,0x1a1a1a,.07,.27,.175);Sp(h,.032,skin,0,.225,.19);
  if(o.beard){Sp(h,.1,o.beard,0,.13,.08).scale.set(.165,.13,.135);Bx(h,.13,.03,.04,o.beard,0,.175,.165)}
  if(o.hair&&!o.hat){Sp(h,.1,o.hair,0,.31,-.03).scale.set(.2,.17,.2)}
  if(o.hair&&o.hat)Bx(h,.33,.12,.12,o.hair,0,.2,-.12);
  if(o.tail)Sp(h,.1,o.hair,0,.12,-.22).scale.set(.07,.19,.07);
  if(o.hat){Sp(h,.1,o.hat,0,.34,0).scale.set(.22,.18,.24);Cy(h,.25,.25,.03,o.hat,0,.32,.03);Bx(h,.05,.05,.36,o.hat,0,.49,0)}
  g.traverse(m=>m.userData.keep=1);
  return Object.assign(g,{L,A,b,h});
}
// merge every opaque, untextured, unflagged mesh below g into one vertex-coloured mesh
const bakedMat=new T.MeshLambertMaterial({vertexColors:true});
function bake(g){
  g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),P=[],N=[],C=[],dead=[];
  (function w(o){if(o.userData.keep)return;for(const c of o.children)w(c);
    if(o.isMesh&&!o.material.transparent&&!o.material.map){
      const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(inv.clone().multiply(o.matrixWorld));
      const a=q.attributes.position.array,n=q.attributes.normal.array,c=o.material.color;
      for(let i=0;i<a.length;i++){P.push(a[i]);N.push(n[i])}for(let i=0;i<a.length/3;i++)C.push(c.r,c.g,c.b);dead.push(o)}})(g);
  if(!P.length)return;dead.forEach(o=>o.parent.remove(o));
  const q=new T.BufferGeometry();for(const[k,v]of[['position',P],['normal',N],['color',C]])q.setAttribute(k,new T.Float32BufferAttribute(v,3));
  const m=new T.Mesh(q,bakedMat);m.castShadow=m.receiveShadow=true;g.add(m);
}
// shared props
const Cone=(g,x,z)=>{Bx(g,.42,.05,.42,0x2b2b2b,x,0,z);Cy(g,.03,.16,.6,0xf0561d,x,.05,z,12);Cy(g,.075,.11,.14,0xffffff,x,.3,z,12)};
const Barrier=(g,x,z,ry=0,w=2)=>{const b=Gp(g,x,0,z,ry);for(const s of[-1,1]){Bx(b,.08,1,.08,0xd9d9d9,s*(w/2-.1),0,0);Bx(b,.14,.06,.6,0x333333,s*(w/2-.1),0,0)}
  const n=Math.round(w/.4);for(let i=0;i<n;i++)for(const y of[.45,.8])Bx(b,w/n,.2,.05,i%2?0xffffff:0xe02a20,-w/2+(i+.5)*w/n,y,0)};
const Exting=(g,x,y,z,band=0xe8d9a0)=>{Cy(g,.11,.11,.46,0xd31f1a,x,y,z);Cy(g,.112,.112,.08,band,x,y+.3,z);Sp(g,.1,0xd31f1a,x,y+.46,z);Bx(g,.05,.1,.05,0x222222,x,y+.52,z);Bx(g,.2,.03,.05,0x222222,x+.05,y+.6,z);Rod(g,[x+.1,y+.55,z],[x+.17,y+.12,z+.04],.018,0x222222)};
const Carton=(g,s,x,y,z,ry=0,c=0xc79a63)=>{const b=Gp(g,x,y,z,ry);Bx(b,s,s*.75,s,c);Bx(b,s*.18,s*.76,s*1.01,0xe6cfa3)};
const Pallet=(g,x,y,z)=>{for(const i of[-.5,-.25,0,.25,.5])Bx(g,.2,.03,1,0xb98a54,x+i,y+.11,z);for(const i of[-.45,0,.45])Bx(g,1.2,.11,.1,0x9c7142,x,y,z+i)};
const Tree=(g,x,z,s=1)=>{Cy(g,.12*s,.18*s,1.2*s,0x6b4a30,x,0,z,8);for(const[a,b,c,r]of[[0,2,0,1],[.5,1.6,.3,.7],[-.5,1.7,-.2,.75]])Sp(g,r*s,b>1.9?0x5d9a45:0x4b8539,x+a*s,b*s,z+c*s)};
