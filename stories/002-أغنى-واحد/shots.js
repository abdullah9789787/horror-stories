const me=salem,GX=500,HX=600;
const rich1=man({shirt:0x2b2438,pants:0x1d1a28,hair:0xd9d9de,hat:1}),mum=man({shirt:0x7a3f63,pants:0x5a2c48,hair:0x2a2030}),dad=man({shirt:0xeeeae0,pants:0xe4dfd2,hair:0x1c1614}),kid=man({shirt:0xf0a030,pants:0x365a8c,hair:0x2b1a10});
for(const m of[mum]){box(.98,.34,.86,M(0x2a2030),0,.86,-.02,m.hd);for(const s of[-1,1])box(.14,1.1,.8,M(0x2a2030),s*.46,.3,-.04,m.hd)}
box(.2,.34,.06,M(0xc0392b),0,1.55,.27,rich1.g);box(.44,.08,.08,M(0xd9d9de),0,.31,.37,rich1.hd);
const PEOPLE=[rich1,mum,dad,kid];
const gold=M(0xf2b92c,{metalness:.55,roughness:.35,emissive:0x5a3a00,emissiveIntensity:.6});
// palace hall
const hall=room(GX,0xb59a68,0x6b2430);const ch=new THREE.Group();ch.position.set(0,3.9,-1);hall.add(ch);for(let i=0;i<8;i++){const a=i*.785;box(.12,.3,.12,B(0xfff0b8),Math.cos(a)*.9,0,Math.sin(a)*.9,ch);glow(0xffd98a,.9,Math.cos(a)*.9,.05,Math.sin(a)*.9,ch,.5)}
const piles=new THREE.Group();hall.add(piles);[[-1.7,-1.9],[1.75,-2.1],[-1.9,.5],[1.95,.6],[-2.9,-2.9],[2.9,-3]].forEach(([X,Z],n)=>{for(let i=0;i<40;i++){const r=(1-i/40)*1.05,a=i*2.4;const q=box(.36,.16,.2,gold,X+Math.cos(a)*r,.09+i*.055,Z+Math.sin(a)*r,piles);q.rotation.y=i*1.3+n}});
const long=new THREE.Group();hall.add(long);box(1.7,.14,5,M(0x4a2516),0,1,-.6,long);for(const a of[-1,1])for(const b of[-1,1])box(.14,1,.14,M(0x4a2516),a*.7,.5,-.6+b*2.3,long);for(let i=0;i<10;i++)cyl(.27,.2,.06,M(0xf3efe6),(i%2?1:-1)*.5,1.1,-2.7+Math.floor(i/2)*1.05,long,18);
const stool=(p,x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);p.add(g);box(.7,.1,.7,M(0x7a2a22),0,.6,0,g);box(.7,1,.1,M(0x7a2a22),0,1.1,-.32,g);for(const a of[-1,1])for(const b of[-1,1])box(.08,.6,.08,M(0x4a2516),a*.28,.3,b*.28,g);return g};stool(long,0,-3.55);
// our small home
const home=room(HX,0xc08d55,0x7a4a2a);box(2.6,.12,1.7,M(0x8a5a34),0,.9,-1.2,home);for(const a of[-1,1])for(const b of[-1,1])box(.12,.9,.12,M(0x8a5a34),a*1.15,.45,-1.2+b*.7,home);const pot=cyl(.42,.34,.3,M(0x9a4a2c),0,1.12,-1.2,home,18);for(let i=0;i<4;i++)cyl(.22,.17,.06,M(0xf3efe6),[-.95,-.5,.5,.95][i],1,[-1.4,-.75,-.75,-1.4][i],home,16);const hl=lantern(home,0,3.2,-1.2);
const steam=[0,1,2,3].map(i=>glow(0xffffff,.5,0,1.5,-1.2,home,.2));
// the million
const bag=new THREE.Group();S.add(bag);box(.95,.62,.34,M(0x5a3520),0,0,0,bag);box(.3,.07,.07,M(0x2b1a10),0,.36,0,bag);for(let i=0;i<4;i++)box(.2,.1,.24,M(0x58a05a),-.33+i*.22,.33,0,bag);
const at=(m,x,y,z,r=0)=>{m.g.visible=true;m.g.position.set(x,y,z);m.g.rotation.y=r};
const RESET=t=>{piles.visible=true;long.visible=true;bag.visible=false;ch.visible=true;kid.g.scale.set(.72,.72,.72);bag.rotation.set(0,0,0);steam.forEach((g,i)=>{const q=(t*.5+i*.25)%1;g.position.y=1.3+q*1.1;g.position.x=Math.sin(t+i)*.12;g.material.opacity=.22*(1-q)})};
const hallL=(I,c=0xffd9a0)=>{key.position.set(GX,3.3,-149.6);key.color.setHex(c);key.intensity=I;key.distance=18};
const homeL=I=>{key.position.set(HX,3,-149.8);key.color.setHex(0xffb869);key.intensity=I;key2.position.set(HX+2,2.4,-147);key2.color.setHex(0xffd0a0);key2.intensity=7};
const richL=()=>{key.position.set(MX,5,6);key.color.setHex(0xffe0a0);key.intensity=60;key.distance=30};
const PARTS=[[
[0,0,(p,t)=>{richL();at(rich1,MX-1.1,0,5.2,.5);rich1.A[1].rotation.x=-1.4;rich1.A[0].rotation.x=-1.4;at(me,MX+1.4,0,5.6,-.55);me.face('wide');bag.visible=true;bag.position.set(MX-.75,1.25,6.35);bag.rotation.y=.5;key2.position.set(MX+.5,3,10);key2.color.setHex(0xffe6c0);key2.intensity=16;C([MX+.3,1.9,13.4],[MX+.15,1.9,11.9],sm(p),[MX+.15,1.6,5])}],
[1,1,(p,t)=>{richL();at(rich1,MX-.4,0,8,.1);rich1.face('flat');rich1.A[1].rotation.x=-2.7;key2.position.set(MX+1,2.6,10.5);key2.color.setHex(0xffe6c0);key2.intensity=9;C([MX+.6,1.8,12.2],[MX,2,10.9],sm(p),[MX-.4,1.8,8])}],
[2,2,(p,t)=>{hallL(34);long.visible=false;at(me,GX,0,-149.6,Math.sin(t*2)*.5);me.face('wide');me.A.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*(1.2+Math.sin(t*5)*.15)));key2.position.set(GX+.6,2.8,-146);key2.color.setHex(0xffe2b0);key2.intensity=16;C([GX+.5,2.6,-143.6],[GX,2.4,-144.6],sm(p),[GX,1.4,-150.4])}],
[3,3,(p,t)=>{hallL(9,0xb8c4ff);long.visible=false;at(me,GX,0,-151.5,Math.PI);C([GX,3.4,-146.2],[GX,3.7,-145.2],p,[GX,1.2,-151])}],
[4,4,(p,t)=>{hallL(20);piles.visible=false;C([GX+1.9,2.7,-146.2],[GX+.8,2.5,-147],sm(p),[GX,1,-151])}],
[5,5,(p,t)=>{piles.visible=false;hallL(18);at(me,GX-1.9,0,-149.4,.75);me.hd.rotation.y=.25;me.face('flat');me.A[1].rotation.x=-1.2;C([GX-.6,1.9,-146.6],[GX-.9,1.95,-147.2],sm(p),[GX-1.6,1.75,-149.4])}],
[6,6,(p,t)=>{piles.visible=false;hallL(12,0xffc890);at(rich1,GX,0,-153.05);rich1.face('shut');rich1.hd.rotation.x=.18*sm(p*2);rich1.L.forEach(l=>l.rotation.x=-1.4);key2.position.set(GX+.8,2.4,-150.6);key2.color.setHex(0xffc890);key2.intensity=5;C([GX+.2,2.3,-147.6],[GX,2.15,-150.9],sm(p),[GX,1.75,-153])}],
[7,7,(p,t)=>{day();at(rich1,MX-1.1,0,5.2,.6);at(me,MX+1.2,0,5.4,-.6);rich1.A[1].rotation.x=-1.4;me.A[0].rotation.x=-1.3;const q=sm(p*1.6);bag.visible=true;bag.position.set(lp(MX-.6,MX+.55,q),1.25,6.3);C([MX+1.4,1.9,13],[MX+.7,1.9,12],p,[MX+.05,1.5,5.3])}],
[8,8,(p,t)=>{day();at(rich1,MX-1.1,0,5.2,.6);at(me,MX+1.2,0,5.4,-.6);rich1.face(p>.45?'wide':'flat');const q=sm(p*2.4);me.A[0].rotation.x=-1.3;me.A[1].rotation.x=p>.45?-1.5+Math.sin(t*8)*.2:-.2;bag.visible=true;bag.position.set(lp(MX+.55,MX-.6,q),1.25,6.3);C([MX-1.2,1.9,12.6],[MX-.6,1.9,11.6],sm(p),[MX+.05,1.55,5.3])}],
[9,9,(p,t)=>{homeL(26);at(rich1,HX,0,-152.6);at(me,HX+1.7,0,-151.5,-.75);at(mum,HX-1.75,0,-151.6,.75);at(dad,HX-1.15,0,-152.75,.25);at(kid,HX+1.05,0,-152.7,-.2);[rich1,me,mum,dad,kid].forEach((m,i)=>{m.face('ok');m.hd.rotation.z=Math.sin(t*3+i*1.7)*.07;m.g.position.y=Math.abs(Math.sin(t*4+i))*.03});kid.A.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*(2.4+Math.sin(t*9)*.25)));rich1.A[1].rotation.x=-1.1;hl.position.set(1.7,3.6,-2.6);C([HX,2.7,-144.2],[HX,2.4,-145.5],sm(p*1.2),[HX,1.55,-151.8])}]]];
