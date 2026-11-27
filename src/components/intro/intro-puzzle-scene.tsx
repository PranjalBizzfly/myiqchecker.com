"use client";

/**
 * IntroPuzzleScene: the cinematic WebGL part of the intro (loaded lazily, client only).
 *
 * Timeline, in seconds since mount (scaled by the parent):
 *  0.0–1.2  Scene 1: particles fade in out of darkness
 *  0.9–3.2  Scene 2: glass tiles fly in from all directions, spinning, and lock into a 3×3 matrix
 *  3.2–5.4  Scene 3: matrix turns slowly; "?" glows; rows then columns light up in sequence while
 *                    their shapes pulse; the answer materialises with a shockwave
 *  5.4+     Scene 4: matrix eases back for the brand reveal (handled in DOM by the parent)
 *  exit     Scene 5: shapes burst into particles while the camera flies forward through the grid
 *
 * The rule shown: shape by column (sphere, cube, pyramid), colour by row. The missing piece is a violet pyramid.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { StudioEnvironment, roundedCube } from "../three/matrix-scene";

export type IntroQuality = { particles: number; glass: boolean; mobile: boolean };
type Props = { quality: IntroQuality; exitAt: MutableRefObject<number | null>; reducedMotion: boolean };

const GAP = 1.08;
const ROW_COLOR = ["#7d8cff", "#6f74e8", "#a48bf2"];
const ROW_EMISSIVE = ["#3d4bd1", "#4b3fc0", "#7a52e0"];
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOut = (x: number) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Glowing "?" drawn once into a canvas texture. */
function useQuestionTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, "rgba(184,189,233,0.55)");
    grad.addColorStop(1, "rgba(184,189,233,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    g.font = "700 170px system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.shadowColor = "#a48bf2";
    g.shadowBlur = 30;
    g.fillStyle = "#eef0ff";
    g.fillText("?", 128, 140);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
}

