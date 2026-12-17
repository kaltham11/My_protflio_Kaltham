import type * as T from 'three';
import { experience, orderedProjects, profile, technologies } from '../../data/portfolio.data';
import { palette as P } from '../../theme';
import { ExhibitInfo } from '../rooms';
import { monogramTexture, plaqueTexture, posterTexture } from './textures';

type Three = typeof T;

export interface View {
  pos: T.Vector3;
  look: T.Vector3;
}

export interface WorldExhibit extends ExhibitInfo {
  /** Meshes that react to clicks */
  targets: T.Object3D[];
  /** Where the hotspot is drawn */
  anchor: T.Vector3;
  /** Where the camera goes when this exhibit is selected */
  view?: View;
}

export interface World {
  exhibits: WorldExhibit[];
  /** Camera viewpoint for each room (index = room) */
  roomViews: View[];
  /** Camera position right in front of the pavilion door (used when entering) */
  doorView: View;
  /** x position after which the camera is "inside" the hall */
  hallX: number;
  sky: T.Mesh;
  /** The two zones; only the one the camera is in gets drawn */
  exterior: T.Group;
  interior: T.Group;
  tick: (t: number) => void;
}

/** Interior hall is built far away from the pavilion and reached through a fade. */
const HALL_X = 600;

export function buildWorld(
  THREE: Three,
  scene: T.Scene,
  opts: { mobile: boolean; loader: T.TextureLoader },
): World {
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const col = (c: string) => new THREE.Color(c);
  const matte = (c: string, r = 0.9) => new THREE.MeshStandardMaterial({ color: col(c), roughness: r });
  const satin = (c: string) => new THREE.MeshStandardMaterial({ color: col(c), roughness: 0.38, envMapIntensity: 1.1 });
  const metal = new THREE.MeshStandardMaterial({ color: col(P.champagne), metalness: 1, roughness: 0.3 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xe6eef3, roughness: 0, metalness: 0.1, transparent: true, opacity: 0.28, envMapIntensity: 1.6, side: THREE.DoubleSide,
  });
  const shadows = !opts.mobile;
  const add = (geo: T.BufferGeometry, mat: T.Material, x = 0, y = 0, z = 0, parent: T.Object3D = scene) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = shadows;
    m.receiveShadow = shadows;
    parent.add(m);
    return m;
  };
  const tex = (url: string) => {
    const t = opts.loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  /** Polished floor: a glossy material that reflects the environment (much cheaper than a real mirror). */
  const floor = (parent: T.Object3D, size: number, color: string) => {
    const top = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshStandardMaterial({ color: col(color), roughness: 0.22, metalness: 0.05, envMapIntensity: 0.9 }),
    );
    top.rotation.x = -Math.PI / 2;
    top.receiveShadow = shadows;
    parent.add(top);
  };

  const exhibits: WorldExhibit[] = [];
  const animated: ((t: number) => void)[] = [];

  // =====================================================================
  // EXTERIOR — the pavilion at golden hour (room 01)
  // =====================================================================
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(280, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `varying vec3 p; void main(){ float h = p.y;
        vec3 top = vec3(0.47,0.58,0.71), mid = vec3(0.70,0.77,0.84), hor = vec3(0.98,0.90,0.78);
        vec3 c = mix(hor, mid, smoothstep(0.0, 0.18, h)); c = mix(c, top, smoothstep(0.18, 0.65, h));
        gl_FragColor = vec4(pow(c, vec3(2.2)), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    }),
  );
  sky.renderOrder = -1;
  scene.add(sky);
  const exterior = new THREE.Group();
  scene.add(exterior);
  floor(exterior, 520, '#D9D6D0');

  const pav = new THREE.Group();
  pav.position.set(0, 0, -6);
  exterior.add(pav);
  const ivoryM = matte('#EDE6DA', 0.85);
  const warmM = matte(P.beige, 0.85);
  add(new THREE.BoxGeometry(5, 9, 5), ivoryM, 0, 4.5, 0, pav);
  add(new THREE.BoxGeometry(17, 1.6, 11), warmM, -1.5, 13.4, 0.5, pav);
  add(new THREE.BoxGeometry(6, 13, 2), ivoryM, 0, 6.5, -1.5, pav);
  add(new THREE.BoxGeometry(14, 1.0, 8), warmM, 7, 7.5, 0.5, pav);
  add(new THREE.BoxGeometry(6, 1.5, 4), matte(P.warm), 4.5, 6.25, 3, pav);
  add(new THREE.BoxGeometry(16, 0.5, 9), ivoryM, -4, 4.2, 1, pav);
  add(new THREE.BoxGeometry(20, 0.35, 10), matte('#E8E1D6'), -2, 2.2, 2, pav);
  add(new THREE.BoxGeometry(60, 0.6, 7), ivoryM, -40, 0.3, 6, pav);
  add(new THREE.BoxGeometry(0.15, 22, 26), glass, 22, 11, -6, pav);
  add(new THREE.BoxGeometry(0.15, 16, 18), glass, 15, 8, -16, pav);
  add(new THREE.BoxGeometry(0.15, 14, 16), glass, -20, 7, -18, pav);
  const door = add(new THREE.BoxGeometry(2.2, 3.6, 0.05), new THREE.MeshBasicMaterial({ color: 0xfff2d9 }), 0, 1.8, 2.53, pav);
  // a slow floating sphere above the entrance, catching the light
  const orb = add(new THREE.SphereGeometry(0.9, 64, 48), satin(P.blue), 9, 10.5, 2, pav);
  animated.push((t) => (orb.position.y = 10.5 + Math.sin(t * 0.6) * 0.25));
  exhibits.push({
    id: 'enter', room: 0, label: 'Enter the exhibition', selection: null,
    targets: [door], anchor: v(0, 4.2, -3.3),
  });

  // =====================================================================
  // INTERIOR — the arched exhibition hall (rooms 02 → 06)
  // =====================================================================
  const hall = new THREE.Group();
  hall.position.set(HALL_X, 0, 0);
  scene.add(hall);
  const H = (x: number, y: number, z: number) => v(HALL_X + x, y, z);
  floor(hall, 240, '#E7E1D7');

  const LEN = 126;
  const W = 9.5;
  const vaultMat = matte(P.wall, 0.95);
  vaultMat.side = THREE.DoubleSide;
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(W, W, LEN, 64, 1, true, Math.PI / 2, Math.PI), vaultMat);
  vault.rotation.x = Math.PI / 2;
  vault.position.set(0, 0, 8 - LEN / 2);
  vault.receiveShadow = shadows;
  hall.add(vault);
  const ribMat = matte('#F6F1E9');
  for (let i = 0; i < 21; i++) {
    const rib = add(new THREE.TorusGeometry(W - 0.35, 0.32, 12, 64, Math.PI), ribMat, 0, 0, 6 - i * 6, hall);
    rib.scale.set(1, 1, 1.6);
  }
  // entrance wall behind the visitor + bright opening at the far end (the terrace)
  add(new THREE.CircleGeometry(W, 64, 0, Math.PI), matte(P.wall), 0, 0, 8, hall).rotation.y = Math.PI;
  const opening = add(new THREE.CircleGeometry(W - 0.4, 64, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0xfffaf0 }), 0, 0, 8 - LEN + 0.2, hall);
  opening.castShadow = false;

  // glowing sphere lamps (a few real lights, the rest just glow)
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3e0, emissiveIntensity: 1.6 });
  const lamps: [number, number, number, number][] = [
    [-3.5, 6.2, -2, 0.75], [4, 7.0, -12, 1.0], [-2, 7.4, -24, 0.6], [3, 6.4, -36, 0.8], [-3.6, 7.0, -50, 0.9],
    [2.5, 7.4, -64, 0.7], [-3, 6.6, -78, 0.85], [3.4, 7.2, -92, 0.7], [-2.4, 6.8, -104, 0.8],
  ];
  lamps.forEach(([x, y, z, r]) => {
    const s = add(new THREE.SphereGeometry(r, 32, 20), lampMat, x, y, z, hall);
    s.castShadow = false;
    add(new THREE.CylinderGeometry(0.01, 0.01, 12, 4), matte('#BFB6A8'), x, y + 6, z, hall).castShadow = false;
  });

  const plinthMat = matte('#F8F5EF');
  const plaque = (title: string, sub: string, w = 1.1, h = 0.34) =>
    new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: plaqueTexture(THREE, title, sub), roughness: 0.8 }));

  // ---------- ROOM 02 · About: monogram artwork on a freestanding wall + bench ----------
  add(new THREE.BoxGeometry(0.4, 4.4, 6), plinthMat, -6.4, 2.2, -4.5, hall);
  add(new THREE.BoxGeometry(0.06, 2.6, 2.1), metal, -6.17, 2.5, -4.5, hall);
  const art = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.4), new THREE.MeshStandardMaterial({ map: monogramTexture(THREE, profile.name[0]), roughness: 0.9 }));
  art.position.set(-6.13, 2.5, -4.5);
  art.rotation.y = Math.PI / 2;
  hall.add(art);
  const aboutPlaque = plaque(profile.name, profile.role, 1.4, 0.42);
  aboutPlaque.position.set(-6.18, 0.9, -4.5);
  aboutPlaque.rotation.y = Math.PI / 2;
  hall.add(aboutPlaque);
  add(new THREE.BoxGeometry(2.6, 0.45, 0.9), matte(P.charcoal), -4.2, 0.22, -4.5, hall).rotation.y = Math.PI / 2;
  exhibits.push({ id: 'about', room: 1, label: 'About me', selection: null, targets: [art], anchor: H(-6.1, 4.1, -4.5) });

  // ---------- ROOM 03 · Skills: one sculpture per technology on a plinth ----------
  const geos: (() => T.BufferGeometry)[] = [
    () => new THREE.IcosahedronGeometry(0.5, 0),
    () => new THREE.TorusKnotGeometry(0.32, 0.11, 140, 16),
    () => new THREE.SphereGeometry(0.48, 48, 32),
    () => new THREE.BoxGeometry(0.72, 0.72, 0.72),
    () => new THREE.TorusGeometry(0.42, 0.16, 24, 64),
    () => new THREE.OctahedronGeometry(0.58, 0),
    () => new THREE.CylinderGeometry(0.4, 0.4, 0.9, 48),
    () => new THREE.ConeGeometry(0.5, 1.0, 48),
    () => new THREE.DodecahedronGeometry(0.52, 0),
    () => new THREE.CapsuleGeometry(0.3, 0.55, 8, 24),
  ];
  const tones = [P.blue, P.champagne, P.sage, P.charcoal, P.beige, P.blueDeep, P.sageDeep, P.champagne, P.stone, P.blue];
  technologies.forEach((tech, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * 4.3;
    const z = -14 - Math.floor(i / 2) * 3.4;
    const ph = 1.0 + (i % 3) * 0.2;
    add(new THREE.BoxGeometry(1.1, ph, 1.1), plinthMat, x, ph / 2, z, hall);
    const form = add(geos[i % geos.length](), tones[i] === P.champagne ? metal : satin(tones[i]), x, ph + 0.7, z, hall);
    form.rotation.set(i * 0.6, i * 0.4, 0);
    animated.push((t) => (form.rotation.y = i * 0.4 + t * 0.25));
    const pl = plaque(tech.name, tech.group, 0.95, 0.28);
    pl.position.set(x - side * 0.56, ph * 0.62, z);
    pl.rotation.y = -side * Math.PI / 2;
    hall.add(pl);
    exhibits.push({
      id: 'tech-' + i, room: 2, label: tech.name, selection: { kind: 'tech', index: i },
      targets: [form], anchor: H(x, ph + 1.55, z),
      view: { pos: H(x * 0.25, 1.75, z + 2.6), look: H(x, opts.mobile ? ph - 0.3 : ph + 0.5, z) },
    });
  });

  // ---------- ROOM 04 · Projects: framed screenshots on freestanding walls ----------
  orderedProjects.forEach((p, i) => {
    const side = i % 2 === 0 ? 1 : -1; // right, left, right...
    const x = side * 5.4;
    const z = -36 - i * 5.0;
    add(new THREE.BoxGeometry(0.35, 3.8, 4.4), plinthMat, x + side * 0.35, 1.9, z, hall);
    add(new THREE.BoxGeometry(0.08, 2.24, 3.56), metal, x + side * 0.14, 2.2, z, hall);
    const map = p.image ? tex(p.image) : posterTexture(THREE, p.title.split(' – ')[0], p.category + ' project', p.tags.slice(0, 3));
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.06), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
    screen.position.set(x + side * 0.09, 2.2, z);
    screen.rotation.y = -side * Math.PI / 2;
    hall.add(screen);
    const pl = plaque(p.title.split(' – ')[0], p.category === 'backend' ? 'Backend' : p.category === 'fullstack' ? 'Full-stack' : 'Frontend', 1.3, 0.38);
    pl.position.set(x + side * 0.06, 0.75, z);
    pl.rotation.y = -side * Math.PI / 2;
    hall.add(pl);
    exhibits.push({
      id: 'project-' + i, room: 3, label: p.title.split(' – ')[0], selection: { kind: 'project', index: i },
      targets: [screen], anchor: H(x, 3.7, z),
      view: opts.mobile
        ? { pos: H(x - side * 7.0, 2.0, z), look: H(x, 0.9, z) } // frame sits above the bottom sheet
        : { pos: H(x - side * 6.0, 2.15, z + side * 1.25), look: H(x, 2.15, z + side * 1.25) },
    });
  });

  // ---------- ROOM 05 · Timeline: monoliths rising like steps in time ----------
  experience.forEach((e, i) => {
    const x = -5.0;
    const z = -88 - i * 2.8;
    const h = 1.4 + i * 0.6;
    add(new THREE.BoxGeometry(0.9, h, 0.9), matte(i % 2 ? P.blue : P.charcoal), x, h / 2, z, hall);
    add(new THREE.BoxGeometry(1.0, 0.07, 1.0), metal, x, h + 0.03, z, hall);
    const pl = plaque(e.title, e.period, 1.25, 0.36);
    pl.position.set(x + 0.47, 0.75, z);
    pl.rotation.y = Math.PI / 2;
    hall.add(pl);
    exhibits.push({
      id: 'exp-' + i, room: 4, label: e.title, selection: { kind: 'experience', index: i },
      targets: [pl], anchor: H(x, h + 0.5, z),
    });
  });

  // ---------- ROOM 06 · Terrace: ring sculpture + a pedestal for each contact link ----------
  const ring = add(new THREE.TorusGeometry(1.6, 0.1, 32, 160), metal, 0, 3.4, -112, hall);
  animated.push((t) => (ring.rotation.y = Math.sin(t * 0.3) * 0.5));
  add(new THREE.SphereGeometry(0.5, 64, 48), satin(P.sage), 0, 3.4, -112, hall);
  const links = [
    { label: 'GitHub', show: true },
    { label: 'LinkedIn', show: !!profile.linkedin },
    { label: 'Email', show: !!profile.email },
  ].filter((l) => l.show);
  links.forEach((l, i) => {
    const x = (i - (links.length - 1) / 2) * 2.6;
    const z = -106.5;
    add(new THREE.CylinderGeometry(0.5, 0.55, 1.2, 48), plinthMat, x, 0.6, z, hall);
    const ball = add(new THREE.SphereGeometry(0.34, 48, 32), satin([P.blue, P.sage, P.champagne][i % 3]), x, 1.55, z, hall);
    const pl = plaque(l.label, '', 0.9, 0.26);
    pl.position.set(x, 0.65, z + 0.56);
    hall.add(pl);
    exhibits.push({
      id: 'contact-' + i, room: 5, label: l.label, selection: { kind: 'contact', index: i },
      targets: [ball], anchor: H(x, 2.25, z),
    });
  });

  // =====================================================================
  // Camera viewpoints
  // =====================================================================
  const roomViews: View[] = [
    { pos: v(0, 1.4, 36), look: v(0, 7.5, -6) },
    { pos: H(1.2, 1.75, 3.5), look: H(-6, 2.2, -4.5) },
    { pos: H(0, 1.8, -7.5), look: H(0, 1.5, -22) },
    { pos: H(0, 1.9, -29), look: H(0, 2.0, -48) },
    { pos: H(1.5, 1.8, -81), look: H(-5.2, 2.0, -92) },
    { pos: H(0, 1.8, -96), look: H(0, 2.6, -112) },
  ];
  const doorView: View = { pos: v(0, 1.8, 2.5), look: v(0, 1.8, -12) };

  return {
    exhibits,
    roomViews,
    doorView,
    hallX: HALL_X / 2,
    sky,
    exterior,
    interior: hall,
    tick: (t) => animated.forEach((fn) => fn(t)),
  };
}
