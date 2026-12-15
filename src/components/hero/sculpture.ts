import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';

const tau = Math.PI * 2;
const { sin, cos, abs, sign, pow } = Math;
const forms = [
  {
    point: (t: number) => new Vector3(sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.16 * sin(3 * t)),
    width: 0.79,
    height: 0.79,
    twist: 1.5,
    exponent: 0.64,
    count: 244,
    angle: [-0.32, -0.12, -0.15],
  },
  {
    point: (t: number) => new Vector3(2.24 * cos(t), 2.24 * sin(t), 0.68 * sin(2 * t)),
    width: 1.24,
    height: 0.64,
    twist: 1.5,
    exponent: 0.32,
    count: 120,
    angle: [0.52, 0.36, -0.6],
  },
  {
    point: (t: number) => new Vector3(2.65 * sin(t), 1.42 * sin(2 * t), 1.19 * cos(t)),
    width: 0.84,
    height: 0.84,
    twist: 1,
    exponent: 0.85,
    count: 148,
    angle: [0.2, 0.15, 0.68],
  },
];

// Sweep a rounded rectangle around a closed curve. Each lamina has a bevel on
// both sides and a recessed base so the grazing edges have a real silhouette.
function buildForm(index: number) {
  const { point, count, twist, exponent, width, height } = forms[index];
  const path = new CatmullRomCurve3(
    Array.from({ length: 288 }, (_, i) => point((tau * i) / 288)),
    true,
  );
  path.arcLengthDivisions = 1800;
  const frames = path.computeFrenetFrames(count, true);
  const segments = 64;
  const positions: number[] = [],
    normals: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const profile = [
    [-0.38, 0.79, -1, 0, 0.23],
    [-0.38, 0.96, -1, 0, 0.65],
    [-0.35, 0.987, -0.6, 0.8, 0.95],
    [-0.26, 1, 0, 1, 1],
    [0.26, 1, 0, 1, 1],
    [0.35, 0.987, 0.6, 0.8, 0.95],
    [0.38, 0.96, 1, 0, 0.65],
    [0.38, 0.79, 1, 0, 0.23],
  ];
  const centers = path.getSpacedPoints(count);
  const samples = path.getSpacedPoints(60).slice(0, -1);
  const power = (x: number, n: number) => sign(x) * pow(abs(x), n);
  const delta = new Vector3();
  const basis = frames.normals.map((normal, i) => {
    const z = frames.tangents[i];
    const x = normal.clone().applyAxisAngle(z, (twist * i * tau) / count);
    return { x, y: new Vector3().crossVectors(z, x), z };
  });
  for (let i = 0; i < count; i++) {
    const { x, y, z } = basis[i];
    for (let j = 0; j < segments; j++) {
      const a = (tau * j) / segments;
      const radial = x
        .clone()
        .multiplyScalar(width * power(cos(a), exponent))
        .addScaledVector(y, height * power(sin(a), exponent));
      const normal = x
        .clone()
        .multiplyScalar(power(cos(a), 2 - exponent) / width)
        .addScaledVector(y, power(sin(a), 2 - exponent) / height)
        .normalize();
      const surface = centers[i].clone().add(radial);
      // Approximate diffuse occlusion from adjacent loops only once at build time.
      let shade = 0;
      for (const sample of samples) {
        delta.subVectors(sample, surface);
        const distance = delta.length();
        shade += Math.max(0, normal.dot(delta) / distance + 0.16) / (distance * distance);
      }
      const ao = 0.2 + 0.8 * Math.exp(-shade * 0.47);
      const start = positions.length / 3;
      const next = start + (j + 1 === segments ? 1 - segments : 1) * profile.length;
      for (let k = 0; k < profile.length; k++) {
        const [along, radius, nz, nr, light] = profile[k];
        const neighbor = (i + count + sign(along)) % count;
        // At the seam a half twist exchanges opposite points on the section.
        const flip = abs(i - neighbor) > 1 && !Number.isInteger(twist) ? -1 : 1;
        const side = basis[neighbor];
        const end = centers[neighbor]
          .clone()
          .addScaledVector(side.x, width * power(cos(a), exponent) * radius * flip)
          .addScaledVector(side.y, height * power(sin(a), exponent) * radius * flip);
        const p = centers[i].clone().addScaledVector(radial, radius).lerp(end, abs(along));
        positions.push(p.x, p.y, p.z);
        const n = normal.clone().multiplyScalar(nr).addScaledVector(z, nz);
        normals.push(n.x, n.y, n.z);
        colors.push(ao, light, nr, i / count);
        if (k) indices.push(start + k - 1, next + k - 1, start + k, next + k - 1, next + k, start + k);
      }
      // Bridge the inner edges so the gap between fins stays dark at every angle.
      const jNext = (j + 1) % segments;
      const offset = i === count - 1 && !Number.isInteger(twist) ? segments / 2 : 0;
      const row = ((i + 1) % count) * segments;
      const b = (row + ((j + offset) % segments)) * profile.length;
      const c = (row + ((jNext + offset) % segments)) * profile.length;
      const last = profile.length - 1;
      indices.push(start + last, next + last, b, next + last, c, b);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setAttribute('surface', new Float32BufferAttribute(colors, 4));
  geometry.setIndex(indices);
  geometry.rotateZ(forms[index].angle[2]);
  geometry.rotateY(forms[index].angle[1]);
  geometry.rotateX(forms[index].angle[0]);
  geometry.center();
  return geometry;
}

const vertexShader = `
  attribute vec4 surface;
  varying vec3 vNormal;
  varying vec4 vSurface;
  void main(){
    vNormal = normalMatrix * normal;
    vSurface = surface;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`;

const fragmentShader = `
  varying vec3 vNormal;
  varying vec4 vSurface;
  uniform float signalPosition;
  float strip(float x, float w) { return exp(-x*x/(w*w)); }
  void main(){
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.), n);
    float key = clamp(dot(n,normalize(vec3(-.45,.78,.57)))*.56+.46,0.,1.);
    float edge = pow(1.-max(0.,n.z),3.);
    vec2 pigment = mix(vec2(.008,.015),vec2(.075,.24),smoothstep(.08,.89,key));
    pigment += vec2(.03,.075)*edge;
    float lights = strip(r.y-.58+.29*r.x,.23)*.56
                 + strip(r.y-.68+.29*r.x,.058)*.28
                 + strip(r.x+.78,.12)*.53
                 + strip(r.y+.92,.08)*.48
                 + strip(r.x-.89,.09)*.68;
    pigment += vec2(.5,.64) * lights * (.4+.6*vSurface.z);
    pigment += vec2(.24,.3) * pow(max(0.,dot(r,normalize(vec3(-.55,.6,.65)))),14.);
    vec3 blue = vec3(pigment, .36+.78*key+.55*lights+.2*edge)*vSurface.x*vSurface.y;
    float phase = fract(vSurface.w - signalPosition);
    float head = min(phase,1.-phase);
    float glow = signalPosition < 0. ? 0. : strip(head,.003) + .42*strip(head,.013);
    blue += vec3(.53,.76,1.)*glow*vSurface.y*sqrt(vSurface.x);
    gl_FragColor = vec4(blue,1.);
  }
`;

export function mountSculpture(canvas: HTMLCanvasElement, index: number, ready: () => void) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 4, -4, 0.1, 30);
  camera.position.z = 10;
  const model = new Mesh(
    buildForm(index),
    new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { signalPosition: { value: 0 } } }),
  );
  scene.add(model);
  const size = model.geometry.boundingBox!.getSize(new Vector3());
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0,
    phase = 0,
    previous = 0,
    frame = 0;
  let visible = true,
    drag: { x: number; y: number } | undefined;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function render(time: number) {
    frame = 0;
    if (!visible) return;
    if (time - previous < 1000 / 35 && !drag && !reduced.matches && previous) {
      draw();
      return;
    }
    if (!reduced.matches && !drag) phase += Math.min(50, time - previous) * 0.00049;
    previous = time;
    x += (targetX - x) * 0.18;
    y += (targetY - y) * 0.18;
    model.rotation.set(x + 0.12 * sin(phase), y + 0.19 * sin(phase * 0.83), 0.08 * sin(phase * 0.57));
    model.position.y = 0.06 * sin(phase * 1.6);
    model.material.uniforms.signalPosition.value = reduced.matches ? -2 : phase * 0.21;
    renderer.render(scene, camera);
    if (!reduced.matches || abs(x - targetX) + abs(y - targetY) > 0.0001) draw();
  }
  function draw() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const scale = Math.max(size.x / w, size.y / h) * 0.55;
    camera.left = -(camera.right = scale * w);
    camera.bottom = -(camera.top = scale * h);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2, Math.max(1.5, devicePixelRatio)));
    renderer.setSize(w, h, false);
    draw();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    draw();
  });
  observer.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY };
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    targetY += (e.clientX - drag.x) * 0.009;
    targetX += (e.clientY - drag.y) * 0.009;
    drag = { x: e.clientX, y: e.clientY };
    draw();
  };
  canvas.onlostpointercapture = () => {
    drag = undefined;
  };
  canvas.onkeydown = (e) => {
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    targetY += (Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')) * 0.25;
    targetX += (Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')) * 0.25;
    draw();
  };
  reduced.addEventListener('change', draw);
  resize();
  cancelAnimationFrame(frame);
  render(performance.now());
  ready();
  return () => {
    cancelAnimationFrame(frame);
    reduced.removeEventListener('change', draw);
    resizeObserver.disconnect();
    observer.disconnect();
    canvas.onpointermove = canvas.onpointerdown = canvas.onlostpointercapture = canvas.onkeydown = null;
    model.geometry.dispose();
    model.material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