function Puzzle({ quality, exitAt, reducedMotion }: Props) {
  const root = useRef<THREE.Group>(null);
  const cells = useRef<(THREE.Group | null)[]>([]);
  const shapes = useRef<(THREE.Mesh | null)[]>([]);
  const answer = useRef<THREE.Mesh>(null);
  const qmark = useRef<THREE.Sprite>(null);
  const ring = useRef<THREE.Mesh>(null);
  const rowLines = useRef<(THREE.Line | null)[]>([]);
  const colLines = useRef<(THREE.Line | null)[]>([]);
  const burst = useRef<THREE.Points>(null);
  const orbit = useRef<THREE.Group>(null);
  const t0 = useRef<number | null>(null);
  const qTex = useQuestionTexture();

  const geos = useMemo(
    () => [new THREE.SphereGeometry(0.3, 48, 32), roundedCube(0.52, 0.08), new THREE.ConeGeometry(0.38, 0.62, 4, 1)],
    [],
  );
  const tileGeo = useMemo(() => roundedCube(0.96, 0.09).scale(1, 1, 0.07), []);
  const tileMat = useMemo(
    () =>
      quality.glass
        ? new THREE.MeshPhysicalMaterial({ color: "#6e78d8", roughness: 0.14, transmission: 0.9, thickness: 0.45, ior: 1.45, transparent: true, opacity: 0.55, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1 })
        : new THREE.MeshPhysicalMaterial({ color: "#1d2150", roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.65, clearcoat: 1 }),
    [quality.glass],
  );
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.96, 0.96, 0.07)), []);
  const edgeMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#8e96d8", transparent: true, opacity: 0.5 }), []);
  const shapeMats = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const r = Math.floor(i / 3);
        return new THREE.MeshPhysicalMaterial({ color: ROW_COLOR[r], emissive: ROW_EMISSIVE[r], emissiveIntensity: 0.08, roughness: 0.16, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.3, envMapIntensity: 1.5, transparent: true });
      }),
    [],
  );
  const answerMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: ROW_COLOR[2], emissive: "#b9a6ff", emissiveIntensity: 0.6, roughness: 0.12, metalness: 0.4, clearcoat: 1, iridescence: 0.5, envMapIntensity: 1.7, transparent: true, opacity: 0 }),
    [],
  );
  const ringGeo = useMemo(() => new THREE.RingGeometry(0.42, 0.47, 64), []);
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#d4d9ff", transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }), []);
  const lineGeo = useMemo(() => {
    const mk = (pts: number[]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      return g;
    };
    const L = GAP * 1.55;
    return {
      rows: [0, 1, 2].map((r) => mk([-L, (1 - r) * GAP, -0.5, L, (1 - r) * GAP, -0.5])),
      cols: [0, 1, 2].map((c) => mk([(c - 1) * GAP, -L, -0.5, (c - 1) * GAP, L, -0.5])),
    };
  }, []);
  const lineObjs = useMemo(() => {
    const mat = () => new THREE.LineBasicMaterial({ color: "#b8bde9", transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
    return [...lineGeo.rows, ...lineGeo.cols].map((geo) => new THREE.Line(geo, mat()));
  }, [lineGeo]);

  // Fly-in start transforms: each tile comes from a different direction
  const starts = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 9 }, () => {
      const a = r() * Math.PI * 2;
      const d = 6 + r() * 3;
      return {
        pos: new THREE.Vector3(Math.cos(a) * d, Math.sin(a) * d * 0.6, -4 - r() * 6),
        rot: new THREE.Euler(r() * 6, r() * 6, r() * 3),
      };
    });
  }, []);

  // Scene 5 burst particles, seeded around the tile positions
  const burstGeo = useMemo(() => {
    const r = rng(5);
    const n = 900;
    const pos = new Float32Array(n * 3);
    const vel = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const c = i % 9;
      pos.set([((c % 3) - 1) * GAP + (r() - 0.5) * 0.8, (1 - Math.floor(c / 3)) * GAP + (r() - 0.5) * 0.8, (r() - 0.5) * 0.6], i * 3);
      vel.set([(r() - 0.5) * 6, (r() - 0.5) * 6, 2 + r() * 6], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.userData.base = pos.slice();
    g.userData.vel = vel;
    return g;
  }, []);
  const burstMat = useMemo(() => new THREE.PointsMaterial({ color: "#c7cdff", size: 0.035, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), []);

  // Scratch objects live in a ref so the frame loop can mutate them
  const scratch = useRef({ v: new THREE.Vector3(), q: new THREE.Quaternion(), id: new THREE.Quaternion(), o: new THREE.Vector3() });

  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    const { v: tmpV, q: tmpQ, id: idQ, o: origin } = scratch.current;
    const now = state.clock.elapsedTime;
    if (t0.current === null) t0.current = now;
    const t = reducedMotion ? 6 : now - t0.current;
    // exitAt is a performance.now() timestamp in seconds, set by the parent on Enter
    const exitT = exitAt.current === null ? -1 : performance.now() / 1000 - exitAt.current;

    // Scene 2: fly-in
    for (let i = 0; i < 9; i++) {
      const cell = cells.current[i];
      if (!cell) continue;
      const r = Math.floor(i / 3);
      const c = i % 3;
      const k = easeOut((t - 0.9 - i * 0.14) / 1.3);
      const target = tmpV.set((c - 1) * GAP, (1 - r) * GAP, 0);
      cell.position.lerpVectors(starts[i].pos, target, k);
      tmpQ.setFromEuler(starts[i].rot);
      cell.quaternion.slerpQuaternions(tmpQ, idQ, k);
      cell.scale.setScalar(0.4 + 0.6 * k);
      cell.visible = k > 0.001;

      const s = shapes.current[i];
      if (s) {
        if (!reducedMotion) {
          s.rotation.y += delta * 0.6;
          s.rotation.x += delta * 0.25;
        }
        // Scene 3: rows pulse in sequence (3.4, 3.8, 4.2), then columns (4.6)
        const rowPulse = Math.exp(-(((t - (3.4 + r * 0.4)) / 0.18) ** 2));
        const colPulse = Math.exp(-(((t - (4.6 + c * 0.12)) / 0.2) ** 2));
        const pulse = Math.max(rowPulse, colPulse);
        s.scale.setScalar(1 + 0.22 * pulse);
        const m = s.material as THREE.MeshPhysicalMaterial;
        m.emissiveIntensity = 0.08 + 0.8 * pulse;
        // Scene 5: shapes shrink into the particle burst
        if (exitT >= 0) m.opacity = 1 - clamp01(exitT / 0.4);
      }
    }

    // Rule lines light sequentially
    for (let r = 0; r < 3; r++) {
      const l = rowLines.current[r];
      if (l) (l.material as THREE.LineBasicMaterial).opacity = 0.65 * clamp01((t - (3.3 + r * 0.4)) / 0.3) * (exitT >= 0 ? 1 - clamp01(exitT / 0.3) : 1);
    }
    for (let c = 0; c < 3; c++) {
      const l = colLines.current[c];
      if (l) (l.material as THREE.LineBasicMaterial).opacity = 0.65 * clamp01((t - (4.5 + c * 0.12)) / 0.3) * (exitT >= 0 ? 1 - clamp01(exitT / 0.3) : 1);
    }

    // "?" glow, then the answer fills the cell (≈4.9–5.5s) with a shockwave ring
    const solve = easeInOut((t - 4.9) / 0.6);
    if (qmark.current) {
      qmark.current.visible = t > 2.2 && solve < 0.99;
      const m = qmark.current.material as THREE.SpriteMaterial;
      m.opacity = clamp01((t - 2.2) / 0.5) * (1 - solve) * (0.8 + 0.2 * Math.sin(now * 4));
      qmark.current.scale.setScalar(0.75 * (1 - solve * 0.5));
    }
    if (answer.current) {
      const m = answer.current.material as THREE.MeshPhysicalMaterial;
      m.opacity = solve * (exitT >= 0 ? 1 - clamp01(exitT / 0.4) : 1);
      answer.current.scale.setScalar(0.01 + solve * (1 + 0.15 * Math.sin(Math.PI * solve)));
      if (!reducedMotion) answer.current.rotation.y += delta * 0.8;
    }
    if (ring.current) {
      const k = clamp01((t - 5.3) / 0.9);
      ring.current.scale.setScalar(1 + k * 2.2);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = reducedMotion ? 0 : t > 5.3 ? (1 - k) * 0.9 : 0;
    }

    // Orbit rings fade in once the matrix is formed
    if (orbit.current) {
      orbit.current.rotation.z += reducedMotion ? 0 : delta * 0.08;
      orbit.current.children.forEach((ch) => {
        const m = (ch as THREE.Mesh).material as THREE.MeshBasicMaterial;
        m.opacity = 0.18 * clamp01((t - 2.8) / 1) * (exitT >= 0 ? 1 - clamp01(exitT / 0.4) : 1);
      });
    }

    // Matrix motion: slow turn + pointer parallax; Scene 4 eases back for the brand reveal
    const back = easeInOut((t - 5.5) / 1.1);
    if (!reducedMotion) {
      const ty = Math.sin(now * 0.25) * 0.25 + state.pointer.x * 0.3 - 0.2 + back * 0.35;
      const tx = 0.12 - state.pointer.y * 0.18;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 2.5, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 2.5, delta);
    }
    // Desktop: ease right/back beside the brand text. Mobile: rise above the text, centred.
    if (quality.mobile) g.position.set(0, 0.78 + back * 0.3, -back * 1.2);
    else g.position.set(back * 1.15, back * 0.15, -back * 1.6);

    // Scene 5: burst particles + camera flies forward through the grid
    if (burst.current) {
      const bg = burst.current.geometry;
      const pos = bg.attributes.position.array as Float32Array;
      const base = bg.userData.base as Float32Array;
      const vel = bg.userData.vel as Float32Array;
      const k = exitT < 0 ? 0 : exitT;
      for (let i = 0; i < pos.length; i++) pos[i] = base[i] + vel[i] * k * k * 0.6;
      bg.attributes.position.needsUpdate = true;
      burst.current.position.copy(g.position);
      burst.current.rotation.copy(g.rotation);
      (burst.current.material as THREE.PointsMaterial).opacity = exitT < 0 ? 0 : clamp01(exitT / 0.15) * (1 - clamp01((exitT - 0.6) / 0.6));
    }
    const cam = state.camera;
    const fly = exitT < 0 ? 0 : easeInOut(exitT / 1.2);
    cam.position.z = 6.2 - fly * 7.5;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, state.pointer.x * 0.25, 2, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, state.pointer.y * 0.15, 2, delta);
    cam.lookAt(origin.set(cam.position.x * 0.2, 0, cam.position.z - 6));
  });

  return (
    <>
      <group ref={root} scale={quality.mobile ? 0.62 : 0.92}>
        <group ref={orbit}>
          {[2.4, 2.75].map((r, k) => (
            <mesh key={r} rotation={[Math.PI / 2.3, k * 0.6, 0]}>
              <torusGeometry args={[r, 0.006, 8, 160]} />
              <meshBasicMaterial color={k ? "#a48bf2" : "#8e96d8"} transparent opacity={0} />
            </mesh>
          ))}
        </group>
        {lineObjs.map((obj, k) => (
          <primitive
            key={k}
            object={obj}
            ref={(el: THREE.Line | null) => {
              if (k < 3) rowLines.current[k] = el;
              else colLines.current[k - 3] = el;
            }}
          />
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const c = i % 3;
          const missing = i === 8;
          return (
            <group key={i} ref={(el) => { cells.current[i] = el; }} visible={false}>
              <mesh geometry={tileGeo} material={tileMat} position={[0, 0, -0.42]} />
              <lineSegments geometry={edgeGeo} material={edgeMat} position={[0, 0, -0.42]} />
              {missing ? (
                <>
                  <sprite ref={qmark} scale={0.75}>
                    <spriteMaterial map={qTex} transparent depthWrite={false} opacity={0} />
                  </sprite>
                  <mesh ref={answer} geometry={geos[2]} material={answerMat} scale={0.01} />
                  <mesh ref={ring} geometry={ringGeo} material={ringMat} position={[0, 0, -0.3]} />
                </>
              ) : (
                <mesh ref={(el) => { shapes.current[i] = el; }} geometry={geos[c]} material={shapeMats[i]} scale={1} />
              )}
            </group>
          );
        })}
      </group>
      <points ref={burst} geometry={burstGeo} material={burstMat} />
    </>
  );
}

