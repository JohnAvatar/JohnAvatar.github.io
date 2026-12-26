const $=s=>document.querySelector(s), audio=$('#radio');
let current=0, page=0, three=null;
function el(tag,props,parent){const e=Object.assign(document.createElement(tag),props);if(parent)parent.append(e);return e}
function status(msg){$('#now').hidden=!msg;$('#now span').textContent=msg}
function play(name,url){
  if(!url.startsWith('https:')){leave(()=>open(url,'_blank'));return}
  audio.src=url;status('Tuning '+name+'…');
  audio.onplaying=()=>status('Playing '+name);
  audio.onerror=()=>status(name+' did not play. Try another station.');
  audio.play().catch(()=>status(name+' could not start. Select it again.'));
}
function stop(){audio.onerror=null;audio.pause();audio.removeAttribute('src');status('')}
$('#now button').onclick=stop;
function leave(fn){const s=three&&three.renderer.xr.getSession();s?s.end().then(fn):fn()}
function show(i){
  current=i;const s=SITE[i],c=$('#content');c.textContent='';
  el('h2',{textContent:s.title},c);
  s.text.forEach(t=>el('p',{textContent:t},c));
  (s.images||[]).forEach(m=>{const g=el('img',{alt:s.title,src:m.file},c);g.onerror=()=>{g.onerror=()=>g.remove();g.src=m.url}});
  const ul=el('ul',{},c);
  s.links.forEach(([t,u])=>el('a',{className:'btn',textContent:t,href:u,target:u.startsWith('mailto')?'_self':'_blank',rel:'noopener'},el('li',{},ul)));
  if(s.id==='radio'){
    const q=el('input',{placeholder:'Search stations','ariaLabel':'Search stations'});c.insertBefore(q,ul);
    const list=()=>{ul.textContent='';STATIONS.filter(x=>x[0].toLowerCase().includes(q.value.toLowerCase())).forEach(([n,u])=>el('button',{textContent:n+(u.startsWith('https:')?'':' ↗'),onclick:()=>play(n,u)},el('li',{},ul)))};
    q.oninput=list;list();
  }
  if(s.id==='contact'){
    const f=el('form',{},c);
    f.innerHTML='<input name="n" placeholder="Name" aria-label="Name" required><input name="s" placeholder="Subject" aria-label="Subject" required><textarea name="m" rows="4" placeholder="Message" aria-label="Message" required></textarea><button>Open in your email app</button>';
    f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href='mailto:JohnAvatar@JohnAvatar.com?subject='+encodeURIComponent(d.get('s'))+'&body='+encodeURIComponent(d.get('m')+'\n\nFrom '+d.get('n'))};
  }
  [...$('#nav').children].forEach((b,n)=>b.setAttribute('aria-current',n===i));
  history.replaceState(null,'','#'+s.id);
  if(three)three.face(i);
}
SITE.forEach((s,i)=>el('button',{textContent:i?s.title:'Home',onclick:()=>{$('#drawer').classList.remove('closed');$('#fold').textContent='Hide panel';show(i)}},$('#nav')));
$('#fold').onclick=()=>{const c=$('#drawer').classList.toggle('closed');$('#fold').textContent=c?'Show panel':'Hide panel';three&&three.resize()};

