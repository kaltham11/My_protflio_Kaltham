import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, untracked, viewChild } from '@angular/core';
import type * as T from 'three';
import { ExhibitionState } from '../exhibition.state';
import { Selection } from '../rooms';
import type { View, World, WorldExhibit } from '../world/build-world';

/**
 * Renders the 3D exhibition and moves the camera between rooms.
 * Three.js, GSAP and the post-processing effects are loaded lazily so the page appears instantly.
 */
@Component({
  selector: 'app-gallery-scene',
  template: `
    <canvas
      #canvas
      class="block h-full w-full touch-none outline-none"
      tabindex="-1"
      aria-label="3D exhibition. Use the arrow keys or the room buttons to move between rooms."
    ></canvas>
    <!-- soft vignette (done in CSS: free, instead of an extra render pass) -->
    <div class="pointer-events-none fixed inset-0" style="background: radial-gradient(ellipse at center, transparent 55%, rgba(46, 44, 42, 0.16) 100%)"></div>
    <div #fade class="pointer-events-none fixed inset-0 z-30 bg-ivory opacity-0"></div>
  `,
  host: { class: 'fixed inset-0 z-0 block' },
})
export class GalleryScene {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly fade = viewChild.required<ElementRef<HTMLDivElement>>('fade');
  private readonly state = inject(ExhibitionState);
  private readonly destroyRef = inject(DestroyRef);

  private world?: World;
  private moveTo?: (room: number, sel: Selection | null) => void;

  constructor() {
    // Whenever the room or the selection changes, fly the camera there.
    effect(() => {
      const room = this.state.room();
      const sel = this.state.selection();
      untracked(() => this.moveTo?.(room, sel));
    });

    afterNextRender(() => {
      this.init().catch((err) => {
        console.warn('3D view unavailable, showing the content panels only.', err);
        this.state.webgl.set(false);
        this.state.progress.set(1);
        this.state.ready.set(true);
      });
    });
  }

