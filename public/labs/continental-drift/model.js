// Earth-centred axes: +X at Greenwich, +Y at 90°E, +Z north.
const T = window.THREE;
export const rad = Math.PI / 180;
export const coord = (lon,lat) => new T.Vector3(Math.cos(lon*rad)*Math.cos(lat*rad),Math.sin(lon*rad)*Math.cos(lat*rad),Math.sin(lat*rad));
export const lonLat = v => [Math.atan2(v.y,v.x)/rad, Math.asin(Math.max(-1,Math.min(1,v.z)))/rad];
export const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
export function basis(lon,lat) {
  const center=coord(lon,lat), east=coord(lon+90,0);
  const north=center.clone().cross(east).normalize();
  return new T.Matrix3().set(...east.toArray(),...north.toArray(),...center.toArray());
}
async function load(file) {
  const response=await fetch(`./${file}`);
  if (!response.ok) throw Error(`${file}: ${response.status}`);
  return file.endsWith('.json') ? response.json() : new Int16Array(await response.arrayBuffer());
}
function localPoint(v) {
  // Stereographic coordinates about the centre of each small polygon, so
  // polar caps and the date line never need special triangulation seams.
  return new T.Vector2(v.x/(1+v.z),v.y/(1+v.z));
}
export async function loadModel(){
  const [meta,paths,samples]=await Promise.all(['model.json','paths.bin','rotations.bin'].map(load));
  const count=meta.keys.length, lookup=new Map(meta.keys.map((id,i)=>[id,i]));
  if (samples.length!==count*251*4) throw Error('Invalid rotation table');
  let cursor=0;
  const read=([index,young,old,n])=>{
    const points=Array.from({length:n},()=>coord(paths[cursor++]/100,paths[cursor++]/100));
    return {index,young,old,points};
  };
  const land=meta.land.map(read), lines=meta.lines.map(read);
  if(cursor!==paths.length) throw Error('Invalid geometry');
  for(const p of land){
    p.center=p.points.reduce((v,a)=>v.add(a),new T.Vector3()).normalize();
    p.minDot=Math.min(...p.points.map(a=>p.center.dot(a)))-.002;
    p.axes=basis(...lonLat(p.center));
    p.ring=p.points.map(v=>localPoint(v.clone().applyMatrix3(p.axes)));
    p.triangles=T.ShapeUtils.triangulateShape(p.ring,[]);
  }
  // Geometry and samples are shared. Each viewport owns its entire time state.
  return createView();
  function createView(){
    const q0=new T.Quaternion(),q1=new T.Quaternion();
    function rotation(index,time,out=new T.Quaternion()) {
      const lo=Math.floor(time),hi=Math.ceil(time);
      q0.fromArray(samples,(lo*count+index)*4); q1.fromArray(samples,(hi*count+index)*4);
      if (!q0.lengthSq()||!q1.lengthSq()) return null;
      return out.copy(q0.normalize()).slerp(q1.normalize(),time-lo);
    }
    const rotations=meta.keys.map(()=>new T.Quaternion());
    const active=new Uint8Array(count), texels=new Float32Array(4*count);
    const texture=new T.DataTexture(texels,count,1,T.RGBAFormat,T.FloatType);
    let age=-1;
    function setAge(time){
      if (time===age) return;
      age=time;
      for(let i=0;i<count;i++){
        const q=rotation(i,time,rotations[i]);
        active[i]=q?1:0;
        if(q) q.toArray(texels,i*4); else texels.fill(0,i*4,i*4+4);
      }
      texture.needsUpdate=true;
    }
    function visible(p){return active[p.index] && p.young<=age && p.old>=age;}
    function locate(id,lon,lat,time=age){
      const index=lookup.get(id);
      if(index===undefined) return null;
      const q=time===age ? (active[index]?rotations[index]:null) : rotation(index,time);
      return q ? coord(lon,lat).applyQuaternion(q) : null;
    }
    // City coordinates always refer to modern geography, even when the globe is in the past.
    function inspect(v, modern=false){
      for(const p of land){
        if(modern ? p.young>0 || p.old<0 : !visible(p)) continue;
        const local=v.clone();
        if(!modern) local.applyQuaternion(q0.copy(rotations[p.index]).invert());
        if(p.center.dot(local)<p.minDot) continue;
        const u=localPoint(local.clone().applyMatrix3(p.axes));
        let inside=false;
        for(let i=0,j=p.ring.length-1;i<p.ring.length;j=i++){
          const a=p.ring[i],b=p.ring[j];
          if((a.y>u.y)!==(b.y>u.y) && u.x<(b.x-a.x)*(u.y-a.y)/(b.y-a.y)+a.x) inside=!inside;
        }
        if(inside) return {id:meta.keys[p.index],ll:lonLat(local),young:p.young,old:p.old};
      }
      return null;
    }
    function speed({id,ll,young,old}){
      const a=Math.max(young,age-.5),b=Math.min(old,age+.5);
      if(b<=a) return null;
      const start=locate(id,...ll,a),end=locate(id,...ll,b);
      return start&&end ? start.angleTo(end)*637.1/(b-a) : null; // cm/year in model frame
    }
    setAge(0);
    return {land,lines,texture,lookup,names:meta.names,rotations,visible,setAge,locate,inspect,speed,
      createView, get age(){return age;}};
  }
}
