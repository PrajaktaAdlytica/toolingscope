
import * as T from '../vendor/three.module.min.js';
export function mountModel(host, mode, reduced) {
  const renderer=new T.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)); renderer.setClearColor(0,0);
  renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.3;
  host.append(renderer.domElement);
  const scene=new T.Scene(), assembly=new T.Group();
  scene.add(assembly);
  const camera=new T.OrthographicCamera(-6,6,5,-5,.1,45);
  camera.position.set(7,6,9); camera.lookAt(0,.35,0);
  scene.add(new T.HemisphereLight(0xfff1d5,0x65574b,2.3));
  const lamp=(color,intensity,pos)=>{const l=new T.DirectionalLight(color,intensity); l.position.set(...pos); scene.add(l);};
  lamp(0xffdfab,3.1,[4,9,3]); lamp(0xecf3fc,1.7,[-6,4,-4]); lamp(0xfff5e8,1,[3,2,-5]);
  const metal=new T.MeshStandardMaterial({color:0x848583,roughness:.27,metalness:.44});
  const dark=new T.MeshStandardMaterial({color:0x242825,roughness:.52,metalness:.28});
  const darkSide=new T.MeshStandardMaterial({color:0x414643,roughness:.49,metalness:.17});
  const warm=new T.MeshStandardMaterial({color:0xb97c50,roughness:.30,metalness:.47});
  const sage=new T.MeshStandardMaterial({color:0x748469,roughness:.56,metalness:.27});
  const edge=new T.MeshStandardMaterial({color:0xb9b7ac,roughness:.27,metalness:.45});
  function box(parent,x,y,z,dx,dy,dz,mat) {
    const mesh=new T.Mesh(new T.BoxGeometry(dx,dy,dz),mat); mesh.position.set(x,y,z); parent.add(mesh); return mesh;
  }
  function cylinder(parent,x,y,z,r,h,mat,inner=0) {
    let geo;
    if(inner) {
      const s=new T.Shape(); s.absarc(0,0,r,0,Math.PI*2,false);
      const hole=new T.Path(); hole.absarc(0,0,inner,0,Math.PI*2,true); s.holes.push(hole);
      geo=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:26});
      geo.rotateX(-Math.PI/2); geo.translate(0,-h/2,0);
    } else geo=new T.CylinderGeometry(r,r,h,26);
    const mesh=new T.Mesh(geo,mat); mesh.position.set(x,y,z); parent.add(mesh); return mesh;
  }
  function rect(w,d,r,klass=T.Shape) {
    const s=new klass(), a=w/2,b=d/2;
    s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);
    s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);
    s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);s.closePath();
    return s;
  }
  function slab(parent,w,d,h,mat,inner) {
    const profile=rect(w,d,.25); if(inner)profile.holes.push(rect(inner[0],inner[1],.2,T.Path));
    const geom=new T.ExtrudeGeometry(profile,{depth:h,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2,curveSegments:8});
    geom.rotateX(-Math.PI/2); const m=new T.Mesh(geom,mat); parent.add(m);return m;
  }
  const base=new T.Group(), part=new T.Group(), runner=new T.Group(), archive=new T.Group();
  function housing(parent,mat,slot) {
    slab(parent,3.75,2.9,.16,mat);
    const back=slab(parent,3.75,2.9,.64,mat,[3.38,2.55]); back.position.y=.12;
    for(const x of [-1.48,1.48])for(const z of [-1.06,1.06]) cylinder(parent,x,.43,z,.25,.60,darkSide,.132);
    if(slot){box(parent,1.92,.40,0,.20,.41,1.02,warm); box(parent,2.045,.40,0,.07,.26,.82,dark);}
  }
  assembly.add(base,part,runner,archive);
  slab(base,5.5,4.23,.33,metal); const rim=slab(base,5.5,4.23,.46,metal,[3.86,3.02]); rim.position.y=.33;
  for(const x of [-2.38,2.38])for(const z of [-1.78,1.78]) {
    cylinder(base,x,.84,z,.20,.65,edge); cylinder(base,x,1.16,z,.112,.025,dark);
  }
  for(let i=0;i<12;i++)box(base,0,.365,-1.25+i*.21,3.45,.009,.01,edge);
  housing(part,dark,true); housing(archive,sage,false);
  box(runner,0,.48,0,1.75,.45,1.0,warm); box(runner,-1,.51,0,.54,.31,.57,warm);
  for(const x of [.2,.67])cylinder(runner,x,.72,0,.12,.05,metal);
  let x=.18,y=-.32,tx=x,ty=y,progress=0,target=0,shown=true,frame=0,dragging=false,start=null;
  if(mode==='compare'){
    runner.visible=false;base.visible=false;archive.visible=true;part.position.set(-2.13,.5,0);archive.position.set(2.05,.5,0);
    ty=-.05; tx=.28;
  } else {archive.visible=false;part.position.y=1.05;runner.position.x=2.75;}
  function size(){
    const {clientWidth:width,clientHeight:height}=host;
    if(!width||!height)return;
    renderer.setSize(width,height,false);
    const v=mode==='compare'?4.75:3.5, a=width/height;
    const h=Math.max(v,5.15/a);
    Object.assign(camera,{left:-h*a,right:h*a,top:h,bottom:-h});camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  const ro=new ResizeObserver(size);ro.observe(host);
  const io=new IntersectionObserver(([entry])=>{shown=entry.isIntersecting; if(shown&&!frame)tick();});io.observe(host);
  function tick(){
    if(!shown||document.hidden){frame=0;return;}
    x+=(tx-x)*(reduced?1:.13);y+=(ty-y)*(reduced?1:.13);progress+=(target-progress)*(reduced?1:.105);
    assembly.rotation.x=x; assembly.rotation.y=y;
    if(mode==='compare'){
      part.position.y=.30+progress*.35;archive.position.y=.30;
      part.position.x=-2.15+progress*.28; archive.position.x=2.13-progress*.19;
    } else {part.position.y=1.05+progress*1.38;runner.position.x=2.73+progress*1.42;}
    renderer.render(scene,camera);
    frame=requestAnimationFrame(tick);
  }
  function resume(){if(!document.hidden&&shown&&!frame)tick();}
  document.addEventListener('visibilitychange',resume);
  const canvas=renderer.domElement;
  canvas.setAttribute('aria-hidden','true');
  function down(e){dragging=true;start=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging');}
  function move(e){if(!dragging)return;ty+=(e.clientX-start[0])*.011;tx=T.MathUtils.clamp(tx+(e.clientY-start[1])*.007,-1.12,1.12);start=[e.clientX,e.clientY];}
  function up(){dragging=false;canvas.classList.remove('dragging');}
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  size();tick();
  return {
    view(orientation){if(orientation==='Overhead'){tx=1.05;ty=0;}else if(orientation==='Side'){tx=.08;ty=Math.PI*.44;}else{tx=.18;ty=-.32;}resume();},
    explode(value){target=value;resume();},
    dispose(){cancelAnimationFrame(frame);io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',resume);scene.traverse(n=>{n.geometry?.dispose();n.material?.dispose();});renderer.dispose();canvas.remove();}
  };
}
