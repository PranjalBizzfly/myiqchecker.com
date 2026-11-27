"use client";

/**
 * MatrixPuzzle3D: a floating 3×3 matrix-reasoning item, the classic picture-based IQ format.
 * Rule: shape changes by row (rounded cube, octahedron, torus) and size grows by column.
 *
 * v2:
 * - Image-based lighting generated in code (RoomEnvironment → PMREM), no HDR download
 * - Glass tiles (physical transmission on desktop), glossy clearcoat shapes
 * - Tiles flip in from depth along the diagonal; shapes react to hover
 * - Scroll: orbiting camera, rule lines light up, the answer materialises with a shockwave ring
 * - Click the "?" tile to solve it instantly
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Quality = { particles: number; segments: number; glass: boolean };
type Props = { quality: Quality; scroll: MutableRefObject<number>; reducedMotion: boolean };

const GAP = 1.06;
const SCALES = [0.19, 0.25, 0.31];
const ROW_COLORS = ["#7d87e6", "#6f7cff", "#a48bf2"];

const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const easeBack = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
};

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rounded cube via an extruded rounded square with a bevel. */
export function roundedCube(size: number, radius: number) {
  const s = size / 2 - radius;
  const shape = new THREE.Shape();
  shape.moveTo(-s, -s - radius);
  shape.lineTo(s, -s - radius);
  shape.quadraticCurveTo(s + radius, -s - radius, s + radius, -s);
  shape.lineTo(s + radius, s);
  shape.quadraticCurveTo(s + radius, s + radius, s, s + radius);
  shape.lineTo(-s, s + radius);
  shape.quadraticCurveTo(-s - radius, s + radius, -s - radius, s);
  shape.lineTo(-s - radius, -s);
  shape.quadraticCurveTo(-s - radius, -s - radius, -s, -s - radius);
  const depth = size - radius * 2;
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: radius, bevelSize: radius * 0.6, bevelSegments: 4, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  g.computeVertexNormals();
  return g;
}

/** Generates reflections from a procedural studio room; no network request. */
export function StudioEnvironment() {
  const gl = useThree((st) => st.gl);
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const tex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return tex;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  return <primitive object={env} attach="environment" />;
}

