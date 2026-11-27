"use client";

/**
 * IntroSolidsScene: "The Sequence", a particle intro built on a reasoning puzzle.
 * Particles morph through the Platonic solids in order of face count (4, 6, 8, 12), pause on a
 * "?" swirl, resolve to the answer (icosahedron, 20 faces), then form the "iq" logo mark.
 * Deliberately different from the homepage's glass-matrix hero.
 *
 * Stages (seconds from mount): cloud 0 · tetra 1.0 · cube 1.8 · octa 2.6 · dodeca 3.4 ·
 * swirl 4.2 · icosa 4.95 · logo 5.8. Exit (Enter): particles burst past the camera.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

export type IntroQuality = { particles: number; mobile: boolean };
type Props = { quality: IntroQuality; exitAt: MutableRefObject<number | null>; reducedMotion: boolean; onReady?: () => void };

export const STAGE_TIMES = [0, 1.0, 1.8, 2.6, 3.4, 4.2, 4.95, 5.8];
const MORPH = 0.62;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => {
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

/** Uniform random points on a mesh surface (area-weighted triangles). */
function sampleSurface(geo: THREE.BufferGeometry, n: number, r: () => number) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const p = g.attributes.position.array as ArrayLike<number>;
  const tris = p.length / 9;
  const areas: number[] = [];
  let total = 0;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < tris; i++) {
    a.fromArray(p, i * 9); b.fromArray(p, i * 9 + 3); c.fromArray(p, i * 9 + 6);
    total += b.clone().sub(a).cross(c.clone().sub(a)).length() / 2;
    areas.push(total);
  }
  const out = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const x = r() * total;
    let lo = 0, hi = tris - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (areas[m] < x) lo = m + 1; else hi = m; }
    a.fromArray(p, lo * 9); b.fromArray(p, lo * 9 + 3); c.fromArray(p, lo * 9 + 6);
    let u = r(), v = r();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const pt = a.clone().addScaledVector(b.clone().sub(a), u).addScaledVector(c.clone().sub(a), v);
    out.set([pt.x, pt.y, pt.z], k * 3);
  }
  return out;
}

/** Points filling the "iq" logo mark (rounded square outline + letters), sampled from a canvas. */
function sampleLogo(n: number, r: () => number) {
  const S = 220;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const g = cv.getContext("2d")!;
  g.fillStyle = "#fff";
  g.strokeStyle = "#fff";
  g.lineWidth = 9;
  const rr = 46, x0 = 14, y0 = 14, w = S - 28;
  g.beginPath();
  g.moveTo(x0 + rr, y0); g.arcTo(x0 + w, y0, x0 + w, y0 + w, rr); g.arcTo(x0 + w, y0 + w, x0, y0 + w, rr);
  g.arcTo(x0, y0 + w, x0, y0, rr); g.arcTo(x0, y0, x0 + w, y0, rr); g.closePath(); g.stroke();
  g.font = "700 118px system-ui, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("iq", S / 2, S / 2 + 4);
  const data = g.getImageData(0, 0, S, S).data;
  const pts: number[] = [];
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) if (data[(y * S + x) * 4 + 3] > 128) pts.push(x, y);
  const out = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const i = Math.floor(r() * (pts.length / 2)) * 2;
    out.set([((pts[i] + r() * 2) / S - 0.5) * 2.6, (0.5 - (pts[i + 1] + r() * 2) / S) * 2.6, (r() - 0.5) * 0.08], k * 3);
  }
  return out;
}

function cloud(n: number, r: () => number, radius: number, flat = 0.6) {
  const out = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), d = radius * Math.cbrt(r());
    out.set([s * Math.cos(th) * d, u * d * flat, s * Math.sin(th) * d], k * 3);
  }
  return out;
}

/** A spiral galaxy-like swirl used for the "?" thinking pause. */
function swirl(n: number, r: () => number) {
  const out = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const arm = k % 3, t = r(), ang = t * 7 + (arm * Math.PI * 2) / 3, rad = 0.2 + t * 2.1;
    out.set([Math.cos(ang) * rad + (r() - 0.5) * 0.15, (r() - 0.5) * 0.12, Math.sin(ang) * rad + (r() - 0.5) * 0.15], k * 3);
  }
  return out;
}

