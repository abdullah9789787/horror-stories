import * as THREE from 'three';
const W=720,H=1280,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,p)=>a+(b-a)*p,sm=p=>{p=cl(p);return p*p*(3-2*p)},h=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.outputColorSpace=THREE.LinearSRGBColorSpace;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,W/H,.1,2000);S.background=new THREE.Color(0x02030a);
const L=new THREE.TextureLoader(),load=f=>new Promise(r=>L.load('/tex/'+f,t=>{t.anisotropy=8;t.wrapS=THREE.RepeatWrapping;r(t)}));
const [day,night,water]=await Promise.all(['earth-blue-marble.jpg','earth-night.jpg','earth-water.png'].map(load));
const vs=`varying vec2 u;varying vec3 n,w,o;void main(){u=uv;o=position;n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const NZ=`float H(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float N(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(H(i),H(i+vec3(1,0,0)),f.x),mix(H(i+vec3(0,1,0)),H(i+vec3(1,1,0)),f.x),f.y),mix(mix(H(i+vec3(0,0,1)),H(i+vec3(1,0,1)),f.x),mix(H(i+vec3(0,1,1)),H(i+vec3(1,1,1)),f.x),f.y),f.z);}float F(vec3 p){return N(p)*.55+N(p*2.3)*.28+N(p*5.7)*.17;}`;
const E=new THREE.ShaderMaterial({uniforms:{day:{value:day},night:{value:night},water:{value:water},sun:{value:V(-1,.25,.5).normalize()},sunI:{value:1},amb:{value:.04},city:{value:0},ice:{value:0}},vertexShader:vs,fragmentShader:NZ+`uniform sampler2D day,night,water;uniform vec3 sun;uniform float sunI,amb,city,ice;varying vec2 u;varying vec3 n,w,o;
void main(){vec3 c=texture2D(day,u).rgb;float cloud=smoothstep(.56,.82,F(o*2.6+F(o*5.)));c=mix(c,vec3(.95),cloud*.55);
float q=F(o*3.4);float fr=smoothstep(1.-ice*1.25,1.12-ice*1.25,q*.45+abs(o.y)/3.*.55);float wt=texture2D(water,u).r;float e=.012;vec2 g2=vec2(texture2D(day,u+vec2(e*.25,0.)).g-texture2D(day,u-vec2(e*.25,0.)).g,texture2D(day,u+vec2(0.,e*.25)).g-texture2D(day,u-vec2(0.,e*.25)).g);float ck=abs(F(o*3.1+F(o*7.))-.5);float ck2=abs(F(o*7.3+4.)-.5);float cr=(1.-smoothstep(0.,.016,ck))*.8+(1.-smoothstep(0.,.02,ck2))*.4;vec3 sea=mix(vec3(.42,.66,.84),vec3(.7,.86,.96),F(o*6.));sea=mix(sea,vec3(.1,.3,.5),cr*.75);vec3 land=mix(vec3(.86,.92,.97),vec3(1.),F(o*8.))*(1.+(g2.x+g2.y)*.8)-(1.-smoothstep(.0,.35,c.g+c.r))*.05;c=mix(c,mix(land,sea,wt),fr*.95);
float d=max(dot(n,sun),0.);vec3 V_=normalize(cameraPosition-w);float sp=pow(max(dot(reflect(-sun,n),V_),0.),40.)*texture2D(water,u).r*(1.-fr);
float cold=max(dot(n,normalize(vec3(-.5,.55,.75))),0.);vec3 col=c*(d*1.25*sunI+amb*(.12*vec3(.6,.75,1.)+cold*vec3(.8,.92,1.08)))+sp*.5*sunI;vec3 nt=texture2D(night,u).rgb;float cy=smoothstep(.13,.42,nt.r);col+=vec3(1.,.68,.3)*cy*city*2.*(1.-d*sunI)*(1.-fr*.9);
float rim=pow(1.-max(dot(n,V_),0.),2.6);col+=vec3(.25,.55,1.)*rim*(d*sunI*.9+amb*.8);gl_FragColor=vec4(col,1.);}`});
const earth=new THREE.Mesh(new THREE.SphereGeometry(3,128,96),E);S.add(earth);
const atm=new THREE.ShaderMaterial({uniforms:{k:{value:1}},vertexShader:vs,fragmentShader:`uniform float k;varying vec3 n,w,o;varying vec2 u;void main(){float f=dot(n,normalize(cameraPosition-w));float a=pow(clamp(-f*3.2,0.,1.),1.6);gl_FragColor=vec4(vec3(.25,.55,1.)*a*.75*k,a*k);}`,side:THREE.BackSide,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
const halo=new THREE.Mesh(new THREE.SphereGeometry(3.22,96,64),atm);earth.add(halo);
const moon=new THREE.Mesh(new THREE.SphereGeometry(.8,64,48),new THREE.ShaderMaterial({uniforms:{sun:E.uniforms.sun,sunI:{value:1}},vertexShader:vs,fragmentShader:NZ+`uniform vec3 sun;uniform float sunI;varying vec3 n,w,o;varying vec2 u;void main(){float c=.45+F(o*5.)*.45-smoothstep(.6,.75,N(o*6.))*.16;float d=max(dot(n,sun),0.);gl_FragColor=vec4(vec3(c)*(d*1.2*sunI+.015),1.);}`}));S.add(moon);
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),g=q.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.22,'rgba(255,225,140,.75)');g.addColorStop(.55,'rgba(255,130,30,.2)');g.addColorStop(1,'rgba(255,90,0,0)');q.fillStyle=g;q.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)})();
const sun=new THREE.Group();S.add(sun);sun.add(new THREE.Mesh(new THREE.SphereGeometry(3.4,96,64),new THREE.ShaderMaterial({uniforms:{T:{value:0}},vertexShader:vs,fragmentShader:NZ+`uniform float T;varying vec3 n,w,o;varying vec2 u;void main(){float a=F(o*2.2+vec3(T*.25)),b=F(o*6.-vec3(T*.4));vec3 c=mix(vec3(1.,.36,.02),vec3(1.,.93,.5),a*.7+b*.45);gl_FragColor=vec4(c*1.15,1.);}`})));
const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sun.add(sg);
const stars=new THREE.Group();S.add(stars);for(const[n,sz,c]of[[14000,1.8,0xd0d6e8],[2600,2.8,0xf0f4ff],[260,4.5,0xffffff]]){const g=new THREE.BufferGeometry(),a=[];for(let i=0;i<n;i++){const q=h(i+sz*999)*6.283,z=h(i*3.1+sz)*2-1,r=Math.sqrt(1-z*z);a.push(Math.cos(q)*r*600,z*600,Math.sin(q)*r*600)}g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));stars.add(new THREE.Points(g,new THREE.PointsMaterial({color:c,size:sz,sizeAttenuation:false})))}
stars.add(new THREE.Mesh(new THREE.SphereGeometry(900,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:vs,fragmentShader:NZ+`varying vec3 n,w,o;varying vec2 u;void main(){vec3 q=normalize(o);float b=dot(q,normalize(vec3(.55,.75,.2)));float f=F(q*4.+F(q*9.));float m=exp(-b*b*9.)*smoothstep(.25,.85,f);vec3 c=mix(vec3(.05,.07,.16),vec3(.3,.22,.24),F(q*3.+7.))*m*.75+vec3(.008,.011,.026);gl_FragColor=vec4(c,1.);}`})));
const orbit=new THREE.Group();S.add(orbit);const dot=new THREE.MeshBasicMaterial({color:0x6fd0ff});const dots=[];for(let i=0;i<150;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),dot);orbit.add(m);dots.push(m)}
const out=document.getElementById('c'),x=out.getContext('2d');
const at=(px,py,pz,lx=0,ly=0,lz=0)=>{cam.position.set(px,py,pz);cam.lookAt(lx,ly,lz)};
const txt=(s,y,z,col='#fff',k=1,a=1)=>{if(!s)return;x.save();x.globalAlpha=a;x.translate(360,y);x.scale(k,k);x.direction=/^[−٠-٩]/.test(s)&&!/[ء-ي]/.test(s)?'ltr':'rtl';x.textAlign='center';x.textBaseline='middle';do{x.font=`800 ${z}px B`;z-=2}while(x.measureText(s).width>640);x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.85)';x.lineWidth=12;x.strokeText(s,0,3);x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=14;x.fillStyle=col;x.fillText(s,0,0);x.restore()};
const num=v=>String(v).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const clock=s=>num(`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`);
const badge=(label,val,col)=>{x.save();x.fillStyle='rgba(8,12,24,.72)';x.beginPath();x.roundRect(190,985,340,150,30);x.fill();x.strokeStyle=col;x.lineWidth=4;x.stroke();x.restore();txt(label,1022,34,'#cfd6e8');txt(val,1082,76,col)};
const space=()=>{x.drawImage(R.domElement,0,0)};
const render3d=()=>{R.render(S,cam);space()};
const seg=t=>{let i=SN.length-1;while(i>0&&t<SN[i].a)i--;const T0=i?SN[i].a:0,T1=i<SN.length-1?SN[i+1].a:DUR;return[i,cl((t-T0)/(T1-T0)),T0]};
const vig=()=>{const g=x.createRadialGradient(360,640,380,360,640,880);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,W,H)};
const H1='سنة يديدة..',H2='بس مو للكل!';
const pos=(la,lo)=>{const a=la*Math.PI/180,o=lo*Math.PI/180;return V(Math.cos(a)*Math.cos(o),Math.sin(a),-Math.cos(a)*Math.sin(o)).multiplyScalar(3)};
const face=(la,lo)=>{earth.rotation.order='XYZ';earth.rotation.set(la*Math.PI/180,(-90-lo)*Math.PI/180,0)};
const mark=(la,lo,name,col,t,dy=-70,dx=0)=>{earth.updateMatrixWorld();const p=earth.localToWorld(pos(la,lo));if(p.clone().normalize().dot(cam.position.clone().sub(p).normalize())<.1)return;p.project(cam);const X=(p.x+1)*360,Y=(1-p.y)*640;x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=5;x.beginPath();x.arc(X,Y,9,0,7);x.fill();x.globalAlpha=1-(t*1.3%1);x.beginPath();x.arc(X,Y,12+(t*1.3%1)*34,0,7);x.stroke();x.globalAlpha=1;x.beginPath();x.moveTo(X,Y);x.lineTo(X+dx,Y+dy);x.stroke();x.restore();x.save();x.font='800 36px B';const w=x.measureText(name).width+40,cx=cl(X+dx,w/2+12,W-w/2-12),cy=Y+dy+(dy<0?-26:26);x.fillStyle='rgba(8,12,24,.82)';x.beginPath();x.roundRect(cx-w/2,cy-34,w,68,22);x.fill();x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(name,cx,cy+2);x.restore()};
const fw=(t,n,y0=250,y1=750)=>{for(let k=0;k<n;k++){const per=1.5+h(k)*.6,q=(t+h(k+2)*per)%per/per,r=Math.floor((t+h(k+2)*per)/per),X=80+h(k*7+r)*560,Y=y0+h(k*11+r+3)*(y1-y0),c=['#ffd451','#ff6b8a','#7fd8ff','#9dff8a','#d59bff'][(k+r)%5];x.save();x.globalCompositeOperation='lighter';x.strokeStyle=c;x.fillStyle=c;x.globalAlpha=Math.max(0,1-q);x.lineWidth=4;const R_=Math.sqrt(q)*(90+h(k+9)*70);for(let i=0;i<22;i++){const a=i/22*6.283,R2=R_*(.75+h(i+k)*.3);x.beginPath();x.moveTo(X+Math.cos(a)*R2*.72,Y+Math.sin(a)*R2*.72+q*q*60);x.lineTo(X+Math.cos(a)*R2,Y+Math.sin(a)*R2+q*q*60);x.stroke();x.beginPath();x.arc(X+Math.cos(a)*R2,Y+Math.sin(a)*R2+q*q*60,3.5,0,7);x.fill()}x.restore()}};
window.render=t=>{const[i,p,T0]=seg(t);const U=E.uniforms;U.sunI.value=1;U.amb.value=.35;U.city.value=1;U.ice.value=0;U.sun.value.set(-.5,.35,.75).normalize();sun.visible=false;moon.visible=false;orbit.visible=false;earth.position.set(0,-.35,0);stars.rotation.y=t*.004;x.clearRect(0,0,W,H);
 const K=[1.9,-157.4],A=[-14.3,-170.7],Sm=[-13.8,-172],Q=[29.3,47.9];
 let la,lo,d=18;
 if(i==0){const q=sm(p);la=lp(25,22,q);lo=lp(30,55,q);d=lp(20,18,q)}
 else if(i<=2){const q=i==1?sm(p*1.8):1;la=lp(22,6,q);lo=lp(55,202.6,q);d=i==1?lp(18,15,sm(p)):15.5}
 else if(i<=4){const q=i==3?sm(p*1.8):1;la=lp(6,-12,q);lo=lp(202.6,189.3,q);d=i==3?lp(15.5,13,q):13}
 else{la=-13;lo=188.5;d=i==5?lp(13,10,sm(p)):i==6?lp(10,9,p):i==7?lp(9,11,p):lp(11,19,sm(p*1.5))}
 face(la,lo);at(0,0,d);render3d();
 if(i==0){mark(Q[0],Q[1],'إنت هني','#ffd451',t);fw(t,5,330,560)}
 if(i==1||i==2){if(p>.45||i==2)mark(K[0],K[1],'كيريباتي 🎆','#ffd451',t,-90);if(i==2){fw(t,4,300,520);badge('سبقونا بـ',num(11)+' ساعة','#ffd451')}}
 if(i==3||i==4){if(p>.45||i==4)mark(A[0],A[1],'ساموا الأمريكية','#7fd8ff',t,110);if(i==4)badge('باقي لهم',num(14)+' ساعة','#7fd8ff')}
 if(i==5)txt('🤯',1040,150)
 if(i==6||i==7){mark(Sm[0],Sm[1],'ساموا','#ffd451',t,-140,-90);mark(A[0],A[1],'ساموا الأمريكية','#7fd8ff',t,140,60);if(i==6&&p>.5)badge('الفرق بينهم','يوم كامل!','#ff8a5c');if(i==7){fw(t,6,330,900);badge('رأس السنة','مرتين!','#ffd451')}}
 if(i==8){fw(t,8,300,950);txt('كل عام وأنتم بخير 🎉',1080,66,'#ffd451',1,sm((t-T0)*2))}
 vig();
 if(t<2.6){const k=Math.min(1,.82+t*1.5),a=cl((2.6-t)*4);txt(H1,170,104,'#ffffff',k,a);txt(H2,290,100,'#ffd451',k,a)}
 else for(const[s,a,b]of CAP)if(t>=a-.03&&t<b-.03){txt(s.replace(/[.،]+$/,''),220,62,RED.test(s)?'#ffd451':'#ffffff',Math.min(1,.8+(t-a+.03)*3));break}
};
window.ready=1;
