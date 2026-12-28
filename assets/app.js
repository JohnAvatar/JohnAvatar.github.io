const $=s=>document.querySelector(s), audio=$('#radio');
let current=0, page=0, three=null;
const HUES=['#ff4fd8','#ffb02e','#47f59a','#3fd8ff','#b68cff'];
function el(tag,props,parent){const e=Object.assign(document.createElement(tag),props);if(parent)parent.append(e);return e}
function status(msg){$('#now').hidden=!msg;$('#now span').textContent=msg}
let attempt=0, timer, playing='';
function mark(u){
  playing=u;
  document.querySelectorAll('.stations button').forEach(b=>b.setAttribute('aria-current',b.dataset.u===u));
  three&&three.radio();
}
// a station may list several addresses: try each until one plays
function play(name,urls){
  const list=urls.split(' '), https=location.protocol==='https:';
  const go=n=>{
    const id=++attempt;clearTimeout(timer);
    if(n>=list.length){
      // Journeyscapes has no https link we know of, so fall back to its TuneIn player inside the page
      if(urls.includes('eagle.streemlion.com:4580')){audio.removeAttribute('src');status(name+': press ▶ in the player below.');
        el('iframe',{id:'tunein',src:'https://tunein.com/embed/player/s263706/',title:name+' player',allow:'autoplay'},$('#now'));return}
      audio.removeAttribute('src');mark('');status(name+(https&&list.some(u=>u.startsWith('http:'))?' cannot play on this secure (https) page.':' did not play. Try another station.'));return}
    const next=()=>{if(id===attempt)go(n+1)};
    audio.onerror=next;audio.onplaying=()=>{if(id===attempt){clearTimeout(timer);status('Playing '+name)}};
    audio.src=https?list[n].replace(/^http:/,'https:'):list[n];
    status('Tuning '+name+'…');timer=setTimeout(next,12000);
    audio.play().catch(e=>{if(e.name==='NotSupportedError')next()});
  };
  noPlayer();mark(urls);go(0);
}
function noPlayer(){const p=$('#tunein');if(p)p.remove()}
function stop(){noPlayer();attempt++;clearTimeout(timer);audio.onerror=audio.onplaying=null;audio.pause();audio.removeAttribute('src');status('');mark('')}
$('#now button').onclick=stop;
function leave(fn){const s=three&&three.renderer.xr.getSession();s?s.end().then(fn):fn()}
function show(i){
  current=i;const s=SITE[i],c=$('#content');c.textContent='';$('#drawer').style.setProperty('--cy',HUES[i]);
  el('h2',{textContent:s.title},c);
  s.text.forEach(t=>el('p',{textContent:t},c));
  (s.images||[]).forEach(m=>{const g=el('img',{alt:s.title,src:m.file},c);g.onerror=()=>{g.onerror=()=>g.remove();g.src=m.url}});
  const ul=el('ul',{},c);
  s.links.forEach(([t,u])=>el('a',{className:'btn',textContent:t,href:u,target:u.startsWith('mailto')?'_self':'_blank',rel:'noopener'},el('li',{},ul)));
  if(s.id==='apps')c.querySelectorAll('img').forEach(g=>c.append(g));
  if(s.id==='radio'){
    const q=el('input',{placeholder:'Search stations','ariaLabel':'Search stations'});c.insertBefore(q,ul);
    const count=el('p',{},c);c.insertBefore(count,ul);
    const list=()=>{ul.textContent='';const found=STATIONS.filter(x=>x[0].toLowerCase().includes(q.value.toLowerCase()));count.textContent='Showing '+found.length+' of '+STATIONS.length+' stations';found.forEach(([n,u])=>el('button',{textContent:(STATIONS.findIndex(x=>x[1]===u)+1)+'. '+n,onclick:()=>play(n,u),ariaCurrent:String(u===playing)},el('li',{},ul)).dataset.u=u)};
    q.oninput=list;list();
    ul.className='stations';ul.tabIndex=0;
    el('button',{textContent:'▲ Top of stations',className:'top',onclick:()=>{q.value='';list();ul.scrollTop=0;$('#drawer').scrollTop=0;page=0;three&&three.radio()}},c);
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
SITE.forEach((s,i)=>el('button',{textContent:i?s.title:'HOME',onclick:()=>{$('#drawer').classList.remove('closed');$('#fold').textContent='Hide panel';show(i)}},$('#nav')));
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
  [1,1.25,3.6].forEach((r,i)=>{const m=new T.Mesh(new T.RingGeometry(r,r+.025,96),new T.MeshBasicMaterial({...glow(HUES[i*2%5],.9),side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.01;scene.add(m)});
  // android: head, face and body with a hula hoop
  const bust=new T.Group(), droid=new T.Group();droid.position.y=-.175;droid.rotation.x=.36;bust.add(droid);scene.add(bust);
  const shell=(c1,c2)=>new T.ShaderMaterial({uniforms:{a:{value:new T.Color(c1)},b:{value:new T.Color(c2)}},
    vertexShader:'varying vec3 n;varying vec3 v;varying float h;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;h=position.y;gl_Position=projectionMatrix*p;}',
    fragmentShader:'uniform vec3 a;uniform vec3 b;varying vec3 n;varying vec3 v;varying float h;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));vec3 c=a*(.35+.65*(1.-f))+b*pow(f,1.6)*1.3;c*=.93+.07*sin(h*220.);gl_FragColor=vec4(c,1.);}'});
  const metal=shell(0x9fb4ff,0x5ef2ff), trim=shell(0x7b3fd0,0xff4fd8), visor=shell(0x0a0830,0x3fd8ff);
  const lit=c=>new T.MeshBasicMaterial({color:c});
  function part(geo,mat,x,y,z,sx=1,sy=1,sz=1,parent=droid){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m}
  const ball=new T.SphereGeometry(1,48,32);
  part(ball,metal,0,.5,0,.36,.41,.32);                        // head
  part(ball,visor,0,.48,.12,.3,.3,.23);                       // face
  const eyes=[-.11,.11].map(x=>{const e=part(ball,lit(0x7dfcff),x,.54,.35,.058,.058,.02);part(ball,lit(0x07061a),0,0,.8,.42,.42,.6,e);part(ball,lit(0xffffff),.22,.25,1.3,.16,.16,.3,e);return e});
  const smile=part(new T.TorusGeometry(.13,.012,8,40,Math.PI*.55),lit(0xff7ae0),0,.49,.355);smile.rotation.z=Math.PI*1.225;
  const upper=part(new T.TorusGeometry(.2,.01,8,40,Math.PI*.3),lit(0xff7ae0),0,.213,.352);upper.rotation.z=Math.PI*1.35;
  const mouth=part(ball,lit(0xff4fd8),0,.388,.345,.06,.001,.012);
  const HELLO='Hello, how can I help you today?';
  const cc=el('canvas',{width:1024,height:100}),cg=cc.getContext('2d');cg.fillStyle='#07061ae6';cg.fillRect(0,0,1024,100);cg.fillStyle='#fff';cg.font='52px sans-serif';cg.textAlign='center';cg.fillText(HELLO,512,68);
  const vrSay=part(new T.PlaneGeometry(1.7,.166),new T.MeshBasicMaterial({map:new T.CanvasTexture(cc),transparent:true}),0,-.92,.3,1,1,1,bust);
  function talk(t){
    const k=t%14000,say=k>600&&k<6000,open=!calm&&k>800&&k<3800?Math.abs(Math.sin(k*.011)*Math.sin(k*.0037+1)):0;
    upper.visible=open>.05;mouth.visible=open>.05;mouth.scale.y=.001+open*.04;mouth.position.y=.385-open*.012;smile.position.y=.49-open*.05;
    $('#say').hidden=!say||renderer.xr.isPresenting;vrSay.visible=say&&renderer.xr.isPresenting;
  }
  [-1,1].forEach(k=>{
    const ear=part(new T.CylinderGeometry(.09,.09,.08,32),trim,k*.37,.5,0);ear.rotation.z=Math.PI/2;
    part(ball,trim,k*.45,-.07,0,.15,.15,.15);                  // shoulder
    part(new T.CylinderGeometry(.075,.055,.42,24),metal,k*.54,-.33,0).rotation.z=k*.2;
    const hand=new T.Group();hand.position.set(k*.59,-.56,.02);hand.rotation.z=k*.15;droid.add(hand);
    part(new T.CylinderGeometry(.085,.085,.07,24),trim,0,0,0,1,1,1,hand);
    part(ball,metal,0,-.08,0,.1,.085,.085,hand);
    [[-.075,.03,-.45],[.075,.03,.45],[0,.08,0]].forEach(([x,z,bend])=>{
      const f=new T.Group();f.position.set(x,-.11,z);f.rotation.z=bend;hand.add(f);
      part(new T.CylinderGeometry(.034,.034,.09,16),metal,0,-.045,0,1,1,1,f);
      part(ball,trim,0,-.095,0,.042,.042,.042,f);
      const tip=part(new T.CylinderGeometry(.032,.018,.09,16),metal,-x*.25,-.135,-z*.2,1,1,1,f);tip.rotation.set(z*2.5,0,-bend*1.1);
    });
  });
  part(new T.CylinderGeometry(.012,.012,.14,8),metal,0,.96,0);part(ball,lit(0xffb02e),0,1.05,0,.045,.045,.045);
  part(new T.CylinderGeometry(.11,.13,.16,32),trim,0,.08,0);    // neck
  part(new T.CylinderGeometry(.42,.27,.55,48),metal,0,-.27,0,1,1,.65);
  part(ball,metal,0,0,0,.42,.09,.27);
  part(new T.CylinderGeometry(.27,.3,.1,48),trim,0,-.6,0,1,1,.65);
  part(new T.TorusGeometry(.085,.015,8,40),lit(0xff4fd8),0,-.2,.25);part(ball,lit(0x47f59a),0,-.2,.25,.05,.05,.02);
  const orbit=part(new T.TorusGeometry(.82,.022,10,120),lit(0xff4fd8),0,-.25,0);
  const star=[];for(let i=0;i<900;i++)star.push((Math.random()-.5)*24,Math.random()*9,(Math.random()-.5)*24);
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(star,3));
  const dust=new T.Points(sg,new T.PointsMaterial({...glow(0xbfc8ff,.6),size:.025}));scene.add(dust);
  const spot=new T.Vector3();
  function placeBust(){
    if(renderer.xr.isPresenting){bust.position.set(0,3.1,-3.4);bust.rotation.set(0,0,0);bust.scale.setScalar(.5);return}
    const w=innerWidth,h=innerHeight,small=w<=760,tan=Math.tan(camera.fov*Math.PI/360),panel=1.55/2.7*h/2/tan,d=2;
    const off=!small&&!$('#drawer').classList.contains('closed')?203:0, logo=$('#logo');
    logo.style.left=(w/2-off)+'px';logo.style.width=(small?w*.94:Math.min(520,w*.4,w-2*off-16))+'px';
    // nav bar stays centred under the android
    Object.assign($('#nav').style,{left:(w/2-off)+'px',right:'auto',transform:'translateX(-50%)',width:'max-content',maxWidth:Math.min(w,w-2*off)-8+'px'});
    const margin=$('#logo').getBoundingClientRect().bottom+8, panelTop=h*.63-.625/2.7*h/2/tan;
    const size=.5*Math.max(110,Math.min(panel*.76,(panelTop-margin)/(small?.9:1.02),small?200:999));
    camera.updateMatrixWorld();
    let top=margin;
    const put=()=>{
      spot.set(-2*off/w,1-2*(top+size/2)/h,.5).unproject(camera).sub(camera.position).normalize();
      spot.multiplyScalar(d/-spot.clone().applyQuaternion(camera.quaternion.clone().invert()).z);
      bust.position.copy(camera.position).add(spot);bust.quaternion.copy(camera.quaternion);
      bust.scale.setScalar(size/h*2*d*tan/1.7);
    };
    put();bust.updateMatrixWorld(true);
    // measure where the antenna tip really lands, then move him down to clear the top
    spot.set(0,1.1,0).applyMatrix4(droid.matrixWorld).project(camera);
    top+=margin-(1-spot.y)*h/2;put();
    // lift the selector windows so they start just under his hands
    bust.updateMatrixWorld(true);spot.set(0,-.8,0).applyMatrix4(droid.matrixWorld).project(camera);
    const under=(1-spot.y)*h/2+12;
    const lifted=small?under:Math.min(under,$('#nav').getBoundingClientRect().top-1.55/2.7*h/2/tan-18-$('#visits').offsetHeight-4);
    camera.setViewOffset(w,h,off,h/2-.625/2.7*h/2/tan-lifted,w,h);put();
    const counter=$('#visits'), floor=Math.min($('#nav').getBoundingClientRect().top, small?$('#drawer').getBoundingClientRect().top:h);
    counter.style.left=(w/2-off)+'px';counter.style.bottom='auto';
    counter.style.top=Math.min(lifted+1.55/2.7*h/2/tan+18,floor-counter.offsetHeight-4)+'px';
    bust.updateMatrixWorld(true);spot.set(0,-.8,0).applyMatrix4(droid.matrixWorld).project(camera);
    $('#say').style.left=(w/2-off)+'px';$('#say').style.top=(top+size*.12)+'px';
    $('#say').style.left=(w/2-off+size*.52+6)+'px';
  }
  // hologram panels
  function rows(s){
    if(s.id==='radio'){
      const n=Math.ceil(STATIONS.length/5);
      return STATIONS.slice(page%n*5,page%n*5+5).map(([t,u],k)=>[(page%n*5+k+1)+'. '+t,()=>play(t,u),u===playing]).concat([['▼ Next (page '+(page%n+1)+' of '+n+')',()=>{page=(page+1)%n;draw(3)}],['▲ Previous',()=>{page=(page+n-1)%n;draw(3)}],['Top of stations',()=>{page=0;draw(3)}],['Radio Off',stop]]);
    }
    return s.links.slice(0,13).map(([t,u])=>[t,()=>leave(()=>{u.startsWith('mailto')?location.href=u:open(u,'_blank')||(location.href=u)})]);
  }
  const panels=SITE.map((s,i)=>{
    const c=el('canvas',{width:800,height:800}), tex=new T.CanvasTexture(c);
    const m=new T.Mesh(new T.PlaneGeometry(1.55,1.55),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}));
    const a=i*Math.PI*.4;m.position.set(Math.sin(a)*2.7,1.45,-Math.cos(a)*2.7);m.rotation.y=-a;
    m.userData={i,c,tex,a};scene.add(m);return m;
  });
  function draw(i,hover=-1){
    const {c,tex}=panels[i].userData,g=c.getContext('2d'),s=SITE[i];
    g.clearRect(0,0,800,800);g.fillStyle=HUES[i]+'40';g.fillRect(0,0,800,800);
    g.fillStyle='rgba(94,242,255,.07)';for(let y=0;y<800;y+=8)g.fillRect(0,y,800,2);
    g.fillStyle=HUES[i];g.fillRect(0,0,800,12);g.fillRect(0,793,800,7);
    g.font='800 70px Syne, sans-serif';g.fillStyle=HUES[i];g.textAlign=i?'left':'center';g.fillText(s.title,i?37:397,110,720);g.fillStyle='#eef4ff';g.fillText(s.title,i?40:400,110,720);g.textAlign='left';
    g.font='32px "Atkinson Hyperlegible", sans-serif';
    rows(s).forEach(([t,,on],n)=>{const lit=on||n===hover;const step=i===1?48:i===3?68:86,y=165+n*step;g.fillStyle=lit?HUES[i]:HUES[i]+'55';g.fillRect(40,y,720,step-10);g.fillStyle=lit?'#07061a':'#eef4ff';g.fillText(t,62,y+step/2+6,680)});
    tex.needsUpdate=true;
  }
  panels.forEach((_,i)=>draw(i));document.fonts.ready.then(()=>panels.forEach((_,i)=>draw(i)));
  // rainbow orbs
  const orbs=Array.from({length:36},(_,i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(.05+Math.random()*.09,0),new T.MeshBasicMaterial({...glow(HUES[i%5],.85),wireframe:i%2===0}));const q=Math.random()*6.28,r=4+Math.random()*4;m.position.set(Math.sin(q)*r,.4+Math.random()*4,Math.cos(q)*r);scene.add(m);return m});
  // pointing and selecting (mouse, touch, VR controllers)
  const ray=new T.Raycaster();let yaw=0,pitch=0,target=0,hot='';
  function pick(){
    const h=ray.intersectObjects(panels)[0];if(!h)return null;
    const y=(1-h.uv.y)*800,i=h.object.userData.i,step=i===1?48:i===3?68:86,top=165,n=Math.floor((y-top)/step);
    return {i,row:n>=0&&n<rows(SITE[i]).length&&(y-top)%step<step-10?n:-1};
  }
  function hover(p){const k=p?p.i+':'+p.row:'';if(k===hot)return;if(hot)draw(+hot.split(':')[0]);hot=k;if(k)draw(p.i,p.row);canvas.style.cursor=p?'pointer':'grab'}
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
  let turned=0;
  canvas.addEventListener('wheel',e=>{if(current!==3||Date.now()-turned<200)return;turned=Date.now();const n=Math.ceil(STATIONS.length/5);page=(page+(e.deltaY>0?1:n-1))%n;draw(3)},{passive:true});
  function resize(){
    const w=innerWidth,h=innerHeight,open=!$('#drawer').classList.contains('closed');
    renderer.setSize(w,h,false);canvas.style.width=w+'px';canvas.style.height=h+'px';
    camera.aspect=w/h;camera.fov=w<h?Math.min(95,2*Math.atan(.36*h/w)*180/Math.PI):65;
    camera.setViewOffset(w,h,open&&w>760?203:0,-h*.13,w,h);
    camera.updateProjectionMatrix();
  }
  addEventListener('resize',resize);resize();
  renderer.setAnimationLoop(t=>{
    if(!renderer.xr.isPresenting){yaw+=(target-yaw)*(calm?1:.08);camera.rotation.set(pitch,yaw,0)}
    else{let p=null;hands.forEach(c=>{if(c.visible){fromController(c);p=pick()||p}});hover(p)}
    if(!calm){droid.rotation.set(.36,Math.sin(t*.0006)*.05,0);talk(t);droid.position.y=-.175+Math.sin(t*.0013)*.025;orbit.rotation.set(Math.PI/2+Math.sin(t*.0018)*.22,Math.cos(t*.0018)*.22,0);eyes.forEach(e=>e.scale.y=t%4200<130?.006:.058);dust.rotation.y=t*.00001;panels.forEach((m,i)=>m.position.y=1.45+Math.sin(t*.001+i)*.025);orbs.forEach((m,i)=>{m.rotation.x=t*.0005+i;m.position.y+=Math.sin(t*.001+i)*.002})}
    placeBust();if(calm)orbit.rotation.x=Math.PI/2+.22;renderer.render(scene,camera);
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
  return {renderer,resize,radio(){draw(3)},face(i){const a=-panels[i].userData.a;target=a+Math.round((yaw-a)/(2*Math.PI))*2*Math.PI;pitch=0}};
}
try{three=scene3d()}catch(e){console.error(e);$('#vr').textContent='3D unavailable in this browser'}
show(Math.max(0,SITE.findIndex(s=>'#'+s.id===location.hash)));
// visitor counter (free Abacus service): adds one per browser session, only on the published site
(()=>{
  const out=$('#visits');
  if(location.protocol==='file:'||/^(localhost|127\.|192\.168\.)/.test(location.hostname)){out.textContent='Visitors: counts when online';return}
  let seen=false;try{seen=!!sessionStorage.getItem('counted')}catch(e){}
  fetch('https://abacus.jasoncameron.dev/'+(seen?'get':'hit')+'/johnavatar.com/visits')
    .then(r=>r.ok?r.json():Promise.reject())
    .then(d=>{out.textContent='Visitors: '+Number(d.value).toLocaleString();try{sessionStorage.setItem('counted','1')}catch(e){}})
    .catch(()=>out.hidden=true);
})();
