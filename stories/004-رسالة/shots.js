const me=salem,RX=800;
const old=man({shirt:0x2f6fd0,badge:1,hair:0xeeeef2,pants:0x39405a}),friend=man({shirt:0x3f9a5a,hair:0x151515});
box(.8,.3,.12,M(0xeeeef2),0,.08,.36,old.hd);box(.5,.3,.1,M(0xeeeef2),0,-.14,.33,old.hd);box(.3,.05,.02,M(0x8a3a2a),.2,.2,.362,me.hd);box(.3,.05,.02,M(0x8a3a2a),.2,.2,.43,old.hd);
const PEOPLE=[old,friend];
// my room with a door and a clock
const home=room(RX,0xb8a48c,0x6b4a32);
const doorway=box(1.5,3,.04,B(0xfff1cf),-2.7,1.5,-3.86,home);const dg=glow(0xfff1cf,5,-2.7,1.6,-3.5,home,0);
const door=new THREE.Group();door.position.set(-3.45,0,-3.78);home.add(door);box(1.5,3,.1,M(0x6a3d1c),.75,1.5,0,door);box(1.1,1.1,.04,M(0x7d4a22),.75,2.1,.07,door);box(1.1,1,.04,M(0x7d4a22),.75,.75,.07,door);box(.14,.14,.14,M(0xffd451,{metalness:.6}),1.3,1.45,.12,door);
for(const x of[-3.55,-1.85])box(.16,3.2,.2,M(0x3d2718),x,1.6,-3.8,home);box(1.86,.16,.2,M(0x3d2718),-2.7,3.15,-3.8,home);
const clock=new THREE.Group();clock.position.set(2.6,3,-3.82);home.add(clock);const face=new THREE.Mesh(new THREE.CircleGeometry(.66,32),B(0xf4ead0));clock.add(face);const rim=new THREE.Mesh(new THREE.TorusGeometry(.68,.07,8,32),M(0x3d2718));clock.add(rim);for(let i=0;i<12;i++)box(.04,.1,.02,B(0x20140c),Math.sin(i*.5236)*.54,Math.cos(i*.5236)*.54,.02,clock).rotation.z=-i*.5236;
const hand=(l,w)=>{const g=new THREE.Group();g.position.z=.05;clock.add(g);box(w,l,.03,B(0x20140c),0,l/2,0,g);return g};const hh_=hand(.32,.08),mm_=hand(.5,.05);
const five=m=>{const v=4+m/60;hh_.rotation.z=-v*.5236;mm_.rotation.z=-m*.10472};
box(1.6,.12,1,M(0x6b4327),1.2,1,-1.6,home);for(const a of[-1,1])for(const b of[-1,1])box(.1,1,.1,M(0x6b4327),1.2+a*.7,.5,-1.6+b*.4,home);const cd=candle(home,1.75,1.06,-1.8);
const mkPaper=ink=>new THREE.Mesh(new THREE.PlaneGeometry(.66,.84),new THREE.MeshBasicMaterial({side:2,map:tex(256,330,x=>{x.fillStyle='#f3e7c4';x.fillRect(0,0,256,330);if(!ink)return;x.strokeStyle='#3a2a1a';x.lineWidth=7;for(let i=0;i<8;i++){x.beginPath();x.moveTo(28+h(i)*20,45+i*33);x.quadraticCurveTo(128,30+i*33,228-h(i+4)*50,48+i*33);x.stroke()}x.fillStyle='#b01c1c';x.beginPath();x.arc(58,296,20,0,7);x.fill()})}));
const note=mkPaper(1),blank=mkPaper(0);S.add(note,blank);
const at=(m,x,y,z,r=0)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r};
const lean=(m,a)=>{m.g.rotation.order='YXZ';m.g.rotation.x=a};
const RESET=t=>{door.rotation.y=0;dg.material.opacity=0;note.visible=blank.visible=false;five(59);old.g.rotation.order=me.g.rotation.order='XYZ'};
const lamp=(I=16,c=0xffd9a0)=>{key.position.set(RX+.5,3.3,-147);key.color.setHex(c);key.intensity=I;key.distance=18;key2.position.set(RX-2,2.2,-148);key2.color.setHex(0xa8bcff);key2.intensity=6};
const open_=q=>{door.rotation.y=-1.9*sm(q);dg.material.opacity=.75*sm(q)};
const hold=(p_,x,y,z)=>{p_.visible=true;p_.position.set(x,y,z);p_.rotation.set(-.15,0,0)};
const holding=()=>{me.A[0].rotation.x=me.A[1].rotation.x=-1.45};
const street=()=>{day();hemi.intensity=1.8;moon.intensity=2;S.background.setHex(0xf2b27a);S.fog.color.setHex(0xf2b27a);S.fog.density=.008;houses.forEach(q=>lit(q,false))};
const Z=-150;
const PARTS=[[
[0,0,(p,t)=>{lamp(17);at(me,RX,0,Z+.3);me.face('wide');holding();hold(note,RX,1.45,Z+1.25);C([RX+.3,2.3,Z+5],[RX,2.15,Z+3.4],sm(p*1.5),[RX,1.9,Z])}],
[1,1,(p,t)=>{lamp(17);at(me,RX,0,Z+.3);me.face('fear');holding();hold(note,RX,1.4,Z+1.25);C([RX+.2,3.1,Z+3.8],[RX,2.95,Z+3.3],p,[RX,1.7,Z+.8])}],
[2,2,(p,t)=>{lamp(12,0xffc890);hold(note,RX,1.9,Z+1);note.rotation.set(0,Math.sin(t*2)*.05,Math.sin(t*3)*.02);C([RX,1.9,Z+3],[RX,1.9,Z+2.2],sm(p),[RX,1.9,Z+1])}],
[3,3,(p,t)=>{lamp(18);at(me,RX,0,Z+.3);me.face('smile');me.hd.rotation.z=Math.sin(t*12)*.08;me.A[1].rotation.x=-2+Math.sin(t*7)*.2;hold(note,RX+.75,1.1,Z+1);C([RX-.8,2.2,Z+4.2],[RX-.4,2.15,Z+3.6],p,[RX,1.9,Z])}],
[4,5,(p,t)=>{lamp(11,0xc8d4ff);at(me,RX,0,Z+.3);me.face(p>.5?'fear':'wide');holding();hold(note,RX,1.45,Z+1.25);shake=.008*p;C([RX+1.6,2.4,Z+3.8],[RX+.3,2.3,Z+2.6],sm(p),[RX,2,Z+.3])}],
[6,6,(p,t)=>{lamp(13);five(59+p*.6);C([RX+1.4,2.6,Z+.6],[RX+2.3,2.9,Z-1.6],sm(p*1.3),[RX+2.6,3,Z-3.8])}],
[7,7,(p,t)=>{lamp(14);five(59.7);at(me,RX-.3,0,Z-1.2,-.5);me.face('flat');me.A[1].rotation.x=-1.4;C([RX+1.8,2.6,Z+3.2],[RX+1,2.4,Z+2.2],sm(p),[RX-1.5,1.6,Z-2.6])}],
[8,8,(p,t)=>{lamp(12,0xc8d4ff);five(60);const k=Math.sin(t*22)>.3&&p<.75;door.position.x=-3.45+(k?.04:0);dg.material.opacity=k?.25:0;shake=k?.04:0;C([RX-2,2,Z+1.2],[RX-2.6,1.9,Z-.6],sm(p),[RX-2.7,1.7,Z-3.8])}],
[9,9,(p,t)=>{lamp(11,0xc8d4ff);five(60);at(me,RX-.4,0,Z-.2,.0);me.face('fear');C([RX-.4,2.2,Z+3.4],[RX-.4,2.2,Z+2.4],sm(p),[RX-.4,2,Z])}],
[10,10,(p,t)=>{lamp(18,0xc8d4ff);five(60);const q=Math.max(0,p-.2)*2.2;open_(q);at(old,RX-2.6,0,Z-3.55);old.g.visible=p>.3;old.face('flat');C([RX-.9,2.3,Z+2.4],[RX-2,2.1,Z+.2],sm(p),[RX-2.6,1.8,Z-3.7])}]],
[
[0,0,(p,t)=>{lamp(15);five(1);open_(.3+p*1.5);at(old,RX-2.7,0,Z-3.2);old.face('flat');at(me,RX-1,0,Z-1.4,-2.3);me.face('wide');C([RX+.6,2.3,Z+2],[RX-.4,2.2,Z+1],sm(p),[RX-2.2,1.7,Z-2.8])}],
[1,1,(p,t)=>{lamp(18);five(1);open_(1);at(old,RX-2.5,0,Z-2.4,.15);old.face('wide');C([RX-2.3,2.35,Z+.4],[RX-2.35,2.35,Z-.3],sm(p),[RX-2.5,2.2,Z-2.4])}],
[2,4,(p,t)=>{lamp(16);five(2);open_(1);at(old,RX-1.1,0,Z-1,.85);old.face(p>.65?'shut':'flat');old.A[1].rotation.x=p<.65?-1.5+Math.sin(t*5)*.2:0;at(me,RX+.7,0,Z-.2,-.85);me.face(p>.4?'fear':'wide');C([RX+.3,2.3,Z+4.4],[RX-.2,2.2,Z+3.4],p,[RX-.2,1.7,Z-.6])}],
[5,5,(p,t)=>{lamp(14);five(3);open_(1);at(old,RX-.5,0,Z,.1);old.face('shut');lean(old,.12);old.A[1].rotation.x=-2.3;old.A[1].rotation.z=-.4;C([RX-.3,2.2,Z+3.6],[RX-.45,2.2,Z+2.5],sm(p),[RX-.5,2,Z])}],
[6,6,(p,t)=>{street();const q=sm(p*1.4);at(me,0,Math.abs(Math.sin(t*13))*.1*(1-q),lp(9,3.2,q),Math.PI);me.walk(t*13,q<.95?1:0);at(friend,.2,0,1,0);friend.face('flat');friend.A[0].rotation.set(-1.1,0,.7);friend.A[1].rotation.set(-1.1,0,-.7);C([4.4,2.6,6],[3.6,2.4,4.6],p,[0,1.6,2.2])}],
[7,7,(p,t)=>{street();at(me,-.9,0,2,1.35);me.face('flat');at(friend,.9,0,2,-1.35);friend.face('flat');shake=.015*Math.sin(Math.PI*p);C([-.2,2.3,7],[-.1,2.2,5.6],sm(p),[0,1.8,2])}],
[8,8,(p,t)=>{street();const q=sm(p*2.2);at(me,lp(-.9,-.36,q),0,2,1.35);at(friend,lp(.9,.36,q),0,2,-1.35);me.face('shut');friend.face(p>.6?'smile':'wide');me.A.forEach((a,i)=>a.rotation.set(-1.5*q,0,(i?-1:1)*.35*q));if(p>.55)friend.A.forEach((a,i)=>a.rotation.set(-1.4,0,(i?-1:1)*.35));C([1.2,2.5,6.6],[-.8,2.3,6],sm(p),[0,1.8,2])}],
[9,9,(p,t)=>{street();at(old,0,0,3);old.face('smile');old.A[1].rotation.x=-.2;C([.5,2.3,7.4],[0,2.2,5.6],sm(p),[0,1.9,3])}],
[10,10,(p,t)=>{street();if(p<.45){at(old,0,0,3);old.face('smile');const q=sm(p*2.2);old.g.scale.set(1-q,1+q*.4,1-q);old.g.position.y=q*1.5;key.position.set(0,2,4);key.color.setHex(0xfff1cf);key.intensity=30*Math.sin(Math.PI*p*2.2)+2;C([0,2.3,6.4],[0,2.5,6.8],p*2,[0,2,3])}else{at(me,-.55,0,3,.15);at(friend,.75,0,2.8,-.25);me.face('smile');friend.face('smile');holding();hold(blank,-.45,1.45,3.95);C([-.3,2.5,7],[-.2,2.3,6],sm((p-.45)*2),[0,1.7,3])}}]]];
