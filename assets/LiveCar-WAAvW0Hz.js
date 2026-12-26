import{Q as e,at as t,b as i,c as a,ct as n,n as r,r as o,t as s,x as c}from"./index-jyzAGo_a.js";var l=n(t(),1),u={x:0,y:-45,width:1e3,height:580},d=u.width,f=u.height,p=d/2,m=f/2;function h(e,t){let n=Float32Array.from(e),r=new Float32Array(n.length),i=1/(t*2+1);for(let e=0;e<6;e++){let[a,o,s,c]=e%2==0?[m,p,1,p]:[p,m,p,1];for(let e=0;e<a;e++){let a=e*c,l=a+(o-1)*s,u=(n[a]??0)*(t+1);for(let e=1;e<=t;e++)u+=n[a+e*s]??0;for(let e=0,c=a;e<o;e++,c+=s){r[c]=u*i;let e=c+(t+1)*s,o=c-t*s;u+=(n[e>l?l:e]??0)-(n[o<a?a:o]??0)}}[n,r]=[r,n]}return n}var g=e=>Math.max(0,Math.min(1,e));function _(e,t){let[n,r]=e[0]??[0,0];for(let[i,a]of e){if(t<i){let e=Math.max(0,(t-n)/(i-n||1));return r+(a-r)*e*e*(3-2*e)}[n,r]=[i,a]}return r}var v=[[0,2.4],[7,1.25],[13,.34],[19,.2],[27,.5],[36,.12],[58,.02],[90,0]],y=[[0,.75],[8,.3],[22,.07],[46,0]];function b({body:e,roof:t,glass:n,seams:r,raised:i,handles:a,roofBox:o}){let s=(e,t)=>function(e,t,n,r){let i=Float32Array.from(e,e=>e>.5===r?0:1e9),a=Math.max(t,n),o=new Float32Array(a),s=new Int32Array(a),c=new Float32Array(a+1);for(let[e,r,a,l]of[[t,n,t,1],[n,t,1,t]])for(let t=0;t<e;t++){let e=t*l;for(let t=0;t<r;t++)o[t]=i[e+t*a]??0;let n=0;s[0]=0,c[0]=-1/0,c[1]=1/0;for(let e=1;e<r;e++){let t=(o[e]??0)+e*e;for(;;){let r=s[n]??0,i=(t-(o[r]??0)-r*r)/(2*e-2*r);if(i>(c[n]??0)){n++,s[n]=e,c[n]=i,c[n+1]=1/0;break}n--}}n=0;for(let t=0;t<r;t++){for(;(c[n+1]??1/0)<t;)n++;let r=s[n]??0;i[e+t*a]=(t-r)*(t-r)+(o[r]??0)}}return i.map(Math.sqrt)}(e,p,m,t).map(e=>e*2),c=h(s(e,!1),1),l=s(e,!0),d=h(s(t,!0),2),f=h(s(t,!1),1),b=h(n,1),x=h(r,1),S=h(r,2),C=h(i,2),w=h(a,1),T=new Float32Array(p*m*4),[E,D,O,k]=[0,0,0,0],A=e=>((e[D]??0)-(e[E]??0))/4,j=e=>((e[k]??0)-(e[O]??0))/4;for(let n=0;n<m;n++)for(let r=0;r<p;r++){let i=n*p+r,a=i*4;if(E=r>0?i-1:i,D=r<p-1?i+1:i,O=n>0?i-p:i,k=n<m-1?i+p:i,!e[i]&&(l[i]??0)>34){T[a+2]=1,T[a+3]=-(l[i]??0);continue}let s=e=>e[i]??0,h=(r+.5)*2,M=(n+.5)*2+u.y-240,N=h+u.x,P=s(c),F=_(v,P),I=A(c)*F,L=j(c)*F-M*.0012,R=Math.max(0,o.x-60-N),z=Math.max(0,N-o.x-o.width-60);I+=.02*Math.min(1,R/60)+R*42e-5-z*5e-4;let B=s(d)>1?g((P-38)/8)*g(1-R/40)*g(1.4-z/60):0,V=s(t),H=Math.max(s(b),B)*(1-V);if(H>.001){let[e,t]=[A(d),j(d)],n=.42+.75*t*t;I+=(-e*n-I)*H,L+=(-t*n-M*.0016-L)*H}if(V>0){let e=_(y,s(f)),t=(N-o.x-o.width*.45)/o.width;I+=(A(f)*e-t*.13-I)*V,L+=(j(f)*e-M*.0017-L)*V}let U=1-Math.min(1,s(b));I+=A(C)*1.5*U-A(x)*.55+A(w)*2.2,L+=j(C)*1.5*U-j(x)*.55+j(w)*2.2,T[a]=I,T[a+1]=L,T[a+2]=1-.55*Math.min(1,s(S)*1.4)-.25*Math.max(0,1-P/16),T[a+3]=s(e)>.5?P:-s(l)}return T}var x=2,S=[`glass`,`wheels`,`headlights`],C=e=>e.zones.filter(e=>!S.includes(e.id));function w(e,t){let n=document.createElement(`canvas`);n.width=d*e,n.height=f*e;let r=n.getContext(`2d`,{willReadFrequently:e<=1});if(!r)throw Error(`Canvas 2D is unavailable`);return t&&(r.fillStyle=t,r.fillRect(0,0,n.width,n.height)),r.setTransform(e,0,0,e,-u.x*e,-u.y*e),r.lineJoin=r.lineCap=`round`,{canvas:n,context:r}}function T(e){let{context:t}=w(.5);e(t);let{data:n}=t.getImageData(0,0,p,m),r=new Float32Array(p*m);for(let e=0;e<r.length;e++)r[e]=(n[e*4+3]??0)/255;return r}var E=new Map;function D(){let e=Object.keys(a).find(e=>!E.has(e));if(!e)return;let t=()=>void O(e).then(D,()=>void 0);`requestIdleCallback`in window?requestIdleCallback(t,{timeout:4e3}):setTimeout(t,1500)}function O(e){let t=E.get(e);if(!t){let{layers:n,...r}=function(e){let t=(e=``)=>new Path2D(e),n=n=>t(e.zones.find(e=>e.id===n)?.d),r=C(e),{details:i}=e,a=T(n=>n.fill(t(e.silhouette))),o=T(e=>e.fill(n(`roof`))),s=T(e=>{e.fill(n(`glass`)),e.lineWidth=6,e.stroke(n(`glass`)),e.fill(t(i.pillars))}),c=T(e=>{e.lineWidth=3.4;for(let n of r)e.stroke(t(n.d));e.lineWidth=2,e.stroke(t(i.fuel))}),l=T(e=>{e.lineWidth=7,e.stroke(t(i.ridges)),e.globalAlpha=.6,e.stroke(t(i.deck)),e.stroke(t(i.ribs))}),u=T(e=>e.fill(t(i.handles))),p=e.zones.find(e=>e.id===`roof`)?.box??{x:400,width:200},m=w(x,`#000`);{let e=m.context;e.globalCompositeOperation=`lighter`,e.fillStyle=`#f00`,e.fill(t([...r.map(e=>e.d),i.mirrors,i.pillars].join(``))),e.fillStyle=`#0f0`,e.fill(n(`glass`)),e.strokeStyle=`#00f`,e.lineWidth=2.6,e.stroke(t(r.map(e=>e.d).join(``))),e.lineWidth=1.4,e.stroke(t(i.fuel)),e.lineWidth=1.2,e.stroke(t(i.handles)),e.globalCompositeOperation=`source-over`,e.fillStyle=e.strokeStyle=`#000`,e.fill(t(i.grille)),e.fill(t(i.taillights)),e.lineWidth=7,e.stroke(t(i.rails))}let h=w(x);{let r=h.context,a=(e,n)=>{r.fillStyle=n,r.fill(t(e))},o=(e,n,i)=>{r.strokeStyle=n,r.lineWidth=i,r.stroke(t(e))};a(e.zones.find(e=>e.id===`wheels`)?.d,`#3a4044`),o(i.tread,`#0a0b0c`,2.6),a(e.silhouette,`#050303`),a(i.seats,`#4b5359`),o(i.wipers,`#000`,4),a(e.zones.find(e=>e.id===`headlights`)?.d,`#1b2126`),r.save(),r.clip(n(`headlights`)),o(i.headlamps,`rgba(255,240,215,.28)`,13),o(i.headlamps,`#fff6e4`,4),r.restore(),o(e.zones.find(e=>e.id===`headlights`)?.d,`#0b0d0f`,2),o(i.rails,`#020202`,9),o(i.rails,`#767e83`,5),a(i.grille,`#060404`),o(i.grille,`#5d6468`,1.4),a(i.taillights,`#ff2a1c`),o(i.taillights,`#3a0503`,1.4)}let g=w(1,`#000`);r.forEach((e,n)=>{g.context.fillStyle=`rgb(${(n+1)*10},0,0)`,g.context.fill(t(e.d))});let _=g.context.getImageData(0,0,d,f).data,v=new Uint8Array(d*f);for(let e=0;e<v.length;e++){let t=_[e*4]??0;v[e]=t%10==0?t/10:0}return{layers:{body:a,roof:o,glass:s,seams:c,raised:l,handles:u,roofBox:{x:p.x,width:p.width}},masks:m.canvas,art:h.canvas,zones:v}}(a[e]);t=function(e){return new Promise((t,n)=>{let r=new Worker(new URL(`/halden-detailing/assets/relief.worker-CM9fuyvX.js`,``+import.meta.url),{type:`module`});r.onmessage=({data:e})=>{r.terminate(),t(e)},r.onerror=()=>{r.terminate(),n(Error(`The worker did not start`))},r.postMessage(e)}).catch(()=>b(e))}(n).then(e=>({relief:e,...r})),E.set(e,t)}return t}var k=e=>e.toFixed(4),A=(e,t)=>`vec2(${k(e)},${k(t)})`,j=`
attribute vec2 p;
attribute vec4 drop;
varying vec2 q;
varying vec2 k;
void main(){
  q=p; float reach=drop.z*1.236; k=vec2(drop.z,drop.w);
  vec2 at=(drop.xy+p*reach-${A(u.x,u.y)})/${A(u.width,u.height)};
  gl_Position=vec4(at*2.-1.,0.,1.);
}`,M=`
precision highp float;
uniform vec2 uRes;
uniform float uPx;        // diagram units per canvas pixel
uniform vec3 uLamp;
uniform float uPower;     // lamp brightness
uniform sampler2D uRelief; // slope xy, shading, distance to the silhouette
uniform sampler2D uMasks;  // paint, glass, gaps
uniform sampler2D uArt;
uniform sampler2D uZones;
uniform sampler2D uState;  // per zone: ceramic, selection, highlight, water film
uniform sampler2D uWater;
${s}
const float CUT=.12;
const float CEIL=430.;

float panel(vec2 c,vec2 at,vec2 size,float soft){return smoothstep(soft,-soft,box(c-at,size,6.));}
// Bay ceiling: two long panels along the car and a short one over the nose
vec3 room(vec2 P,vec3 N,float soft,float walls){
  vec3 R=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);
  float up=smoothstep(.02,.22,R.z);
  vec2 c=P+R.xy/max(R.z,.06)*CEIL;
  float far=length(R.xy)/max(R.z,.06);
  float s=soft*(1.+far*2.);
  float l=panel(c,vec2(520.,20.),vec2(500.,34.),s)*1.15;
  l+=panel(c,vec2(520.,500.),vec2(500.,20.),s)*.55;
  // Side lights put a highlight on the shoulder of the body and on the bumpers
  if(walls>0.){
    float side=panel(c,vec2(500.,-275.),vec2(470.,55.),s)+.6*panel(c,vec2(500.,755.),vec2(470.,48.),s);
    side+=.8*panel(c,vec2(-300.,240.),vec2(48.,190.),s)+.6*panel(c,vec2(1330.,240.),vec2(44.,170.),s);
    l+=side*walls;
  }
  // Walls are darker than the ceiling and slightly colder
  float wall=smoothstep(.9,.0,abs(R.z-.18))*.045;
  return vec3(1.,.95,.88)*l*up+vec3(.72,.82,1.)*wall;
}

void main(){
  vec2 uv=gl_FragCoord.xy/uRes; uv.y=1.-uv.y;
  vec2 P=${A(u.x,u.y)}+uv*${A(u.width,u.height)};
  vec4 form=texture2D(uRelief,uv);
  vec3 mask=texture2D(uMasks,uv).rgb;
  vec4 art=texture2D(uArt,uv);
  float id=floor(texture2D(uZones,uv).r*255.+.5);
  vec4 st=texture2D(uState,vec2((id+.5)/32.,.5));
  float coat=st.r, sel=st.g, hov=st.b, film=st.a;
  float paint=mask.r, glass=mask.g, seam=mask.b;

  vec3 Lv=uLamp-vec3(P,0.);
  float dist=length(Lv.xy);
  vec3 L=normalize(Lv);
  vec3 H=normalize(L+vec3(0.,0.,1.));
  float att=uPower/pow(1.+dist*dist/21000.,1.5);
  vec3 warm=vec3(1.,.93,.80);

  // ---------- floor ----------
  float sd=form.a;
  float under=texture2D(uRelief,uv-vec2(-.002,.020)).a;
  float shadow=.9*smoothstep(-46.,6.,under);
  shadow=max(shadow,.75*smoothstep(-13.,0.,sd));
  float grain=noise(P*.55)*.5+noise(P*.13)*.5;
  vec3 col=vec3(.0040,.0043,.0047);
  float pool=uPower/pow(1.+dist*dist/52000.,1.6);
  col+=vec3(.017,.0157,.0138)*(.75+.5*grain)*pool*(1.-shadow);
  // The paint tints the floor red right next to the body
  col+=vec3(.030,.0012,.0014)*exp(min(sd,0.)/16.)*(.15+pool)*(1.-paint);

  // ---------- water ----------
  vec4 w=texture2D(uWater,uv);
  float f=w.z;
  float wet=0.;
  vec3 Nd=vec3(0.,0.,1.);
  float thick=0.;
  // A real bead is never perfectly round
  f*=.84+.36*noise(P*.13);
  // Where several beads merged, the dome stays smooth instead of piling up in bumps
  float cap=pow(1.+pow(f,2.5),-.4);
  f*=cap; w.xyw*=vec3(vec2(pow(cap,3.5)),cap);
  if(f>CUT*.5){
    wet=clamp((f-CUT)/(length(w.xy)*uPx+1e-4)+.5,0.,1.)*paint*(1.-seam)*step(.004,coat);
    float u=max((f-CUT)/(1.-CUT),.004);
    float R=w.w/f;
    thick=sqrt(u);
    vec2 g=w.xy*R*.72/(2.*thick*(1.-CUT));
    float gl=length(g); g*=min(1.,2.6/max(gl,.001));
    Nd=normalize(vec3(-g-form.xy*.6,1.));
  }

  // ---------- paint ----------
  if(paint>.003){
    vec2 peel=slope(P*.42)+.6*slope(mat2(.8,.6,-.6,.8)*P*.8+7.);
    vec2 S=form.xy+peel*mix(.0052,.0012,coat);
    vec3 N=normalize(vec3(-S,1.));
    float ao=form.b;
    float nl=max(dot(N,L),0.), nh=max(dot(N,H),0.);

    // Flat cloudy water on unprotected paint
    float sheet=0., rim=0.;
    if(film>.002){
      vec2 flow=P+S/(1.+length(S)*3.)*60.*(1.-film);
      flow+=9.*slope(flow*.030);
      float n=noise(flow*.024+3.)*.62+noise(mat2(.8,.6,-.6,.8)*flow*.060+9.)*.38;
      float lim=mix(.90,.26,film);
      sheet=smoothstep(lim-.02,lim+.03,n)*(.62+.38*smoothstep(.25,.75,noise(flow*.05+20.)));
      rim=bell(n-lim-.008,.014)*smoothstep(0.,.15,film);
    }

    float rough=mix(16.,4.5,coat);
    vec3 env=room(P,N,rough,1.);
    float fres=.045+.95*pow(1.-N.z,4.);
    float sky=pow(N.z,3.);
    // Ceramic: the base is darker and richer, reflections are sharper
    vec3 red=mix(vec3(.50,.011,.016),vec3(.42,.0022,.0055),coat);
    float lift=1.+.55*sel*(1.-.75*coat)+.40*hov*(1.-sel);
    vec3 base=red*(.030+.17*sky)*ao*mix(1.,.80,coat)*lift;
    base+=red*env*.30*ao*lift;
    base+=red*nl*att*1.25*ao*lift;
    base+=vec3(1.,.035,.022)*pow(nh,20.)*att*mix(.42,.60,coat);
    float fl=hash(floor(P/max(uPx,.55)));
    base+=vec3(1.,.24,.13)*pow(fl,28.)*pow(nh,10.)*att*.8;

    vec3 shine=env*(fres*mix(1.5,2.4,coat)+mix(.085,.20,coat));
    shine+=warm*uPower*(pow(nh,1100.)*mix(2.2,7.,coat)+pow(nh,240.)*mix(.55,.50,coat)+pow(nh,42.)*mix(.13,.05,coat));
    // Haze of neglected paint around the lamp
    base+=vec3(1.,.50,.42)*pow(nh,34.)*att*.13*(1.-coat);

    if(film>.002){
      vec3 murk=vec3(.15,.150,.155)*(.16+.35*env+.62*att*nl);
      base=mix(base,base*.50+murk,sheet*.80);
      // The glare on flat water spreads into a patch
      shine=mix(shine,shine*.22+vec3(.9,.92,.95)*(pow(nh,30.)*.16+pow(nh,150.)*.10)*uPower,sheet);
      shine+=vec3(1.,.93,.88)*rim*(.030+.20*att);
    }

    if(coat>.01){
      // The shadow of a bead falls away from the lamp, with a glowing spot of gathered light in it
      vec2 toLamp=Lv.xy/max(dist,1.)*min(1.,dist/90.+.25);
      vec4 up=texture2D(uWater,uv+toLamp*2.6*max(uPx,.8)/${A(u.width,u.height)});
      float shade=smoothstep(CUT*.6,CUT*2.2,up.z)*(1.-wet);
      base*=1.-.62*shade; shine*=1.-.5*shade;
    }
    vec3 surf=base+shine;

    if(wet>.001){
      // Inside a bead the paint is seen through a lens: dark near the lamp, light gathered on the far side
      vec2 dir=Lv.xy/max(dist,1.);
      float lens=dot(Nd.xy,dir);
      float dn=max(dot(Nd,H),0.);
      float gather=pow(clamp(-lens*1.15+.08,0.,1.),1.6);
      float key=.20+1.0*att;
      vec3 bead=red*(.045+.10*Nd.z)*ao*lift;
      bead+=vec3(.95,.050,.035)*gather*key*1.15;
      bead+=vec3(1.,.42,.30)*pow(gather,4.)*key*.55;
      float df=.05+.95*pow(1.-Nd.z,3.);
      vec3 denv=room(P,Nd,9.,.25);
      bead+=denv*(.16+.75*df);
      bead+=warm*(pow(dn,900.)*9.+pow(dn,130.)*.75)*uPower*(.35+1.1*att);
      // A thin dark edge lifts the bead off the paint
      bead*=mix(.38,1.,smoothstep(.0,.36,thick));
      surf=mix(surf,bead,wet);
    }
    surf*=1.-.93*seam;
    col=mix(col,surf,paint);
  }

  // ---------- glass, headlights, tires ----------
  if(art.a>.003&&paint<.997&&glass<.997){
    vec3 a=pow(art.rgb/max(art.a,.01),vec3(2.2));
    vec3 N=normalize(vec3(-form.xy,1.));
    float glow=smoothstep(.55,1.,max(a.r,a.g));
    vec3 lit=a*(.30+.9*att+glow*1.1);
    float gloss=smoothstep(-2.,2.,sd);
    lit+=(room(P,N,12.,1.)*.10+warm*pow(max(dot(N,H),0.),300.)*uPower*.9)*gloss;
    col=mix(col,lit,art.a*(1.-paint)*(1.-glass));
  }
  if(glass>.003){
    vec3 N=normalize(vec3(-form.xy,1.));
    float gh=max(dot(N,H),0.);
    vec3 inside=vec3(.0040,.0047,.0056)+pow(art.rgb,vec3(2.2))*(.12+.45*att);
    vec3 g=inside+room(P,N,6.,.8)*(.13+.9*pow(1.-N.z,3.));
    // The far wall of the bay on the glass: a diagonal gradient, so it is not a black hole
    g+=vec3(.016,.020,.025)*smoothstep(30.,-40.,P.y-240.+.35*(mod(P.x,500.)-250.));
    g+=warm*uPower*(pow(gh,1500.)*5.+pow(gh,220.)*.28)+vec3(.55,.65,.80)*(pow(gh,26.)*.045+att*.008);
    vec3 N2=normalize(N+vec3(.02,-.03,0.));
    g+=vec3(.8,.9,1.)*pow(max(dot(N2,H),0.),1900.)*.5*uPower;
    col=mix(col,g,glass);
  }
  ${r}
  vec3 bg=vec3(12.,13.,14.)/255.;
  float edge=smoothstep(0.,.10,uv.y)*smoothstep(0.,.14,1.-uv.y)*smoothstep(0.,.022,uv.x)*smoothstep(0.,.022,1.-uv.x);
  // The floor only adds light and a little shadow: it does not cover the page captions near the car
  float car=clamp(max(max(paint,glass),art.a),0.,1.);
  float veil=(1.-car)*edge;
  col+=(hash(gl_FragCoord.xy+.37)-.5)/200.;
  gl_FragColor=vec4(max(col*car+max(col-bg,0.)*veil,0.),car+.6*shadow*veil);
}
`;function N(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var P=.34,F=.13,I=1/90,L=e=>Math.max(0,Math.min(1,e));function R(e){if(e>=P)return{spread:1,height:1};let t=L(e/.07),n=L((e-.07)/.27),r=1-Math.exp(-5*n)*Math.cos(n*9);return{spread:t*(1.55-.55*r),height:.25+.75*r}}var z=class{drops=[];rest=0;cells=new Map;cell;ground;grain;constructor(e,t){this.ground=e,this.grain=t,this.cell=20*t}get count(){return this.drops.length}pour({zone:e,box:t},n=0){let{grain:r,ground:i}=this;this.drops=this.drops.filter(t=>t.zone!==e);let a=N(e*7919+13),o=(t,n)=>i.zoneAt(t,n)===e,s=(e,t,n)=>o(e,t)&&o(e+n,t)&&o(e-n,t)&&o(e,t+n)&&o(e,t-n),c=new Map,l=(e,t)=>Math.floor(e/this.cell)*4096+Math.floor(t/this.cell),u=Math.round(t.width*t.height/(r*r)/7),d=0,f=[];for(let i=0;i<u;i++){let o=r*(1.05+6.2*(1-i/u)**7*(.55+.45*a())+1.7*a()*a()),p=t.x+a()*t.width,m=t.y+a()*t.height;if(!s(p,m,o*1.25))continue;let h=a()<.035,g=!0;for(let e=-1;e<=1&&g;e++)for(let t=-1;t<=1&&g;t++)for(let n of c.get(l(p+e*this.cell,m+t*this.cell))??[]){let[e,t,r]=[n.x-p,n.y-m,(n.r+o)*(h?.8:1.13)];if(e*e+t*t<r*r){g=!1;break}}if(!g)continue;let _={x:p,y:m,r:o,zone:e,age:-(n+.04+.8*a()**1.3),into:null,vx:0,vy:0,run:0,start:1/0,trail:0,gone:0,leaving:0};f.push(_),d+=o*o;let v=l(p,m),y=c.get(v);y?y.push(_):c.set(v,[_])}let p=Math.max(1,Math.min(7,Math.round(d/(r*r)/420))),m=[];for(let e of f){if(m.length>=p)break;m.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<34*r)||(e.start=.55+.7*a(),m.push(e))}this.drops.push(...f),this.rest=0}dry(e){let t=N(e);for(let n of this.drops)n.zone===e&&!n.leaving&&(n.leaving=2.2+3*t());this.drops=this.drops.filter(t=>t.zone!==e||t.age>0),this.rest=0}advance(e){this.rest+=Math.min(e,.05);let t=this.drops.length>0&&this.active();for(;this.rest>=I&&t;)this.rest-=I,this.step(I),t=this.active();return t||(this.rest=0),t}settle(){for(let e=0;e<900&&this.active();e++)this.step(1/60)}active(){return this.drops.some(e=>e.age<P||e.into!==null||e.run>0||e.start<1/0||e.leaving>0)}index(){this.cells.clear();for(let e of this.drops){if(e.age<.05||e.into||e.leaving)continue;let t=Math.floor(e.x/this.cell)*4096+Math.floor(e.y/this.cell),n=this.cells.get(t);n?n.push(e):this.cells.set(t,[e])}}step(e){this.index();let t=[];for(let n of this.drops){let r=n.age;if(n.age+=e,n.leaving)n.gone=Math.min(1,n.gone+e*n.leaving);else if(n.into){let t=1-Math.exp(-e/(F*.45));n.x+=(n.into.x-n.x)*t,n.y+=(n.into.y-n.y)*t,n.gone+=e/F}else r<.12&&n.age>=.12&&this.absorb(n,1),n.start<1/0&&n.age>=n.start&&(n.start=1/0,n.run=.75+.45*(n.r%this.grain)/this.grain),n.run>0&&this.roll(n,e,t)}this.drops=this.drops.filter(e=>e.gone<1),this.drops.length+t.length<5800&&this.drops.push(...t)}roll(e,t,n){let{grain:r,ground:i}=this;e.run-=t;let[a,o]=i.slopeAt(e.x,e.y),s=Math.hypot(a,o),[c,l]=s>.02?[-a/s,-o/s]:[0,e.y<240?-1:1],u=Math.sin(e.age*9+e.r*5)*.35,d=r*(70+190*Math.min(1,s*1.6))*L(e.run/.25),f=1-Math.exp(-t*7);if(e.vx+=((c-l*u)*d-e.vx)*f,e.vy+=((l+c*u)*d-e.vy)*f,e.x+=e.vx*t,e.y+=e.vy*t,i.zoneAt(e.x,e.y)!==e.zone)e.leaving=9,e.run=0;else{if(this.absorb(e,1.02),e.trail+=Math.hypot(e.vx,e.vy)*t,e.trail>e.r*1.9&&e.r>2.4*r){e.trail=0;let t=r*(.75+.75*Math.abs(Math.sin(e.x*12.9+e.y*78.2))),i=Math.hypot(e.vx,e.vy)||1;n.push({...e,r:t,x:e.x-e.vx/i*e.r*1.3,y:e.y-e.vy/i*e.r*1.3,age:P,vx:0,vy:0,run:0,start:1/0,trail:0}),e.r=Math.cbrt(Math.max(r**3,e.r**3-t**3))}e.run<=0&&(e.vx=e.vy=0)}}absorb(e,t){let n=Math.floor(e.x/this.cell),r=Math.floor(e.y/this.cell);for(let i=n-1;i<=n+1;i++)for(let n=r-1;n<=r+1;n++)for(let r of this.cells.get(i*4096+n)??[]){if(r===e||r.into||r.zone!==e.zone||r.age<.05||e.into||r.r>e.r&&e.run<=0)continue;let[n,i,a]=[r.x-e.x,r.y-e.y,(r.r+e.r)*t];n*n+i*i>a*a||(r.into=e,r.run=0,r.start=1/0,e.r=Math.min(9.5*this.grain,Math.cbrt(e.r**3+r.r**3)))}}write(e){let t=0,n=(n,r,i,a)=>{t>=6e3||i<=.05||(e[t*4]=n,e[t*4+1]=r,e[t*4+2]=i,e[t*4+3]=a,t++)};for(let e of this.drops){if(e.age<=0||e.into&&Math.hypot(e.into.x-e.x,e.into.y-e.y)<e.into.r*.75)continue;let{spread:t,height:r}=R(e.age),i=1-L(e.gone)**2,a=e.r*t*i;n(e.x,e.y,a,r*(e.leaving?i:1));let o=Math.hypot(e.vx,e.vy);if(o>1){let t=Math.min(1,o/(130*this.grain));for(let[i,s]of[[.55,.7],[1.1,.46],[1.55,.28]])n(e.x-e.vx/o*e.r*i*t,e.y-e.vy/o*e.r*i*t,a*s,r)}}return t}},B=120,V=13,H=24e5,U=.9,W=.45,G=.75,K=1.5,q=2.2,J=[`uRes`,`uPx`,`uLamp`,`uPower`,`uRelief`,`uMasks`,`uArt`,`uZones`,`uState`,`uWater`],Y=[o,M,[`p`]],X=[j,`
precision highp float;
varying vec2 q;
varying vec2 k;
void main(){
  float d=1.-dot(q,q);
  if(d<=0.)discard;
  gl_FragColor=vec4(-4.*d*q/(k.x*1.236),d*d,d*d*k.x*k.y);
}`,[`p`,`drop`]],Z=e=>e.getContext(`webgl2`,{antialias:!1,powerPreference:`high-performance`});async function Q(e){if($)return;let t=Z(e);t&&await c(t,[Y,X]),$=!0}var $=!1,ee=class{canvas;still;gl;form;resize;sight;onBroken;sprites=new Float32Array(24e3);levels=new Uint8Array(128);uniforms;programs;buffer=null;pool=null;zones;water;state={coated:new Set,selected:new Set,hovered:null};raf=0;last=0;quality=1;slowTime=0;slowFrames=-14;visible=!1;wetDirty=!0;lamp={x:250,y:150};aim={x:250,y:150};sweep=null;touched=0;constructor(e,t,n,r){this.canvas=e,this.still=r.still,this.onBroken=r.onBroken;let i=Z(e);if(!i||!(i.getExtension(`EXT_color_buffer_float`)??i.getExtension(`EXT_color_buffer_half_float`)))throw Error(`WebGL is unavailable`);this.gl=i,this.form=n,this.zones=C(t).map(({id:e,box:t},n)=>({id:e,box:t,zone:n+1,coated:!1,coat:0,sel:0,hov:0,film:0,hold:0,waiting:!1})),this.setup(),this.measure(),this.water=this.newWater(),this.set(r.state),this.still||(this.sweep={from:{x:60,y:60},path:[{x:420,y:330},{x:760,y:150},{x:250,y:165}],time:0}),this.draw(),this.resize=new ResizeObserver(()=>{let e=this.grain();this.measure()&&((Math.abs(this.grain()/this.poured-1)>.15||Math.abs(e/this.poured-1)>.15)&&this.relay(),this.wetDirty=!0,this.draw(),this.wake())}),this.resize.observe(e),this.sight=new IntersectionObserver(([e])=>{this.visible=(e?.intersectionRatio??0)>.45,this.visible&&this.wake()},{threshold:[0,.5]}),this.sight.observe(e),e.addEventListener(`webglcontextlost`,this.onLost)}destroy(){cancelAnimationFrame(this.raf),this.resize.disconnect(),this.sight.disconnect(),this.canvas.removeEventListener(`webglcontextlost`,this.onLost);let{canvas:e,gl:t}=this;setTimeout(()=>{e.isConnected||t.getExtension(`WEBGL_lose_context`)?.loseContext()})}set(e){this.state=e;let t=[];for(let n of this.zones){let r=e.coated.has(n.id);r!==n.coated&&(n.coated=r,r?t.push(n):(n.waiting=!1,this.water.dry(n.zone)))}for(let e of t)e.waiting=!0;this.still&&this.finish(),this.wake()}point(e){let t=this.canvas.getBoundingClientRect(),n=e.pointerType===`touch`?26:0;this.aim={x:u.x+(e.clientX-t.left)/t.width*u.width,y:u.y+(e.clientY-n-t.top)/t.height*u.height},this.sweep=null,this.touched=e.pointerType===`touch`?0:performance.now(),this.wake()}grain(){return Math.min(2.1,u.width/Math.max(1,this.canvas.clientWidth))}poured=1;newWater(){let{zones:e,relief:t}=this.form,n=(e,t)=>{let n=Math.floor(e-u.x),r=Math.floor(t-u.y);return n<0||r<0||n>=u.width||r>=u.height?-1:r*u.width+n};return this.poured=this.grain(),new z({zoneAt:(t,r)=>e[n(t,r)]??0,slopeAt:(e,n)=>{let r=(Math.floor((n-u.y)/2)*p+Math.floor((e-u.x)/2))*4;return[t[r]??0,t[r+1]??0]}},this.poured)}relay(){this.water=this.newWater();for(let e of this.zones)e.coated&&!e.waiting&&this.water.pour(e);this.water.settle()}finish(){for(let e of this.zones)e.waiting&&this.water.pour(e),e.waiting=!1,e.coat=+!!e.coated,e.film=0;this.water.settle(),this.wetDirty=!0}raining=!1;rain(){let e=this.zones.filter(e=>e.waiting);if(e.length===0){this.raining=!1;return}let t=({box:e})=>({x:e.x+e.width/2,y:e.y+e.height/2}),n=Math.min(...e.map(e=>e.box.x)),r=performance.now();for(let t of e.toSorted((e,t)=>e.box.x-t.box.x)){if(performance.now()-r>5)break;t.waiting=!1,this.water.pour(t,e.length>1?(t.box.x-n)/1900:0)}for(let n of this.zones){if(n.coated)continue;let r=t(n);Math.min(...e.map(e=>Math.hypot(Math.max(0,e.box.x-r.x,r.x-e.box.x-e.box.width),Math.max(0,e.box.y-r.y,r.y-e.box.y-e.box.height))))<330&&(n.hold=G)}if(performance.now()-this.touched>900&&!this.raining){let n=e.map(t).sort((e,t)=>e.x-t.x),[r,i]=[n[0],n.at(-1)];if(r&&i){let t=e.length>1?0:46,n=[{x:r.x-t,y:r.y-30},{x:(r.x+i.x)/2+t,y:(r.y+i.y)/2+34},{x:e.length>1?r.x+(i.x-r.x)*.3:r.x-12,y:r.y-26}];this.sweep={from:{...this.lamp},path:n,time:0}}}this.raining=!0}onLost=()=>{cancelAnimationFrame(this.raf),this.raf=0,this.onBroken()};texture(e,t,n=!1){let{gl:r}=this;r.activeTexture(r.TEXTURE0+e);let i=r.createTexture();return r.bindTexture(r.TEXTURE_2D,i),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,n?r.LINEAR_MIPMAP_LINEAR:t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),i}setup(){let{gl:e,form:t}=this,n=i(e,...Y),r=i(e,...X);this.programs={car:n,drop:r},this.uniforms=Object.fromEntries(J.map(t=>[t,e.getUniformLocation(n,t)])),e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.texture(0,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,p,m,0,e.RGBA,e.FLOAT,t.relief),this.texture(1,e.LINEAR,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.masks),e.generateMipmap(e.TEXTURE_2D),this.texture(2,e.LINEAR,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t.art),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.generateMipmap(e.TEXTURE_2D),this.texture(3,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.R8,u.width,u.height,0,e.RED,e.UNSIGNED_BYTE,t.zones),this.texture(4,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,32,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let a=this.texture(5,e.LINEAR);this.pool={texture:a,frame:e.createFramebuffer()},e.useProgram(n),[`uRelief`,`uMasks`,`uArt`,`uZones`,`uState`,`uWater`].forEach((t,n)=>e.uniform1i(this.uniforms[t],n)),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.buffer=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferData(e.ARRAY_BUFFER,this.sprites.byteLength,e.DYNAMIC_DRAW),e.vertexAttribPointer(1,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1)}measure(){let{canvas:e,gl:t,pool:n}=this,{clientWidth:r,clientHeight:i}=e;if(!r||!i||t.isContextLost()||!n)return!1;let a=Math.min(devicePixelRatio||1,2),o=Math.min(1,Math.sqrt(H/(r*i*a*a))),s=Math.round(r*a*o*this.quality),c=Math.round(i*a*o*this.quality);return e.width===s&&e.height===c&&!this.wetDirty?!1:(e.width=s,e.height=c,t.activeTexture(t.TEXTURE5),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,c,0,t.RGBA,t.HALF_FLOAT,null),t.bindFramebuffer(t.FRAMEBUFFER,n.frame),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n.texture,0),t.bindFramebuffer(t.FRAMEBUFFER,null),this.wetDirty=!0,!0)}wake(){!this.raf&&this.visible&&!this.gl.isContextLost()&&(this.raf=requestAnimationFrame(this.frame))}frame=e=>{if(this.raf=0,!this.visible){this.last=0;return}let t=this.last?e-this.last:16,n=Math.min(t,50)/1e3;this.last=e,this.adapt(t),this.rain();let r=!1,i=(e,t,i)=>e===t||(r=!0,this.still)?t:e<t?Math.min(t,e+n/i):Math.max(t,e-n/i);for(let e of this.zones)e.coat=i(e.coat,+!!e.coated,e.coated?U:W),e.sel=i(e.sel,+!!this.state.selected.has(e.id),.18),e.hov=i(e.hov,+(this.state.hovered===e.id),.14),e.hold>0?(e.hold=Math.max(0,e.hold-n),e.film=e.coated?e.film:Math.min(1,e.film+n/.28),r=!0):e.film=i(e.film,0,e.coated?.3:K);this.water.advance(n)&&(this.wetDirty=!0,r=!0),this.sweep&&(r=!0,this.follow(this.sweep,n));let a=this.aim.x-this.lamp.x,o=this.aim.y-this.lamp.y;if(this.still||Math.abs(a)+Math.abs(o)<.3)this.lamp=this.aim;else{let e=1-Math.exp(-n*V);this.lamp={x:this.lamp.x+a*e,y:this.lamp.y+o*e},r=!0}r||(this.wetDirty=!0),this.draw(),r?this.wake():(this.last=this.slowTime=0,this.slowFrames=-14)};follow(e,t){e.time+=t;let n=Math.min(1,e.time/q),r=n*n*(3-2*n),[i,a,o]=e.path;if(!i||!a||!o)return;let s=1-r,c=t=>s**3*e.from[t]+3*s*s*r*i[t]+3*s*r*r*a[t]+r**3*o[t];this.aim={x:c(`x`),y:c(`y`)},n>=1&&(this.sweep=null)}adapt(e){e>250||(this.slowFrames++,this.slowFrames<=0||(this.slowTime+=e,this.slowFrames<24||(this.slowTime/this.slowFrames>28&&this.quality>.45&&(this.quality*=.75,this.measure()),this.slowTime=this.slowFrames=0)))}drawWater(){let{gl:e,pool:t}=this;if(!t)return;let n=this.water.write(this.sprites);e.bindFramebuffer(e.FRAMEBUFFER,t.frame),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),n>0&&(e.useProgram(this.programs.drop),e.bindBuffer(e.ARRAY_BUFFER,this.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,this.sprites,0,n*4),e.enableVertexAttribArray(1),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n),e.disable(e.BLEND),e.disableVertexAttribArray(1)),e.bindFramebuffer(e.FRAMEBUFFER,null)}draw(){let{gl:e,uniforms:t,canvas:n,levels:r}=this;if(!e.isContextLost()){this.wetDirty&&=(e.activeTexture(e.TEXTURE6),this.drawWater(),!1);for(let{zone:e,coat:t,sel:n,hov:i,film:a}of this.zones){let o=e=>Math.round(255*e*e*(3-2*e));r.set([o(t),o(n),o(i),Math.round(a*255)],e*4)}e.activeTexture(e.TEXTURE4),e.texSubImage2D(e.TEXTURE_2D,0,0,0,32,1,e.RGBA,e.UNSIGNED_BYTE,r),e.useProgram(this.programs.car),e.viewport(0,0,n.width,n.height),e.uniform2f(t.uRes,n.width,n.height),e.uniform1f(t.uPx,u.width/n.width),e.uniform3f(t.uLamp,this.lamp.x,this.lamp.y,B),e.uniform1f(t.uPower,1),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}},te=e();function ne({body:e,onReady:t,coated:n,selected:r,hovered:i}){let o=l.useRef(null),s=l.useRef(null),c=l.useRef({coated:n,selected:r,hovered:i}),u=l.useRef(t);return l.useEffect(()=>{u.current=t}),l.useEffect(()=>{c.current={coated:n,selected:r,hovered:i},s.current?.set(c.current)},[n,r,i]),l.useEffect(()=>{let t=o.current,n=t?.parentElement;if(!t||!n)return;let r=null,i=!1,l=e=>r?.point(e);return(async()=>{let[n]=await Promise.all([O(e),Q(t)]);i||(r=new ee(t,a[e],n,{still:matchMedia(`(prefers-reduced-motion: reduce)`).matches,state:c.current,onBroken:()=>u.current(!1)}),s.current=r,u.current(!0),D())})().catch(e=>{i||u.current(!1)}),n.addEventListener(`pointermove`,l),n.addEventListener(`pointerdown`,l),()=>{i=!0,n.removeEventListener(`pointermove`,l),n.removeEventListener(`pointerdown`,l),s.current=null,r?.destroy()}},[e]),te.jsx(`canvas`,{ref:o,className:`car-live-canvas`,"aria-hidden":`true`})}export{ne as default};