function Matrix({ quality, scroll, reducedMotion }: Props) {
  const group = useRef<THREE.Group>(null);
  const cells = useRef<(THREE.Group | null)[]>([]);
  const shapes = useRef<(THREE.Mesh | null)[]>([]);
  const answer = useRef<THREE.Mesh>(null);
  const ghost = useRef<THREE.LineSegments>(null);
  const rules = useRef<THREE.LineSegments>(null);
  const ring = useRef<THREE.Mesh>(null);
  const answerTile = useRef<THREE.LineSegments>(null);
  const start = useRef<number | null>(null);
  const hovered = useRef(-1);
  const clickSolve = useRef(0);
  const solveTime = useRef<number | null>(null);
  const [cursor, setCursor] = useState(false);
  const { invalidate } = useThree();

  useEffect(() => {
    document.body.style.cursor = cursor ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [cursor]);

  const geos = useMemo(
    () => [
      roundedCube(1.3, 0.16),
      new THREE.OctahedronGeometry(1, 0),
      new THREE.TorusGeometry(0.72, 0.3, Math.max(12, quality.segments / 2), quality.segments),
    ],
    [quality.segments],
  );
  const tileGeo = useMemo(() => roundedCube(0.94, 0.08).scale(1, 1, 0.07), []);
  const tileEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.94, 0.94, 0.07)), []);
  const tileMat = useMemo(
    () =>
      quality.glass
        ? new THREE.MeshPhysicalMaterial({ color: "#6e78d8", roughness: 0.16, metalness: 0.05, transmission: 0.9, thickness: 0.45, ior: 1.45, transparent: true, opacity: 0.55, envMapIntensity: 0.9, clearcoat: 1, clearcoatRoughness: 0.08, attenuationColor: new THREE.Color("#5e6ad2"), attenuationDistance: 1.6 })
        : new THREE.MeshPhysicalMaterial({ color: "#1a1e48", roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.6, clearcoat: 1, envMapIntensity: 1 }),
    [quality.glass],
  );
  const edgeMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#8e96d8", transparent: true, opacity: 0.55 }), []);
  const shapeMats = useMemo(
    () => Array.from({ length: 9 }, (_, i) => ROW_COLORS[Math.floor(i / 3)]).map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.4, emissive: c, emissiveIntensity: 0.05, iridescence: 0.25 })),
    [],
  );
  const answerMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: ROW_COLORS[2], roughness: 0.12, metalness: 0.4, clearcoat: 1, envMapIntensity: 1.6, emissive: "#b9a6ff", emissiveIntensity: 0.6, transparent: true, opacity: 0, iridescence: 0.5 }),
    [],
  );
  const ghostLines = useMemo(() => {
    const l = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.6, 0.6, 0.6)),
      new THREE.LineDashedMaterial({ color: "#d4d9ff", dashSize: 0.06, gapSize: 0.05, transparent: true, opacity: 0.8 }),
    );
    l.computeLineDistances();
    return l;
  }, []);
  const ringGeo = useMemo(() => new THREE.RingGeometry(0.42, 0.46, 64), []);
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#cfd6ff", transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }), []);
  const ruleGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 3; i++) {
      const p = (i - 1) * GAP;
      pts.push(-GAP * 1.6, p, -0.45, GAP * 1.6, p, -0.45, p, -GAP * 1.6, -0.45, p, GAP * 1.6, -0.45);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  const ruleMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#8e96d8", transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending }), []);
  const answerEdgeMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#8e96d8", transparent: true, opacity: 0.55 }), []);

  const target = useMemo(() => new THREE.Vector3(), []);
  const lit = useMemo(() => new THREE.Color("#ffffff"), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const since = reducedMotion ? 10 : t - start.current;
    const s = scroll.current;

    // Tiles flip in from depth along the diagonal
    for (let i = 0; i < 9; i++) {
      const cell = cells.current[i];
      if (!cell) continue;
      const r = Math.floor(i / 3);
      const c = i % 3;
      const k = easeOut((since - 0.15 - (r + c) * 0.11) / 1.0);
      const bob = reducedMotion ? 0 : Math.sin(t * 0.9 + i * 0.8) * 0.03;
      cell.position.set((c - 1) * GAP, (1 - r) * GAP, (1 - k) * -3.5 + bob);
      cell.rotation.y = (1 - k) * Math.PI * 0.55;
      cell.scale.setScalar(0.55 + 0.45 * k);
      const shape = shapes.current[i];
      if (shape) {
        const hot = hovered.current === i;
        if (!reducedMotion) {
          shape.rotation.x += delta * (hot ? 1.4 : 0.32);
          shape.rotation.y += delta * (hot ? 1.8 : 0.42 + c * 0.08);
        }
        const base = SCALES[c];
        shape.scale.setScalar(THREE.MathUtils.damp(shape.scale.x, base * (hot ? 1.18 : 1), 10, delta));
        const m = shape.material as THREE.MeshPhysicalMaterial;
        m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, hot ? 0.45 : 0.05, 8, delta);
      }
    }

    // Solve progress: from scroll, or instantly when the "?" tile is clicked
    const fromScroll = easeOut((s - 0.2) / 0.3);
    const solved = Math.max(fromScroll, clickSolve.current);
    if (solved > 0.98 && solveTime.current === null) solveTime.current = t;
    if (solved < 0.5) solveTime.current = null;

    if (ghost.current) {
      ghost.current.visible = solved < 0.98;
      (ghost.current.material as THREE.LineDashedMaterial).opacity = (1 - solved) * (0.55 + 0.35 * Math.sin(t * 2.6));
      if (!reducedMotion) ghost.current.rotation.y += delta * 0.7;
      ghost.current.scale.setScalar(1 - solved * 0.4);
    }
    if (answer.current) {
      (answer.current.material as THREE.MeshPhysicalMaterial).opacity = solved;
      answer.current.scale.setScalar(SCALES[2] * Math.max(0.01, easeBack(solved)));
      if (!reducedMotion) {
        answer.current.rotation.x += delta * 0.4;
        answer.current.rotation.y += delta * 0.7;
      }
    }
    // Shockwave ring + tile edge flash when the answer lands
    if (ring.current) {
      const since2 = solveTime.current === null ? 99 : t - solveTime.current;
      const k = Math.min(1, since2 / 0.9);
      ring.current.scale.setScalar(1 + k * 1.6);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = solveTime.current === null || reducedMotion ? 0 : (1 - k) * 0.9;
      if (answerTile.current) {
        const em = answerTile.current.material as THREE.LineBasicMaterial;
        em.color.set("#8e96d8").lerp(lit, (1 - k) * (solveTime.current === null ? 0 : 1));
        em.opacity = 0.55 + 0.45 * solved;
      }
    }
    if (rules.current) (rules.current.material as THREE.LineBasicMaterial).opacity = 0.04 + 0.3 * easeOut(s / 0.35);

    if (!reducedMotion) {
      // Pointer rotation + scroll-driven orbit that keeps the whole grid in frame
      const ty = state.pointer.x * 0.32 - 0.32 + s * 0.75;
      const tx = -state.pointer.y * 0.2 + 0.1 + s * 0.12;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 3, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 3, delta);
      g.position.y = Math.sin(t * 0.6) * 0.05;
      const cam = state.camera;
      cam.position.x = THREE.MathUtils.damp(cam.position.x, -0.6 * s, 2, delta);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, 0.35 * s, 2, delta);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, 5.4 - s * 0.45, 2, delta);
      cam.lookAt(target);
    } else {
      invalidate();
    }
  });

  const shapeEvents = (i: number) => ({
    onPointerOver: () => {
      hovered.current = i;
      setCursor(true);
    },
    onPointerOut: () => {
      hovered.current = -1;
      setCursor(false);
    },
  });

  return (
    <group ref={group} rotation={[0.1, -0.32, 0]}>
      <lineSegments ref={rules} geometry={ruleGeo} material={ruleMat} />
      {Array.from({ length: 9 }, (_, i) => {
        const r = Math.floor(i / 3);
        const c = i % 3;
        const missing = i === 8;
        return (
          <group key={i} ref={(el) => { cells.current[i] = el; }}>
            <mesh geometry={tileGeo} material={tileMat} position={[0, 0, -0.4]} />
            <lineSegments ref={missing ? answerTile : undefined} geometry={tileEdges} material={missing ? answerEdgeMat : edgeMat} position={[0, 0, -0.4]} />
            {missing ? (
              <>
                <primitive object={ghostLines} ref={ghost} />
                <mesh ref={answer} geometry={geos[2]} material={answerMat} />
                <mesh ref={ring} geometry={ringGeo} material={ringMat} position={[0, 0, -0.3]} />
                {/* invisible hit area: click to solve */}
                <mesh
                  position={[0, 0, -0.3]}
                  onClick={() => {
                    clickSolve.current = 1;
                  }}
                  onPointerOver={() => setCursor(true)}
                  onPointerOut={() => setCursor(false)}
                >
                  <planeGeometry args={[0.94, 0.94]} />
                  <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                </mesh>
              </>
            ) : (
              <mesh
                ref={(el) => { shapes.current[i] = el; }}
                geometry={geos[r]}
                material={shapeMats[i]}
                scale={SCALES[c]}
                rotation={[0.5 * i, 0.3 * i, 0]}
                {...shapeEvents(i)}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}

function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const rand = mulberry32(3);
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) p.set([(rand() - 0.5) * 12, (rand() - 0.5) * 7, -1 - rand() * 6], i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count]);
  const mat = useMemo(
    () => new THREE.PointsMaterial({ color: "#a9b4ff", size: 0.022, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }),
    [],
  );
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.z += delta * 0.01;
  });
  return <points ref={ref} geometry={geo} material={mat} />;
}

export default function MatrixScene({ quality, scroll, reducedMotion, active }: Props & { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? (reducedMotion ? "demand" : "always") : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      aria-hidden
    >
      <StudioEnvironment />
      <ambientLight intensity={0.25} />
      <pointLight position={[3, 3, 4]} intensity={30} color="#8fb3ff" />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#9b7bf0" />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />
      <Matrix quality={quality} scroll={scroll} reducedMotion={reducedMotion} />
      <Particles count={quality.particles} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
