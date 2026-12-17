import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * The 3D background: a glass globe (with meridians, a ring and a small moon) where a portrait
 * would usually be, plus a few glass orbs further down. One renderer, fixed behind the page;
 * everything moves with the scroll.
 */
export class GlassScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  private globe = new THREE.Group();
  private inner = new THREE.Group();
  private ball: THREE.Mesh;
  private ring: THREE.Mesh;
  private moon: THREE.Mesh;
  private blobs: THREE.Mesh[] = [];
  private orbs: { mesh: THREE.Mesh; id: string; x: number; dy: number; size: number; p: number }[] = [];
  private W = 1;
  private H = 1;
  private unit = 1;
  private smooth = 0;
  private raf = 0;
  private clock = new THREE.Timer();
  private onResize = () => this.resize();

  constructor(canvas: HTMLCanvasElement, private isRtl: () => boolean) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor('#f1f0f6');
    this.scene.environment = new THREE.PMREMGenerator(this.renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    this.camera.position.z = 14;

    this.blobs = [this.blob('rgba(170,150,255,.55)', 16, 6, 3), this.blob('rgba(255,190,225,.35)', 12, -7, -2), this.blob('rgba(150,200,255,.4)', 14, 2, -6)];

    this.ball = new THREE.Mesh(new THREE.SphereGeometry(2, 96, 64), this.glass('#f4f0ff'));
    this.globe.add(this.ball, this.inner);
    const lines = new THREE.MeshBasicMaterial({ color: '#8b7bff', transparent: true, opacity: 0.8, toneMapped: false });
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.028, 8, 120), lines);
      m.rotation.y = (i / 8) * Math.PI;
      this.inner.add(m);
    }
    for (let j = -3; j <= 3; j++) {
      const y = (j / 4) * 1.55;
      const m = new THREE.Mesh(new THREE.TorusGeometry(Math.sqrt(1.55 * 1.55 - y * y), 0.028, 8, 120), lines);
      m.rotation.x = Math.PI / 2;
      m.position.y = y;
      this.inner.add(m);
    }
    const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: '#8f7dff', toneMapped: false }), 28);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 28; i++) {
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
      dots.setMatrixAt(i, m4.makeTranslation(Math.cos(a) * r * 1.56, u * 1.56, Math.sin(a) * r * 1.56));
    }
    this.inner.add(dots);
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.035, 16, 160), this.glass('#e9e3ff'));
    this.ring.rotation.set(1.25, 0.2, 0.3);
    this.moon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 48, 32), this.glass('#efe9ff'));
    this.globe.add(this.ring, this.moon);
    this.scene.add(this.globe);

    this.orbs = [
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), this.glass()), id: 'services', x: 0.93, dy: -0.1, size: 0.9, p: 0.75 },
      { mesh: new THREE.Mesh(new THREE.TorusKnotGeometry(0.75, 0.28, 160, 24, 2, 3), this.glass('#f1ecff')), id: 'work', x: 0.05, dy: 0.15, size: 0.9, p: 0.8 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), this.glass('#f3efff')), id: 'contact', x: 0.9, dy: 0.55, size: 1.7, p: 0.85 },
    ];
    this.orbs.forEach((o) => this.scene.add(o.mesh));
    this.scene.add(new THREE.DirectionalLight('#ffffff', 1.2));

    this.smooth = scrollY;
    addEventListener('resize', this.onResize);
    this.resize();
    this.raf = requestAnimationFrame(this.frame);
  }

  private glass(tint = '#ffffff') {
    return new THREE.MeshPhysicalMaterial({
      color: tint, metalness: 0, roughness: 0.04, transmission: 1, thickness: 1.6, ior: 1.45,
      iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 620], clearcoat: 1, envMapIntensity: 1.2,
    });
  }

  /** soft colour blobs far behind: the glass refracts them */
  private blob(color: string, size: number, x: number, y: number) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, color);
    gr.addColorStop(1, 'rgba(241,240,246,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }));
    m.position.set(x, y, -8);
    this.scene.add(m);
    return m;
  }

  private resize() {
    this.W = innerWidth;
    this.H = innerHeight;
    this.renderer.setSize(this.W, this.H, false);
    this.camera.aspect = this.W / this.H;
    this.camera.updateProjectionMatrix();
    this.unit = (2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z) / this.H; // world units per CSS pixel
  }

  /** place an object at a page position (px), with a parallax factor */
  private place(obj: THREE.Object3D, pageY: number, xFrac: number, p: number) {
    if (this.isRtl()) xFrac = 1 - xFrac;
    const sy = this.H / 2 + (pageY - scrollY - this.H / 2) * p;
    obj.position.x = (xFrac * this.W - this.W / 2) * this.unit;
    obj.position.y = -(sy - this.H / 2) * this.unit;
  }

  private frame = (now: number) => {
    this.clock.update(now);
    const t = this.clock.getElapsed();
    this.smooth += (scrollY - this.smooth) * 0.1;
    const mobile = this.W < 900, hero = Math.min(1, this.smooth / this.H), s = this.smooth;
    // the globe sits where a portrait would be; on scroll it drifts up, grows a little and spins
    this.place(this.globe, this.H * (mobile ? 0.82 : 0.5), mobile ? 0.5 : 0.72, 0.55);
    this.globe.position.y += Math.sin(t * 0.8) * 0.08;
    this.globe.scale.setScalar((mobile ? 0.55 : 1) * (1 + hero * 0.25));
    this.inner.rotation.set(0.35, t * 0.15 + s * 0.002, 0);
    this.ball.rotation.y = s * 0.001;
    this.ring.rotation.z = 0.3 + s * 0.0012;
    const a = t * 0.6 + s * 0.003;
    this.moon.position.set(Math.cos(a) * 2.9, Math.sin(a) * 0.9, Math.sin(a) * 2.2);
    this.orbs.forEach((o, i) => {
      const el = document.getElementById(o.id);
      this.place(o.mesh, (el?.offsetTop ?? 0) + this.H * o.dy, o.x, o.p);
      o.mesh.scale.setScalar(o.size * (mobile ? 0.6 : 1));
      o.mesh.rotation.set(t * 0.2 + i, s * 0.0015 + i, 0);
    });
    this.blobs.forEach((b, i) => (b.position.y = [3, -2, -6][i] + Math.sin(t * 0.3 + i) * 0.6 + s * this.unit * 0.15));
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.frame);
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    removeEventListener('resize', this.onResize);
    this.renderer.dispose();
  }
}
