// من التراث: الطنطل
grass.material.color.setHex(0x9a7a4c);road.material.color.setHex(0x8a6a42);
houses.forEach(o=>o.g.visible=false);
const sand=M(0x8a6c44);for(let i=0;i<60;i++){const z=-h(i)*55+4,sx=(i%2?1:-1)*(3.5+h(i+9)*14);const d=box(2+h(i+2)*5,.25+h(i+3)*.9,2+h(i+4)*4,sand,sx,0,z,S);d.rotation.y=h(i+5)*3}
const bush=M(0x4a5a34);for(let i=0;i<50;i++){const bx=(i%2?1:-1)*(1.6+h(i+20)*8),bz=-h(i+33)*40+5;for(let k=0;k<3;k++)box(.07,.3+h(i+k)*.35,.07,bush,bx+(k-1)*.13,.2,bz,S).rotation.z=(k-1)*.35}
const tn=man({shirt:0x232532,pants:0x181a24,hair:0x0e0e12,skin:0x55556a});
const eyes=[-1,1].map(s=>glow(0xffd25a,.55,s*.17,.46,.42,tn.hd,1));
const me=man({shirt:0xf4f4f4,pants:0xe8e8e8,hair:0x151515});
const palm=new THREE.Group();S.add(palm);{const tr=M(0x6a4a2c),lf=M(0x3f6a35);for(let i=0;i<14;i++)box(.5-i*.012,.5,.5-i*.012,tr,Math.sin(i*.25)*.12,i*.48+.24,0,palm);for(let k=0;k<9;k++){const a=k*.698;for(let j=0;j<4;j++){const r=.5+j*.62,b=box(.75,.1,.42,lf,Math.cos(a)*r,6.9+.25*j-.2*j*j,Math.sin(a)*r,palm);b.rotation.y=-a;b.rotation.z=.2-j*.25}}}
const PEOPLE=[tn,me];
const lan=lantern(me.A[1],0,-1.35,.1);
const RESET=t=>{palm.visible=false;me.hd.rotation.y=0;tn.g.scale.set(1,1,1);tn.g.visible=true;lan.visible=true;eyes.forEach(e=>e.material.opacity=1)};
const at=(m,x,y,z,r=0,s=1)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r;m.g.scale.setScalar(s)};
const giant=(tall,z=-9,x=0,w=1)=>{at(tn,x,0,z,0,1);tn.g.scale.set(w,tall,w);tn.hd.scale.y=1/Math.sqrt(tall)};
const night=(I=1)=>{hemi.intensity=1.9*I;moon.intensity=2.6*I;S.fog.density=.018;key.position.set(1.5,2.6,1);key.color.setHex(0xffb060);key.intensity=16;key.distance=13;key2.position.set(-3,9,-2);key2.color.setHex(0xa8c0ff);key2.intensity=55*I;key2.distance=34};
const walkMe=(t,z,k=1)=>{at(me,.6,0,z,Math.PI,.75);me.walk(t*7,.5*k)};
const PARTS=[[
[0,0,(p,t)=>{night();walkMe(t,lp(3,1,p),1-sm((p-.6)*3));const g=sm((p-.35)*2);giant(.4+g*2.4);tn.g.visible=p>.3;eyes.forEach(e=>e.material.opacity=sm((p-.35)*4));me.face(g>.4?'fear':'ok');C([2.2,2,8],[1.4,1.8,6.4],sm(p),[0,lp(1.6,4,g),-7])}],
[1,1,(p,t)=>{night();giant(2.9);tn.face('wide');C([0,2,2],[0,4.5,-1],sm(p),[0,6.5,-9])}],
[2,2,(p,t)=>{night();giant(2,lp(-14,-8,p));tn.walk(t*5,.5);walkMe(t,1.4,0);me.face('fear');C([4,2.4,5],[3,2.2,4],p,[0,2.8,-6])}],
[3,3,(p,t)=>{night(1.25);const s=p<.3?lp(2,.6,sm(p*4)):lp(.6,6.5,sm((p-.3)*2.6));giant(s,-9,0,1.25);tn.face('flat');walkMe(t,1.6,0);me.g.position.x=2.3;C([.5,1.4,8],[0,1.2,11],sm(p),[0,lp(2,7,sm((p-.3)*2.6)),-9])}],
[4,4,(p,t)=>{night();const side=Math.floor(p*4)%2?1:-1;giant(1.3,-3.5,side*1.7);tn.face('wide');tn.A.forEach((a,i)=>a.rotation.x=-2+Math.sin(t*12+i)*.6);walkMe(t,1,0);me.face('fear');me.hd.rotation.y=-side*.7;C([0,2.6,6.5],[0,2.3,5.6],p,[0,1.8,-2])}],
[5,5,(p,t)=>{night(1+sm((p-.5)*2)*.5);walkMe(t,1,0);me.g.rotation.y=Math.PI*(1-sm(p*1.5)*0);me.face('ok');const q=sm((p-.55)*2.6);giant(2.6*(1-q)+.05,-7,0,1-q*.9);tn.face('fear');tn.g.visible=q<.97;shake=p>.55&&p<.75?.03:0;C([-2.6,2,5],[-1.6,1.9,4.4],sm(p),[0,3.2,-6])}],
[6,6,(p,t)=>{night(1.15);tn.g.visible=false;palm.visible=true;palm.position.set(0,0,-16);walkMe(t,lp(3,1,p),1);me.face('ok');C([2.2,2,8],[1.6,1.9,6],p,[0,2.6,-10])}],
[7,7,(p,t)=>{night(1.15);tn.g.visible=false;palm.visible=true;palm.position.set(0,0,-9);walkMe(t,lp(1,-1.5,p),1);me.face('ok');C([-2.4,1.8,4],[-1.8,1.8,2.5],p,[.2,2.4,-8])}],
[8,8,(p,t)=>{night(1.15);const q=p>.42;palm.visible=true;palm.position.set(0,q?Math.abs(Math.sin(t*9))*.35:0,lp(-8,-4.5,sm((p-.42)*2)));giant(3,palm.position.z-.3);tn.g.visible=q;tn.face('wide');walkMe(t,0,q?0:.6);me.face(q?'fear':'ok');shake=q?.04:0;C([1.6,1.7,6],[1,1.5,7],sm(p),[0,lp(2.4,4.6,sm((p-.42)*3)),-6])}],
[9,9,(p,t)=>{night();at(me,.3,0,lp(0,3,p),0,.75);me.walk(t*15,1);me.face('fear');me.hd.rotation.y=Math.sin(t*4)*.9;giant(2.7,lp(-7,-1.2,p));tn.walk(t*9,.7);tn.face('wide');shake=.025;C([.6,1.7,6.6],[.5,1.5,8.4],p,[0,2.6,0])}],
[10,10,(p,t)=>{night(1.1);at(me,0,0,0,0,.75);me.face(p<.55?'shut':'ok');giant(2.7*(1-sm((p-.6)*2.6))+.05,-3.5,-.9,1);tn.g.visible=p<.97;C([.4,1.7,4.4],[.2,1.6,3.3],sm(p),[-.1,1.5,0])}],
[11,11,(p,t)=>{night(1.25);tn.g.visible=false;at(me,0,0,0,lp(0,1.2,sm(p)),.75);me.face('flat');C([1,2,5],[3,4.5,9],sm(p),[0,1.2,-1])}],
[12,12,(p,t)=>{night(1.35);tn.g.visible=false;walkMe(t,lp(1,-.5,p),1);me.face('flat');C([3.5,5,5],[2.5,4,4],p,[0,.8,-1])}],
[13,13,(p,t)=>{night(1.1);tn.g.visible=false;walkMe(t,lp(-.5,-5,p),1);me.g.rotation.y=Math.PI;C([.6,2,4.5],[.6,2.6,5.5],p,[.4,1.5,-6])}],
[14,14,(p,t)=>{night();const z=lp(1,-1,sm(p*1.5));walkMe(t,z,1-sm(p*1.5));const g=sm((p-.45)*2.4);giant(.3+g*2.5,-10);tn.g.visible=p>.45;me.face(g>.3?'fear':'ok');C([.8,2,7.5],[.5,1.9,5.8],sm(p),[0,lp(2,4,g),-8])}]]];
