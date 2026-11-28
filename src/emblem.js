import {
  ACESFilmicToneMapping, AmbientLight, BufferGeometry, CatmullRomCurve3, Color, Curve,
  DirectionalLight, DoubleSide, Float32BufferAttribute, Group, InstancedMesh, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, Object3D, OrthographicCamera, PlaneGeometry,
  PMREMGenerator, Scene, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

const figure = document.querySelector('.emblem-stage');
const canvas = figure.querySelector('canvas');
const controls = figure.querySelector('[data-emblem-controls]');
const motionButton = figure.querySelector('[data-emblem-motion]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const turns = 1.63 * 2 * Math.PI;
const height = 4.65;
const startAngle = 1.35;
const origin = new Vector3(0, 1, 0);
const zoom = 5.63;

function strandPoint(t, phase = 0) {
  const angle = startAngle + turns * t + phase;
  const endShape = Math.min(1, .34 + Math.sin(Math.PI * t) * 2.6);
  const radius = .675 * endShape;
  return new Vector3(radius * Math.cos(angle), (t - .5) * height, radius * Math.sin(angle));
}

class Strand extends Curve {
  constructor(phase) {
    super();
    this.phase = phase;
  }

  getPoint(t) {
    return strandPoint(t, this.phase);
  }
}

function taperedTube(path, segments, radialSegments, getRadius) {
  const geometry = new TubeGeometry(path, segments, 1, radialSegments, false);
  const positions = geometry.attributes.position;
  const vector = new Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const center = path.getPointAt(t);
    const radius = getRadius(t);
    for (let j = 0; j <= radialSegments; j++) {
      const index = i * (radialSegments + 1) + j;
      vector.fromBufferAttribute(positions, index).sub(center).multiplyScalar(radius).add(center);
      positions.setXYZ(index, vector.x, vector.y, vector.z);
    }
  }
  geometry.computeVertexNormals();
  return geometry;
}

function leaf(group, start, end, width, colors, twist) {
  const path = new CatmullRomCurve3([
    start,
    start.clone().lerp(end, .38).add(new Vector3(-.09, .06, .13)),
    start.clone().lerp(end, .72).add(new Vector3(-.02, .10, .07)),
    end,
  ]);
  const frame = new Vector3(-.79, .61, twist).normalize();
  const vertices = [];
  const indices = [];
  const shade = [];
  const rows = 36;
  const cols = 12;
  const [dark, light] = colors.map((value) => new Color(value));
  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const center = path.getPoint(t);
    const span = width * Math.pow(Math.sin(Math.PI * t), .88) * (1.06 - .32 * t);
    for (let col = 0; col <= cols; col++) {
      const v = col / cols * 2 - 1;
      const point = center.clone().addScaledVector(frame, v * span);
      point.z += span * (.26 * (1 - v * v) - .19 * v * v) + .024 * Math.sin(t * Math.PI * 3) * v;
      vertices.push(point.x, point.y, point.z);
      const color = dark.clone().lerp(light, .23 + .38 * t + .18 * (1 - v * v) + .10 * v);
      shade.push(color.r, color.g, color.b);
      if (row && col) {
        const i = row * (cols + 1) + col;
        indices.push(i - cols - 2, i - cols - 1, i - 1, i - cols - 1, i, i - 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(shade, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  group.add(new Mesh(geometry, new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, metalness: .22, roughness: .38 })));
  const vein = new MeshStandardMaterial({ color: '#a6a369', metalness: .34, roughness: .36 });
  const spine = new CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const p = path.getPoint(t);
    p.z += .26 * width * Math.pow(Math.sin(Math.PI * t), .88) * (1.06 - .32 * t) + .014;
    return p;
  }));
  group.add(new Mesh(taperedTube(spine, 36, 6, (t) => .017 * (1 - .86 * t)), vein));
}

function createEmblem() {
  const emblem = new Group();
  const polished = new MeshStandardMaterial({ color: '#d3a356', metalness: .92, roughness: .25, envMapIntensity: 1.6 });
  const rungMaterial = new MeshStandardMaterial({ color: '#bc8843', metalness: .86, roughness: .37, envMapIntensity: 1.4 });
  for (const phase of [0, Math.PI]) {
    const strand = new Strand(phase);
    const geometry = taperedTube(strand, 156, 12, (t) => .012 + .08 * Math.pow(Math.sin(Math.PI * t), .40));
    emblem.add(new Mesh(geometry, polished));
  }

  const barGeometry = new TubeGeometry(new CatmullRomCurve3([new Vector3(0, -.5, 0), new Vector3(0, .5, 0)]), 1, .026, 8, false);
  const bars = new InstancedMesh(barGeometry, rungMaterial, 18);
  const placement = new Object3D();
  for (let i = 0; i < bars.count; i++) {
    const t = .105 + i * .79 / (bars.count - 1);
    const left = strandPoint(t);
    const right = strandPoint(t, Math.PI);
    const direction = left.clone().sub(right);
    placement.position.copy(left).lerp(right, .5);
    placement.quaternion.setFromUnitVectors(origin, direction.clone().normalize());
    placement.scale.set(1, direction.length(), 1);
    placement.updateMatrix();
    bars.setMatrixAt(i, placement.matrix);
  }
  emblem.add(bars);

  const stemStart = strandPoint(.58, Math.PI);
  const stemTip = new Vector3(.69, 1.50, .25);
  const stem = new CatmullRomCurve3([stemStart, new Vector3(.23, .70, .32), new Vector3(.55, 1.08, .26), stemTip]);
  emblem.add(new Mesh(taperedTube(stem, 40, 8, (t) => .045 * (1 - .78 * t)), polished));
  leaf(emblem, stem.getPoint(.33), new Vector3(1.52, 1.22, .27), .29, ['#172a0e', '#869650'], .31);
  leaf(emblem, stem.getPoint(.75), new Vector3(1.32, 2.23, .16), .30, ['#172c16', '#a2a95a'], .14);
  emblem.rotation.z = -.12;
  return emblem;
}

