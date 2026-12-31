const T = window.THREE;
// Single draw per layer. A changing quaternion texture rotates all the plate
// meshes on the GPU; no vertex or DOM rebuild is needed during playback.
function geometry(paths, mode) {
  const positions = [],
    attrs = [],
    indices = [];
  const add = (p, v) => {
    positions.push(v.x, v.y, v.z);
    attrs.push(p.index, p.young, p.old);
    return positions.length / 3 - 1;
  };
  for (const p of paths) {
    const offset = positions.length / 3;
    for (const v of p.points) add(p, v);
    if (mode === 'land') {
      // Subdivide long chords to avoid flattening large land blocks at the limb.
      const midpoints = new Map();
      function split(a, b, c) {
        const dist = (i, j) =>
          (positions[i * 3] - positions[j * 3]) ** 2 +
          (positions[i * 3 + 1] - positions[j * 3 + 1]) ** 2 +
          (positions[i * 3 + 2] - positions[j * 3 + 2]) ** 2;
        const ab = dist(a, b),
          bc = dist(b, c),
          ca = dist(c, a);
        if (Math.max(ab, bc, ca) < 0.009) {
          indices.push(a, b, c);
          return;
        }
        if (bc >= ab && bc >= ca) [a, b, c] = [b, c, a];
        else if (ca >= ab) [a, b, c] = [c, a, b];
        const key = `${Math.min(a, b)},${Math.max(a, b)}`;
        let mid = midpoints.get(key);
        if (mid === undefined) {
          const v = new T.Vector3()
            .fromArray(positions, a * 3)
            .add(new T.Vector3().fromArray(positions, b * 3))
            .normalize();
          mid = add(p, v);
          midpoints.set(key, mid);
        }
        split(a, mid, c);
        split(mid, b, c);
      }
      for (const [a, b, c] of p.triangles) split(offset + a, offset + b, offset + c);
    } else {
      const end = p.points.length;
      for (let i = 0; i < end - (mode === 'modern' ? 0 : 1); i++)
        indices.push(offset + i, offset + ((i + 1) % end));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('record', new T.Float32BufferAttribute(attrs, 3));
  g.setIndex(indices);
  return g;
}
const oceanVertex = `varying vec2 xy;
void main(){xy=position.xy; gl_Position=vec4(xy,0.,1.);}`;
const oceanFragment = `varying vec2 xy;
uniform mat3 axes;
uniform bool grid;
void main(){
  float z2=1.-dot(xy,xy); if(z2<=0.)discard;
  vec3 n=vec3(xy,sqrt(z2));
  vec3 earth=transpose(axes)*n;
  float light=max(0.,dot(n,normalize(vec3(-.4,.62,.9))));
  float rim=1.-n.z;
  vec3 rgb=mix(vec3(.016,.058,.13),vec3(.045,.31,.49),light*.8+.18*n.z);
  rgb+=vec3(.01,.044,.046)*pow(light,12.);
  if(grid){
    vec2 ll=vec2(atan(earth.y,earth.x),asin(earth.z))*3.81971863;
    vec2 d=abs(fract(ll+.5)-.5)/max(fwidth(ll),vec2(.0001));
    rgb+=vec3(.092,.14,.16)*(1.-smoothstep(.0,.97,min(d.x,d.y)))*n.z;
  }
  rgb+=vec3(.12,.35,.58)*pow(rim,3.8)+vec3(.32,.59,.66)*pow(rim,14.);
  gl_FragColor=vec4(rgb,1.);
}`;
const vertex = `uniform mat3 axes;
uniform sampler2D poles;
uniform float age;
attribute vec3 record;
varying vec3 world,viewPos;
varying float block;
void main(){
  block=record.x;
  vec4 q=texelFetch(poles,ivec2(int(block),0),0);
  float t=age;
  #ifdef MODERN
    t=0.; q=vec4(0.,0.,0.,1.);
  #endif
  if(t<record.y || t>record.z || dot(q,q)<.5){gl_Position=vec4(3.,3.,3.,1.);return;}
  world=position;
  viewPos=axes*(position+2.*cross(q.xyz,cross(q.xyz,position)+q.w*position));
  gl_Position=vec4(viewPos.xy,0.,1.);
}`;
const fragment = `varying vec3 world,viewPos;
varying float block;
uniform sampler2D relief;
uniform float selected;
uniform float pixel;
void main(){
  if(viewPos.z<=.002)discard;
  #ifdef MODERN
    if(fract((gl_FragCoord.x+gl_FragCoord.y)/(pixel*9.))>.65)discard;
    gl_FragColor=vec4(.94,1.,1.,.84);
  #elif defined(BOUNDARY)
    gl_FragColor=vec4(1.,.68,.35,.93);
  #else
    vec3 w=normalize(world), n=normalize(viewPos);
    vec2 uv=vec2(.5+atan(w.y,w.x)/6.2831853,.5+asin(w.z)/3.14159265);
    float sun=dot(n,normalize(vec3(-.39,.5,1.)));
    vec3 rgb=texture2D(relief,uv).rgb*(.59+.5*sun);
    rgb=mix(rgb,vec3(.14,.47,.71),.52*pow(1.-n.z,2.5));
    if(abs(selected-block)<.1) rgb=mix(rgb,vec3(1.,.74,.23),.52);
    gl_FragColor=vec4(rgb,1.);
  #endif
}`;
export async function createRenderer(canvas, model) {
  const vector = new URLSearchParams(location.search).get('renderer') === 'canvas';
  const gl = !vector && canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!gl) return flatRenderer(canvas, model);
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.Camera();
  const relief = await new T.TextureLoader().loadAsync('./relief.webp');
  relief.wrapS = T.RepeatWrapping;
  const uniforms = {
    axes: { value: null },
    relief: { value: relief },
    poles: { value: model.texture },
    age: { value: 0 },
    grid: { value: true },
    selected: { value: -1 },
    pixel: { value: 1 },
  };
  function layer(geo, kind, order) {
    const ocean = kind === 'sea',
      line = order > 1;
    const mat = new T.ShaderMaterial({
      uniforms,
      defines: { [kind]: 1 },
      vertexShader: ocean ? oceanVertex : vertex,
      fragmentShader: ocean ? oceanFragment : fragment,
      side: T.DoubleSide,
      depthTest: false,
      depthWrite: false,
      transparent: line,
    });
    const mesh = line ? new T.LineSegments(geo, mat) : new T.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    scene.add(mesh);
    return mesh;
  }
  layer(new T.PlaneGeometry(2, 2), 'sea', 0);
  layer(geometry(model.land, 'land'), 'LAND', 1);
  const modern = layer(geometry(model.land, 'modern'), 'MODERN', 2);
  const lines = layer(geometry(model.lines, 'lines'), 'BOUNDARY', 3);
  return ({ axes, size, grid, compare, boundary, selected }, view = model) => {
    const n = Math.min(2200, Math.round(size * Math.min(devicePixelRatio, 2)));
    if (canvas.width !== n) renderer.setSize(n, n, false);
    uniforms.pixel.value = n / size;
    uniforms.poles.value = view.texture;
    uniforms.age.value = view.age;
    uniforms.grid.value = grid;
    uniforms.axes.value = axes;
    uniforms.selected.value = selected;
    modern.visible = compare;
    lines.visible = boundary;
    renderer.render(scene, camera);
  };
}

// Software fallback: same reconstructed geometry and camera, flat land tint.
function flatRenderer(canvas, model) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw Error('Canvas unavailable');
  canvas.dataset.mode = 'vector';
  return ({ axes, size, grid, compare, boundary, selected }, view = model) => {
    const n = Math.min(1200, Math.round(size * devicePixelRatio));
    if (canvas.width !== n) canvas.width = canvas.height = n;
    const r = n / 2;
    ctx.clearRect(0, 0, n, n);
    ctx.save();
    ctx.translate(r, r);
    ctx.scale(r, -r);
    const sea = ctx.createRadialGradient(-0.3, 0.4, 0.1, 0, 0, 1);
    sea.addColorStop(0, '#17547f');
    sea.addColorStop(0.96, '#092748');
    sea.addColorStop(1, '#5da4cd');
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, 7);
    ctx.clip();
    ctx.fillStyle = sea;
    ctx.fill();
    ctx.lineWidth = 2 / size;
    if (grid) {
      ctx.strokeStyle = '#94c7ed40';
      ctx.beginPath();
      for (let i = -90; i < 90; i += 15) {
        for (const meridian of [false, true]) {
          let pen = false;
          for (let j = -180; j <= 180; j += 3) {
            const a = ((meridian ? i : j) * Math.PI) / 180,
              b = ((meridian ? j : i) * Math.PI) / 180;
            const v = new T.Vector3(
              Math.cos(a) * Math.cos(b),
              Math.sin(a) * Math.cos(b),
              Math.sin(b),
            ).applyMatrix3(axes);
            if (v.z > 0) {
              if (pen) ctx.lineTo(v.x, v.y);
              else ctx.moveTo(v.x, v.y);
            }
            pen = v.z > 0;
          }
        }
      }
      ctx.stroke();
    }
    for (const mode of ['land', ...(compare ? ['modern'] : []), ...(boundary ? ['lines'] : [])]) {
      const modern = mode === 'modern';
      ctx.strokeStyle = modern ? 'white' : '#ffb868';
      ctx.setLineDash(modern ? [0.015, 0.012] : []);
      for (const p of mode === 'lines' ? model.lines : model.land) {
        if (modern ? p.young > 0 : !view.visible(p)) continue;
        const pts = p.points.map((v) => {
          const w = v.clone();
          if (!modern) w.applyQuaternion(view.rotations[p.index]);
          return w.applyMatrix3(axes);
        });
        ctx.beginPath();
        if (mode === 'land') {
          for (const [a, b, c] of p.triangles) {
            const x = pts[a],
              y = pts[b],
              z = pts[c];
            if (x.z + y.z + z.z <= 0) continue;
            ctx.moveTo(x.x, x.y);
            ctx.lineTo(y.x, y.y);
            ctx.lineTo(z.x, z.y);
            ctx.closePath();
          }
          ctx.fillStyle = p.index === selected ? '#ecc476' : '#a6bb89';
          ctx.fill();
        } else {
          let pen = false;
          for (const v of pts) {
            if (v.z > 0) {
              if (pen) ctx.lineTo(v.x, v.y);
              else ctx.moveTo(v.x, v.y);
            }
            pen = v.z > 0;
          }
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  };
}
