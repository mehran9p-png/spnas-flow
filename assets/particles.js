/* SPNAS • point sculpture renderer. No remote assets. */
const SPFX=(()=>{
'use strict'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const low=matchMedia('(max-width:740px), (pointer:coarse)').matches

const tau=Math.PI*2
const titles={roblox:'Roblox',youtube:'YouTube',spnas:'SPNAS',chatgpt:'ChatGPT',gemini:'Gemini',claude:'Claude',perplexity:'Perplexity',music:'موسیقی',gift:'کارت هدیه',developer:'توسعه',learning:'یادگیری',design:'طراحی',team:'کار تیمی',office:'ابزار اداری',security:'امنیت',premium:'اشتراک',sale:'تخفیف‌ها',best:'پرفروش‌ها',blog:'مجله'}
const inks={spnas:'#d4acff',chatgpt:'#73f7d1',gemini:'#97acff',claude:'#ffab7b',perplexity:'#72e5fa',roblox:'#a4beff',youtube:'#ff8094',music:'#ff92ca',gift:'#fdbbd7',developer:'#84cfff',learning:'#ffcd83',design:'#f997c2',team:'#7adfcf',security:'#96eadf',sale:'#ffa493'}
const logos={chatgpt:'openai',gemini:'gemini-color',claude:'claude-color',perplexity:'perplexity-color'}
Object.assign(logos,{'apple-music':'apple-music','youtube-premium':'youtube-premium',roblox:'roblox',spotify:'spotify',surfshark:'surfshark',windscribe:'windscribe'})
Object.assign(inks,{'apple-music':'#ff94c2','youtube-premium':'#ff9399',spotify:'#66edac',surfshark:'#42e5df',windscribe:'#60b7ff'})
Object.assign(titles,{'apple-music':'Apple Music','youtube-premium':'YouTube Premium',spotify:'Spotify',surfshark:'Surfshark',windscribe:'Windscribe'})
const paths={
spnas:'M85 8H34L6 36l20 20h33L48 67H11L0 87H57L89 55 69 36H37l9-10h29z M99 80a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
developer:'M28 17L0 50l28 33 10-10-19-23 19-23zM72 17l28 33-28 33-10-10 19-23-19-23zM53 7h12L47 93H35z',
gift:'M4 27H96V45H4z M9 50H46V91H9z M54 50H91V91H54z M48 28C-10 29 28 -28 50 17C73 -28 111 29 52 28Z M42 21Q20 21 29 11Q34 7 42 21 M58 21Q80 21 71 11Q66 7 58 21',
learning:'M0 33L50 9 100 33 50 57Z M19 49L50 64 81 49V71Q50 96 19 71Z M91 38H97V70H91Z',
design:'M50 0L95 55 66 84H34L5 55Z M44 10V42a12 12 0 1 0 12 0V10Z M32 88H68V99H32Z',
security:'M50 2L91 18Q95 76 50 99Q5 76 9 18Z M26 50L44 68 76 36 68 28 44 52 34 42Z',
office:'M6 24H94V48H6Z M10 53H43V61H57V53H90V85H10Z M28 21V10H72V21H62V17H38V21Z',
team:'M50 9a15 15 0 1 0 .1 0M17 25a10 10 0 1 0 .1 0M83 25a10 10 0 1 0 .1 0M24 84Q24 44 50 44Q76 44 76 84Z M0 75Q0 45 26 52L18 75Z M100 75Q100 45 74 52L82 75Z',
premium:'M3 23L28 42 50 8 72 42 97 23 85 77H15Z M16 83H84V92H16Z',
best:'M50 3L65 34 99 39 74 63 80 96 50 79 20 96 26 63 1 39 35 34Z',
sale:'M16 82L78 8 87 17 25 91Z M23 9a16 16 0 1 0 .1 0M77 58a16 16 0 1 0 .1 0',
blog:'M4 16Q25 9 47 22V89Q23 77 4 84Z M96 16Q75 9 53 22V89Q77 77 96 84Z'
}
const cache=new Map()
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}

const PI=Math.PI, clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h)), easing=x=>(x=clamp(x),x*x*(3-2*x))
const size=low?108:184, count=size*size, samples=size*size
// Indexed surfaces, with normals and independent rigid groups for the masonry.
function build(key){
 const T=window.THREE
 const pieces=[], rng=random(842)
 function put(geo,x,y,z,tone=1,rx=0,ry=0,rz=0,group=0){
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  pieces.push([geo,tone,group])
 }
 const box=(x,y,z,w,h,d,v=1,roll=0,g=0)=>put(new T.BoxGeometry(w,h,d),x,y,z,v,0,0,roll,g)
 const drum=(x,y,z,r,h,v=1,g=0,top=r)=>put(new T.CylinderGeometry(top,r,h,32),x,y,z,v,0,0,0,g)
 const sphere=(x,y,z,a,b,c,v=1,roll=0,g=0)=>put(new T.SphereGeometry(1,36,22).scale(a,b,c),x,y,z,v,0,0,roll,g)
 const tube=(pts,r,v=1)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),52,r,12,false),0,0,0,v)
 const rounded=(x,y,z,w,h,d,r,v=1,angle=0)=>{
  const s=new T.Shape(),l=-w/2,b=-h/2
  s.moveTo(l+r,b);s.lineTo(-l-r,b);s.quadraticCurveTo(-l,b,-l,b+r);s.lineTo(-l,-b-r);s.quadraticCurveTo(-l,-b,-l-r,-b);s.lineTo(l+r,-b);s.quadraticCurveTo(l,-b,l,-b-r);s.lineTo(l,b+r);s.quadraticCurveTo(l,b,l+r,b)
  put(new T.ExtrudeGeometry(s,{depth:d,bevelThickness:r*.23,bevelSize:r*.16,bevelSegments:4}),x,y,z-d/2,v,0,0,angle)
 }
 if(key==='music'){
  const arch=[]
  for(let i=0;i<=24;i++){let a=PI*i/24;arch.push([.764*Math.cos(a),.04+.84*Math.sin(a),0])}
  for(let z of [-.094,0,.094])tube(arch.map(p=>[p[0],p[1],z]),.072,z?1:.62)
  for(let s of [-1,1]){
   for(let z of [-.12,.12])tube([[.76*s,.08,z],[.79*s,-.14,z],[.84*s,-.32,z],[.77*s,-.45,z]],.038,.86)
   box(.768*s,.037,0,.115,.22,.35,.67,0)
   sphere(.703*s,-.405,0,.215,.423,.357,.8,s*-.23)
   put(new T.TorusGeometry(.298,.091,16,56).scale(1,1.15,1),.59*s,-.436,0,.86,0,PI/2,-s*.23)
   put(new T.CylinderGeometry(.251,.246,.05,48),.877*s,-.36,0,1.07,0,0,PI/2-s*.23)
   put(new T.TorusGeometry(.204,.013,8,50),.916*s,-.351,0,.46,0,PI/2,-s*.23)
  }
 }else if(key==='roblox'||key==='youtube'){
  const s=new T.Shape(),hole=new T.Path()
  if(key==='roblox'){
   s.moveTo(-.72,-.72);s.lineTo(.72,-.72);s.lineTo(.72,.72);s.lineTo(-.72,.72);s.closePath()
   hole.moveTo(-.21,-.21);hole.lineTo(-.21,.21);hole.lineTo(.21,.21);hole.lineTo(.21,-.21);hole.closePath()
  }else{
   s.moveTo(0,.64);s.bezierCurveTo(.92,.64,.99,.64,.99,0);s.bezierCurveTo(.99,-.64,.92,-.64,0,-.64);s.bezierCurveTo(-.92,-.64,-.99,-.64,-.99,0);s.bezierCurveTo(-.99,.64,-.92,.64,0,.64)
   hole.moveTo(-.18,-.34);hole.lineTo(.39,0);hole.lineTo(-.18,.34);hole.closePath()
  }
  s.holes.push(hole)
  put(new T.ExtrudeGeometry(s,{depth:.13,bevelThickness:.045,bevelSize:.034,bevelSegments:6,curveSegments:26}),0,0,-.065,1.08)
 }else if(key==='gift'){
  rounded(0,0,0,1.92,1.17,.085,.096,.88)
  box(0,.295,.062,1.93,.196,.035,.23)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)box(-.824+i*.085+j*.413,-.247,.062,.047,.084,.032,.31)
  for(let j=0;j<2;j++)rounded(-.629+j*.29,-.42,.054,.22,.067,.011,.01,.28)
  for(let j=0;j<3;j++)for(let i=0;i<2;i++)rounded(-.756+i*.122,.113-j*.068,.065,.114,.058,.019,.014,.45)
 }else return null

 const triangles=[],points=[]
 for(const [geo,tone,group] of pieces){
  const pos=geo.attributes.position.array,norm=geo.attributes.normal.array,ix=geo.index?.array,base=points.length/8
  for(let i=0;i<pos.length;i+=3)points.push(pos[i],pos[i+1],pos[i+2],norm[i],norm[i+1],norm[i+2],tone,group)
  for(let i=0;i<(ix?.length||pos.length/3);i++)triangles.push((base+(ix?ix[i]:i))*4)
  geo.dispose()
 }
 const result=new Float32Array(points)
 result.faces=new Uint32Array(triangles);result.tmp=new Float32Array(points.length/2)
 return result
}
function raster(model){
 const face=model.faces,t=model.tmp
 for(let j=0;j<face.length;j+=3){
  const a=face[j],b=face[j+1],c=face[j+2]
  const x=t[a],y=t[a+1],X=t[b],Y=t[b+1],u=t[c],v=t[c+1]
  const ax=X-x,ay=Y-y,bx=u-x,by=v-y,det=ax*by-ay*bx
  if(det>-.0001)continue
  const x0=Math.max(0,Math.ceil(Math.min(x,X,u))),x1=Math.min(size-1,Math.floor(Math.max(x,X,u)))
  const y0=Math.max(0,Math.ceil(Math.min(y,Y,v))),y1=Math.min(size-1,Math.floor(Math.max(y,Y,v)))
  const du=by/det,dv=-ay/det
  for(let line=y0;line<=y1;line++){
   let l=((x0-x)*by-(line-y)*bx)/det,k=(ax*(line-y)-ay*(x0-x))/det
   for(let xx=x0;xx<=x1;xx++,l+=du,k+=dv){
    if(l<-.00001||k<-.00001||l+k>1.00001)continue
    const id=line*size+xx,m=1-l-k,z=m*t[a+2]+l*t[b+2]+k*t[c+2]
    if(z<zbuf[id])continue
    zbuf[id]=z;ink[id]=m*t[a+3]+l*t[b+3]+k*t[c+3]
   }
  }
 }
}
async function relief(key){
 const side=300,c=document.createElement('canvas');c.width=c.height=side
 const ctx=c.getContext('2d',{willReadFrequently:true})
 if(logos[key]){
  const img=new Image(),src=assetPath('assets/brands/'+logos[key]+'.svg')
  img.src=src
  try{await img.decode();ctx.drawImage(img,8,8,284,284)}catch{return relief('spnas')}
 }else{
  ctx.translate(6,6);ctx.scale(2.88,2.88);ctx.fill(new Path2D(paths[key]||paths.spnas),'evenodd')
 }
 const a=ctx.getImageData(0,0,side,side).data
 const d=new Float32Array(side*side)
 for(let i=0;i<d.length;i++)d[i]=a[4*i+3]>100?99:0
 for(let n=0;n<2;n++)for(let j=side+1;j<d.length-side-1;j++){
  const i=n?d.length-1-j:j,s=n?-1:1
  d[i]=Math.min(d[i],d[i-s]+1,d[i-s*side]+1,d[i-s*(side+1)]+1.414,d[i-s*(side-1)]+1.414)
 }
 const pts=[]
 for(let i=0;i<d.length;i++)if(d[i]){
  let x=(i%side-150)/150,y=(150-Math.floor(i/side))/150
  let nx=d[i-1]-d[i+1],ny=d[i+side]-d[i-side]
  const len=Math.hypot(nx,ny)||1;nx/=len;ny/=len
  const bevel=clamp(d[i]/8),ang=(1-bevel)*1.44
  const z=.124+.039*Math.cos(ang)
  pts.push(x,y,z,nx*Math.sin(ang)+x*.16,ny*Math.sin(ang)+y*.16,Math.cos(ang),1,0)
  if(d[i]<1.5)for(let k=0;k<32;k++)pts.push(x,y,.125-.28*k/32,nx,ny,0,.75,0)
 }
 return new Float32Array(pts)
}
function shape(key){
 const k=key
 if(!cache.has(k)){
  if(cache.size>=6)cache.delete(cache.keys().next().value)
  cache.set(k,Promise.resolve(build(k)||relief(k)))
 }
 return cache.get(k)
}
// Screen-space point projection with occlusion, specular edges and a moving key light.
const zbuf=new Float32Array(count),ink=new Float32Array(count),out=new Float32Array(count)
function project(model,key,yaw,pitch,roll,zoom,time,ruin){
 const co=Math.cos(yaw),si=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll)
 const scale=size*.465*zoom,half=size*.5
 const lx=-.44+.32*Math.sin(time*.93),ly=.63,lz=.64
 zbuf.fill(-8);ink.fill(0)
 for(let i=0;i<model.length;i+=8){
  let x=model[i],y=model[i+1],z=model[i+2],nx=model[i+3],ny=model[i+4],nz=model[i+5]
  const nz0=nz*co-nx*si,nz1=nz0*cp+ny*sp
  if(!model.faces&&nz1<-.08)continue
  const xx=x*co+z*si,zz=z*co-x*si,yy=y*cp-zz*sp,depth=zz*cp+y*sp
  const perspective=scale/(1-depth*.13)
  const X=(half+(xx*cr-yy*sr)*perspective)|0,Y=(half-(xx*sr+yy*cr)*perspective)|0
  if(!model.faces&&(X<0||Y<0||X>=size||Y>=size))continue
  const id=X+Y*size
  if(!model.faces&&zbuf[id]>=depth)continue
  if(!model.faces)zbuf[id]=depth
  const a=nx*co+nz*si,b=ny*cp-nz0*sp
  const diffuse=Math.max(0,lx*a+ly*b+lz*nz1)
  let shine=Math.max(0,a*lx*.55+b*.34+nz1*.90)
  shine*=shine;shine*=shine;shine*=shine
  const rim=1-nz1
  const lum=Math.min(1,(.13+diffuse*.63+shine*.28+rim*rim*.35+.058*depth)*model[i+6])
  if(model.faces){
   const j=i>>1
   model.tmp[j]=half+(xx*cr-yy*sr)*perspective
   model.tmp[j+1]=half-(xx*sr+yy*cr)*perspective
   model.tmp[j+2]=depth;model.tmp[j+3]=lum
  }else ink[id]=lum
 }
 if(model.faces)raster(model)
 out.fill(0)
 for(let i=size+1;i<count-size-1;i++){
  let m=ink[i],t=ink[i-1]+ink[i+1]+ink[i-size]+ink[i+size]
  if(!m){if(!model.faces&&t>.58)m=t*.245;else continue}
  out[i]=m*.74+t*.065
 }
 return out
}

