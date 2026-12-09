"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useAdaptiveDpr } from "@/components/Common/AdaptiveDpr";
import { platePool, PLATE_COUNT, PLATE_COUNT_COMPACT, ABOUT_INDEX } from "./heroPlates";

const CYAN = new THREE.Color("#36e4d0");
const VIOLET = new THREE.Color("#3b5bff");
const START_Z = 7;
const END_Z = -52;

// The studio's own imagery as textures — the static files directly (image optimisation is off; see next.config.mjs)
const tex = (img) => img.src;

/**
 * The plates: the work itself — Canvas Digital's projects and Sybrid's launches, alternating, nearest
 * first — then the studio's disciplines further down, hung in a long corridor of space.
 * Laid out left/right of a clear centre lane so the headline and the AI orb stay readable.
 */
function usePlates(count) {
  return useMemo(() => {
    const pool = platePool(); // (order and the shared list: ./heroPlates)
    const out = [];
    for (let i = 0; i < Math.min(count, pool.length); i++) {
      const side = i % 2 ? 1 : -1;
      const r = (k) => (Math.sin(i * 91.7 + k * 13.1) * 0.5 + 0.5); // stable pseudo-random
      out.push({
        url: tex(pool[i]),
        x: side * (2.5 + r(1) * 2.6),
        y: (r(2) - 0.5) * 3.6,
        z: -1.5 - i * 3.3 - r(3) * 1.2,
        w: 2.1 + r(4) * 1.5,
        ry: -side * (0.22 + r(5) * 0.28),
        rz: (r(6) - 0.5) * 0.12,
        frame: i % 3 === 0,
        // the last plate on desktop is not a picture: it is the About chapter itself (see AboutPlate)
        about: count === PLATE_COUNT && i === ABOUT_INDEX,
      });
    }
    return out;
  }, [count]);
}

function Plate({ map, p, state }) {
  const mesh = useRef();
  const edge = useRef();
  const aspect = map.image ? map.image.height / map.image.width : 0.66;
  const h = p.w * aspect;
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(p.w * 1.08, h * 1.08 + 0.04)), [p.w, h]);
  useEffect(() => { map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; }, [map]);

  useFrame(({ camera, clock }) => {
    const d = camera.position.z - p.z; // distance in front of the camera
    // Fade in from the dark far end, fade out just before passing the lens
    const fadeIn = 1 - THREE.MathUtils.smoothstep(d, 16, 34);
    const fadeOut = THREE.MathUtils.smoothstep(d, 0.4, 2.6);
    const o = fadeIn * fadeOut;
    mesh.current.material.opacity = o;
    if (edge.current) edge.current.material.opacity = o * 0.7;
    const t = clock.elapsedTime;
    mesh.current.position.y = p.y + Math.sin(t * 0.4 + p.z) * 0.08;
    mesh.current.rotation.y = p.ry + state.current.px * 0.06;
    if (edge.current) edge.current.position.y = mesh.current.position.y;
  });

  return (
    <group position={[p.x, 0, p.z]} rotation={[0, 0, p.rz]}>
      <mesh ref={mesh} position={[0, p.y, 0]} rotation={[0, p.ry, 0]}>
        <planeGeometry args={[p.w, h]} />
        <meshBasicMaterial map={map} transparent opacity={0} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      {p.frame && (
        <lineSegments ref={edge} geometry={edges} position={[0, p.y, 0.02]} rotation={[0, p.ry, 0]}>
          <lineBasicMaterial color={CYAN} transparent opacity={0} />
        </lineSegments>
      )}
    </group>
  );
}

/**
 * The last plate (desktop): the real About chapter (#stories, a DOM section) hung in the corridor in
 * place of a picture. This plate is an invisible quad of the screen's proportions that moves like the
 * others; every frame its four corners are projected to the screen and handed to Hero.jsx
 * (state.current.onAbout), which maps the section's first screen onto exactly that quad (a CSS
 * matrix3d). At the end of the hero, `portal` 0→1 brings it off the wall to the centre of the lane,
 * square to the lens, as the final scene (ABOUT_SCENE of the frame); `about` 0→1 then carries it,
 * from the centre, to exactly fill the frame — where the section simply is its own page position.
 */
