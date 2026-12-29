// من التراث: حمارة القايلة
const blk=0x14121a;
grass.material.color.setHex(0xc9a266);road.material.color.setHex(0xb08a5e);
houses.forEach((o,i)=>o.g.children.forEach(m=>{if((m.geometry&&m.geometry.type=='ExtrudeGeometry')||m.position.y>3.9)m.visible=false}));
houses.forEach(o=>{box(5.6,.35,4.6,M(0x9c7b55),0,3.35,0,o.g)});
const palm=(x,z,s=1)=>{const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);S.add(g);cyl(.16,.26,4.4,M(0x6b4a2a),0,2.2,0,g,8);for(let i=0;i<8;i++){const a=i*.785,l=new THREE.Group();l.position.y=4.4;l.rotation.y=a;g.add(l);const q=box(.5,.08,2.2,M(0x3f7a35),0,-.2,1,l);q.rotation.x=.38}box(.5,.4,.5,M(0x8a5a1e),0,4.15,0,g)};
for(let i=0;i<8;i++){palm((i%2?1:-1)*(4.3+h(i)*.6),3-i*7.5,.85+h(i+4)*.3)}
// the creature: woman on top, donkey below
const dk=new THREE.Group();S.add(dk);const lady=man({shirt:blk,pants:blk,hair:blk,skin:0xc98f66,bun:1});dk.add(lady.g);lady.L.forEach(l=>l.visible=false);
const fur=M(0x7a6a5c),dark_=M(0x3d332b);box(1.1,1,2.2,fur,0,1.15,-.6,dk);box(1.14,.8,.7,M(blk),0,1.6,.25,dk);
const legs=[[-.38,.3],[.38,.3],[-.38,-1.45],[.38,-1.45]].map(([a,b])=>{const p=new THREE.Group();p.position.set(a,.8,b);dk.add(p);box(.26,.7,.3,fur,0,-.35,0,p);box(.3,.18,.36,dark_,0,-.74,.02,p);return p});
const tail=new THREE.Group();tail.position.set(0,1.55,-1.7);dk.add(tail);box(.12,.9,.12,fur,0,-.4,-.05,tail);box(.22,.35,.22,dark_,0,-.95,-.05,tail);
for(const s of[-1,1]){const e=box(.18,.62,.12,fur,s*.3,1.22,-.05,lady.hd);e.rotation.z=-s*.3;box(.08,.4,.02,M(0xc99a90),s*.3,1.2,.02,lady.hd).rotation.z=-s*.3}
const eyes=[-1,1].map(s=>glow(0xff3020,.35,s*.17,.46,.4,lady.hd,0));
const kid=man({shirt:0xf4f4f4,pants:0xe8e8e8,hair:0x151515}),kid2=man({shirt:0x2f9fd0,hair:0x151515}),mom=man({shirt:0x8d3b5a,pants:0x6a2c44,hair:blk,bun:1});
const PEOPLE=[lady,kid,kid2,mom];
const sunB=glow(0xfff0b0,60,-16,52,-120,S,.95),sunC=glow(0xffffff,16,-16,52,-119,S,.95);
const RESET=t=>{dk.visible=false;eyes.forEach(e=>e.material.opacity=0);sunB.visible=sunC.visible=false;dk.rotation.set(0,0,0);dk.scale.set(1,1,1);home.visible=true};
const hot=(I=1)=>{day();hemi.color.setHex(0xffe2b8);hemi.intensity=1.7*I;moon.color.setHex(0xffdfa0);moon.intensity=2.1*I;S.background.setHex(0xf0bd70);S.fog.color.setHex(0xf0bd70);S.fog.density=.012;sunB.visible=sunC.visible=true;houses.forEach(q=>lit(q,false))};
const at=(m,x,y,z,r=0,s=1)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r;m.g.scale.setScalar(s)};
const beast=(x,z,r,t,walk=0,red=0)=>{dk.visible=true;dk.position.set(x,walk?Math.abs(Math.sin(t*7))*.09:0,z);dk.rotation.y=r;lady.g.visible=true;lady.g.position.set(0,.78,.35);lady.face('wide');legs.forEach((l,i)=>l.rotation.x=walk?Math.sin(t*7+(i==1||i==2?Math.PI:0))*.55:0);tail.rotation.z=Math.sin(t*3)*.3;eyes.forEach(e=>e.material.opacity=red)};
const run=(m,x,z,r,t,f=14)=>{at(m,x,Math.abs(Math.sin(t*f))*.1,z,r,.62);m.walk(t*f,1);m.face('fear')};
const RX=800,Z=-150,home=room(RX,0xd8b98a,0x8a6038);box(1.5,3,.04,B(0xffdf9a),-2.7,1.5,-3.86,home);glow(0xffdf9a,5,-2.7,1.6,-3.5,home,.7);
const lamp=(I=16)=>{key.position.set(RX+.5,3.3,-147);key.color.setHex(0xffd9a0);key.intensity=I;key.distance=18;key2.position.set(RX-2,2.2,-148);key2.color.setHex(0xffe0b0);key2.intensity=8};
const PARTS=[[
[0,0,(p,t)=>{hot();at(kid,0,0,lp(1,-1,p),Math.PI*0,.62);kid.walk(t*8,.6);kid.face(p>.6?'fear':'ok');C([1.2,1.7,6],[.6,1.5,4.2],sm(p),[0,1.3,0])}],
[1,1,(p,t)=>{hot(.85);at(kid,.5,0,1.8,Math.PI,.62);kid.face('fear');beast(0,lp(-12,-5,sm(p)),0,t,1,sm(p*2-.6));C([.9,2.1,6.6],[.5,2.2,4.8],sm(p),[0,2.2,-4])}],
[2,2,(p,t)=>{hot();beast(0,0,lp(.5,1.55,sm(p*1.4)),t,0,.8);C([.4,3,4.2],[1.2,2.2,6],sm(p),[0,1.9,0])}],
[3,3,(p,t)=>{hot();beast(0,lp(-22,-10,p),0,t,1,.6);C([3.4,2.4,-2],[2.6,2.2,-3],p,[0,2,lp(-20,-11,p)])}],
[4,4,(p,t)=>{hot(.8);const z=lp(2,-4,p);run(kid,.8,z,Math.PI,t);run(kid2,-.9,z-.9,Math.PI,t+.2);beast(0,z+lp(6,4.4,p),Math.PI,t*1.5,1,1);shake=.02;C([2.2,2.6,z-6],[1.8,2.4,z-5.4],p,[0,1.8,z+2])}],
[5,5,(p,t)=>{lamp();const q=sm(p*1.5);run(kid,RX-2.6+q*3.4,Z-3.2+q*3,.9,t);run(kid2,RX-2.8+q*2,Z-3.4+q*2.6,.7,t+.3);if(p>.65){kid.walk(0,0);kid2.walk(0,0);kid.g.position.y=kid2.g.position.y=0;kid.g.rotation.y=kid2.g.rotation.y=0}at(mom,RX-1,0,Z-.8,0);mom.face('flat');mom.g.visible=p>.55;C([RX+.6,2.6,Z+4.6],[RX,2.3,Z+3.4],p,[RX-.4,1.4,Z-.6])}],
[6,6,(p,t)=>{hot();beast(0,0,.5,t,0,0);lady.face(p>.55?'shut':'ok');const q=sm((p-.55)*2.4);dk.scale.set(1-q*.999,1+q*.5,1-q*.999);if(q>.98)dk.visible=false;shake=p>.55&&p<.7?.03:0;C([.6,2.4,6.4],[.3,2.3,5.6],sm(p),[0,1.9,0])}],
[7,7,(p,t)=>{hot(1.2);at(mom,.7,0,1.5,-.25);mom.face('flat');mom.A[0].rotation.x=-2.5;at(kid,-.5,0,1.8,.15,.62);kid.face('ok');C([0,1.6,7],[0,1.5,5.8],sm(p),[0,2,0])}],
[8,8,(p,t)=>{hot(1.35);sunB.scale.setScalar(70+Math.sin(t*6)*8);at(kid,0,0,0,0,.62);kid.face('shut');kid.g.rotation.z=Math.sin(t*3)*.12;kid.A[1].rotation.x=-2.6;S.fog.color.setHex(0xf2a850);S.background.setHex(0xf2a850);C([.3,1,3.6],[.2,.8,3],p,[-.2,2,0])}],
[9,9,(p,t)=>{lamp(18);at(mom,RX+.9,0,Z-.6,-.6);mom.face('ok');mom.A[1].rotation.x=-1.9+Math.sin(t*4)*.2;at(kid,RX-.6,0,Z-.3,.5,.62);kid.face('fear');at(kid2,RX-1.3,0,Z-.6,.6,.62);kid2.face('fear');C([RX+.2,2.5,Z+4.4],[RX,2.3,Z+3.6],sm(p),[RX,1.4,Z-.5])}],
[10,10,(p,t)=>{hot();beast(1.4,-3.6,-.35,t,0,.5);dk.position.x=lp(3.4,1.3,sm(p*1.4));at(kid,-.6,0,1.2,.2,.62);kid.face(p>.5?'fear':'ok');C([-.2,2,6.8],[-.1,1.9,5.6],sm(p),[.2,1.7,-.8])}]]];
