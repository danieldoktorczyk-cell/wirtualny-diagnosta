// Scena WebGL: siatka auta, podświetlane podzespoły, skaner i cząstki między sylwetkami.
// Wszystkie sylwetki mają ten sam kadr 1180 × 640.
const W=1180,H=640;
const QV=`#version 300 es
in vec2 q;void main(){gl_Position=vec4(q,0,1);}`;
const QF=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 ekran,srodek;uniform float szer,czas,morf,wiazka,wstep,lampy,moc,glos,mowi,skan,przygas;
uniform vec3 czesci;uniform vec4 skA;
uniform sampler2D tA,tB,tP,tF,tL,tV;uniform float foto,pas,led,film;
float los(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float g(float d,float s){return exp(-d*d/(s*s));}
void main(){
 vec2 px=vec2(gl_FragCoord.x,ekran.y-gl_FragCoord.y);
 vec2 uv=(px-srodek)/vec2(szer,szer*${H}./${W}.)+.5;
 vec2 P=uv*vec2(${W}.,${H}.);
 float w=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
 float kr=smoothstep(0.,.05,uv.x)*smoothstep(1.,.96,uv.x)*smoothstep(0.,.05,uv.y)*smoothstep(1.,.95,uv.y)*w;
 float mA=1.-smoothstep(0.,.25,morf),mB=smoothstep(.7,1.,morf);
 vec3 a=texture(tA,uv).rgb*mA+texture(tB,uv).rgb*mB;
 float bl=0.;for(float i=3.;i<6.;i++)bl+=textureLod(tA,uv,i).g*mA+textureLod(tB,uv,i).g*mB;
 bl*=.12;
 float od=smoothstep(wiazka-.02,wiazka-.16,uv.x-.05*(uv.y-.5));
 od=mix(1.,od,wstep);
 vec3 c=(a*1.06+bl*vec3(.55,.68,.85))*od*kr*moc;
 if(wstep>.5){
  vec3 f=texture(tF,uv).rgb*w;f*=f*.35+.75;float jas=dot(f,vec3(.3,.6,.1));
  float sk=uv.x+.55*(uv.y-.5)-pas;                       // światło studyjne sunie po lakierze
  float bw=exp(-sk*sk/.018)+.35*exp(-sk*sk/.0012);
  float sw=exp(-distance(P,vec2(530.,360.))/150.)+exp(-distance(P,vec2(110.,350.))/110.);
  vec3 z=f*(foto*.95+bw*1.5)+vec3(.9,.95,1.)*pow(jas,2.2)*bw*1.6+f*sw*led*.55*(1.-foto*.6);
  vec3 L=texture(tL,uv).rgb*w,Lb=textureLod(tL,uv,3.).rgb+textureLod(tL,uv,5.).rgb*1.6;
  z+=(L*.95+Lb*.5)*led;
  if(film>.5)z=texture(tV,uv).rgb*w*1.04*(film-1.)+Lb*.3*led;       // nagranie studyjne zamiast zdjęcia
  float tuz=smoothstep(wiazka+.16,wiazka+.0,uv.x-.05*(uv.y-.5));z=mix(z,z*.55+a*vec3(1.,.55,.5)*1.2,tuz*(1.-od)*step(-.1,wiazka));
  c+=z*(1.-od);}
 float bx=(uv.x-wiazka-.05*(uv.y-.5));
 float bm=wstep*smoothstep(-.15,-.02,wiazka)*smoothstep(1.2,1.02,wiazka);
 c+=bm*(g(bx,.006)*vec3(1.,.5,.45)*.55*smoothstep(.05,.3,uv.y)*smoothstep(.98,.75,uv.y)+g(bx,.05)*(bl*6.+a*1.6)*vec3(1.,.75,.7)*w);
 // podzespoły
 vec3 p=texture(tP,uv).rgb*kr,pb=(textureLod(tP,uv,3.).rgb+textureLod(tP,uv,5.).rgb)*kr;
 float pl=.65+.35*sin(uv.x*46.-czas*7.);float pu=.82+.18*sin(czas*2.4);
 vec3 K1=vec3(.22,.72,1.),K2=vec3(1.,.56,.08),K3=vec3(1.,.2,.2);
 float dalej=smoothstep(.45,.5,uv.x);
 c=mix(c,c*.55,clamp(p.r*czesci.r+p.g*czesci.g+p.b*czesci.b,0.,1.));
 c+=K1*czesci.r*pu*(p.r*1.15+pb.r*.4);
 c+=K2*czesci.g*(p.g*mix(pu*1.2,pl*1.5,dalej)+pb.g*.45*pu);
 c+=K3*czesci.b*(p.b*1.2+pb.b*.4)*pu;
 // skaner
 vec2 A=skA.xy,B=skA.zw,ab=B-A;float len=length(ab);float s=dot(P-A,ab)/(len*len);
 float d=length(P-(A+ab*clamp(s,0.,1.)));float dp=dot(P-A,vec2(-ab.y,ab.x))/len;
 float poz=.5-.5*cos(czas*1.9);float kier=sign(sin(czas*1.9));
 float og=(s-poz)*kier;float punkt=g(s-poz,.09)+(og<0.?exp(og*5.)*.35:0.);
 float cisza=punkt*(g(dp,3.2)+.22*g(dp,15.));
 float pas=smoothstep(.16+.4*glos,.02+.3*glos,abs(s-.5));
 float mowa=pas*(g(dp,3.4+glos*4.)+.5*g(dp,16.+30.*glos))*(.55+glos*1.3);
 float ins=smoothstep(-.12,.02,s)*smoothstep(1.12,.98,s);
 float sk=mix(cisza,mowa,mowi)*ins*skan;
 c+=vec3(1.,.09,.07)*sk*1.5+vec3(1.,.75,.7)*pow(max(sk,0.),3.)*.8;
 c+=vec3(.5,.02,.02)*skan*exp(-d*d/16000.)*(.18+.5*glos*mowi);
 // reflektory
 vec2 L1=vec2(104.,333.),L2=vec2(530.,334.);
 for(int i=0;i<2;i++){vec2 q=P-(i==0?L1:L2);c+=lampy*vec3(.8,.9,1.)*(exp(-length(q)/22.)*(wstep>.5?.35:1.1)+exp(-abs(q.y)/2.6)*exp(-abs(q.x)/150.)*.55+exp(-dot(q,q)/22000.)*.1);}
 // podłoga
 float hy=uv.y-.93;if(hy>0.&&hy<.6){float per=.12/(hy+.05);vec2 f=vec2((uv.x-.5)*per*5.,per*3.);
  float l=g(fract(f.x)-.5,.03*per)+g(fract(f.y)-.5,.05);float z=exp(-hy*7.)*smoothstep(0.,.04,hy)*exp(-pow((uv.x-.5)*1.7,2.));
  vec3 kol=vec3(.10,.14,.19)+K1*czesci.r*.5+K2*czesci.g*.5+K3*czesci.b*.5;
  c+=(l*.25+.10)*z*kol*moc*od;c+=vec3(.5,.03,.03)*skan*z*g(uv.x-.28,.2)*(.5+glos*mowi);}
 c*=przygas;c+=(los(gl_FragCoord.xy+fract(czas))-.5)/255.;
 o=vec4(c,1);}`;
const PV=`#version 300 es
in vec2 pA,pB;in vec4 r;uniform vec2 ekran,srodek;uniform float szer,czas,morf,wiazka,wstep,dpr;out float al;
void main(){float m;vec2 od=pA;
 if(wstep>.5){m=clamp((wiazka-pB.x)*5.+.35+r.z*.4,0.,1.);od=pB+vec2((r.x-.5)*.22+.03,(r.y-.62)*.5);al=smoothstep(0.,.6,m)*exp(-pow((wiazka-pB.x-.05)*8.,2.))*step(-.05,wiazka)*step(wiazka,1.25);}
 else{m=clamp(morf*1.7-r.z*.45-pB.x*.25,0.,1.);al=smoothstep(0.,.14,morf)*(1.-smoothstep(.84,1.,morf));}
 float e=m*m*(3.-2.*m);vec2 u=mix(od,pB,e);float h=sin(e*3.14159);
 if(wstep<.5)u+=h*vec2(.10*(r.x-.5)+.05*sin(czas*1.7+r.w*6.28+u.y*9.),.26*(r.y-.62));
 vec2 px=srodek+(u-.5)*vec2(szer,szer*${H}./${W}.);
 gl_Position=vec4(px.x/ekran.x*2.-1.,1.-px.y/ekran.y*2.,0,1);
 gl_PointSize=dpr*(1.1+r.w*1.5+h*1.1);al*=.35+.65*r.w;}`;
const PF=`#version 300 es
precision mediump float;in float al;out vec4 o;void main(){float d=length(gl_PointCoord-.5);o=vec4(vec3(.82,.92,1.)*al*smoothstep(.5,.1,d),1);}`;

export function zrobScene(plotno,lekko){
 const gl=plotno.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
 const Q=prog(QV,QF),C=prog(PV,PF),N=lekko?9000:24000;
 const tekst=img=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img||new ImageData(1,1));gl.generateMipmap(gl.TEXTURE_2D);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
 const obraz=src=>new Promise((ok,zle)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=zle;i.src=src});
 const punkty=img=>{const k=document.createElement('canvas');k.width=590;k.height=320;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,590,320);const d=x.getImageData(0,0,590,320).data,kand=[];
  for(let i=0;i<590*320;i++){const v=d[i*4+1];if(v>70&&Math.random()<v/190)kand.push(i)}
  const P=new Float32Array(N*2),t=[];for(let n=0;n<N;n++){const i=kand[Math.random()*kand.length|0];t.push([(i%590+Math.random())/590,((i/590|0)+Math.random())/320])}
  t.sort((a,b)=>a[0]-b[0]);t.forEach((v,n)=>{P[n*2]=v[0];P[n*2+1]=v[1]});return P};
 const vq=gl.createVertexArray();gl.bindVertexArray(vq);const bq=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bq);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lq=gl.getAttribLocation(Q.p,'q');gl.enableVertexAttribArray(lq);gl.vertexAttribPointer(lq,2,gl.FLOAT,false,0,0);
 const vc=gl.createVertexArray();gl.bindVertexArray(vc);const buf={};for(const[n,s]of[['pA',2],['pB',2],['r',4]]){const b=buf[n]=gl.createBuffer(),l=gl.getAttribLocation(C.p,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,n=='r'?Float32Array.from({length:N*4},Math.random):new Float32Array(N*2),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,0,0)}
 const wgraj=(n,d)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf[n]);gl.bufferSubData(gl.ARRAY_BUFFER,0,d)};
 const S={srodek:[0,0],szer:100,morf:1,wiazka:2,wstep:0,lampy:0,moc:1,glos:0,mowi:0,skan:1,przygas:1,foto:0,pas:-1,led:0,film:0,czesci:[0,0,0],skA:[160,409,402,405]};
 const pusty=tekst(null);let tA=pusty,tB=pusty,tP=pusty,tF=pusty,tL=pusty,tV=pusty,wid=null,pB=null,dpr=1,W0=1,H0=1;
 const skaner=s=>[s[0][0]*.768,s[0][1]*.768-64,s[1][0]*.768,s[1][1]*.768-64];
 return{S,obraz,
  rozmiar(){dpr=Math.min(devicePixelRatio||1,lekko?1.5:1.75);W0=innerWidth;H0=plotno.clientHeight||innerHeight;plotno.width=W0*dpr;plotno.height=H0*dpr;gl.viewport(0,0,plotno.width,plotno.height)},
  czesci(img){tP=tekst(img)},
  zdjecie(f,l){tF=tekst(f);tL=tekst(l)},
  nagranie(v){wid=v;if(tV===pusty){tV=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tV);for(const[k,x]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x)}},
  auto(img,sk,od){const P=punkty(img);wgraj('pA',pB||P);wgraj('pB',P);pB=P;if(tA!==pusty)gl.deleteTexture(tA);tA=tB;tB=tekst(img);S.skA2=skaner(sk);S.skA1=S.skA;S.morf=od?1:0},
  rysuj(t){const u=(X)=>{const w=X.u;gl.useProgram(X.p);gl.uniform2f(w.ekran,W0*dpr,H0*dpr);gl.uniform2f(w.srodek,S.srodek[0]*dpr,S.srodek[1]*dpr);gl.uniform1f(w.szer,S.szer*dpr);for(const k of['morf','wiazka','wstep','lampy','moc','glos','mowi','skan','przygas','foto','pas','led','film'])if(w[k])gl.uniform1f(w[k],S[k]);gl.uniform1f(w.czas,t);if(w.dpr)gl.uniform1f(w.dpr,dpr)};
   if(S.wstep<.5&&tF!==pusty&&S.zwolnij){gl.deleteTexture(tF);gl.deleteTexture(tL);tF=tL=pusty}
   if(S.skA2){const m=S.morf;S.skA=S.skA1.map((v,i)=>v+(S.skA2[i]-v)*m)}
   if(S.wstep>.5&&S.film>1&&wid&&wid.readyState>1){gl.activeTexture(gl.TEXTURE0+5);gl.bindTexture(gl.TEXTURE_2D,tV);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,wid)}
   gl.disable(gl.BLEND);u(Q);gl.uniform3f(Q.u.czesci,...S.czesci);gl.uniform4f(Q.u.skA,...S.skA);[[tA,'tA'],[tB,'tB'],[tP,'tP'],[tF,'tF'],[tL,'tL'],[tV,'tV']].forEach(([x,n],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(Q.u[n],i)});gl.bindVertexArray(vq);gl.drawArrays(gl.TRIANGLES,0,3);
   if(S.wstep>.5||S.morf<1){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);u(C);gl.bindVertexArray(vc);gl.drawArrays(gl.POINTS,0,N)}}};
}
