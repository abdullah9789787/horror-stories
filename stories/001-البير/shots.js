const nas=salem,WX=-100,DX=-200;
const dad=man({shirt:0xeeeae0,pants:0xe4dfd2,hair:0x1c1614}),mum=man({shirt:0x7a3f63,pants:0x5a2c48,hair:0x2a2030}),dad2=man({shirt:0xb9b5a8,pants:0xa5a194,hair:0x1c1614});
for(const m of[dad,dad2]){box(.8,.24,.1,M(0x1c1614),0,.1,.34,m.hd);box(.12,.5,.1,M(0x1c1614),-.36,.28,.33,m.hd);box(.12,.5,.1,M(0x1c1614),.36,.28,.33,m.hd)}
box(.98,.34,.86,M(0x2a2030),0,.86,-.02,mum.hd);for(const s of[-1,1])box(.14,1.1,.8,M(0x2a2030),s*.46,.3,-.04,mum.hd);
const PEOPLE=[dad,mum,dad2];
// well outside
const well=new THREE.Group();well.position.set(WX,0,0);S.add(well);for(let r=0;r<4;r++)for(let i=0;i<14;i++){const a=(i+r%2*.5)/14*6.283,b=box(.72,.3,.42,M([0x8d8a86,0x77736f,0x9a958d][(i+r)%3]),Math.cos(a)*1.55,.16+r*.31,Math.sin(a)*1.55,well);b.rotation.y=-a+Math.PI/2}
{const d=new THREE.Mesh(new THREE.CircleGeometry(1.4,32),B(0x000000));d.rotation.x=-Math.PI/2;d.position.y=.9;well.add(d)}
const wd=M(0x5b3d26);for(const s of[-1,1])box(.2,3.4,.2,wd,s*1.75,1.7,0,well);box(4,.2,.2,wd,0,3.3,0,well);for(const s of[-1,1]){const q=box(4.4,.12,1.5,M(0x40291b),0,3.75,s*.6,well);q.rotation.x=s*.6}
const drum=cyl(.2,.2,1.2,M(0x8a6a44),0,2.75,0,well);drum.rotation.z=Math.PI/2;const rope=cyl(.045,.045,1.9,M(0xc9a970),0,1.8,0,well);
const boards=new THREE.Group();well.add(boards);for(let i=0;i<5;i++){const q=box(3.5,.1,.52,M([0x6d4a2d,0x7d5636][i%2]),0,1.32,(i-2)*.6,boards);q.rotation.y=(h(i)-.5)*.2}{const q=box(3.6,.1,.4,M(0x4a301c),0,1.42,0,boards);q.rotation.y=.75}
const broken=new THREE.Group();well.add(broken);for(let i=0;i<7;i++){const q=box(1.1+h(i),.1,.45,M(0x6d4a2d),Math.cos(i*.95)*2.7,.12+h(i)*.2,Math.sin(i*.95)*2.5,broken);q.rotation.set(h(i)*.4,i*1.7,h(i+4)*.5)}{const q=box(1.5,.1,.45,M(0x7d5636),1.2,1.3,.4,broken);q.rotation.z=.4}
house(WX-11,-13,.4,61);house(WX+10,-15,-.3,62);house(WX-1,-24,0,63);house(WX+17,-6,-.9,64);
const wl=lantern(well,2.4,.1,1.6);wl.rotation.z=1.4;
// the arms
const mkArm=()=>{const g=new THREE.Group();well.add(g);box(.36,4.4,.36,mm,0,-2.2,0,g);const e=new THREE.Group();g.add(e);box(.3,3,.3,mm,0,1.5,0,e);const hnd=new THREE.Group();hnd.position.y=3;e.add(hnd);box(.75,.8,.24,mm,0,.35,0,hnd);const fs=[];for(let i=0;i<4;i++){const f=new THREE.Group();f.position.set((i-1.5)*.21,.7,0);hnd.add(f);box(.13,.85,.13,mm,0,.42,0,f);const k=new THREE.Group();k.position.y=.85;f.add(k);box(.1,.8,.1,mm,0,.4,0,k);const c=new THREE.Mesh(new THREE.ConeGeometry(.06,.35,6),M(0xcfc8b4));c.position.y=.95;k.add(c);fs.push([f,k])}return{g,e,hnd,fs,set(y,b,w,cu){g.position.y=y;e.rotation.x=b;hnd.rotation.x=w;fs.forEach(([f,k],i)=>{f.rotation.x=cu+i*.05;f.rotation.z=(1.5-i)*.12;k.rotation.x=cu*1.2})}}};
const a1=mkArm(),a2=mkArm();a1.g.position.set(-.5,0,-.2);a2.g.position.set(.6,0,-.2);
// well inside
const deep=new THREE.Group();deep.position.set(DX,0,0);S.add(deep);for(let r=0;r<16;r++)for(let i=0;i<12;i++){const a=(i+r%2*.5)/12*6.283,c=.6+h(r*12+i)*.5,q=box(.98,.74,.3,M(new THREE.Color(.34*c,.33*c,.36*c)),Math.cos(a)*1.95,-r*.78,Math.sin(a)*1.95,deep);q.rotation.y=-a+Math.PI/2}
const wat=box(4,.1,4,M(0x05080c,{roughness:.15}),0,-11.6,0,deep);const dr2=cyl(.04,.04,12,M(0xc9a970),.9,-5,.2,deep);const dl=lantern(deep,.9,-4,.2);const de=[-1,1].map(s=>glow(0xffffff,.6,s*.35,-10.6,0,deep,.9));
const plate=cyl(.4,.3,.08,M(0xe8e4da),1.6,1.11,-1.2,rA,20);box(.3,.14,.24,M(0xb06a30),1.6,1.2,-1.2,rA);
const RESET=t=>{chair.visible=ht.visible=true;moonB.position.set(10,46,-130);moonG.position.set(12,54,-165);drops.forEach(d=>d.visible=false);boards.position.y=0;rope.rotation.z=0;boards.visible=broken.visible=wl.visible=dl.visible=dr2.visible=plate.visible=false;rope.visible=true;rope.scale.y=1;rope.position.set(0,1.8,0);a1.g.visible=a2.g.visible=false;de.forEach(g=>g.visible=false);rc.visible=true;houses.forEach((o,i)=>{if(i>37)lit(o,true)})};
const wk=(I=14,x=2.4,y=2.4,z=3)=>{key.position.set(WX+x,y,z);key.intensity=I;key2.position.set(WX-4,5,6);key2.color.setHex(0x9db4ff);key2.intensity=30};
const at=(m,x,y,z,r=0)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r};
const lean=(m,a)=>{m.g.rotation.order='YXZ';m.g.rotation.x=a};
const tall=(m,s)=>{m.g.scale.y=s;m.hd.scale.y=1/s};
const night=()=>{key2.position.set(200.8,2.6,-147.2);key2.color.setHex(0xa8bcff);key2.intensity=7};
const PARTS=[[
[0,1,(p,t)=>{boards.visible=true;wk(10);C([WX+3.5,3.2,12],[WX+.8,2.4,7],sm(p),[WX,1.8,0])}],
[2,2,(p,t)=>{de.forEach((g,i)=>{g.visible=p>.35;g.material.opacity=sm((p-.35)*3)*.9});key.position.set(DX,1,0);key.color.setHex(0x9db4ff);key.intensity=14;cam.up.set(0,0,-1);C([DX,2.6,.01],[DX,.6,.01],sm(p),[DX,-10,0]);cam.up.set(0,1,0)}],
[3,3,(p,t)=>{at(nas,0,0,2);nas.A[0].rotation.set(0,0,-2.6+Math.sin(t*9)*.3);nas.A[1].rotation.x=-1.1;sl.visible=true;key.position.set(1,1.6,3.6);key.intensity=16;C([.4,1.5,6.4],[0,1.7,5.2],sm(p),[0,1.5,2])}],
[4,4,(p,t)=>{wk(16,2,2.2,3.5);at(dad,WX,0,lp(4.6,2.15,sm(p*1.6)),Math.PI);dad.walk(t*7,p<.6?.6:0);lean(dad,sm((p-.6)*3)*.4);C([WX+3.6,2.2,7],[WX+3,2.4,5.5],p,[WX,1.6,1])}],
[5,5,(p,t)=>{wk(5,2.4,.8,2.2);wl.visible=true;C([WX+4,1.2,6],[WX+3.4,.9,4.6],p,[WX+1,.9,.6])}],
[6,6,(p,t)=>{wk(16,2,2.6,3.5);boards.visible=true;at(mum,WX-.4,0,2.35,Math.PI-.5);mum.A[1].rotation.x=-1.6-Math.abs(Math.sin(t*7))*.8;mum.A[0].rotation.x=-1.1;C([WX-4,2.6,5.6],[WX-3.2,2.5,4.6],p,[WX,1.5,.8])}],
[7,7,(p,t)=>{at(mum,200,0,-150.2);mum.face(p>.55?'wide':'flat');mum.A[1].rotation.x=p>.55?-1.9:-.3;rc.visible=true;key.position.set(201.4,1.9,-148.4);key.intensity=9;C([200.4,1.9,-146.2],[200.1,2.05,-147.5],sm(p),[200,1.95,-150.2])}],
[8,8,(p,t)=>{sit(t);nas.face(p>.6?'wide':'flat');rc.f.visible=false;night();C([201,2.1,-146.6],[200.3,2.05,-147.8],sm(p),[199.8,1.95,-150.6])}],
[9,9,(p,t)=>{boards.visible=true;key.position.set(WX,1.6,0);key.color.setHex(0x9fd0ff);key.intensity=8+Math.sin(t*5)*5;boards.position.y=Math.abs(Math.sin(t*16))*.09*(h(Math.floor(t*3))>.4);C([WX+1,3,15],[WX,2,6.5],sm(p),[WX,1.5,0])}],
[10,10,(p,t)=>{sit(t);nas.face('fear');rc.f.visible=false;night();key2.intensity=11;C([199.9,2,-147.6],[199.8,2.05,-148.5],sm(p*2),[199.8,2.1,-151])}],
[11,11,(p,t)=>{const z=lp(17,5,p);at(nas,WX+.6,Math.abs(Math.sin(t*12))*.1,z,Math.PI);nas.walk(t*12,1);wk(12,1.5,2,z+2);shake=.03;C([WX+2.2,2.8,z+6.5],[WX+1.8,2.6,z+5.5],p,[WX+.3,1.6,z-3],[WX,1.4,0])}],
[12,12,(p,t)=>{broken.visible=true;wk(13);C([WX+4,2.6,6],[WX+2,2.9,4],sm(p),[WX,1,0])}],
[13,13,(p,t)=>{de.forEach(g=>g.visible=!(Math.sin(t*2.6)>.96));key.position.set(DX,1,0);key.color.setHex(0x9db4ff);key.intensity=12;cam.up.set(0,0,-1);C([DX,1.5,.01],[DX,-2.5,.01],sm(p),[DX,-11,0]);cam.up.set(0,1,0)}],
[14,14,(p,t)=>{broken.visible=true;wk(16,2,2.6,3.5);at(nas,WX,0,2.4,Math.PI);nas.face('fear');nas.A[0].rotation.x=-1.4+Math.sin(t*6)*.4;nas.A[1].rotation.x=-1.4-Math.sin(t*6)*.4;C([WX-3.8,2.3,3.6],[WX-3.3,2.4,2.8],p,[WX,1.7,.8])}],
[15,15,(p,t)=>{wk(12,1.5,2.4,2.4);rope.position.x=Math.sin(t*34)*.05;rope.rotation.z=Math.sin(t*21)*.05;drum.rotation.x=t*5;shake=.02;C([WX+.9,2.4,3.6],[WX+.4,2.2,2.6],sm(p),[WX,1.7,0])}],
[16,16,(p,t)=>{at(nas,DX,-.75,2.3,Math.PI);lean(nas,.95);nas.face('fear');key.position.set(DX,-2,.5);key.color.setHex(0xffc48a);key.intensity=7;C([DX,-9,-.4],[DX,-6.2,-.5],sm(p),[DX,0,.5],null,50)}],
[17,17,(p,t,T0)=>arms(p,t,sm((t-T0)/2.4),t-T0)]],
[
[0,0,(p,t)=>arms(p,t,1,3+p*2)],
[1,1,(p,t)=>{broken.visible=true;wk(20,2,2.6,4);at(nas,WX+1.3,0,3.6,Math.PI+.4);nas.A[1].rotation.x=-2.8+sm(p*3)*2;const q=Math.max(0,p-.25)**2*22;a1.g.visible=a2.g.visible=q<9;a1.set(1.9-q,.35,.5,.7);a2.set(1.6-q,.3,.5,.7);rope.scale.y=p<.25?1:.35;rope.position.y=p<.25?1.8:2.4;shake=.06*(1-p);C([WX+3.6,2.2,8],[WX+3,2.4,7],p,[WX,2,0])}],
[2,2,(p,t)=>{at(nas,DX,-.75,2.3,Math.PI);lean(nas,.95);nas.face('fear');key.position.set(DX,-1.4,.5);key.color.setHex(0x9db4ff);key.intensity=9;C([DX,-4,-.4],[DX,-11,-.4],p*p,[DX,0,.5],null,50)}],
[3,3,(p,t)=>{const o=houses[2];day();S.background.setHex(0xb9a9a4);S.fog.color.setHex(0xb9a9a4);houses.forEach(q=>lit(q,false));at(dad2,o.x+3.4,0,o.z,-Math.PI/2);dad2.A[1].rotation.x=-1.6-Math.max(0,Math.sin(t*14))*.35;C([o.x+9,2.4,o.z+3],[o.x+7,2,o.z+1.8],sm(p),[o.x+2.5,1.6,o.z])}],
[4,4,(p,t)=>{at(dad2,400,0,-149.4);dad2.face('smile');for(let i=0;i<14;i++){drops[i].visible=true;drops[i].position.set(400+(h(i)-.5)*1.7,2.6-((t*1.3+h(i+30)*2.4)%2.4),-149.4+.42)}key.position.set(401,2.8,-147);key.color.setHex(0xe8f0ff);key.intensity=14;C([400.3,1.9,-145.2],[400,2.1,-147.3],sm(p),[400,2,-149.4])}],
[5,5,(p,t)=>{ht.visible=false;at(mum,399.4,Math.abs(Math.sin(t*6))*.08,-149.6,.3);mum.A.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*2.5));mum.face('ok');at(dad2,401.4,0,-150.1,-.5);dad2.face('smile');key.position.set(400,3.2,-147);key.color.setHex(0xffd9a0);key.intensity=18;C([400.4,2,-144.4],[400.3,2,-145.2],p,[400.2,1.5,-150])}],
[6,6,(p,t)=>{plate.visible=true;at(dad2,201.6,0,-152.3);dad2.face('smile');key.position.set(202.4,2,-149.8);key.intensity=8;C([200.9,2.1,-147.6],[201.3,2,-148.5],sm(p),[201.6,1.8,-152.3])}],
[7,7,(p,t)=>{chair.visible=false;rc.f.visible=false;at(dad2,300.2,0,-152.8);dad2.face('wide');key2.position.set(300.4,2.6,-149);key2.color.setHex(0xa8bcff);key2.intensity=9;C([300,1.8,-147],[300.1,2,-149.2],sm(p),[300.2,2,-152.8])}],
[8,8,(p,t)=>{sit(t);nas.g.position.set(199.7,0,-149.4);nas.face(p>.5?'wide':'shut');rc.f.visible=false;at(dad2,201,0,-152.6,-.35);tall(dad2,1.15);dad2.face('smile');night();key2.intensity=8;C([200.4,2,-145.6],[200.25,2.05,-146.6],sm(p),[200.1,1.9,-151])}],
[9,9,(p,t)=>{const k=Math.min(3,Math.floor(p*4.4));at(dad,-3,0,-2,.35);at(dad2,1,0,-2.6);dad.g.visible=false;tall(dad2,[1,1.35,1.75,2.3][k]);dad2.face('smile');dad2.hd.rotation.z=k*.13;at(mum,-1.1,0,-2.4);key.position.set(1,3.2,2);key.intensity=26;shake=(p*4.4%1)<.12?.05:0;C([0,1.7,5.4],[.2,2.1,5],p,[0,2,-2.4],[.2,2.5,-2.4])}],
[10,10,(p,t)=>{broken.visible=true;wk(14,.6,1.9,1.4);at(nas,WX,0,2.4,Math.PI);nas.A[0].rotation.x=-1.4+Math.sin(t*5)*.3;nas.A[1].rotation.x=-1.4-Math.sin(t*5)*.3;C([WX+3.8,2.5,5],[WX+3,2.6,3.6],p,[WX,1.6,.8])}],
[11,11,(p,t)=>{dl.visible=dr2.visible=true;const y=lp(-1.5,-8.4,sm(p));dl.position.y=y;key.position.set(DX+.5,y+.4,.2);key.intensity=9;at(dad,DX-.2,-12.4,-.3);dad.face('fear');dad.hd.rotation.x=-.9;cam.up.set(0,0,-1);C([DX+.2,1.5,.01],[DX,-3.5,.6],sm(p),[DX,-11,0]);cam.up.set(0,1,0)}],
[12,12,(p,t)=>{dl.visible=dr2.visible=true;dl.position.y=-9.5;key.position.set(DX+.8,-9.2,1.1);key.intensity=6;at(dad,DX-.1,-12.1,-.5);dad.face('fear');dad.hd.rotation.x=-.25;dad.A[0].rotation.x=-2.5+Math.sin(t*3)*.15;C([DX+.1,-9,1.6],[DX,-9.6,1.15],sm(p),[DX-.1,-10,-.5],null,62)}],
[13,13,(p,t)=>{broken.visible=true;at(nas,WX+.2,0,2.6,Math.PI-sm(p*1.3)*Math.PI);nas.face('fear');wk(10,1.6,2.4,5);C([WX,2,6.4],[WX+.1,2,5.2],sm(p),[WX+.2,1.9,2.6])}],
[14,14,(p,t,T0)=>{const u=t-T0,D=SN[14].b-T0;houses.forEach((o,i)=>{if(i>37)lit(o,false)});const r=cl((u-D-.75)/.85);at(dad2,WX+.1,0,lp(9.6,5.6,r*r),Math.PI);tall(dad2,2.3);dad2.face('smile');dad2.hd.rotation.z=sm((u-.5)/.8)*.45;dad2.hd.rotation.x=.25;key.position.set(WX+1.4,2.6,8.4);key.color.setHex(0xffb070);key.intensity=20*(1-r);key2.position.set(WX,4,4);key2.color.setHex(0xb8c8ff);key2.intensity=10;
 dad2.walk(t*13,r>0&&r<1?.7:0);C([WX-.6,1.9,1.2],[WX-.5,2,1.5],p,[WX,2.5,9],[WX+.05,3.6,12]);if(r>0){const q=sm(r*1.4);cam.lookAt(new V3(WX+.05,lp(3.6,4.4,q),lp(12,6.2,q)))}
 if(u>D+1.6){mon.g.visible=true;mon.still();mon.face(2,.7);mon.g.position.set(WX,0,0);mon.g.rotation.y=Math.PI;dad2.g.visible=false;const k=cl((u-D-1.6)/.6);mon.g.updateMatrixWorld(true);const v=new V3(0,.72,0),f=new V3(0,.72,lp(2.1,1.05,k));mon.hd.localToWorld(v);mon.hd.localToWorld(f);cam.position.copy(f);cam.lookAt(v);cam.rotateZ(.25+Math.sin(t*40)*.05);key.position.copy(f);key.color.setHex(0xdfe6ff);key.intensity=2.2;key2.intensity=0;shake=.06}
 if(u>D+2.3)black=1}]]];
function arms(p,t,q,u){moonB.position.set(WX-24,33,-117);moonG.position.set(WX-31,41,-150);broken.visible=true;wk(20,2.4,2.8,4.5);key2.position.set(WX-3,5,5);a1.g.visible=a2.g.visible=true;const b=sm((u-2)*1.2);a1.set(lp(-4,1.9,q),.1+b*.5,b*.7+Math.sin(t*3)*.06,.12+b*.45);a2.set(lp(-6,1.5,sm(q*1.1)),.05+b*.4,b*.6,.15+b*.4);a1.fs.forEach(([f],i)=>f.rotation.x+=Math.sin(t*7+i)*.12);at(nas,WX+2.7,0,3.4,Math.PI+.6);nas.hd.rotation.x=-.4;nas.A.forEach(a=>a.rotation.x=-2.2);shake=.02*q;C([WX+2.6,1.7,9.6],[WX+2.1,1.5,8.6],p,[WX,2.4,0],[WX,3.6,0],60)}
const drops=[...Array(14)].map((_,i)=>{const q=box(.05,.13,.05,B(0x9fd4ff));q.visible=false;return q});