  private async init(): Promise<void> {
    const canvas = this.canvas().nativeElement;
    const mobile = window.matchMedia?.('(max-width: 767px), (pointer: coarse)').matches ?? false;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const [THREE, { gsap }, { buildWorld }, { RoomEnvironment }] = await Promise.all([
      import('three'),
      import('gsap'),
      import('../world/build-world'),
      import('three/addons/environments/RoomEnvironment.js'),
    ]);

    // Keep camera moves on schedule even on slow devices (GSAP would otherwise stretch them out).
    gsap.ticker.lagSmoothing(0);

    // ---------- Renderer ----------
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    let pixelRatio = Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !mobile;
    renderer.shadowMap.autoUpdate = false; // shadows are re-drawn only when the camera moves (see render loop)
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    const camera = new THREE.PerspectiveCamera(mobile ? 62 : 48, window.innerWidth / window.innerHeight, 0.1, 700);

    // ---------- Loading progress ----------
    const manager = new THREE.LoadingManager();
    let texturesDone = false;
    manager.onProgress = (_url, loaded, total) => this.state.progress.set(0.2 + 0.7 * (loaded / total));
    manager.onLoad = () => (texturesDone = true);
    this.state.progress.set(0.15);

    const world = buildWorld(THREE, scene, { mobile, loader: new THREE.TextureLoader(manager) });
    this.world = world;
    this.state.exhibits.set(world.exhibits.map(({ id, room, label, selection }) => ({ id, room, label, selection })));

    // ---------- Lights for each zone ----------
    const hemi = new THREE.HemisphereLight(0xb9cadb, 0xcfc3ae, 0.55);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffcf96, 5.0);
    sun.position.set(38, 16, 22);
    sun.castShadow = !mobile;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, far: 140 });
    sun.shadow.radius = 4;
    sun.shadow.bias = -0.0004;
    scene.add(sun);
    // Interior key light follows the camera along the hall so shadows stay crisp near the visitor.
    const key = new THREE.DirectionalLight(0xffe9cc, 2.6);
    key.castShadow = !mobile;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -14, right: 14, top: 22, bottom: -22, far: 60 });
    key.shadow.radius = 6;
    key.shadow.bias = -0.0004;
    scene.add(key, key.target);

    const exteriorFog = new THREE.Fog(0xdcd6cc, 90, 300);
    const interiorFog = new THREE.Fog(0xede6db, 26, 90);
    const interiorBg = new THREE.Color(0xede6db);

    // ---------- Camera rig (tweened by GSAP) ----------
    const start = world.roomViews[this.state.room()];
    const rig = { px: start.pos.x, py: start.pos.y, pz: start.pos.z, lx: start.look.x, ly: start.look.y, lz: start.look.z };
    const lookOffset = { yaw: 0, pitch: 0, yawT: 0, pitchT: 0 };
    const fadeEl = this.fade().nativeElement;
    let timeline: { kill(): void; isActive(): boolean } | null = null;
    const toRig = (vw: View) => ({ px: vw.pos.x, py: vw.pos.y, pz: vw.pos.z, lx: vw.look.x, ly: vw.look.y, lz: vw.look.z });
    const k = reduceMotion ? 0 : 1;

    const viewFor = (room: number, sel: Selection | null): View => {
      if (sel) {
        const ex = world.exhibits.find((e) => e.selection?.kind === sel.kind && e.selection.index === sel.index);
        if (ex?.view) return ex.view;
      }
      return world.roomViews[room];
    };

    this.moveTo = (room, sel) => {
      const target = viewFor(room, sel);
      lookOffset.yawT = 0;
      lookOffset.pitchT = 0;
      timeline?.kill();
      const inHall = rig.px > world.hallX;
      const toHall = target.pos.x > world.hallX;
      if (inHall === toHall) {
        const dist = Math.hypot(rig.px - target.pos.x, rig.pz - target.pos.z);
        timeline = gsap.to(rig, { ...toRig(target), duration: k * Math.min(1.1 + dist * 0.025, 2.6), ease: 'power2.inOut' });
        return;
      }
      // Crossing between the pavilion and the hall: walk to the door, fade, appear on the other side.
      const tl = gsap.timeline();
      if (toHall) {
        tl.to(rig, { ...toRig(world.doorView), duration: k * 1.5, ease: 'power2.in' });
        tl.to(fadeEl, { opacity: 1, duration: k * 0.4 }, '-=0.35');
        tl.add(() => Object.assign(rig, toRig({ pos: target.pos.clone().add(new THREE.Vector3(0, 0, 6)), look: target.look })));
      } else {
        tl.to(fadeEl, { opacity: 1, duration: k * 0.45 });
        tl.add(() => Object.assign(rig, toRig(world.doorView)));
      }
      tl.to(fadeEl, { opacity: 0, duration: k * 0.7 });
      tl.to(rig, { ...toRig(target), duration: k * 1.6, ease: 'power2.out' }, '<');
      timeline = tl;
    };

    // ---------- Clicking exhibits ----------
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const hit = (clientX: number, clientY: number): WorldExhibit | undefined => {
      ndc.set((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const candidates = world.exhibits.filter((e) => e.room === this.state.room());
      const hits = raycaster.intersectObjects(candidates.flatMap((e) => e.targets), false);
      if (!hits.length) return undefined;
      return candidates.find((e) => e.targets.includes(hits[0].object));
    };
    const activate = (ex: WorldExhibit) => {
      if (ex.id === 'enter') this.state.goTo(1);
      else if (ex.selection) this.state.select(ex.selection, ex.room);
      else this.state.goTo(ex.room);
    };

    // ---------- Input: drag to look, click, wheel, swipe, keyboard ----------
    let down: { x: number; y: number; t: number; type: string } | null = null;
    let last = { x: 0, y: 0 };
    const onPointerDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY, t: performance.now(), type: e.pointerType };
      last = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    let hoverTick = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (down) {
        lookOffset.yawT = Math.max(-0.7, Math.min(0.7, lookOffset.yawT - (e.clientX - last.x) * 0.0035));
        lookOffset.pitchT = Math.max(-0.3, Math.min(0.3, lookOffset.pitchT + (e.clientY - last.y) * 0.0025));
        last = { x: e.clientX, y: e.clientY };
        this.state.interacted.set(true);
      } else if (e.pointerType === 'mouse' && performance.now() - hoverTick > 80) {
        hoverTick = performance.now();
        canvas.style.cursor = hit(e.clientX, e.clientY) ? 'pointer' : 'grab';
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - down.x;
      const dy = e.clientY - down.y;
      const dt = performance.now() - down.t;
      if (Math.hypot(dx, dy) < 7) {
        const ex = hit(e.clientX, e.clientY);
        if (ex) activate(ex);
      } else if (down.type !== 'mouse' && dt < 350 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        // quick swipe on touch screens = change room
        lookOffset.yawT = 0;
        if (dx < 0) this.state.next();
        else this.state.prev();
      }
      down = null;
    };
    let wheelAcc = 0;
    let wheelLock = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (performance.now() < wheelLock) return;
      wheelAcc += e.deltaY;
      if (Math.abs(wheelAcc) > 70) {
        if (wheelAcc > 0) this.state.next();
        else this.state.prev();
        wheelAcc = 0;
        wheelLock = performance.now() + 900;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        this.state.next();
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        this.state.prev();
      } else if (e.key === 'Home') this.state.home();
      else if (e.key === 'Escape') this.state.clearSelection();
      else if (e.key === 'Enter' && this.state.room() === 0 && (e.target as HTMLElement) === document.body) this.state.goTo(1);
    };
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', () => (down = null));
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    canvas.style.cursor = 'grab';

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    // ---------- Render loop ----------
    const pos = new THREE.Vector3();
    const look = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const proj = new THREE.Vector3();
    const timer = new THREE.Timer();
    let frame = 0;
    let firstFrame = true;
    const lastShadowPos = new THREE.Vector3(Infinity, 0, 0);
    let lastInHall = false;

    // Adaptive quality: if the device struggles, lower the resolution, then turn off shadows.
    let sampleStart = 0;
    let sampleFrames = 0;
    let downgrades = 0;
    const adaptQuality = () => {
      if (!this.state.ready() || downgrades >= 3) return;
      const now = performance.now();
      if (!sampleStart) sampleStart = now;
      sampleFrames++;
      if (now - sampleStart < 2500) return;
      const fps = (sampleFrames * 1000) / (now - sampleStart);
      sampleStart = now;
      sampleFrames = 0;
      if (fps >= 45) {
        downgrades = 3; // runs well – stop checking
        return;
      }
      downgrades++;
      if (pixelRatio > 1) {
        pixelRatio = Math.max(1, pixelRatio - 0.35);
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      } else if (renderer.shadowMap.enabled) {
        renderer.shadowMap.enabled = false;
        scene.traverse((o) => ((o as T.Mesh).material as T.Material | undefined) && (((o as T.Mesh).material as T.Material).needsUpdate = true));
      }
    };

    const placeHotspots = () => {
      const els = document.querySelectorAll<HTMLElement>('[data-hotspot]');
      els.forEach((el) => {
        const ex = world.exhibits.find((e) => e.id === el.dataset['hotspot']);
        if (!ex) return;
        proj.copy(ex.anchor).project(camera);
        // only label exhibits that are close enough to read, so the view never gets cluttered
        const near = ex.room === 0 || ex.anchor.distanceTo(camera.position) < (mobile ? 11 : 14);
        const visible = near && proj.z < 1 && Math.abs(proj.x) < 1.1 && Math.abs(proj.y) < 1.1 && !timeline?.isActive();
        el.style.opacity = visible ? '1' : '0';
        el.style.pointerEvents = visible ? 'auto' : 'none';
        el.style.transform = `translate(${((proj.x + 1) / 2) * window.innerWidth}px, ${((1 - proj.y) / 2) * window.innerHeight}px)`;
      });
    };

    const render = () => {
      frame = requestAnimationFrame(render);
      if (document.hidden) return;
      timer.update();
      const t = timer.getElapsed();
      world.tick(t);

      lookOffset.yaw += (lookOffset.yawT - lookOffset.yaw) * 0.12;
      lookOffset.pitch += (lookOffset.pitchT - lookOffset.pitch) * 0.12;
      pos.set(rig.px, rig.py, rig.pz);
      look.set(rig.lx, rig.ly, rig.lz);
      dir.subVectors(look, pos);
      dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), lookOffset.yaw);
      dir.y += dir.length() * Math.tan(-lookOffset.pitch);
      camera.position.copy(pos);
      camera.lookAt(pos.clone().add(dir));

      const inHall = pos.x > world.hallX;
      scene.fog = inHall ? interiorFog : exteriorFog;
      scene.background = inHall ? interiorBg : null;
      world.sky.visible = !inHall;
      world.exterior.visible = !inHall;
      world.interior.visible = inHall;
      world.sky.position.copy(pos);
      hemi.color.set(inHall ? 0xfffaf2 : 0xb9cadb);
      hemi.groundColor.set(inHall ? 0xbfb3a1 : 0xcfc3ae);
      hemi.intensity = inHall ? 0.6 : 0.55;
      sun.visible = !inHall;
      key.visible = inHall;
      if (inHall) {
        key.position.set(pos.x + 7, 16, pos.z + 6);
        key.target.position.set(pos.x, 0, pos.z - 6);
      }

      // shadows only need re-drawing when the camera (and the light following it) has moved
      if (renderer.shadowMap.enabled && (pos.distanceToSquared(lastShadowPos) > 0.04 || inHall !== lastInHall)) {
        renderer.shadowMap.needsUpdate = true;
        lastShadowPos.copy(pos);
        lastInHall = inHall;
      }
      renderer.render(scene, camera);
      adaptQuality();
      placeHotspots();

      if (firstFrame && texturesDone) {
        firstFrame = false;
        this.state.progress.set(1);
        setTimeout(() => this.state.ready.set(true), 350);
      }
    };
    // if there were no textures to load at all
    setTimeout(() => (texturesDone = true), 8000);
    render();
    this.moveTo(this.state.room(), this.state.selection());

    // ---------- Cleanup ----------
    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frame);
      timeline?.kill();
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      scene.traverse((obj) => {
        const m = obj as T.Mesh;
        m.geometry?.dispose();
        const mat = m.material as T.Material | T.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    });
  }
}
