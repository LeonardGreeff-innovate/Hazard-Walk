// The three sites. it(id,x,z,fn,r): fn gets base (always there), bad (until solved), good (after solving) and so() for solid boxes.
const BUILD={
office(S,it,so){
  S.W=28;S.D=20;S.start=[1,8.2];const g=S.root;
  Bx(g,28,.2,20,0x9fb0b6,0,-.2,0);Bx(g,9,.02,20,0xd9d2c4,9.5,0,0);Bx(g,6.6,.02,5,0xe9e4d8,-10.7,0,-7.5);
  for(let x=-14;x<=5;x+=2)Bx(g,.03,.012,20,0x92a4ab,x,0,0);
  const wall=(w,h,d,x,z,c=0xf3f1ec)=>{Bx(g,w,h,d,c,x,0,z);so(x,z,w,d)};
  wall(28.4,3,.2,0,-10);wall(.2,3,20,-14,0);wall(.2,.5,20,14,0);wall(12,.5,.2,-8,10);wall(12,.5,.2,8,10);
  wall(.2,2.6,12.4,5,-3.8);wall(.2,2.6,5.6,5,7.2);
  so(0,10.3,4,.4);
  for(const x of[-10.5,-5,0]){Bx(g,3.4,1.5,.08,0xffffff,x,1.1,-9.9);Bx(g,3.2,1.3,.1,0x9fd4ec,x,1.2,-9.88);Bx(g,.06,1.3,.12,0xffffff,x,1.2,-9.87)}
  const desk=(x,z)=>{Bx(g,2.6,.07,1.2,0xd8b27c,x,.72,z);for(const i of[-1.2,1.2])Bx(g,.07,.72,1.1,0x55606a,x+i,0,z);Bx(g,2.6,.55,.05,0x2f7f8f,x,.75,z-.6);
    for(const i of[-.6,.6]){Bx(g,.75,.45,.05,0x23292e,x+i,.95,z-.3);Bx(g,.68,.38,.055,0x6fc3dd,x+i,.99,z-.297);Bx(g,.06,.2,.06,0x23292e,x+i,.79,z-.32);Bx(g,.5,.03,.18,0xe8e8e8,x+i,.79,z+.1)}
    Cy(g,.05,.05,.11,0xd9482b,x+1.1,.79,z+.3);so(x,z,2.7,1.3)};
  const seat=(p,x,z,c=0x2b4c7e)=>{Cy(p,.32,.32,.05,0x333333,x,.05,z,5);Cy(p,.04,.04,.4,0x777777,x,.08,z);Bx(p,.55,.1,.55,c,x,.46,z);Bx(p,.5,.6,.09,c,x,.6,z+.27)};
  for(const[x,z]of[[-8,-2],[-3.2,-2],[-8,2.6],[-3.2,2.6]]){desk(x,z);seat(g,x-.6,z+1);if(x>-5)seat(g,x+.6,z+1)}
  Person(g,{x:-2.6,z:-1,ry:Math.PI,top:0x8c4fa0,legs:0x222b38,hair:0x5a3a22,plain:1,y:-.36});
  Bx(g,5.4,.9,.7,0xe6ebee,-11.2,0,-9.5);Bx(g,5.5,.05,.75,0x4a5258,-11.2,.9,-9.5);so(-11.2,-9.5,5.4,.8);Bx(g,.8,.06,.5,0xbfc8cc,-10.6,.93,-9.45);
  Bx(g,.8,1.8,.75,0xf7f7f7,-7.9,0,-9.5);Bx(g,.04,.5,.04,0x888888,-7.6,.9,-9.1);so(-7.9,-9.5,.8,.8);
  for(const x of[-12.6,-12.3,-12])Cy(g,.05,.05,.1,0xf2c230,x,.95,-9.3);
  for(const[x,z]of[[4.3,-9.3],[-13.3,9],[13.3,9]]){Cy(g,.28,.2,.45,0xb5552f,x,0,z);for(let i=0;i<7;i++){const a=i*.9;Rod(g,[x,.45,z],[x+Math.cos(a)*.4,1.1+i%3*.15,z+Math.sin(a)*.4],.05,0x3f8a4a)}so(x,z,.6,.6)}
  it('exit',9.5,-9,(b,x,y,so)=>{Bx(b,1.5,2.3,.14,0x4c7d58,0,0,-.86);Bx(b,1.1,.08,.1,0xd0d0d0,0,1,-.76);Sign(b,'FIRE EXIT',1.5,.42,'#0b8a45','#fff',0,2.65,-.78);
    Pallet(x,-.2,0,.2);for(const[a,h,c,r]of[[-.5,.14,.1,.1],[.2,.14,.2,-.1],[-.2,.74,.1,.3],[.9,0,.4,.2],[-1.1,0,.6,.5]])Carton(x,.78,a,h,c,r);so(0,.2,2.7,1.2,'bad');
    Bx(y,1.7,.02,2.4,0xf2d21b,0,.01,.5);Bx(y,1.5,.025,2.2,0xd9d2c4,0,.01,.5)},3);
  it('door',5,3.4,(b,x,y,so)=>{for(const z of[-.95,.95])Bx(b,.26,2.4,.1,0x8b5a2b,0,0,z);Bx(b,.26,.12,2,0x8b5a2b,0,2.35,0);
    const o=Gp(x,.1,0,-.85,0);Bx(o,1.6,2.2,.09,0xb77a3c,.85,.03,0);Sign(o,'FIRE DOOR\nKEEP SHUT',.6,.3,'#0a5ca8','#fff',.9,1.6,.06);Exting(x,1.5,0,-.55);so(.9,-.85,1.6,.2,'bad');
    const c=Gp(y,.4,0,-.9,-.35);Bx(c,.09,2.2,1.65,0xb77a3c,0,.03,.85);Sign(c,'FIRE DOOR\nKEEP SHUT',.6,.3,'#0a5ca8','#fff',.06,1.6,.85,Math.PI/2);Bx(y,.05,.3,.2,0xcccccc,.14,.75,-1.4);Exting(y,.28,.6,-1.5)},2.2);
  it('leads',-.9,3.6,(b,x,y)=>{Bx(b,.45,.55,.25,0xf4f4f4,1.5,0,0);for(let i=0;i<4;i++)Bx(b,.35,.03,.26,i<9?0xd9632b:0,1.5,.12+i*.1,.01);
    for(const[a,c]of[[0,0],[.75,.35]]){Bx(x,.6,.07,.14,0xffffff,a,0,c,.2);for(let i=0;i<4;i++)Bx(x,.09,.09,.09,i==1&&a?0x7a4a1c:0x2a2a2a,a-.21+i*.14,.07,c,.2)}
    Rod(x,[.3,.04,0],[.75,.08,.35],.018,0x222222);Rod(x,[1.4,.05,.1],[.8,.1,.4],.018,0x222222);Rod(x,[-.9,.03,-.5],[-.3,.04,0],.018,0x222222);Cy(b,.12,.14,.26,0x9aa3a8,.3,0,.7);Rod(x,[.4,.05,.7],[.7,.1,.4],.018,0x222222);
    const s=Sp(x,.1,0x8a8a8a,.7,.4,.35,.35);S.anims.push(t=>{const k=t*.5%1;s.position.y=.2+k*.8;s.scale.setScalar(.06+k*.14)});
    Sign(y,'DO NOT USE\nReported',.7,.4,'#c9201c','#fff',.2,.35,.1,0,-.3)});
  it('bottle',-9.2,-9.2,(b,x,y)=>{for(const i of[-.5,-.75])Cy(b,.05,.045,.11,i<-.6?0x2f7f8f:0xe9b23a,i,.95,.1);Cy(x,.07,.07,.13,0x1f6fe0,0,.95,.05);Cy(x,.071,.071,.1,0xdfeffa,0,1.08,.05,16,.6);Cy(x,.03,.03,.06,0xffffff,0,1.18,.05);
    Bx(y,.5,.03,.4,0xf2d21b,0,.95,0);Sign(y,'TAKEN AWAY\nCOSHH',.5,.28,'#f2d21b','#111',0,1.12,.1)},2.1);
  it('lift',10.5,1.5,(b,x,y,so)=>{Bx(b,.8,.08,1.1,0x2369b3,1.5,.14,0);Rod(b,[1.15,.2,-.5],[1.15,1,-.6],.03,0x888888);Rod(b,[1.85,.2,-.5],[1.85,1,-.6],.03,0x888888);Rod(b,[1.15,1,-.6],[1.85,1,-.6],.03,0x888888);for(const i of[1.2,1.8])for(const j of[-.4,.4])Cy(b,.07,.07,.06,0x222222,i,.03,j);so(1.5,0,.9,1.2);
    const p=Person(x,{top:0x3b82c4,legs:0x3a3f4a,hair:0x2a1a10,plain:1,ry:.5});p.b.rotation.x=1.25;p.A.forEach(a=>a.rotation.x=-1.3);Carton(x,.75,.35,0,.75,.4);S.anims.push(t=>p.b.rotation.x=1.2+Math.sin(t*3)*.07);
    const q=Person(y,{top:0x3b82c4,legs:0x3a3f4a,hair:0x2a1a10,plain:1,x:1.5,z:-1.05});q.A.forEach(a=>a.rotation.x=-1);Carton(y,.75,1.5,.22,0)});
  it('chair',-11.3,.4,(b,x,y,so)=>{Bx(b,1.8,.08,.35,0xffffff,0,2.75,0);so(0,0,.7,.7);
    seat(x,0,0);const p=Person(x,{top:0xe2b93b,legs:0x31415c,hair:0x1f1510,skin:0xb87a55,plain:1,y:.55});p.A.forEach(a=>a.rotation.x=-2.9);S.anims.push(t=>p.rotation.z=Math.sin(t*2.2)*.09);
    for(const i of[-.3,.3]){Rod(y,[i,0,.5],[i*.7,1.7,0],.035,0xe8a21c);Rod(y,[i,0,-.5],[i*.7,1.7,0],.035,0xe8a21c)}for(let i=1;i<6;i++)Bx(y,.5,.05,.16,0xcfd3d6,0,i*.28,.5-i*.085);
    Person(y,{top:0xe2b93b,legs:0x31415c,hair:0x1f1510,skin:0xb87a55,plain:1,x:1,ry:.5})});
  it('spill',-6.6,-7.1,(b,x,y)=>{for(const[a,c,r]of[[0,0,.9],[.8,.2,.5],[-.7,-.2,.6],[.2,.6,.45]])Cy(x,r,r,.012,0x5fb4e6,a,.02,c,22,.75);
    Bx(y,.4,.65,.03,0xf6d217,-.2,0,.15).rotation.x=-.2;Bx(y,.4,.65,.03,0xf6d217,-.2,0,-.1).rotation.x=.2;Cy(y,.2,.17,.35,0x1f6fe0,.7,0,0);Rod(y,[.7,.2,0],[1,1.4,-.2],.025,0xb98a54);S.zones.push({id:'spill',x:-6.6,z:-7.1,r:.75,msg:'You slipped on the wet floor.'})},2.4);
  it('ext',2.6,-9.6,(b,x,y)=>{Sign(b,'FIRE POINT',.8,.35,'#c9201c','#fff',0,1.9,-.27);Bx(b,.4,.05,.2,0x555555,0,.65,-.2);Exting(b,0,.7,-.1);Cy(x,.09,.09,.03,0xffffff,0,1.02,.02).rotation.x=1.57;Bx(x,.1,.03,.04,0xe02a20,0,1.02,.06);Cy(y,.07,.07,.03,0x1c9c4a,0,1.02,.02).rotation.x=1.57;Bx(y,.12,.12,.03,0xf2d21b,.12,1.2,0)},2.2);
  it('toner',1.8,-5.3,(b,x,y,so)=>{Bx(b,1.1,1,.8,0xe4e7ea,0,0,-.5);Bx(b,.9,.25,.7,0x4a5258,0,1,-.5);Bx(b,.35,.2,.02,0x6fc3dd,.2,1.02,-.14);so(0,-.5,1.2,.9);
    for(const[a,c,r]of[[0,.5,.6],[.5,.7,.35],[-.5,.6,.3]])Cy(x,r,r,.012,0x15151a,a,.02,c,18,.85);Bx(x,.5,.13,.18,0x15151a,-.2,.02,.6,.5);
    const p=Person(x,{x:1.4,z:.6,ry:-1.2,top:0x4fa36b,legs:0x5a5148,hair:0xd8d4cc,plain:1});p.A[0].rotation.x=-.9;Bx(x,.35,.25,.5,0xc9201c,1.7,0,1.1);Rod(x,[1.7,.2,1.1],[1.15,1,.75],.03,0x333333);
    Person(y,{x:1.4,z:.6,ry:-1.2,top:0x4fa36b,legs:0x5a5148,hair:0xd8d4cc,plain:1,skin:0xdba47f});Bx(y,.4,.45,.3,0xf2d21b,-.8,0,.5)});
  it('drawer',2.2,6.2,(b,x,y,so)=>{for(const i of[0,.65]){Bx(b,.6,1.35,.7,0x5d7f8f,.9+i*0,0,-.4+i*1.1);}so(.9,0,.7,1.5);for(const z of[-.4,.32])for(const h of[.5,.92])Bx(b,.03,.05,.25,0xd7dde0,.58,h+.2,z);
    Bx(x,.85,.3,.58,0x7fa1b0,.3,.12,.32);for(let i=0;i<5;i++)Bx(x,.05,.26,.5,0xf0d9a0,0+i*.13,.18,.32);for(const[a,c,r]of[[-.5,-.2,.3],[-.3,1,1],[-.9,.5,.6],[.1,-.5,.1]])Bx(x,.3,.01,.42,0xffffff,a,.01,c,r);so(.3,.32,.8,.6,'bad')});
  it('cabinet',13.3,-5,(b,x,y,so)=>{Bx(b,.8,1.7,1.4,0xf2c61b,0,0,0);Bx(b,.02,1.6,.03,0x222222,-.41,.05,0);Sign(b,'COSHH\nSTORE',.9,.45,'#111','#f2c61b',-.42,1.35,0,-Math.PI/2);Sign(b,'COSHH',.6,.3,'#111','#f2c61b',0,1.2,.72);Bx(b,.05,.4,.32,0xffffff,-.42,.6,.35);Bx(b,.06,.12,.1,0x999999,-.43,.85,-.1);so(0,0,.9,1.5)},2.4);
  it('steps',-13.5,5.6,(b,x,y)=>{for(const z of[-.25,.25])Bx(b,.07,1.9,.09,0xe8a21c,-.2,.35,z);for(let i=0;i<6;i++)Bx(b,.09,.05,.45,0xcfd3d6,-.17,.5+i*.29,0);Bx(b,.02,.18,.12,0x1c9c4a,-.1,1.6,.1);Bx(b,.2,.06,.6,0x555555,-.28,1.9,0)});
  it('shelf',12.9,6.2,(b,x,y,so)=>{for(const z of[-1.2,1.2])for(const i of[-.3,.35])Bx(b,.06,2.1,.06,0x3c6e9f,i,0,z);for(const h of[.2,.85,1.5])Bx(b,.75,.05,2.5,0xc7ccd0,0,h,0);
    for(const z of[-.8,0,.8])Carton(b,.62,0,.9,z);for(const z of[-.7,.1,.85])Carton(b,.4,0,1.55,z,.1,0xe0c08a);for(const z of[-.6,.5])Carton(b,.42,0,.25,z,0,0xe0c08a);so(0,0,.8,2.6)},2.6);
},
construction(S,it,so){
  S.W=46;S.D=33;S.start=[3,13.6];const g=S.root,E=0xc4a57b;
  // ground is built round the trench so there is a real hole
  Bx(g,46,2,18.5,E,0,-2,-7.25);Bx(g,46,2,9.3,E,0,-2,11.85);Bx(g,5.5,2,5.2,E,-20.25,-2,4.6);Bx(g,34.5,2,5.2,E,5.75,-2,4.6);Bx(g,6,.1,5.2,0x7d5f3f,-14.5,-2.1,4.6);
  Bx(g,120,.1,90,0x9cba74,0,-2.3,0);
  Bx(g,22,.02,4,0xb08f64,11,.005,8.6);for(let i=0;i<30;i++)Bx(g,.5,.02,.2,0x94744c,(i*7.3%20)+1.5,.02,7.4+(i*3.1%2.6),.2);
  const fence=(x,z,w,ry=0)=>{const f=Gp(g,x,0,z,ry);const n=Math.round(w/3);for(let i=0;i<n;i++){Bx(f,w/n-.06,2,.08,i%2?0x1c6fb8:0x2a7fc9,-w/2+(i+.5)*w/n,0,0);Bx(f,w/n-.06,.18,.1,0xffffff,-w/2+(i+.5)*w/n,1.5,0)}};
  fence(0,-16.3,46);fence(-22.8,0,32.6,Math.PI/2);fence(22.8,0,32.6,Math.PI/2);
  for(let x=-22;x<22;x+=2.2)if(Math.abs(x-14)>1.6){Bx(g,2.1,.75,.05,0xb9c2c8,x+1,.15,16.2);Bx(g,.5,.15,.5,0x555555,x,0,16.2)}
  so(0,-16.3,46,.6);so(-22.8,0,.6,33);so(22.8,0,.6,33);so(0,16.3,46,.6);
  // concrete frame
  for(const x of[-19,-14.5,-10,-5.5])for(const z of[-14,-9.6]){Bx(g,.55,6.2,.55,0xb7b9b8,x,0,z);so(x,z,.6,.6)}
  Bx(g,14.6,.35,5.6,0xcfd0cd,-12.25,3,-11.8);Bx(g,14.6,.35,5.6,0xcfd0cd,-12.25,6.2,-11.8);
  for(let r=0;r<5;r++)for(let i=0;i<9;i++)Bx(g,.95,.42,.3,(r+i)%3?0xb4563a:0xa34a31,-16.6+i+(r%2)*.4,r*.45,-13.9);so(-12.5,-13.9,10,.5);
  Bx(g,5,2.5,2.6,0xeef1f2,-19.5,.15,12-23);Bx(g,1,1.9,.06,0x1c6fb8,-20,.2,-9.68);Bx(g,1.2,.8,.06,0x9fd4ec,-18.4,1.2,-9.68);
  Bx(g,5.4,2.6,2.6,0xf2c61b,-18.5,.1,14.6-0);Sign(g,'SITE WELFARE',2.4,.5,'#0a5ca8','#fff',-18.5,2.2,13.27,0);so(-18.5,14.6,5.4,2.6);
  for(const[x,z]of[[1.5,-13.5],[3.2,-14]]){Pallet(g,x,0,z);for(let i=0;i<8;i++)Bx(g,.5,.28,.24,0xaab0b2,x-.28+(i%2)*.56,.14+(i>>2)*.3,z-.2+(i>>1)%2*.4);so(x,z,1.3,1.1)}
  it('scaffold',-12,-7.6,(b,x,y,so)=>{for(const i of[-6,-3,0,3,6])for(const z of[-1,.4]){Cy(b,.05,.05,4.4,0x9aa7ae,i,0,z,8);Bx(b,.3,.03,.3,0xb98a54,i,0,z)}
    for(const z of[-1,.4])Rod(b,[-6,2,z],[6,2,z],.045,0x9aa7ae);for(let i=0;i<5;i++)Bx(b,12.2,.06,.27,i%2?0xd6a860:0xc99a52,0,2.05,-.9+i*.29);Rod(b,[-6,0,.45],[-3,2,.45],.04,0x9aa7ae);Rod(b,[3,2,.45],[6,0,.45],.04,0x9aa7ae);
    const rail=(p,a,c)=>{for(const h of[2.6,3.1])Rod(p,[a,h,.45],[c,h,.45],.045,0xf2c61b);Bx(p,c-a,.18,.04,0xd6a860,(a+c)/2,2.1,.45)};rail(b,-6,0);rail(b,3,6);
    for(let i=0;i<9;i++)Bx(x,.4,.2,.2,0xb4563a,.8+(i%3)*.45,2.11+(i/3|0)*.21,.42);for(const h of[2.6,3.1])Rod(x,[3,h,.45],[2.9,.1,.9+h*.2],.045,0xf2c61b);rail(y,0,3);Sign(y,'SCAFFOLD\nINSPECTED',.8,.5,'#0b8a45','#fff',-3,1.4,.5);
    for(const i of[-6,-3,0,3,6])so(i,.4,.2,.2);const p=Person(b,{x:-2,z:-.4,y:2.1,hat:0xffffff});S.anims.push(t=>p.A[1].rotation.x=-1+Math.sin(t*2)*.3);
  },3.2);
  it('ladder',-3.4,-8.1,(b,x,y,so)=>{const lad=(p,z0,h,x0)=>{for(const i of[-.25,.25])Rod(p,[x0+i,0,z0],[x0+i,h,-.9],.04,0xe8a21c);const n=Math.round(h/.32);for(let i=1;i<n;i++)Rod(p,[x0-.25,h*i/n,z0+(-.9-z0)*i/n],[x0+.25,h*i/n,z0+(-.9-z0)*i/n],.03,0xcfd3d6)};
    lad(x,2.2,3.35,0);Bx(x,.4,.12,.22,0xb4563a,.25,0,2.25);so(0,1.2,.6,2,'bad');lad(y,-.05,4.4,0);so(0,-.4,.6,.9,'good');Bx(y,.7,.08,.08,0x2369b3,0,3.3,-.85);Bx(b,1.6,.3,1.4,0xcfd0cd,-1,3.04,-1.2)},2.7);
  const tele=p=>{const v=Gp(p);v.userData.keep=1;Bx(v,3.4,.7,1.5,0xf2b51b,0,.65,0);Bx(v,1.2,1.2,.85,0x2b3238,-.2,1.3,.35);Bx(v,1,.8,.87,0x9fd4ec,-.2,1.5,.35);Rod(v,[-1.6,1.7,-.4],[2.3,1.2,-.4],.17,0xe09d10);Bx(v,.1,.9,1.2,0x444444,2.4,.4,0);for(const z of[-.4,.4])Bx(v,1.1,.07,.13,0x666666,2.9,.4,z);
    for(const i of[-1.1,1.1])for(const z of[-.8,.8]){const w=Cy(v,.52,.52,.38,0x22252a,i,.52,z-.19,14);w.rotation.x=1.57;w.position.set(i,.52,z-.19)}Sp(v,.1,0xff7a00,-.2,2.6,.35);v.traverse(m=>m.userData.keep=1);return v};
  it('tele',10,6,(b,x,y,so)=>{const v=tele(x);const p=Person(x,{hat:0xf2c61b,x:-6,z:1.4,ry:Math.PI/2});p.A[0].rotation.x=-1.4;Bx(p.A[0],.08,.16,.03,0x111111,0,-.66,.05);const zn={id:'tele',x:10,z:8.8,r:2,msg:'The telehandler driver could not see you. You were nearly run over.'};S.zones.push(zn);
    S.anims.push((t,dt)=>{const k=Math.sin(t*.45);v.position.set(2.5+k*4,0,2.8);zn.x=12.5+k*4;p.position.x=-7+(t*.8%4);p.L[0].rotation.x=Math.sin(t*6)*.5;p.L[1].rotation.x=-Math.sin(t*6)*.5});
    const w=tele(y);w.position.set(3,0,2.8);for(let i=-7;i<8;i+=2.05)Barrier(y,i,.6);so(.2,.6,16.4,.4,'good');so(3,2.8,4.6,2,'good');Person(y,{hat:0xffffff,x:-6,z:-.4,ry:Math.PI/2})},3.6);
  it('trench',-14.5,7,(b,x,y,so)=>{Bx(b,6,2,.06,0x9b7a52,0,-2,-4.98);Cy(b,.28,.28,5.8,0xd9772b,-2.9,-1.9,-2.4).rotation.z=-1.57;so(0,-2.4,5.7,4.9);for(let i=0;i<9;i++)Sp(b,.6+i%3*.2,0xa88457,-3.9-(i%2)*.7,.1,-4.5+i*.55).scale.y=.5;so(-4.2,-2.4,1.6,5);
    for(let i=0;i<4;i++)Bx(y,.12,2.3,1.1,0xd9b13a,-2.9,-2,-4.3+i*1.25);for(let i=0;i<4;i++)Bx(y,.12,2.3,1.1,0xd9b13a,2.9,-2,-4.3+i*1.25);for(const z of[-3.8,-1.2])Rod(y,[-2.9,-.4,z],[2.9,-.4,z],.08,0x777777);
    for(const i of[-2,0,2])Barrier(y,i,.35);for(const z of[-4,-2,0])Barrier(y,3.3,z,Math.PI/2)},3);
  it('crane',11,-9,(b,x,y,so)=>{Bx(b,3.6,1,2,0xf2c61b,6,.5,0);Bx(b,1.4,1.2,1.3,0x2b3238,5,1.5,.3);Bx(b,1.2,.8,1.32,0x9fd4ec,5,1.7,.32);for(const i of[4.8,7.2])for(const z of[-1,.85]){const w=Cy(b,.5,.5,.3,0x22252a,i,.5,z,14);w.rotation.x=1.57}for(const i of[4.2,7.8])for(const z of[-1.7,1.7]){Bx(b,.5,.1,.5,0x555555,i,0,z);Rod(b,[i,.1,z],[i,.7,z*.5],.07,0xe09d10)}
    Rod(b,[6.4,1.6,0],[0,8.5,0],.2,0xf2c61b);so(6,0,4.4,3.6);const ld=(p,h)=>{Rod(p,[0,8.5,0],[0,h+1.3,0],.03,0x222222);for(const i of[-1,1])Rod(p,[0,h+1.3,0],[i,h+.2,0],.025,0x222222);for(let i=0;i<5;i++)Bx(p,3.2,.14,.14,0x8a4b32,0,h+(i>2)*.15,-.2+(i%3)*.18)};
    ld(x,3.6);const p=Person(x,{hat:0xf2c61b,ry:.3});p.A.forEach(a=>a.rotation.x=-1.2);Bx(p.b,.5,.36,.02,0xffffff,0,.32,.5).rotation.x=-.5;S.zones.push({id:'crane',x:11,z:-9,r:1.7,msg:'You walked under a suspended load.'});
    ld(y,.2);so(0,0,3.3,.8,'good');for(const i of[-2.4,2.4])for(const z of[-2,0,2])Cone(y,i,z);for(const i of[-1,1])Cone(y,i,2.2)},3.4);
  it('grinder',-4.5,1.2,(b,x,y,so)=>{S.bench(b);so(0,0,2.1,1);S.grind(x,0,.93,.05);Bx(x,.3,.05,.4,0x999999,.75,.93,.1,.5);Rod(x,[-.4,1,.05],[-1.1,.02,.5],.02,0xf2d21b);Bx(b,.4,.45,.3,0xf2d21b,-1.4,0,.6);S.grind(y,0,.93,.05,1);Sign(y,'DO NOT USE',.7,.3,'#c9201c','#fff',0,1.35,.1)});
  const cloud=(p,x,y,z,c,n=7,sp=1)=>{const a=[...Array(n)].map((_,i)=>[Sp(p,.3,c,x,y,z,.3),i/n]);S.anims.push(t=>a.forEach(([m,o],i)=>{const k=(t*.25*sp+o)%1;m.position.set(x+k*1.8,y+k*1.1+Math.sin(i*4)*.2,z+Math.cos(i*5)*.35);m.scale.setScalar(.15+k*.65)}))};
  it('dust',2.6,-2.4,(b,x,y,so)=>{for(let i=0;i<3;i++)Bx(b,.9,.4,.4,0xb5b9ba,-.4+i*.95,0,.55);so(.5,.55,2.8,.6);const mk=(q,m)=>{const p=Person(q,{hat:0xf2c61b,x:.4,z:-.35});p.b.rotation.x=.6;p.A.forEach(a=>a.rotation.x=-1.1);Bx(q,.4,.25,.35,0xe0671c,.4,.6,.35);const d=Cy(q,.24,.24,.04,0x333333,.42,.5,.6,18);d.rotation.z=1.57;if(m)Bx(p.h,.2,.13,.1,0xffffff,0,.13,.16)};mk(x);cloud(x,.5,.6,.7,0xe9e3d6,9);mk(y,1);Cy(y,.25,.25,.7,0x2a7fc9,1.8,0,-.6);Rod(y,[1.8,.6,-.6],[.5,.6,.4],.02,0x2a7fc9)});
  it('hot',19.6,1,(b,x,y,so)=>{Bx(b,1.8,.08,.8,0x6a7278,0,.8,0);for(const i of[-.8,.8])Bx(b,.08,.8,.7,0x4a5258,i,0,0);so(0,0,1.9,.9);
    const cyl=(q,X,z,l)=>{const c=Gp(q,X,l?.18:0,z);if(l)c.rotation.z=1.57;Cy(c,.16,.16,1.1,l==2?0x7d1f1f:0x7d1f1f,0,0,0);Sp(c,.16,0x7d1f1f,0,1.1,0);Cy(c,.05,.05,.15,0xc9a23a,0,1.22,0)};cyl(x,-.6,1.5,1);cyl(x,-.3,1.95,1);
    Bx(x,.35,.45,.22,0xd31f1a,.9,0,.8);Bx(x,.6,.12,.5,0xc7b08a,.2,0,.75,.4);Bx(x,.4,.1,.4,0x8f7a5a,-.2,.02,.6,1);const p=Person(x,{hat:0x333333,z:-.75});p.A.forEach(a=>a.rotation.x=-1.1);Bx(p.h,.32,.34,.06,0x22252a,0,.05,.22);
    const s=[...Array(12)].map(()=>{const m=new T.Mesh(G.s,new T.MeshBasicMaterial({color:0xffc83d}));m.scale.setScalar(.035);m.userData.keep=1;x.add(m);return m});S.anims.push(t=>s.forEach((m,i)=>{const k=(t*1.1+i/12)%1;m.position.set((i%5-2)*.3*k+.2,.95+k*.5-k*k*1.4,.1+k*(.4+i%3*.25))}));
    Exting(y,1.3,0,.4);Sign(y,'HOT WORK\nPERMIT',.7,.45,'#0a5ca8','#fff',-.3,1.2,.2);cyl(y,-1.3,-.9);cyl(y,-1.7,-.9);Person(y,{hat:0xffffff,x:.4,z:-.8})});
  it('breaker',-6.5,10.8,(b,x,y,so)=>{for(let i=0;i<8;i++)Bx(b,.4+i%3*.15,.18,.35,0xa9adad,-.9+(i*.77%1.9),0,.4+(i*.53%.9),i);const p=Person(x,{hat:0xf2c61b,z:-.35});p.b.rotation.x=.25;p.A.forEach(a=>a.rotation.x=-.8);Cy(x,.05,.02,.6,0x777777,0,0,.35);Bx(x,.2,.5,.2,0xe0561c,0,.5,.35);Bx(x,.6,.06,.06,0x333333,0,1,.35);S.anims.push(t=>{p.position.y=Math.abs(Math.sin(t*28))*.03;p.rotation.z=Math.sin(t*31)*.015});so(0,0,.7,.9);
    const q=Person(y,{hat:0xf2c61b,z:-.35});for(const i of[-.2,.2])Cy(q.h,.07,.07,.06,0xe0201c,i,.2,0);Bx(y,.2,.5,.2,0xe0561c,1,0,0)});
  it('public',14,15.2,(b,x,y,so)=>{Bx(x,2.1,.75,.05,0xb9c2c8,-1.9,.15,-.3,.9);const p=Person(x,{top:0xa8447c,legs:0x333a55,hair:0x4a2a18,tail:1,plain:1,ry:Math.PI,z:.5});p.A.forEach(a=>a.rotation.x=-.9);
    const c=Gp(x,0,0,-.35);Bx(c,.5,.35,.75,0x2f8f9f,0,.45,0);const h=Cy(c,.3,.3,.5,0x24727f,-.25,.8,-.12,14);h.rotation.z=-1.57;Rod(c,[-.2,.6,.35],[-.2,1,.65],.02,0x555555);Rod(c,[.2,.6,.35],[.2,1,.65],.02,0x555555);for(const i of[-.25,.25])for(const z of[-.3,.3]){const w=Cy(c,.13,.13,.06,0x222222,i,.13,z,12);w.rotation.z=1.57;w.position.y=.13}
    Bx(y,3.6,.75,.05,0xb9c2c8,0,.15,1);Sign(y,'NO ENTRY\nConstruction site',1.4,.6,'#c9201c','#fff',0,.55,1.05)});
  it('tower',4.6,-8.2,(b,x,y,so)=>{for(const i of[-.8,.8])for(const z of[-.5,.5]){Cy(b,.04,.04,3.9,0xc9d1d6,i,.15,z,8);Cy(b,.1,.1,.12,0x222222,i,0,z)}for(let h=.5;h<3.9;h+=.45)for(const i of[-.8,.8])Rod(b,[i,h,-.5],[i,h,.5],.03,0xc9d1d6);Bx(b,1.6,.06,1,0xd6a860,0,2.6,0);for(const h of[3.1,3.6])for(const z of[-.5,.5])Rod(b,[-.8,h,z],[.8,h,z],.035,0xf2c61b);for(const z of[-.5,.5])Bx(b,1.6,.16,.04,0xd6a860,0,2.65,z);for(const i of[-1,1])for(const z of[-1,1])Rod(b,[i*.8,1.2,z*.5],[i*1.5,0,z*1.2],.035,0xc9d1d6);Sign(b,'SAFE TO USE',.7,.4,'#0b8a45','#fff',0,1.4,.56);so(0,0,2,1.3)});
  it('tank',19.5,-3.8,(b,x,y,so)=>{Bx(b,2.8,1.5,1.4,0x3f7d4c,0,.1,0);Bx(b,3,.15,1.6,0x2f5f3a,0,0,0);Sign(b,'DIESEL\nBUNDED TANK',1.3,.6,'#fff','#c9201c',-.4,.95,.72);Bx(b,.4,.5,.2,0x222222,.9,.6,.75);Bx(b,.55,.65,.45,0xf2d21b,-1.2,0,1.1);Exting(b,1.2,0,1.1);so(0,0,3,1.7)});
  it('walk',-13,13.2,(b,x,y,so)=>{Bx(b,8.6,.03,1.6,0x8fa0a8,1.5,0,0);for(let i=-2;i<=5.5;i+=2.05){Barrier(b,i,-1.1)}for(let i=-2;i<=5.5;i+=2.05)Barrier(b,i,1.1);so(1.2,-1.1,8.3,.3);so(1.2,1.1,8.3,.3);Sign(b,'PEDESTRIANS',1.5,.4,'#0a5ca8','#fff',4.6,1.35,-1.05)},3);
},
solar(S,it,so){
  S.W=54;S.D=35;S.start=[4.5,14.5];const g=S.root;
  Bx(g,140,1,110,0x86b356,0,-1.02,0);Bx(g,54,1,35,0x92bf5e,0,-1,0);
  for(let i=0;i<160;i++){const x=(i*17.31%53)-26.5,z=(i*11.7%34)-17;Cy(g,.02,.1,.18+i%4*.06,i%3?0x7aa648:0xa9cf70,x,0,z,5)}
  Bx(g,3.6,.03,35,0xcbb892,4.5,0,0);Bx(g,20,.03,3.4,0xcbb892,15,0,-3.4);Bx(g,14,.03,3,0xcbb892,12,0,9);
  for(let x=-27;x<=27;x+=3)for(const z of[-17.3])Cy(g,.07,.07,2,0x8b6a44,x,0,z,6);for(const h of[.6,1.2,1.8])Rod(g,[-27,h,-17.3],[27,h,-17.3],.02,0x777777);
  for(const s of[-1,1]){for(let z=-17;z<=17;z+=3)Cy(g,.07,.07,2,0x8b6a44,s*27,0,z,6);for(const h of[.6,1.2,1.8])Rod(g,[s*27,h,-17],[s*27,h,17],.02,0x777777)}
  so(0,-17.3,55,.5);so(-27,0,.5,35);so(27,0,.5,35);so(0,17.4,55,.5);
  for(let i=0;i<24;i++)Tree(g,-36+i*3.1+(i%3),-20-(i*5%4),1.1+(i%4)*.25);
  for(const[x,s,c]of[[-22,14,0x7fae58],[4,18,0x76a552],[30,15,0x82b15b]])Sp(g,1,c,x,-3,-46).scale.set(s*2,s*.55,12);
  const table=(x,z)=>{const p=Gp(g,x,1.15,z);p.rotation.x=.42;Bx(p,4.3,.06,2.3,0xdfe6ea,0,-.03,0);for(let i=0;i<4;i++)for(const j of[-.56,.56])Bx(p,1.0,.05,1.06,0x15356b,-1.59+i*1.06,.01,j);for(let i=0;i<4;i++)for(const j of[-.56,.56])for(const k of[-.25,.25])Bx(p,.98,.004,.02,0x6f93c9,-1.59+i*1.06,.062,j+k);
    for(const i of[-1.6,1.6]){Cy(g,.06,.06,1.6,0x9aa7ae,x+i,0,z-.7,8);Cy(g,.06,.06,.75,0x9aa7ae,x+i,0,z+.75,8)}so(x,z,4.3,1.9)};
  for(const z of[-13.4,-9,-4.6,-.2])for(let i=0;i<5;i++)table(-23+i*4.7,z);
  it('dc',-9,1.7,(b,x,y)=>{Rod(x,[-.6,.7,-1],[-.1,.12,-.5],.03,0x111111);Rod(x,[.8,.7,-1],[.2,.1,-.45],.03,0xc9201c);Bx(x,.16,.09,.09,0x111111,-.1,.08,-.48);Bx(x,.16,.09,.09,0x111111,.2,.08,-.45);const s=new T.Mesh(G.s,new T.MeshBasicMaterial({color:0xfff2a0}));s.userData.keep=1;s.position.set(.05,.15,-.45);x.add(s);S.anims.push(t=>s.scale.setScalar(Math.sin(t*37)*Math.sin(t*5.3)>.4?.11:.01));
    for(const i of[-1.5,-.5,.5,1.5])Cone(y,i,.1);Sign(y,'DANGER\nLive DC',.9,.55,'#f2d21b','#111',0,.5,0)},2.3);
  it('sub',14.5,-9.4,(b,x,y,so)=>{Bx(b,4.6,2.7,2.4,0x5b7d68,0,0,-1.4);Bx(b,4.9,.2,2.7,0x44604f,0,2.7,-1.4);so(0,-1.4,4.8,2.6);Bx(b,1.05,2.1,.06,0x4c6b58,-1.3,.2,-.17);Bx(b,1.05,2.1,.06,0x4c6b58,.2,.2,-.17);Sign(b,'DANGER\nHigh voltage',.8,.5,'#f2d21b','#111',-1.3,1.5,-.12);
    Bx(x,1.05,2.1,.05,0x14181a,1.5,.2,-.16);for(let i=0;i<3;i++)Bx(x,.2,.5,.05,0xc9a23a,1.2+i*.28,1,-.13);const d=Gp(x,2.05,.2,-.15,-1.2);Bx(d,1.05,2.1,.06,0x4c6b58,.5,0,0);Bx(y,1.05,2.1,.06,0x4c6b58,1.5,.2,-.17);Barrier(y,-.8,1.3);Barrier(y,1.3,1.3);Bx(y,.12,.14,.06,0xd31f1a,1.05,1.1,-.1)},2.8);
  it('fuel',10.5,-6.1+7.2,(b,x,y,so)=>{Bx(b,1.8,1.1,1,0xe07b1c,-.3,.15,-.7);Bx(b,.5,.5,.03,0x333333,-.6,.5,-.18);Cy(b,.05,.05,.4,0x444444,.3,1.25,-.8);so(-.3,-.7,1.9,1.1);Bx(b,9,.04,.8,0x4a90b8,2.5,-.01,2.4);Bx(b,9,.03,1.3,0x6f8f45,2.5,-.01,2.4);
    const j=Bx(x,.35,.25,.45,0xc9201c,.9,0,-.1,.4);for(const[a,c,r]of[[.8,.4,.5],[.9,1,.55],[1.1,1.6,.45],[.5,.7,.35]])Cy(x,r,r,.015,0x3a2c1a,a,.03,c,20,.85);
    for(const[a,c]of[[.4,1.9],[1,2],[1.6,1.9]]){const s=Cy(y,.12,.12,.65,0xf4f4f4,a-.3,.1,c-.3,10);s.rotation.z=-1.57}Cy(y,.6,.6,.03,0xd9cfae,.9,.02,.8);Bx(y,.4,.5,.3,0xf2d21b,2,0,.3)},2.8);
  const pan=(p,x,y,z)=>{const q=Gp(p,x,y,z);Bx(q,1.15,1.75,.05,0xdfe6ea,0,0,0);for(const i of[-.27,.27])for(let j=0;j<3;j++)Bx(q,.5,.53,.06,0x15356b,i,.05+j*.56,0);return q};
  it('panel',-6.5,6.2,(b,x,y,so)=>{Cy(b,.05,.05,3.4,0xffffff,2,0,-1,8);const w=Gp(b,2,3.3,-1);w.userData.keep=1;for(let i=0;i<4;i++){const c=Cy(w,.16-i*.025,.19-i*.025,.35,i%2?0xffffff:0xf05a1c,.2+i*.35,0,0,10);c.rotation.z=-1.57;c.userData.keep=1}S.anims.push(t=>{w.rotation.z=-.12+Math.sin(t*4)*.08;w.rotation.y=Math.sin(t*1.3)*.25});
    const p=Person(x,{hat:0xf2c61b});p.A.forEach(a=>a.rotation.x=-1.3);const q=pan(p,0,.45,.5);q.traverse(m=>m.userData.keep=1);S.anims.push(t=>{p.rotation.z=Math.sin(t*2.7)*.13;p.rotation.y=.3+Math.sin(t*1.9)*.2});
    Pallet(b,-1.8,0,-.6);so(-1.8,-.6,1.3,1.1);for(let i=0;i<4;i++)Bx(b,1.2,.06,1,i%2?0xdfe6ea:0x15356b,-1.8,.15+i*.07,-.6);Bx(y,1.15,.06,1.7,0x15356b,.2,.15,0);Person(y,{hat:0xf2c61b,x:-.6,z:.9,ry:2.6});Person(y,{hat:0xffffff,x:1,z:.9,ry:-2.6})});
  it('digger',-19.5,7.5,(b,x,y,so)=>{for(const z of[-.8,.8]){Bx(b,3,.6,.55,0x24282c,0,0,z)}so(0,0,3,2.2);const u=Gp(b,0,.65,0);u.userData.keep=1;Bx(u,2.4,.9,1.9,0xf2a81b,-.3,0,0);Bx(u,.6,.8,1.9,0x3a3f44,-1.5,.05,0);Bx(u,1.1,1.2,.8,0x2b3238,.4,.7,.5);Bx(u,1,.8,.82,0x9fd4ec,.45,.95,.5);Rod(u,[.8,.6,-.3],[2.8,2.7,-.3],.16,0xe09410);Rod(u,[2.8,2.7,-.3],[4,1.2,-.3],.13,0xe09410);Bx(u,.7,.6,.8,0x444444,4,.4,-.3);u.traverse(m=>m.userData.keep=1);
    S.anims.push(t=>u.rotation.y=S.done.digger?0:Math.sin(t*.7)*.75);Sp(b,1.2,0x8d6e46,4.4,0,-2).scale.y=.6;const p=Person(x,{hat:0xf2c61b,x:-2.7,z:.9,ry:2});p.b.rotation.x=.4;p.A.forEach(a=>a.rotation.x=-.8);Rod(x,[-2.5,1.1,.6],[-2.1,.02,.4],.03,0x8b6a44);S.zones.push({id:'digger',x:-19.5,z:7.5,r:2.4,msg:'You walked into the slew radius of the excavator.'});
    for(let i=0;i<12;i++){const a=i/12*6.28;Cone(y,Math.cos(a)*3.6,Math.sin(a)*3.3)}Person(y,{hat:0xf2c61b,x:-4.4,z:2})},4.4);
  it('disc',-1.6,11.2,(b,x,y,so)=>{S.bench(b);so(0,0,2.1,1);S.grind(b,-.3,.93,0,1);Cy(x,.3,.3,.02,0x333333,-.03,1.11,0,20);Cy(x,.1,.1,.03,0xe0201c,-.03,1.11,0);Rod(x,[-.7,1,0],[-1.2,0,.4],.02,0xf2d21b);Bx(b,.3,.2,.3,0x1f5fae,.7,.93,-.1);Sign(y,'DO NOT USE',.7,.3,'#c9201c','#fff',0,1.35,.1)});
  it('lines',16.5,9.6,(b,x,y,so)=>{for(const i of[-9,9]){Cy(b,.13,.17,7,0x6b4a30,i,0,-1.2,8);Bx(b,.12,.14,2,0x6b4a30,i,6.6,-1.2);so(i,-1.2,.5,.5)}for(const z of[-2,-1.2,-.4]){for(const i of[-9,9])Cy(b,.06,.06,.2,0xd8c7a0,i,6.74,z);let q=[-9,6.9,z];for(let i=1;i<=8;i++){const X=-9+i*2.25,p=[X,6.9-Math.sin(i/8*Math.PI)*.6,z];Rod(b,q,p,.025,0x1a1a1a);q=p}}
    const lor=(p,X,up)=>{const l=Gp(p,X,0,-1.2);Bx(l,4.6,.3,1.5,0x2b3036,0,.6,0);Bx(l,1.3,1.6,1.9,0x1f6fb8,1.9,.7,0);Bx(l,.05,.7,1.5,0x9fd4ec,2.56,1.4,0);Bx(l,.8,.6,1.92,0x9fd4ec,2,1.45,0);for(const i of[-1.6,-.6,1.8])for(const z of[-.85,.6]){const w=Cy(l,.45,.45,.28,0x1c1f22,i,.45,z,14);w.rotation.x=1.57;w.position.set(i,.45,z)}const t=Gp(l,-2.2,.95,0);t.rotation.z=up;Bx(t,3.3,.12,1.9,0x9a5a2a,1.6,0,0);for(const z of[-.93,.93])Bx(t,3.3,.9,.06,0xb06a34,1.6,0,z);Bx(t,.07,.95,1.9,0xb06a34,3.2,0,0);if(!up)Sp(t,.7,0x9b9b94,1.5,.6,0).scale.set(1.3,.5,.8)};
    lor(x,0,1.05);Sp(x,.9,0x9b9b94,-3.1,0,-1.2).scale.y=.5;so(0,-1.2,5.4,2,'bad');lor(y,-3.4,0);so(-3.4,-1.2,5.4,2,'good');for(const i of[1,2.4,3.8,5.2])Cone(y,i,-.6)},3.4);
  it('roof',21.8,-4.2,(b,x,y,so)=>{Bx(b,5.4,2.5,2.3,0x2b74a8,0,0,-1);for(let i=0;i<16;i++)Bx(b,.09,2.3,.06,0x23618d,-2.5+i*.34,.1,.17);so(0,-1,5.4,2.4);const p=Person(x,{hat:0xf2c61b,x:1.7,z:-.3,y:2.5});p.b.rotation.x=.5;S.anims.push(t=>p.A[0].rotation.x=-1.4+Math.sin(t*5)*.3);Bx(b,.12,.7,.12,0x555555,2.3,2.5,0);Bx(b,.35,.2,.2,0xffffff,2.4,3.1,.1);for(let i=0;i<9;i++)Pallet(x,-3.4,i*.14,-.4);so(-3.4,-.4,1.2,1,'bad');Person(y,{hat:0xf2c61b,x:.4,z:1.1});
    for(const i of[1.6,3])for(const z of[.5,1.3])Cy(y,.04,.04,3.6,0xc9d1d6,i,0,z,8);Bx(y,1.4,.06,.8,0xd6a860,2.3,2.4,.9);for(const h of[2.9,3.4]){Rod(y,[1.6,h,1.3],[3,h,1.3],.035,0xf2c61b);for(const i of[1.6,3])Rod(y,[i,h,.5],[i,h,1.3],.035,0xf2c61b)}so(2.3,.9,1.5,.9,'good')},3);
  it('post',-12.6,12,(b,x,y,so)=>{for(const z of[-.6,.6])Bx(b,2,.5,.4,0x24282c,-1.8,0,z);Bx(b,1.7,.8,1.2,0xc9201c,-1.8,.5,0);Bx(b,.25,4,.35,0x444a50,-.6,.3,0);so(-1.7,0,2.3,1.7);for(const i of[1.6,3,4.4])Cy(b,.07,.07,1.6,0x9aa7ae,i,0,0,8);Cy(b,.07,.07,2,0x9aa7ae,0,0,0,8);
    const h=Bx(b,.5,.7,.5,0xf2a81b,-.1,2.4,0);h.userData.keep=1;S.anims.push(t=>h.position.y=S.done.post?3.2:2.05+Math.pow(Math.abs(Math.sin(t*3)),.5)*.8);const p=Person(x,{hat:0xf2c61b,x:.55,ry:-1.57});p.A.forEach(a=>a.rotation.x=-1.5);Bx(y,.7,.12,.4,0x2369b3,-.25,1.3,0);Person(y,{hat:0xf2c61b,x:2.3,z:1.5,ry:-2});for(const i of[-.5,.6,1.7])Cone(y,i,1.3)},2.8);
  it('dig',9.2,13.6,(b,x,y)=>{Cy(b,.06,.06,1.1,0xf2d21b,-1,0,-.4,8);Sign(b,'DANGER\nBuried cable',.75,.45,'#f2d21b','#111',-1,1.2,-.37);Cy(b,.4,.45,.03,0x7d5f3f,0,.01,.3);Sp(b,.35,0x8d6e46,.7,0,.6).scale.y=.6;const p=Person(x,{hat:0xf2c61b,z:-.3});p.b.rotation.x=.3;p.A.forEach(a=>a.rotation.x=-1.2);const r=Gp(x,0,0,.3);r.userData.keep=1;Rod(r,[0,0,0],[0,1.6,0],.035,0x444444);r.children[0].userData.keep=1;S.anims.push(t=>r.position.y=Math.abs(Math.sin(t*2.5))*.35);
    Person(y,{hat:0xf2c61b,x:1,z:-.4});for(let i=0;i<5;i++)Bx(y,.4,.015,.08,0xe0201c,-1+i*.6,.01,1);Bx(y,.12,.9,.35,0xf2d21b,0,0,-.2);Barrier(y,0,1.4)});
  it('sheep',.1,-8,(b,x,y)=>{const sh=(a,c,r)=>{const s=Gp(b,a,0,c,r);s.userData.keep=1;Sp(s,.4,0xf4f0e6,0,.62,0).scale.set(.55,.36,.36);for(const i of[-.25,.25])for(const z of[-.13,.13])Cy(s,.045,.045,.4,0x2b2623,i,0,z,6);const h=Gp(s,.55,.7,0);Sp(h,.15,0x2b2623,.08,0,0).scale.set(.2,.14,.12);for(const z of[-.13,.13])Sp(h,.05,0x2b2623,0,.06,z);s.traverse(m=>m.userData.keep=1);S.anims.push(t=>h.position.y=.42+.28*Math.max(0,Math.sin(t*.6+a*3)))};sh(-1,-.3,0);sh(.9,.9,2.6);sh(1.2,-1.2,.5)},2.8);
  it('kit',7.7,-13.6,(b,x,y,so)=>{for(const i of[-1,1])Bx(b,.1,2.1,.1,0x8b6a44,i,0,-.3);Bx(b,2.2,1,.06,0x0b8a45,0,1.1,-.3);Sign(b,'EMERGENCY POINT',2,.4,'#0b8a45','#fff',0,1.85,-.25);Bx(b,.5,.6,.03,0xffffff,-.6,1.15,-.25);Bx(b,.4,.35,.12,0xffffff,.55,1.2,-.22);Bx(b,.06,.22,.13,0x0b8a45,.55,1.27,-.21);Bx(b,.22,.06,.13,0x0b8a45,.55,1.35,-.21);Bx(b,.7,.7,.5,0xf2d21b,-.6,0,.1);Exting(b,.5,0,.1);so(0,-.1,2.2,.8)});
  it('bess',22,-13.3,(b,x,y,so)=>{for(const i of[-1.6,1.2]){Bx(b,2.4,2.2,1.6,0xeef1f2,i,0,-1.6);for(let j=0;j<5;j++)Bx(b,.35,.9,.03,0xc4cbd0,i-.9+j*.45,.9,-.79)}for(let i=-3.6;i<=3.7;i+=.3)Bx(b,.05,2.2,.05,0x3f7d4c,i,0,0);for(const h of[.2,1.2,2.1])Bx(b,7.3,.06,.06,0x3f7d4c,0,h,0);for(const i of[-3.6,3.6])for(let z=-3;z<0;z+=.3)Bx(b,.05,2.2,.05,0x3f7d4c,i,0,z);Sign(b,'DANGER\nBattery storage',1.1,.65,'#f2d21b','#111',-1,1.3,.06);Bx(b,.2,.25,.1,0xc9a23a,.9,1,.05);so(0,-1.5,7.4,3.2)},3);
}};
function makeSite(id){
  const S={id,root:new T.Group(),solids:[],anims:[],zones:[],items:[],done:{}};
  const so=(x,z,w,d,when,it)=>S.solids.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,when,it});
  // helpers shared between the construction and solar scenes
  S.bench=b=>{Bx(b,2,.08,.9,0xc99a52,0,.85,0);for(const i of[-.9,.9])for(const z of[-.38,.38])Bx(b,.09,.85,.09,0x8b6a3c,i,0,z)};
  S.grind=(g,x,y,z,guard)=>{Rod(g,[x-.4,y+.1,z],[x+.2,y+.1,z],.07,0x1f5fae);Bx(g,.16,.14,.16,0x2b2b2b,x+.25,y+.03,z);Cy(g,.18,.18,.02,0x3a3a3a,x+.27,y+.17,z);Rod(g,[x+.2,y+.1,z],[x+.2,y+.1,z+.28],.03,0x222222);if(guard)Bx(g,.2,.06,.4,0x888888,x+.12,y+.16,z)};
  const it=(k,x,z,fn,r=2.5)=>{const base=Gp(S.root,x,0,z),bad=Gp(S.root,x,0,z),good=Gp(S.root,x,0,z);good.visible=false;
    fn(base,bad,good,(a,c,w,d,when)=>so(x+a,z+c,w,d,when,k));S.items.push({k,x,z,r,bad,good,base,...DATA[id][k]})};
  BUILD[id](S,it,so);
  // static scenery first (item groups are kept apart so they can be switched)
  for(const i of S.items)for(const q of[i.base,i.bad,i.good]){bake(q);q.userData.keep=1}
  bake(S.root);return S;
}