const ABOUT_SCENE = 0.66;
const corners = [[-0.5, 0.5], [0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]; // TL, TR, BR, BL
const v3 = new THREE.Vector3();

function AboutPlate({ p, state }) {
  const group = useRef();
  const mesh = useRef();
  const edge = useRef();
  const { size } = useThree();
  const h = p.w * (size.height / size.width);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(p.w * 1.08, h * 1.08 + 0.04)), [p.w, h]);
  const quad = useMemo(() => new Float32Array(8), []);

  useFrame(({ camera, clock }) => {
    const st = state.current;
    const lerp = THREE.MathUtils.lerp;
    const d = camera.position.z - p.z;
    const fadeIn = 1 - THREE.MathUtils.smoothstep(d, 16, 34);
    const fadeOut = THREE.MathUtils.smoothstep(d, 0.4, 2.6);
    const m = mesh.current, g = group.current;
    m.position.y = p.y + Math.sin(clock.elapsedTime * 0.4 + p.z) * 0.08;
    m.rotation.y = p.ry + st.px * 0.06;
    let o = fadeIn * fadeOut;

    const { portal: k = 0, about: z = 0 } = st;
    if (k <= 0) { g.position.set(p.x, 0, p.z); g.rotation.z = p.rz; }
    else {
      // the distance at which the plate exactly fills the frame, and the final scene's distance
      const cover = (p.w / camera.aspect) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      const scene = cover / ABOUT_SCENE;
      // caught ahead of the camera (never passed), then brought in from the centre: size ∝ 1/distance
      const dist = lerp(Math.max(d, scene), scene, k) * (ABOUT_SCENE / lerp(ABOUT_SCENE, 1, z));
      g.position.set(lerp(p.x, camera.position.x, k), lerp(0, camera.position.y, k), camera.position.z - dist);
      g.rotation.z = lerp(p.rz, camera.rotation.z, k);
      m.position.y = lerp(m.position.y, 0, k);
      m.rotation.y = lerp(m.rotation.y, 0, k);
      o = Math.max(1 - THREE.MathUtils.smoothstep(dist, 16, 34), k);
    }
    if (edge.current) {
      edge.current.position.y = m.position.y;
      edge.current.rotation.y = m.rotation.y;
      edge.current.material.opacity = o * 0.7 * (1 - k);
    }

    if (!st.onAbout) return;
    camera.updateMatrixWorld();
    m.updateWorldMatrix(true, false);
    for (let i = 0; i < 4; i++) {
      v3.set(corners[i][0] * p.w, corners[i][1] * h, 0).applyMatrix4(m.matrixWorld).project(camera);
      quad[i * 2] = ((v3.x + 1) / 2) * size.width;
      quad[i * 2 + 1] = ((1 - v3.y) / 2) * size.height;
    }
    st.onAbout(quad, o, k, z, size.width, size.height);
  });

  return (
    <group ref={group} position={[p.x, 0, p.z]} rotation={[0, 0, p.rz]}>
      <mesh ref={mesh} visible={false} position={[0, p.y, 0]} rotation={[0, p.ry, 0]}>
        <planeGeometry args={[p.w, h]} />
        <meshBasicMaterial />
      </mesh>
      {p.frame && (
        <lineSegments ref={edge} geometry={edges} position={[0, p.y, 0.02]} rotation={[0, p.ry, 0]}>
          <lineBasicMaterial color={CYAN} transparent opacity={0} />
        </lineSegments>
      )}
    </group>
  );
}

function Plates({ plates, state }) {
  const pictures = plates.filter((p) => !p.about);
  const maps = useTexture(pictures.map((p) => p.url));
  return plates.map((p) => (p.about
    ? <AboutPlate key="about" p={p} state={state} />
    : <Plate key={p.url} map={maps[pictures.indexOf(p)]} p={p} state={state} />));
}

// Fine signal dust along the corridor — the same cyan/violet as the guide's orb
function Dust({ count }) {
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.6 + Math.random() * 7;
      pos.set([Math.cos(a) * r, Math.sin(a) * r * 0.6, START_Z - Math.random() * (START_Z - END_Z + 8)], i * 3);
      const c = CYAN.clone().lerp(VIOLET, Math.random());
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  return (
    <points geometry={geo}>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

// Scroll dollies the camera down the corridor; the pointer sways it
function Rig({ state }) {
  const { camera } = useThree();
  useFrame((_, dt) => {
    const s = state.current;
    const k = 1 - Math.pow(0.0015, dt);
    const z = THREE.MathUtils.lerp(START_Z, END_Z, s.progress) + s.arrive * 14;
    camera.position.z += (z - camera.position.z) * k;
    camera.position.x += (s.px * 0.9 - camera.position.x) * k * 0.6;
    camera.position.y += (-s.py * 0.5 - camera.position.y) * k * 0.6;
    camera.rotation.z += (-s.px * 0.04 - camera.rotation.z) * k * 0.5;
  });
  return null;
}

/**
 * Hero 3D layer. `state` is a ref Hero.jsx writes into:
 *   progress 0–1 (scroll through the corridor), arrive 1→0 (entrance fly-in), px/py pointer (-0.5…0.5),
 *   portal 0–1 and about 0–1 (desktop: the last plate — the About chapter — comes to the centre, then
 *   fills the frame), onAbout(quad, opacity, portal, about, width, height): see AboutPlate
 */
export default function HeroScene({ state, compact = false }) {
  const plates = usePlates(compact ? PLATE_COUNT_COMPACT : PLATE_COUNT);
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  const [dpr, monitor] = useAdaptiveDpr(compact ? 1.5 : 1.75);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} style={{ position: "absolute", inset: 0 }}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={dpr}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 52, near: 0.1, far: 60, position: [0, 0, START_Z + 14] }}
        aria-hidden="true"
      >
        {monitor}
        <Rig state={state} />
        <Dust count={compact ? 500 : 1400} />
        <Suspense fallback={null}>
          <Plates plates={plates} state={state} />
        </Suspense>
      </Canvas>
    </div>
  );
}