const vert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  uniform float uFade;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (26.0 / -mv.z);
    vColor = aColor;
  }
`;
const frag = /* glsl */ `
  uniform float uFade;
  uniform float uFlash;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(mix(vColor, vec3(1.0), uFlash), a * a * uFade);
  }
`;

function Morph({ quality, exitAt, reducedMotion, onReady }: Props) {
  const pts = useRef<THREE.Points>(null);
  const edges = useRef<(THREE.LineSegments | null)[]>([]);
  const group = useRef<THREE.Group>(null);
  const t0 = useRef<number | null>(null);
  const n = quality.particles;

  const data = useMemo(() => {
    const r = rng(9);
    const R = 1.45;
    const solids = [
      new THREE.TetrahedronGeometry(R * 1.1),
      new THREE.BoxGeometry(R * 1.2, R * 1.2, R * 1.2),
      new THREE.OctahedronGeometry(R * 1.05),
      new THREE.DodecahedronGeometry(R),
      new THREE.IcosahedronGeometry(R * 1.02),
    ];
    const stages = [
      cloud(n, r, 4.2),
      sampleSurface(solids[0], n, r),
      sampleSurface(solids[1], n, r),
      sampleSurface(solids[2], n, r),
      sampleSurface(solids[3], n, r),
      swirl(n, r),
      sampleSurface(solids[4], n, r),
      sampleLogo(n, r),
    ];
    const delay = new Float32Array(n);
    const size = new Float32Array(n);
    const color = new Float32Array(n * 3);
    const burst = new Float32Array(n * 3);
    const A = new THREE.Color("#7d8cff"), B = new THREE.Color("#b49cf6"), tmp = new THREE.Color();
    for (let k = 0; k < n; k++) {
      delay[k] = r() * 0.18;
      size[k] = 0.7 + r() * 1.1;
      tmp.copy(A).lerp(B, r());
      if (r() < 0.06) tmp.set("#eef0ff");
      color.set([tmp.r, tmp.g, tmp.b], k * 3);
      const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() * 0.8 + 0.2).normalize().multiplyScalar(4 + r() * 6);
      burst.set([v.x, v.y, v.z], k * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(stages[0].slice(), 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
    const edgeGeos = solids.map((s) => new THREE.EdgesGeometry(s));
    return { stages, delay, burst, geo, edgeGeos };
  }, [n]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        uniforms: { uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }, uFade: { value: 0 }, uFlash: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );
  const edgeMats = useMemo(
    () => data.edgeGeos.map((_, i) => new THREE.LineBasicMaterial({ color: i === 4 ? "#e4e7ff" : "#9aa4ff", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })),
    [data],
  );
  const edgeObjs = useMemo(() => data.edgeGeos.map((g, i) => new THREE.LineSegments(g, edgeMats[i])), [data, edgeMats]);

  useFrame((state, delta) => {
    const p = pts.current;
    const grp = group.current;
    if (!p || !grp) return;
    const now = state.clock.elapsedTime;
    if (t0.current === null) {
      t0.current = now;
      onReady?.(); // first rendered frame: the DOM timeline (sequence bar, reveal) starts from here
    }
    const t = reducedMotion ? 7 : now - t0.current;
    const exitT = exitAt.current === null ? -1 : performance.now() / 1000 - exitAt.current;
    const pos = p.geometry.attributes.position.array as Float32Array;
    const { stages, delay, burst } = data;

    // Which morph are we in?
    let s = 0;
    while (s + 1 < STAGE_TIMES.length && t >= STAGE_TIMES[s + 1]) s++;
    const from = stages[Math.max(0, s - 1)];
    const to = stages[s];
    const since = t - STAGE_TIMES[s];
    for (let k = 0; k < n; k++) {
      const m = s === 0 ? 1 : ease((since - delay[k]) / MORPH);
      const i = k * 3;
      let x = from[i] + (to[i] - from[i]) * m;
      let y = from[i + 1] + (to[i + 1] - from[i + 1]) * m;
      let z = from[i + 2] + (to[i + 2] - from[i + 2]) * m;
      if (s === 0 && !reducedMotion) {
        // gentle drift in the opening cloud
        x += Math.sin(now * 0.4 + k) * 0.04;
        y += Math.cos(now * 0.3 + k * 1.3) * 0.04;
      }
      if (exitT >= 0) {
        const e = exitT * exitT * 0.9;
        x += burst[i] * e; y += burst[i + 1] * e; z += burst[i + 2] * e;
      }
      pos[i] = x; pos[i + 1] = y; pos[i + 2] = z;
    }
    p.geometry.attributes.position.needsUpdate = true;

    const sm = p.material as THREE.ShaderMaterial;
    sm.uniforms.uFade.value = clamp01(t / 0.9) * (exitT >= 0 ? 1 - clamp01((exitT - 0.5) / 0.7) : 1);
    // Answer flash when the icosahedron lands
    sm.uniforms.uFlash.value = reducedMotion ? 0 : Math.exp(-(((t - 5.35) / 0.22) ** 2)) * 0.55;

    // Edge glow for each settled solid (stages 1–4 and 6 → edge index 0–4)
    const edgeFor = [-1, 0, 1, 2, 3, -1, 4, -1];
    edges.current.forEach((l, ei) => {
      if (!l) return;
      const active = edgeFor[s] === ei;
      const settle = clamp01((since - MORPH * 0.8) / 0.3);
      const target = active && exitT < 0 ? 0.55 * settle : 0;
      const m = l.material as THREE.LineBasicMaterial;
      m.opacity = THREE.MathUtils.damp(m.opacity, target, 10, delta);
    });

    // Rotation: solids spin; the logo faces the viewer; pointer parallax throughout
    const isLogo = s === 7;
    if (!reducedMotion) {
      const spin = isLogo ? 0 : now * 0.45;
      grp.rotation.y = THREE.MathUtils.damp(grp.rotation.y, spin + state.pointer.x * 0.35, isLogo ? 4 : 6, delta);
      grp.rotation.x = THREE.MathUtils.damp(grp.rotation.x, (isLogo ? 0 : 0.35) - state.pointer.y * 0.2, 4, delta);
    }
    // Logo sits higher, above the brand text
    const lift = isLogo ? ease((since - 0.1) / 0.8) : 0;
    grp.position.y = (quality.mobile ? 1.1 : 1.0) * lift;
    grp.scale.setScalar((quality.mobile ? 0.68 : 1) * (1 - 0.18 * lift));

    const cam = state.camera;
    cam.position.z = 6.4 - (exitT < 0 ? 0 : ease(exitT / 1.2) * 5.5);
  });

  return (
    <group ref={group}>
      <points ref={pts} geometry={data.geo} material={mat} />
      {edgeObjs.map((o, i) => (
        <primitive key={i} object={o} ref={(el: THREE.LineSegments | null) => { edges.current[i] = el; }} />
      ))}
    </group>
  );
}

/** Faint deep-space dust behind the morph. */
function Dust({ count }: { count: number }) {
  const geo = useMemo(() => {
    const r = rng(4);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(cloud(count, r, 14, 0.7).map((v, i) => (i % 3 === 2 ? v - 8 : v)), 3));
    return g;
  }, [count]);
  return (
    <points geometry={geo}>
      <pointsMaterial color="#8e96d8" size={0.03} transparent opacity={0.35} depthWrite={false} />
    </points>
  );
}

export default function IntroSolidsScene({ quality, exitAt, reducedMotion, onReady }: Props) {
  return (
    <Canvas
      frameloop={reducedMotion ? "demand" : "always"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <Morph quality={quality} exitAt={exitAt} reducedMotion={reducedMotion} onReady={onReady} />
      <Dust count={quality.mobile ? 250 : 600} />
    </Canvas>
  );
}
