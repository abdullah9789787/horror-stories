// من التراث: أم السعف والليف
grass.material.color.setHex(0x8a7048);road.material.color.setHex(0x6e5838);
houses.forEach(o=>o.g.children.forEach(m=>{if((m.geometry&&m.geometry.type=='ExtrudeGeometry')||m.position.y>3.9)m.visible=false}));
houses.forEach(o=>{box(5.6,.35,4.6,M(0x8a6c4c),0,3.35,0,o.g)});
const leaf=M(0x2f6b33),trunk=M(0x5a4028),fib=M(0x9a7440);
const fronds=[];const palm=(x,z,s=1)=>{const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);S.add(g);for(let k=0;k<11;k++)cyl(.24-k*.008,.3-k*.008,.52,trunk,0,.26+k*.5,0,g,8);for(let i=0;i<10;i++){const l=new THREE.Group();l.position.y=5.6;l.rotation.y=i*.628;g.add(l);const a=box(.5,.07,1.5,leaf,0,.1,.75,l);a.rotation.x=-.15;const b=box(.4,.07,1.5,leaf,0,-.35,2.05,l);b.rotation.x=.62;fronds.push({l,i})}return g};
const big=palm(0,-6,1.15);for(let i=0;i<7;i++){palm((i%2?1:-1)*(4.4+h(i)*.6),-1-i*8,.7+h(i+4)*.25)}
// the creature
const um=man({shirt:0x3e6b2f,pants:0x2f5424,hair:0x9a7440,skin:0x8a7a55});
for(let i=0;i<26;i++){const q=box(.07,.7+h(i)*.7,.05,fib,(h(i+1)-.5)*.95,.45-h(i+2)*.25,i<18?-.36:.36+0*i,um.hd);q.rotation.z=(h(i+3)-.5)*.5;if(i>=18){q.position.x=(i%2?1:-1)*(.44+h(i)*.1);q.position.z=.2}}
for(let i=0;i<16;i++){const a=i/16*6.28,q=box(.16,1.15,.05,i%2?leaf:M(0x4a8a3a),Math.cos(a)*.58,.55,Math.sin(a)*.34,um.g);q.rotation.z=Math.cos(a)*.35;q.rotation.x=-Math.sin(a)*.35}
const eyes=[-1,1].map(s=>glow(0xd8ff6a,.5,s*.17,.46,.42,um.hd,1));
const kid=man({shirt:0xf4f4f4,pants:0xe8e8e8,hair:0x151515}),kid2=man({shirt:0x2f9fd0,hair:0x151515});
const PEOPLE=[um,kid,kid2];
const lan=lantern(kid.A[1],0,-1.35,.1);
const RESET=t=>{um.g.scale.set(1,1,1);lan.visible=false;eyes.forEach(e=>e.material.opacity=1);const w=1+(window.__w||0);fronds.forEach(({l,i})=>l.rotation.z=Math.sin(t*2*w+i)*.05*w);window.__w=0};
const wind=(k,t)=>fronds.forEach(({l,i})=>l.rotation.z=Math.sin(t*(2+k*5)+i*1.7)*(.05+k*.2));
const at=(m,x,y,z,r=0,s=1)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r;m.g.scale.setScalar(s)};
const night=(I=1)=>{hemi.intensity=2*I;moon.intensity=2.8*I;S.fog.density=.016;key.position.set(2,3.2,-1.5);key.color.setHex(0xffb060);key.intensity=16;key.distance=14;key2.position.set(-3,8,1);key2.color.setHex(0xa8c0ff);key2.intensity=40*I;key2.distance=30;houses.forEach((q,i)=>lit(q,i%3==0,.7))};
const top_=(y,vis=1,t=0)=>{at(um,0,y,-5.3,0,1.15);um.g.visible=vis};
const PARTS=[[
[0,0,(p,t)=>{night();wind(.6,t);at(kid,.7,0,1,Math.PI,.62);kid.face('fear');lan.visible=true;eyes.forEach(e=>e.material.opacity=sm((p-.5)*3));top_(5.3,p>.45);C([1.2,1.6,7],[.6,1.8,5],sm(p),[0,lp(2.5,5.6,sm(p*1.4)),-6])}],
[1,1,(p,t)=>{night();wind(.4,t);top_(lp(4.6,5.7,sm(p*2)));um.face('wide');um.A[0].rotation.z=-1.1*sm(p*2);um.A[1].rotation.z=1.1*sm(p*2);C([0,5,6],[0,6.4,1],sm(p),[0,6.4,-5.3])}],
[2,2,(p,t)=>{night();top_(5.6);um.face('flat');um.L.forEach((l,i)=>l.rotation.x=Math.sin(t*2+i*3)*.4);C([5,6,2],[3,6.4,.6],p,[0,6.2,-5.6])}],
[3,3,(p,t)=>{night(1.25);top_(5.6);um.face(p>.55?'wide':'flat');um.hd.rotation.y=Math.sin(t*3)*.25;C([2.4,6.8,1.4],[.6,6.6,.2],sm(p),[0,6.3,-5.3])}],
[4,4,(p,t)=>{night();wind(1,t);top_(5.6);um.face('wide');um.A.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.6+Math.sin(t*9+i)*.6));um.g.rotation.z=Math.sin(t*6)*.14;shake=.02;C([-2,4,4],[2,4.6,3.4],p,[0,5.8,-5.6])}],
[5,5,(p,t)=>{night();wind(.5,t);top_(5.6);um.hd.rotation.x=.5;const q=sm(p);at(kid,lp(-3,-.4,q),0,-1.5,1.4,.62);at(kid2,lp(-3.9,-1.3,q),0,-1.7,1.4,.62);for(const m of[kid,kid2]){m.walk(t*7,.5*(1-q));m.face('fear')}kid.hd.rotation.x=-.4*q;C([0,1.6,7],[0,1.4,5.6],p,[-.3,3.2,-4])}],
[6,6,(p,t)=>{night(.8);wind(.3,t);top_(5.6);const q=sm(p);at(kid,lp(.3,6.4,q),Math.abs(Math.sin(t*14))*.1,lp(0,1.5,q),Math.PI/2,.62);at(kid2,lp(-.8,5.4,q),Math.abs(Math.sin(t*14+1))*.1,lp(.3,1.8,q),Math.PI/2,.62);for(const m of[kid,kid2]){m.walk(t*14,1);m.face('fear')}C([-1,3,9],[1,2.6,8],p,[1,2,-2])}],
[7,7,(p,t)=>{night(1.5);wind(.8,t);const q=sm((p-.45)*2.2);top_(5.6,q<.98);um.g.scale.set(1.15*(1-q)+.001,1.15*(1+q*.6),1.15*(1-q)+.001);um.face('shut');shake=p>.45&&p<.65?.03:0;C([1.5,6,2],[.6,6,1],sm(p),[0,6.2,-5.6])}],
[8,8,(p,t)=>{night(1.3);wind(1,t);C([3,3,5],[-2,4.5,4],sm(p),[0,5.8,-6])}],
[9,9,(p,t)=>{night();wind(.4,t);const q=sm(p*1.6);at(kid,.2,0,lp(4,-2.6,q),Math.PI,.62);kid.walk(t*7,.5*(1-q));lan.visible=true;kid.face('fear');top_(5.6,p>.55);um.hd.rotation.x=.55;um.face('wide');C([.6,1.7,7.4],[.3,1.5,5.4],sm(p),[0,lp(2.4,4.6,sm((p-.4)*2)),-4.5])}]]];