function surface(){
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true')
 const data=new Float32Array(count*3),light=new Float32Array(count)
 if(!broken&&window.THREE){
  try{
   const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power'})
   if(gl){
    const T=window.THREE,renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true}),scene=new T.Scene(),camera=new T.Camera(),geometry=new T.BufferGeometry()
    const pos=new T.BufferAttribute(data,3),lum=new T.BufferAttribute(light,1)
    geometry.setAttribute('position',pos);geometry.setAttribute('lum',lum)
    const uniforms={tint:{value:new T.Vector3()},res:{value:new T.Vector2()},radius:{value:1}}
    const mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms,
      vertexShader:'attribute float lum; varying float L;uniform vec2 res; uniform float radius;void main(){L=lum;gl_Position=vec4(position.x*2./res.x,-position.y*2./res.y,0.,1.);gl_PointSize=radius*position.z;}',
      fragmentShader:'varying float L;uniform vec3 tint;void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.31,.5,d);gl_FragColor=vec4(mix(tint,vec3(1.),smoothstep(.55,1.05,L)*.83),a*clamp(L*1.17,.06,1.));}'})
    const cloud=new T.Points(geometry,mat);cloud.frustumCulled=false;scene.add(cloud)
    return {engine:"webgl",canvas,data,light,resize(w,h,d){renderer.setPixelRatio(d);renderer.setSize(w,h,false);uniforms.res.value.set(w,h)},
     draw(w,h,d,r,rgb,total){geometry.setDrawRange(0,total);uniforms.radius.value=r*d;uniforms.tint.value.fromArray(rgb);pos.needsUpdate=lum.needsUpdate=true;renderer.render(scene,camera)}}
   }
  }catch{broken=true;return surface()}
 }

 const ctx=canvas.getContext('2d')
 let img,pixels
 const ramp=new Uint32Array(256)
 return {engine:'canvas',canvas,data,light,resize(w,h,d){
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  img=ctx.createImageData(canvas.width,canvas.height);pixels=new Uint32Array(img.data.buffer)
 },draw(w,h,d,r,rgb,total){
  pixels.fill(0)
  const W=canvas.width,H=canvas.height
  for(let i=0;i<256;i++){
   let l=clamp((i/255-.56)*1.62)
   const R=255*(rgb[0]+(1-rgb[0])*l),G=255*(rgb[1]+(1-rgb[1])*l),B=255*(rgb[2]+(1-rgb[2])*l)
   ramp[i]=R|(G<<8)|(B<<16)|(Math.min(255,i*1.35)<<24)
  }
  for(let i=0;i<total;i++){
   const j=i*3,x=data[j]*d+W/2,y=data[j+1]*d+H/2,radius=Math.max(.56,data[j+2]*r*d*.49)
   const L=clamp(light[i])*255,k=radius+.43
   if(x<k||y<k||x>=W-k-1||y>=H-k-1)continue
   for(let v=Math.ceil(y-k);v<=y+k;v++)for(let u=Math.ceil(x-k);u<=x+k;u++){
    const q=(x-u)*(x-u)+(y-v)*(y-v)
    if(q>k*k)continue
    const a=clamp(k-Math.sqrt(q))*L|0,idx=v*W+u
    if(a>(pixels[idx]>>>24)*.72)pixels[idx]=ramp[a]
   }
  }
  ctx.putImageData(img,0,0)
 }}
}
let gpu,broken=false,dispose=()=>{}
function stop(){dispose();dispose=()=>{}}
// Sample the actual silhouette once. Only animate during a transition.
let pinned=null
function mountHero(host,keys,change){
 const hero=host.closest('.hero'), field=document.createElement('div')
 field.className='sp-field'
 const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d')
 canvas.setAttribute('aria-hidden','true')
 field.append(canvas);host.replaceChildren(field);host.dataset.engine='canvas'
 const side=low?192:384, density=low?72:132, total=density*density
 canvas.width=canvas.height=side
 const models=new Map(), seed=random(5543)
 const offsets=Float32Array.from({length:total*2},()=>seed()-.5)
 function load(key){
  if(models.has(key))return models.get(key)
  const image=new Image()
  image.src=assetPath('assets/brands/'+logos[key]+'.svg')
  const promise=image.decode().then(()=>{
   const stamp=document.createElement('canvas')
   stamp.width=stamp.height=side
   const c=stamp.getContext('2d',{willReadFrequently:true})
   const width=side*.92
   c.drawImage(image,(side-width)/2,(side-width)/2,width,width)
   c.globalCompositeOperation='source-in'
   c.fillStyle=inks[key];c.fillRect(0,0,side,side)
   const data=c.getImageData(0,0,side,side),points=[]
   for(let y=0;y<side;y++)for(let x=0;x<side;x++){
    const i=(y*side+x)*4
    if(!data.data[i+3])continue
    data.data[i+3]*=seed()<.09?.12:.72+seed()*.28
    if(data.data[i+3]>120)points.push(y*side+x)
   }
   c.putImageData(data,0,0)
   const cloud=new Uint32Array(total)
   for(let i=0;i<total;i++)cloud[i]=points[Math.floor(i*points.length/total)]
   return {stamp,cloud,rgb:inks[key].slice(1).match(/../g).map(v=>parseInt(v,16))}
  })
  models.set(key,promise)
  return promise
 }
 const ctrl=new AbortController(), listen=(el,event,fn,opts={})=>el.addEventListener(event,fn,{signal:ctrl.signal,passive:true,...opts})
 let selected=-1,typing=false,alive=true,visible=false
 const search=hero.querySelector('.shop-search input')
 listen(search,'focus',()=>{typing=true;sync()})
 listen(search,'blur',()=>{typing=false;sync()})
 let current,next,lastPaint=0,serial=0,frame=0,timer=0,start=0,due=0,pausedAt=0
 const running=()=>alive&&visible&&!document.hidden&&(!current||!typing)
 function cancel(){clearTimeout(timer);cancelAnimationFrame(frame);timer=frame=0}
 function sync(){
  cancel()
  if(!running()){pausedAt ||= performance.now();return}
  if(pausedAt){
   const delay=performance.now()-pausedAt
   start+=delay;due+=delay;pausedAt=0
  }
  if(next)frame=requestAnimationFrame(draw)
  else if(!pinned&&current&&!reduced.matches)timer=setTimeout(()=>choose((selected+1)%keys.length),Math.max(0,due-performance.now()))
 }
 function draw(now){
  frame=0
  if(!running()||!next)return
  if(low&&current&&now-lastPaint<30){frame=requestAnimationFrame(draw);return}
  lastPaint=now
  const t=current&&!reduced.matches?clamp((now-start)/900):1
  ctx.clearRect(0,0,side,side)
  if(t>=1){
   current=next;next=null;ctx.globalAlpha=1;ctx.drawImage(current.stamp,0,0)
   host.dataset.settled=keys[selected];sync();return
  }
  const u=easing(t), spread=Math.sin(Math.PI*u), dot=side/density*1.08
  ctx.globalAlpha=Math.max(0,1-t*5);ctx.drawImage(current.stamp,0,0)
  ctx.globalAlpha=.88*Math.min(1,t*6,(1-t)*6);ctx.fillStyle='rgb('+next.rgb.map((v,i)=>Math.round(current.rgb[i]*(1-u)+v*u)).join(',')+')'
  for(let i=0;i<total;i++){
   const a=current.cloud[i],b=next.cloud[i]
   const x=(a%side)*(1-u)+(b%side)*u+spread*side*.44*offsets[2*i]
   const y=(a/side|0)*(1-u)+(b/side|0)*u+spread*side*.38*offsets[2*i+1]
   ctx.fillRect(x,y,dot,dot)
  }
  ctx.globalAlpha=clamp((t-.75)*4);ctx.drawImage(next.stamp,0,0)
  frame=requestAnimationFrame(draw)
 }
 async function choose(i){
  if(i===selected)return
  const ticket=++serial,key=keys[i]
  selected=i;cancel();next=null;delete host.dataset.settled
  host.dataset.form=key;hero.style.setProperty('--tone',inks[key]);change(i,key)
  try{
   const model=await load(key)
   if(!alive||ticket!==serial)return
   next=model;start=performance.now();due=start+4500
   pausedAt=running()?0:start
   sync()
   if(!reduced.matches)load(keys[(i+1)%keys.length]).catch(()=>{})
  }catch{
   if(!alive||ticket!==serial)return
   if(!current){
    const mark=new Path2D(paths.spnas)
    ctx.save();ctx.scale(side/118,side/118);ctx.translate(9,14);ctx.fillStyle='#281341';ctx.fill(mark);ctx.restore()
    current={rgb:[190,170,242],stamp:canvas,cloud:new Uint32Array(total).fill(Math.floor(side*side/2))}
   }
   next=null;due=performance.now()+4500;sync()
  }
 }
 function follow(e){
  const card=e.target.closest('.product-tile')
  if(!card||reduced.matches||(e.relatedTarget instanceof Node&&card.contains(e.relatedTarget)))return
  const idx=keys.indexOf(card.dataset.shape)
  if(idx>=0){pinned=keys[idx];clearTimeout(timer);choose(idx)}
 }
 for(const event of ['pointerover','pointerdown','focusin'])listen(hero.parentElement,event,follow)
 // Touching the artwork selects it. Text and price remain direct links.
 listen(hero.parentElement,'click',e=>{
  if(e.pointerType==='touch'&&e.target.closest('.product-tile .cardimage'))e.preventDefault()
 },{passive:false})
 listen(document,'visibilitychange',sync)
 listen(reduced,'change',sync)
 const observer=new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;sync()})
 observer.observe(hero)
 dispose=()=>{alive=false;cancel();observer.disconnect();ctrl.abort()}
 choose(Math.max(0,keys.indexOf(pinned)))
}
function mount(host,keys,{story=false,change=()=>{}}={}){
 stop()
 if(host.closest('.hero'))return mountHero(host,keys,change)
 const full=host.closest('.sp-shell'),home=full.classList.contains('hero'),root=document.createElement('div'),tools=document.createElement('div')
 const mobile=matchMedia('(max-width:740px)')
 root.className='sp-field';tools.className='sp-keys';tools.dir='ltr'
 host.classList.add('sp-cloud');host.replaceChildren(root,tools)
 if(!gpu)gpu=surface()
 const {canvas,data,light}=gpu
 host.dataset.engine=gpu.engine;root.innerHTML='<svg class="ribbon" viewBox="0 0 640 290" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:31},(_,i)=>'<path d="M-20 '+(182+i)+' C134 '+(360-6*i)+' 190 '+(38+i*6)+' 332 157 S537 '+(314-i*7)+' 670 '+(120+i*2)+'"/>').join('')+'</svg>'
 root.append(canvas)
 const ctrl=new AbortController(),on=(el,event,f)=>el.addEventListener(event,f,{passive:true,signal:ctrl.signal})
 const rng=random(827),seed=new Float32Array(count*4),previous=new Float32Array(count)
 for(let i=0;i<seed.length;i++)seed[i]=rng()-.5
 let w,h,d,alive=true,visible=true,frame=0,last=0,clock=0,selected=-1,ready=-1,model,key,serial=0,start=0
 let active=false,hover=false,x=0,y=0,dx=0,dy=0,prevX=0,prevY=0,pulse=-5,px=0,py=0
 let pause=reduced.matches,automatic=keys.length>1&&!pause,deadline=6,oldScroll=scrollY,travel=0,smooth=0
 const history=[],tint=[.9,.84,1]
 const button=(txt,title,fn)=>{
  const b=document.createElement('button');b.type='button';b.textContent=txt;b.title=title;b.setAttribute('aria-label',title);b.onclick=fn;tools.append(b);return b
 }
 function play(){
  if(!frame&&alive&&visible&&!document.hidden)frame=requestAnimationFrame(render)
 }
 function choose(i){
  if(selected===i)return
  selected=i
  const k=keys[i],ticket=++serial
  label.textContent=titles[k]||'SPNAS';host.dataset.form=k;delete host.dataset.settled
  host.style.setProperty('--ink-particle',inks[k]||inks.spnas)
  full.style.setProperty('--tone',inks[k]||inks.spnas)
  change(i,k)
  if(story){

   if(!pause)full.querySelector('.sp-narrative').animate([{opacity:.25,transform:'translateY(17px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'})
  }
  shape(k).then(points=>{
   if(!alive||serial!==ticket)return
   const same=model===points
   if(model&&!same)previous.set(out)
   else previous.fill(0)
   model=points;key=k;ready=i;start=performance.now()-(same?3000:0);deadline=clock+5.25


   play()
  })
 }
 function step(i,touch=true){
  if(touch)deadline=clock+6
  if(story){
   const el=full.parentElement
   const pos=el.getBoundingClientRect().top+scrollY-12+(el.offsetHeight-full.offsetHeight)*i/(keys.length-1)
   window.scrollTo({top:Math.max(0,pos),behavior:'instant'})
  }
  oldScroll=scrollY;choose(i)
 }
 const prev=()=>step((selected-1+keys.length)%keys.length),next=()=>step((selected+1)%keys.length)
 if(!home&&keys.length>1)button('‹','شکل قبلی',prev)
 const label=document.createElement('bdi');if(!home)tools.append(label)
 if(!home&&keys.length>1)button('›','شکل بعدی',next)
 function resize(){
  w=root.clientWidth;h=root.clientHeight;if(!w||!h)return
  d=Math.min(2,Math.max(devicePixelRatio,w<720?1.55:1.12));gpu.resize(w,h,d);play()
 }
 function scroll(){
  if(!alive)return
  if(story){
   const box=full.parentElement
   const n=clamp((12-box.getBoundingClientRect().top)/Math.max(1,box.offsetHeight-full.offsetHeight))*(keys.length-1)
   const pos=Math.round(n)
   travel=n-pos
   full.style.setProperty('--read',((n+1)*100/keys.length)+'%')
   if(pos!==selected){deadline=clock+6;choose(pos)}
  }else if(!pause){
   const top=full.getBoundingClientRect().top
   travel=clamp((95-top)/Math.max(150,full.offsetHeight))*.58
  }
  play()
 }
 function point(e){
  if(pause)return
  const bounds=root.getBoundingClientRect(),nx=e.clientX-bounds.left-w*.5,ny=e.clientY-bounds.top-h*.5
  if(!active){prevX=nx;prevY=ny}
  x=nx;y=ny;active=true
  const dist=Math.hypot(x-prevX,y-prevY)
  if(dist>1||!history.length){
   history.push({x,y,vx:clamp(x-prevX,-60,60),vy:clamp(y-prevY,-60,60),at:clock})
   if(history.length>9)history.shift()
  }
  prevX=x;prevY=y;play()
 }
 on(root,'pointermove',point);on(root,'pointerenter',e=>{hover=true;point(e)})
 on(root,'pointerdown',e=>{point(e);pulse=clock;px=x;py=y})
 on(root,'pointerup',e=>{if(e.pointerType==='touch'){active=false;hover=false}})
 on(root,'pointerleave',()=>{active=false;hover=false});on(root,'pointercancel',()=>{active=false;hover=false})
 on(window,'scroll',scroll);on(document,'visibilitychange',resume)
 function resume(){
  if(document.hidden||!visible){cancelAnimationFrame(frame);frame=0}
  else play()
 }
 on(reduced,'change',()=>{pause=reduced.matches;automatic=keys.length>1&&!pause;play()})
 on(canvas,'webglcontextlost',()=>{broken=true;gpu=surface();mount(host,keys,{story,change})})
 const ro=new ResizeObserver(resize);ro.observe(root)
 const io=new IntersectionObserver(v=>{visible=v[v.length-1].isIntersecting;resume()});io.observe(root)
 function render(ms){
  frame=0;if(!alive||!visible||!model||!w||!h||document.hidden)return
  const dt=Math.min(.12,(ms-last)/1000)
  if(!pause&&dt<(low?.029:.014)){play();return}
  last=ms;if(!pause)clock+=dt
  if(automatic&&!pause&&!hover&&clock>deadline&&ready===selected&&!document.querySelector('input:focus,textarea:focus,dialog[open]')){
   deadline=clock+6
   // Story playback must not scroll the visitor's document.
   choose((selected+1)%keys.length)
  }
  const elapsed=pause?3:(ms-start)/1000
  const phase=clamp(elapsed/1.22)
  const progress=easing(phase),turn=Math.sin(PI*progress)
  if(phase===1&&ready===selected&&host.dataset.settled!==key)host.dataset.settled=key
  const ease=1-Math.exp(-dt*7)
  dx+=((active?x/w:0)-dx)*ease;dy+=((active?y/h:0)-dy)*ease
  smooth+=(travel-smooth)*ease

  while(history.length&&clock-history[0].at>1.45)history.shift()
  const t=pause?.75:clock

  const yaw=(key==='music'?.52:key==='gift'?-.34:-.18)+Math.sin(t*.86)*.245+turn*.23+smooth*.92+(pause?0:dx*.94)
  const pitch=.04+Math.cos(t*.68)*.12+(pause?0:dy*.66)
  const roll=(key==='roblox'?-.245:key==='gift'?.22:key==='music'?-.18:0)+.036*Math.sin(t*.65)+turn*.21
  const zoom=(home ? .79 : .88)*(1+Math.abs(smooth)*.24+-turn*.09)
  const grid=project(model,key,yaw,pitch,roll,zoom,t,0)
  const area=Math.min(w*.93,h),scale=area/size
  const color=home?'#281047':full.classList.contains('clay')?'#ffd89d':inks[key]||'#c6a6ff'
  for(let j=0;j<3;j++){let v=parseInt(color.slice(1+j*2,3+j*2),16)/255;tint[j]+=(v-tint[j])*(pause?1:ease)}
  const radius=area*.184,shock=(clock-pulse)*1.24
  let n=0
  const moving=phase<1,ca=Math.cos(phase*4.8),sa=Math.sin(phase*4.8)
  for(let i=0;i<count;i++){
   const old=moving?previous[i]:0,now=grid[i]
   if(!old&&!now)continue
   const id=i*4,u=seed[id],v=seed[id+1],q=seed[id+2],z=seed[id+3]
   const X=i%size/size-.5,Y=(i/size|0)/size-.5
   let xx=X*area,yy=Y*area,L=now,energy=0
   if(moving){
    const f=clamp((phase-.35*(X+.5)-.065*Math.sin(Y*5)-.05*v-.09)/.47)
    const blend=f*f*(3-2*f),arc=4*blend*(1-blend)
    L=old+(now-old)*blend
    const crest=Math.sin(7*X+phase*4+q*.4)
    if(home){xx+=u*area*arc*.42;yy+=v*area*arc*.42}
    xx+=area*arc*(.105+.022*u+.032*Math.cos(Y*6))
    yy+=area*arc*(.122*crest-.59*Y+.047*v)
    energy=arc;L*=1+.34*arc
   }
   if(L<.023)continue
   if(!pause){
    let fx=0,fy=0,power=0
    for(let j=history.length-1;j>=0;j--){
     const b=history[j],sx=(xx-b.x)/radius,sy=(yy-b.y)/radius
     const dist=sx*sx+sy*sy;if(dist>1.6)continue
     const age=clock-b.at,k=clamp(1-dist*.625)**2*Math.exp(-age*2.7)
     if(k<power)continue
     power=k
     const a=age*6+q,spin=Math.sin(a),s=Math.cos(a)
     fx=k*(radius*(sx*.7-sy*.48+(u*s-v*spin)*.55)+b.vx*.65)
     fy=k*(radius*(sy*.7+sx*.48+(u*spin+v*s)*1.7-age*.38)+b.vy*.65)
    }
    if(shock<1){
     const rx=xx-px,ry=yy-py,len=Math.hypot(rx,ry)||1
     const ring=clamp(1-Math.abs(len/area-shock*.83)*6)*(1-shock)
     fx+=ring*area*(.095*rx/len+u*.06);fy+=ring*area*(.095*ry/len+v*.06);power+=ring
    }
    xx+=fx;yy+=fy;energy+=power
   }
   const j=n*3
   data[j]=xx;data[j+1]=yy;data[j+2]=(.29+L*.97+z*.07)*(1-.24*clamp(energy))
   light[n++]=home?clamp(.32+L*.47+energy*.12,0,.69):clamp(.16+L*.99+energy*.07)
  }
  // Diffuse field outside the sculpture. Bright motes follow elliptical paths.
  for(let i=0;i<(low?170:460)&&n<count;i++){
   const j=n*3,k=i*4,u=seed[k],v=seed[k+1],z=seed[k+3],a=t*(.07+z*.07)+i
   data[j]=w*(u*.97+.036*Math.cos(a));data[j+1]=h*(v*.96+.054*Math.sin(a))
   data[j+2]=.35+(z+.5)*.58;light[n++]=.10+.28*(.5+.5*Math.sin(i+t*1.8))
  }
  root.firstChild.style.transform="translateY("+(Math.sin(t*.85)*4+dy*12+turn*10)+"px) scaleY("+(1+turn*.18)+")";gpu.draw(w,h,d,Math.max(1.09,scale*1.12),tint,n)
  if(!pause)play()
 }
 dispose=()=>{alive=false;ctrl.abort();ro.disconnect();io.disconnect();cancelAnimationFrame(frame);canvas.remove()}
 choose(0);resize();if(story)requestAnimationFrame(()=>{if(alive){window.scrollTo({top:full.parentElement.getBoundingClientRect().top+scrollY-12,behavior:'instant'});scroll()}})
}
return {mount,stop,titles}
})()

window.flowReady=true
window.dispatchEvent(new Event('spnas-flow-ready'))