function lightStudio(renderer, scene) {
  const room = new Scene();
  room.background = new Color('#30251f');
  const panels = [
    [5, 6, -3, 3, 5, '#fff2cd', 3.4],
    [2, 7, 4, .6, 3, '#f3e5ce', 2.1],
    [4, 5, 1, 4.5, -3, '#fff9e9', 2.9],
    [3, 1, -2, -4, 3, '#dba85f', 1.65],
  ];
  for (const [width, height, x, y, z, color, intensity] of panels) {
    const panel = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(intensity), side: DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  }
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, .045);
  scene.environment = environment.texture;
  pmrem.dispose();
  room.traverse((object) => {
    object.geometry?.dispose();
    object.material?.dispose();
  });
  scene.add(new AmbientLight('#ffebd1', .6));
  const key = new DirectionalLight('#fff3d5', 2.1);
  key.position.set(-3, 4, 5);
  scene.add(key);
}

function activate() {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new Scene();
  const camera = new OrthographicCamera(-3, 3, zoom / 2, -zoom / 2, .1, 50);
  camera.position.set(0, .22, 9);
  camera.lookAt(0, .04, 0);
  lightStudio(renderer, scene);
  const emblem = createEmblem();
  scene.add(emblem);
  const view = { visible: false, play: !reduce.matches, manual: false, dragging: null, angle: .08, pitch: .04, frame: 0, last: 0 };

  function render() {
    emblem.rotation.y = view.angle;
    emblem.rotation.x = view.pitch;
    renderer.render(scene, camera);
  }

  function resize() {
    const { width, height: canvasHeight } = canvas.getBoundingClientRect();
    if (width === 0 || canvasHeight === 0) return;
    const ratio = width / canvasHeight;
    camera.left = -zoom * ratio / 2;
    camera.right = zoom * ratio / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, canvasHeight, false);
    render();
  }

  function tick(time) {
    view.frame = 0;
    if (!view.play || !view.visible || document.hidden) return;
    const dt = Math.min(time - (view.last || time), 40);
    view.last = time;
    if (!view.dragging) {
      view.angle += dt * .00021;
      if (!view.manual) view.pitch += (Math.min(window.scrollY / 1800, .2) - view.pitch) * .025;
      render();
    }
    view.frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    motionButton.textContent = view.play ? 'Pause' : 'Play';
    motionButton.setAttribute('aria-label', view.play ? 'Pause emblem rotation' : 'Play emblem rotation');
    if (view.play && view.visible && !document.hidden) {
      if (!view.frame) view.frame = requestAnimationFrame(tick);
    } else if (view.frame) {
      cancelAnimationFrame(view.frame);
      view.frame = 0;
      view.last = 0;
    }
  }

  function turn(horizontal, vertical) {
    view.manual = true;
    view.angle += horizontal;
    view.pitch = Math.max(-.65, Math.min(.65, view.pitch + vertical));
    render();
  }

  controls.addEventListener('click', (event) => {
    if (event.target === motionButton) {
      view.play = !view.play;
      updateMotion();
    } else if (event.target.closest('[data-emblem-turn]')) {
      turn(Number(event.target.closest('[data-emblem-turn]').dataset.emblemTurn), 0);
    }
  });
  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    view.dragging = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!view.dragging || !event.isPrimary) return;
    turn((event.clientX - view.dragging.x) * .009, event.pointerType === 'mouse' ? (event.clientY - view.dragging.y) * .008 : 0);
    view.dragging = { x: event.clientX, y: event.clientY };
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(name, () => { view.dragging = null; });
  }
  const visibility = new IntersectionObserver(([entry]) => {
    view.visible = entry.isIntersecting;
    updateMotion();
  });
  visibility.observe(figure);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  document.addEventListener('visibilitychange', updateMotion);
  reduce.addEventListener('change', () => {
    view.play = !reduce.matches;
    updateMotion();
  });
  canvas.addEventListener('webglcontextlost', () => {
    visibility.disconnect();
    sizes.disconnect();
    view.visible = false;
    updateMotion();
    controls.hidden = true;
    figure.classList.remove('is-live');
  });
  resize();
  updateMotion();
  controls.hidden = false;
  figure.classList.add('is-live');
}

try {
  activate();
} catch {
  canvas.hidden = true;
}