/** IntroParticles: ambient dust that fades in out of darkness (Scene 1). */
function IntroParticles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const t0 = useRef<number | null>(null);
  const geo = useMemo(() => {
    const r = rng(3);
    const p = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const a = new THREE.Color("#7d8cff");
    const b = new THREE.Color("#a48bf2");
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      p.set([(r() - 0.5) * 16, (r() - 0.5) * 10, -2 - r() * 10], i * 3);
      tmp.copy(a).lerp(b, r());
      col.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  const mat = useMemo(() => new THREE.PointsMaterial({ size: 0.03, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), []);
  useFrame((state, delta) => {
    if (!ref.current) return;
    if (t0.current === null) t0.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - t0.current;
    (ref.current.material as THREE.PointsMaterial).opacity = reducedMotion ? 0.6 : 0.75 * clamp01(t / 1.2);
    if (!reducedMotion) {
      ref.current.rotation.z += delta * 0.012;
      ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, -state.pointer.x * 0.4, 2, delta);
      ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, -state.pointer.y * 0.25, 2, delta);
    }
  });
  return <points ref={ref} geometry={geo} material={mat} />;
}

export default function IntroPuzzleScene({ quality, exitAt, reducedMotion }: Props) {
  return (
    <Canvas
      frameloop={reducedMotion ? "demand" : "always"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      aria-hidden
    >
      <StudioEnvironment />
      <ambientLight intensity={0.25} />
      <pointLight position={[3, 3, 4]} intensity={32} color="#8fb3ff" />
      <pointLight position={[-4, -2, 3]} intensity={24} color="#9b7bf0" />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />
      <Puzzle quality={quality} exitAt={exitAt} reducedMotion={reducedMotion} />
      <IntroParticles count={quality.particles} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
