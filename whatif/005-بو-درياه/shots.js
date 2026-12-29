// من التراث: بو درياه
const X0=-800;const sea_=new THREE.Group();sea_.position.set(X0,0,0);S.add(sea_);
const wg=new THREE.PlaneGeometry(240,240,90,90);wg.rotateX(-Math.PI/2);const water=new THREE.Mesh(wg,M(0x123a5e,{roughness:.35,metalness:.35,flatShading:true}));water.position.y=-.2;sea_.add(water);const base=wg.attributes.position.array.slice();
const waves=t=>{const a=wg.attributes.position.array;for(let i=0;i<a.length;i+=3)a[i+1]=Math.sin(base[i]*.5+t*1.6)*.22+Math.cos(base[i+2]*.7+t*1.2)*.2;wg.attributes.position.needsUpdate=true};
// the dhow (long axis along x)
const boat=new THREE.Group();sea_.add(boat);const wood=M(0x6b4224),woodD=M(0x4a2c17);
box(8,.3,3.2,wood,0,.75,0,boat);box(7.4,1,2.6,woodD,0,.25,0,boat);for(const s of[-1,1]){box(8,.55,.18,wood,0,1.15,s*1.55,boat);box(1.8,.9,.5,woodD,s*4.3,.9,0,boat).rotation.z=s*.5;box(1,.5,2,wood,s*3.9,1.05,0,boat)}
cyl(.11,.15,6.5,woodD,.4,4,-.3,boat,8);const sail=new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new V3(.45,7,-.35),new V3(.45,1.9,-.35),new V3(-3,2.1,-.35)]),new THREE.MeshStandardMaterial({color:0xd9ceb0,side:2,roughness:1}));sail.geometry.computeVertexNormals();boat.add(sail);
box(.7,.6,.7,M(0x9c6b35),1.9,1.2,-.8,boat);box(.55,.45,.55,M(0x8a5a2a),2.5,1.13,-.5,boat);cyl(.3,.38,.6,M(0xa8703c),-2.3,1.2,-.9,boat);
const lan=lantern(boat,1.9,1.5,-.8);
const inBoat=m=>{boat.add(m.g);return m};
const s1=inBoat(man({shirt:0xd8d0bc,pants:0x8a8272,hair:0x151515})),s2=inBoat(man({shirt:0x3b6ea8,pants:0x2a3350,hair:0x151515})),s3=inBoat(man({shirt:0x9a6a3a,pants:0x4a3b2a,hair:0xc9c9c9}));
const jin=man({shirt:0x0f2a26,pants:0x0b1f1c,hair:0x07110f,skin:0x2f5a4c});sea_.add(jin.g);const eyes=[-1,1].map(s=>glow(0x7dffb0,.45,s*.17,.47,.42,jin.hd,1));for(let i=0;i<7;i++)box(.09,.5+h(i)*.5,.06,M(0x1f5a3a),-.36+i*.12,.45,-.4,jin.hd);
const saw=new THREE.Group();box(.06,.9,.22,M(0xc8ccd4,{metalness:.7,roughness:.3}),0,-.4,0,saw);box(.1,.25,.26,woodD,0,.1,0,saw);s1.A[1].add(saw);saw.position.set(0,-.95,.1);
const adze=new THREE.Group();box(.09,.8,.09,woodD,0,-.3,0,adze);box(.12,.14,.45,M(0x8a8f99,{metalness:.7,roughness:.3}),0,-.68,.16,adze);s2.A[1].add(adze);adze.position.set(0,-.95,.1);
const splash=[];for(let i=0;i<40;i++){const m=box(.07,.07,.07,B(0xcfeeff),0,0,0,sea_);m.castShadow=false;splash.push(m)}
const spl=(x,z,q)=>splash.forEach((m,i)=>{m.visible=q>0&&q<1;const a=h(i)*6.28,v=.8+h(i+3)*2;m.position.set(x+Math.cos(a)*v*q*1.6,Math.sin(Math.PI*q)*(1+h(i+7)*2.6),z+Math.sin(a)*v*q*1.6)});
jin.g.traverse(m=>{if(m.material&&m.material.emissive&&!m.material.map)m.material.emissive.setHex(0x0f4034)});
const PEOPLE=[s1,s2,s3,jin];
const RESET=t=>{sea_.visible=true;waves(t);spl(0,0,0);boat.position.set(0,Math.sin(t*1.3)*.07,0);boat.rotation.set(Math.sin(t*1.1)*.025,0,Math.sin(t*.9)*.018);saw.visible=adze.visible=false;jin.g.scale.set(1,1,1);eyes.forEach(e=>e.material.opacity=1)};
const at=(m,x,y,z,r=0,s=1)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r;m.g.scale.setScalar(s)};
const night=(I=1)=>{hemi.color.setHex(0x5a78c8);hemi.intensity=2.4*I;moon.intensity=3.2*I;key2.position.set(X0+3,4,10);key2.color.setHex(0xa8c0ff);key2.intensity=55*I;key2.distance=30;S.fog.density=.014;key.position.set(X0+1.9,2.4,.2);key.color.setHex(0xffa552);key.intensity=14;key.distance=12};
const Cs=(a,b,p,l)=>C([X0+a[0],a[1],a[2]],[X0+b[0],b[1],b[2]],p,[X0+l[0],l[1],l[2]]);
const sleep=()=>{for(const[m,x,z,r]of[[s1,-1.3,.5,.4],[s2,.9,.7,-.5],[s3,-2.6,.2,.9]]){at(m,x,.55,z,r);m.face('shut');m.L.forEach(l=>l.rotation.x=-1.5);m.A.forEach(a=>a.rotation.x=-.5);m.hd.rotation.z=.25}};
const stand=(f)=>{for(const[m,x,z]of[[s1,-.6,.5],[s2,.9,.6],[s3,-2.2,.3]]){at(m,x,.9,z,1.45);m.face(f)}};
const PARTS=[[
[0,0,(p,t)=>{night();stand('fear');s1.g.rotation.y=.6;s2.g.rotation.y=-.3;Cs([8,3,13],[5,2.8,9.5],sm(p),[0,2,0])}],
[1,1,(p,t)=>{night(.8);at(jin,0,lp(-3,-.4,sm(p*1.6)),5.5,0);jin.face('wide');spl(0,5.5,cl(p*1.1));Cs([.4,1.6,11],[.2,1.9,8.8],sm(p),[0,1.6,4])}],
[2,2,(p,t)=>{night();at(jin,0,-.2+Math.sin(t*2)*.1,5.5,0);jin.face('flat');jin.A[0].rotation.z=-.5;jin.A[1].rotation.z=.5;Cs([2.2,2.6,9.6],[-1.2,2.3,8.6],p,[0,1.5,5])}],
[3,3,(p,t)=>{night();sleep();const q=sm(p);at(jin,lp(6,2.8,q),-.75,lp(9,3,q),Math.PI+.4);jin.A.forEach((a,i)=>a.rotation.x=-1.6+Math.sin(t*6+i*3)*1.2);Cs([8,5,10],[6.4,4.2,8.2],p,[1,1,1])}],
[4,4,(p,t)=>{night();sleep();const q=sm(p);at(jin,2.4,lp(-1.2,.9,q),lp(2.3,1.3,q),Math.PI);jin.face('smile');jin.A.forEach(a=>a.rotation.x=-2.3+q*.9);Cs([4.6,3.4,5.6],[3.8,2.9,4.6],p,[1.6,1.6,.8])}],
[5,5,(p,t)=>{night(.9);sleep();s1.face(p>.5?'fear':'shut');at(jin,lp(1.6,-.5,sm(p)),.9,.9,-1.9);jin.face('smile');jin.g.rotation.x=0;jin.walk(t*6,.4);jin.A[0].rotation.x=-1.7;jin.A[1].rotation.x=-1.7;Cs([.6,3.4,6.4],[-.6,3,5],sm(p),[-.3,1.8,.5])}],
[6,6,(p,t)=>{night();stand('ok');s1.g.rotation.y=.2;s2.g.rotation.y=-.2;s3.g.rotation.y=.4;s1.face('wide');saw.visible=adze.visible=p>.4;s1.A[1].rotation.x=s2.A[1].rotation.x=-sm((p-.4)*2)*1.4;Cs([0,2.8,6.6],[0,2.7,5.2],sm(p),[-.2,2.2,0])}],
[7,7,(p,t)=>{night(1.15);stand('wide');saw.visible=adze.visible=true;for(const m of[s1,s2,s3]){m.g.rotation.y=.15;m.g.position.y=.9+Math.abs(Math.sin(t*12+m.g.position.x))*.14;m.A.forEach((a,i)=>a.rotation.set(-2.7+Math.sin(t*14+i)*.4,0,(i?1:-1)*.2))}shake=.03;Cs([.4,2.4,6.6],[.2,2.6,5.8],p,[-.3,2.6,0])}],
[8,8,(p,t)=>{night();stand('wide');saw.visible=adze.visible=true;const q=sm(p*1.5);at(jin,lp(2.6,5.6,q),lp(.9,-3.4,Math.max(0,q*2-1))+Math.sin(Math.PI*q)*2.6,lp(1.4,3.6,q),.9);jin.face('fear');jin.A.forEach(a=>a.rotation.x=-2.6);jin.g.rotation.x=q*2.2;spl(5.6,3.6,cl((p-.55)*2.4));Cs([1,4,11],[2,3.6,10],p,[3,1.6,1.5])}],
[9,9,(p,t)=>{night();sleep();s1.face('ok');s2.face('ok');s1.hd.rotation.z=s2.hd.rotation.z=0;Cs([-9,4,11],[-12,5,15],sm(p),[0,2,0])}],
[10,10,(p,t)=>{night(.85);const q=sm((p-.45)*1.7);stand('fear');s1.g.rotation.y=s2.g.rotation.y=s3.g.rotation.y=0;at(jin,.2,lp(-3.5,-.45,q),4.6,0);jin.face('smile');jin.g.visible=p>.45;spl(.2,4.6,cl((p-.45)*2.2));Cs([.3,3.2,10.5],[.2,2.4,8.8],sm(p),[0,1.6,2])}]]];