function scene3d(){
  const T=THREE, canvas=$('#stage');
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.xr.enabled=true;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(65,1,.1,100);
  camera.position.set(0,1.6,0);camera.rotation.order='YXZ';scene.add(camera);
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glow=(color,opacity)=>({color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false});
  // stage floor: grid and projector rings
  const grid=new T.GridHelper(30,30,0x5ef2ff,0x3b2a8c);grid.material.opacity=.35;grid.material.transparent=true;scene.add(grid);
  [1,1.25,3.6].forEach((r,i)=>{const m=new T.Mesh(new T.RingGeometry(r,r+.025,96),new T.MeshBasicMaterial({...glow(i%2?0xff5fd2:0x5ef2ff,.8),side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.01;scene.add(m)});
  // holographic avatar bust made of points
  const pts=[],v=new T.Vector3();
  for(let i=0;i<2600;i++){
    v.randomDirection?v.randomDirection():v.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();
    if(i<1400)pts.push(v.x*.3,v.y*.38+.45,v.z*.32);
    else pts.push(v.x*.65,Math.abs(v.y)*.4-.35,v.z*.3);
  }
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  const bust=new T.Points(bg,new T.PointsMaterial({...glow(0x5ef2ff,.9),size:.018}));
  bust.position.set(0,3,-4.2);scene.add(bust);
  const orbit=new T.Mesh(new T.TorusGeometry(.85,.008,8,90),new T.MeshBasicMaterial(glow(0xff5fd2,.9)));bust.add(orbit);
  const star=[];for(let i=0;i<900;i++)star.push((Math.random()-.5)*24,Math.random()*9,(Math.random()-.5)*24);
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(star,3));
  const dust=new T.Points(sg,new T.PointsMaterial({...glow(0xbfc8ff,.6),size:.025}));scene.add(dust);
  // hologram panels
  function rows(s){
    if(s.id==='radio'){
      const live=STATIONS.filter(x=>x[1].startsWith('https:')), n=Math.ceil(live.length/5);
      return live.slice(page%n*5,page%n*5+5).map(([t,u])=>[t,()=>play(t,u)]).concat([['More stations',()=>{page++;draw(3)}],['Stop radio',stop]]);
    }
    return s.links.slice(0,7).map(([t,u])=>[t,()=>leave(()=>{u.startsWith('mailto')?location.href=u:open(u,'_blank')||(location.href=u)})]);
  }
  const panels=SITE.map((s,i)=>{
    const c=el('canvas',{width:800,height:800}), tex=new T.CanvasTexture(c);
    const m=new T.Mesh(new T.PlaneGeometry(1.55,1.55),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}));
    const a=i*Math.PI*.4;m.position.set(Math.sin(a)*2.7,1.45,-Math.cos(a)*2.7);m.rotation.y=-a;
    m.userData={i,c,tex,a};scene.add(m);return m;
  });
  function draw(i,hover=-1){
    const {c,tex}=panels[i].userData,g=c.getContext('2d'),s=SITE[i];
    g.clearRect(0,0,800,800);g.fillStyle='rgba(28,30,90,.72)';g.fillRect(0,0,800,800);
    g.fillStyle='rgba(94,242,255,.07)';for(let y=0;y<800;y+=8)g.fillRect(0,y,800,2);
    g.fillStyle='#5ef2ff';g.fillRect(0,0,800,7);g.fillStyle='#ff5fd2';g.fillRect(0,793,800,7);
    g.font='800 70px Syne, sans-serif';g.fillStyle='#ff5fd2';g.fillText(s.title,37,110,720);g.fillStyle='#eef4ff';g.fillText(s.title,40,110,720);
    g.font='32px "Atkinson Hyperlegible", sans-serif';
    rows(s).forEach(([t],n)=>{const y=165+n*86;g.fillStyle=n===hover?'#5ef2ff':'rgba(94,242,255,.14)';g.fillRect(40,y,720,70);g.fillStyle=n===hover?'#07061a':'#eef4ff';g.fillText(t,62,y+46,680)});
    tex.needsUpdate=true;
  }
  panels.forEach((_,i)=>draw(i));document.fonts.ready.then(()=>panels.forEach((_,i)=>draw(i)));
  // pointing and selecting (mouse, touch, VR controllers)
  const ray=new T.Raycaster();let yaw=0,pitch=0,target=0,hot='';
  function pick(){
    const h=ray.intersectObjects(panels)[0];if(!h)return null;
    const y=(1-h.uv.y)*800,n=Math.floor((y-165)/86),i=h.object.userData.i;
    return {i,row:n>=0&&n<rows(SITE[i]).length&&(y-165)%86<70?n:-1};
  }
  function hover(p){const k=p?p.i+':'+p.row:'';if(k===hot)return;if(hot)draw(+hot.split(':')[0]);hot=k;if(p)draw(p.i,p.row);canvas.style.cursor=p?'pointer':'grab'}
  function select(p){if(!p)return;if(p.row>=0){rows(SITE[p.i])[p.row][1]();draw(p.i)}else if(!renderer.xr.isPresenting)show(p.i)}
  const aim=e=>ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera);
  let down=null;
  canvas.onpointerdown=e=>{down={x:e.clientX,y:e.clientY,yaw,pitch,moved:false};canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{
    if(!down){aim(e);hover(pick());return}
    const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)>6)down.moved=true;
    if(down.moved){yaw=target=down.yaw+dx*.004;pitch=Math.max(-.6,Math.min(.6,down.pitch+dy*.003))}
  };
  canvas.onpointerup=e=>{if(down&&!down.moved){aim(e);select(pick())}down=null};
  canvas.onpointercancel=()=>down=null;
  const fromController=c=>{ray.ray.origin.setFromMatrixPosition(c.matrixWorld);ray.ray.direction.set(0,0,-1).transformDirection(c.matrixWorld)};
  const hands=[0,1].map(n=>{
    const c=renderer.xr.getController(n);scene.add(c);
    c.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(0,0,-3)]),new T.LineBasicMaterial({color:0x5ef2ff})));
    c.addEventListener('select',()=>{fromController(c);select(pick())});return c;
  });
  function resize(){
    const w=innerWidth,h=innerHeight,open=!$('#drawer').classList.contains('closed');
    renderer.setSize(w,h,false);canvas.style.width=w+'px';canvas.style.height=h+'px';
    camera.aspect=w/h;camera.fov=w<h?Math.min(95,2*Math.atan(.36*h/w)*180/Math.PI):65;
    if(open)camera.setViewOffset(w,h,w>760?203:0,w>760?0:h*.22,w,h);else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  addEventListener('resize',resize);resize();
  renderer.setAnimationLoop(t=>{
    if(!renderer.xr.isPresenting){yaw+=(target-yaw)*(calm?1:.08);camera.rotation.set(pitch,yaw,0)}
    else{let p=null;hands.forEach(c=>{if(c.visible){fromController(c);p=pick()||p}});hover(p)}
    if(!calm){bust.rotation.y=Math.sin(t*.0005)*.8;orbit.rotation.set(t*.0007,t*.0004,0);dust.rotation.y=t*.00001;panels.forEach((m,i)=>m.position.y=1.45+Math.sin(t*.001+i)*.025)}
    renderer.render(scene,camera);
  });
  // VR button
  const b=$('#vr'),none=()=>b.textContent='VR needs a headset and https';
  if(navigator.xr)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{
    if(!ok)return none();
    b.disabled=false;b.textContent='Enter VR';
    b.onclick=async()=>{
      const cur=renderer.xr.getSession();if(cur)return cur.end();
      const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
      camera.clearViewOffset();camera.rotation.set(0,0,0);await renderer.xr.setSession(s);
      b.textContent='Exit VR';s.addEventListener('end',()=>{b.textContent='Enter VR';setTimeout(resize,0)});
    };
  },none);else none();
  return {renderer,resize,face(i){const a=panels[i].userData.a;target=a+Math.round((yaw-a)/(2*Math.PI))*2*Math.PI;pitch=0}};
}
try{three=scene3d()}catch(e){console.error(e);$('#vr').textContent='3D unavailable in this browser'}
show(Math.max(0,SITE.findIndex(s=>'#'+s.id===location.hash)));
