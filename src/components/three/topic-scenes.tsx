"use client";

/**
 * Premium 3D hero mockups, one scene per page topic. Every scene sits on a floating glass panel
 * lit by a code-generated studio environment. The page title seeds the accent colour, camera
 * angle and layout details, so pages that share a topic still get their own composition.
 */
import { Canvas, useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Topic } from "../illustrations/topics";

const BRAND = "#6f7cff";
const SOFT = "#8e96d8";
const VIOLET = "#a48bf2";
const ICE = "#cfd6ff";
const DEEP = "#1b2050";
const ACCENTS = [VIOLET, "#7b8cff", "#5ec8f2", "#6fe0b5", "#f2a65e"];

type V3 = [number, number, number];
type Ctx = { accent: string; yaw: number; pitch: number; motion: boolean; r: () => number };
type MeshProps = ThreeElements["mesh"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/* ───────── shared building blocks ───────── */

function Env() {
  const gl = useThree((s) => s.gl);
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  return <primitive object={env} attach="environment" />;
}

const Gloss = ({ color, glow = 0, side }: { color: string; glow?: number; side?: THREE.Side }) => (
  <meshPhysicalMaterial color={color} roughness={0.2} metalness={0.15} clearcoat={1} clearcoatRoughness={0.08} emissive={color} emissiveIntensity={glow} side={side} />
);
const Glass = ({ opacity = 0.18, tint = ICE }: { opacity?: number; tint?: string }) => (
  <meshPhysicalMaterial color={tint} roughness={0.06} metalness={0} clearcoat={1} transparent opacity={opacity} depthWrite={false} />
);
const Metal = ({ color }: { color: string }) => <meshPhysicalMaterial color={color} roughness={0.28} metalness={0.85} clearcoat={0.6} />;

function RBox({ size, radius = 0.05, children, ...p }: { size: V3; radius?: number; children?: ReactNode } & MeshProps) {
  const [w, h, d] = size;
  const geo = useMemo(() => new RoundedBoxGeometry(w, h, d, 4, Math.min(radius, d / 2 - 0.001)), [w, h, d, radius]);
  return (
    <mesh geometry={geo} {...p}>
      {children}
    </mesh>
  );
}

function Label({ text, size = 0.4, color = ICE, ...p }: { text: string; size?: number; color?: string } & MeshProps) {
  const tex = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 256;
    const g = cv.getContext("2d")!;
    let fs = 150;
    const setFont = () => (g.font = `600 ${fs}px Inter, "Segoe UI", system-ui, sans-serif`);
    setFont();
    while (g.measureText(text).width > 470 && fs > 40) {
      fs -= 10;
      setFont();
    }
    g.fillStyle = color;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 256, 134);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [text, color]);
  return (
    <mesh {...p}>
      <planeGeometry args={[size * 2, size]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Tube along a curve with glowing packets travelling on it. */
function Flow({ points, c, count = 2, speed = 0.3, radius = 0.016, sharp = false }: { points: V3[]; c: Ctx; count?: number; speed?: number; radius?: number; sharp?: boolean }) {
  const key = JSON.stringify(points);
  const curve = useMemo(() => {
    const pts = (JSON.parse(key) as V3[]).map((p) => new THREE.Vector3(...p));
    return new THREE.CatmullRomCurve3(pts, false, "catmullrom", sharp ? 0 : 0.5);
  }, [key, sharp]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 64, radius, 8, false), [curve, radius]);
  const dots = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    dots.current.forEach((d, i) => {
      if (d) d.position.copy(curve.getPointAt(c.motion ? (t * speed + i / count) % 1 : (i + 0.5) / count));
    });
  });
  return (
    <group>
      <mesh geometry={tube}>
        <meshBasicMaterial color={ICE} transparent opacity={0.32} />
      </mesh>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} ref={(m) => { dots.current[i] = m; }}>
          <sphereGeometry args={[radius * 3, 16, 16]} />
          <meshBasicMaterial color={c.accent} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Bob({ children, c, amp = 0.08, speed = 1, phase = 0, ...p }: { children: ReactNode; c: Ctx; amp?: number; speed?: number; phase?: number } & ThreeElements["group"]) {
  const g = useRef<THREE.Group>(null);
  const base = useRef<number | null>(null);
  useFrame(({ clock }) => {
    if (!g.current || !c.motion) return;
    if (base.current === null) base.current = g.current.position.y;
    g.current.position.y = base.current + Math.sin(clock.elapsedTime * speed + phase) * amp;
  });
  return <group ref={g} {...p}>{children}</group>;
}

function Spin({ children, c, speed = 0.5, axis = "y", ...p }: { children: ReactNode; c: Ctx; speed?: number; axis?: "x" | "y" | "z" } & ThreeElements["group"]) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current && c.motion) g.current.rotation[axis] += dt * speed;
  });
  return <group ref={g} {...p}>{children}</group>;
}

function Pulse({ children, c, ...p }: { children: ReactNode; c: Ctx } & ThreeElements["group"]) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current && c.motion) g.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2.4) * 0.08);
  });
  return <group ref={g} {...p}>{children}</group>;
}

function Avatar({ color, scale = 1, ...p }: { color: string; scale?: number } & ThreeElements["group"]) {
  return (
    <group scale={scale} {...p}>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <Gloss color={color} />
      </mesh>
      <mesh position={[0, -0.02, 0]}>
        <capsuleGeometry args={[0.2, 0.22, 8, 24]} />
        <Gloss color={color} glow={0.05} />
      </mesh>
    </group>
  );
}

/* ───────── scenes ───────── */

function MatrixScene({ c }: { c: Ctx }) {
  const order = useMemo(() => [0, 1, 2].sort(() => c.r() - 0.5), [c]);
  const geos = [<boxGeometry key="b" />, <octahedronGeometry key="o" />, <torusGeometry key="t" args={[0.7, 0.3, 20, 48]} />];
  return (
    <group>
      {Array.from({ length: 9 }, (_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        return (
          <group key={i} position={[(col - 1) * 1.02, (1 - row) * 1.02, 0]}>
            <RBox size={[0.9, 0.9, 0.1]} radius={0.06}>
              {i === 8 ? <meshPhysicalMaterial color={c.accent} transparent opacity={0.28} emissive={c.accent} emissiveIntensity={0.35} /> : <Glass opacity={0.2} />}
            </RBox>
            {i === 8 ? (
              <Pulse c={c}><Label text="?" size={0.5} position={[0, 0, 0.08]} /></Pulse>
            ) : (
              <Spin c={c} speed={0.4 + col * 0.15} position={[0, 0, 0.3]}>
                <mesh scale={0.17 + col * 0.05} rotation={[0.5, 0.4, 0]}>
                  {geos[order[row]]}
                  <Gloss color={[SOFT, BRAND, VIOLET][row]} />
                </mesh>
              </Spin>
            )}
          </group>
        );
      })}
    </group>
  );
}

function PatternScene({ c }: { c: Ctx }) {
  const n = useMemo(() => (c.r() > 0.5 ? 5 : 4), [c]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const gap = 3 / (n - 1);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const x = i % n;
      const y = Math.floor(i / n);
      m.position.z = c.motion ? Math.sin(t * 1.6 - (x + y) * 0.7) * 0.25 : 0;
    });
  });
  return (
    <group position={[0, 0, 0.1]}>
      {Array.from({ length: n * n }, (_, i) => {
        const x = i % n;
        const y = Math.floor(i / n);
        const last = i === n * n - 1;
        return (
          <group key={i} position={[x * gap - 1.5, 1.5 - y * gap, 0]}>
            {last ? (
              <Pulse c={c}>
                <mesh><torusGeometry args={[0.2, 0.03, 16, 48]} /><meshBasicMaterial color={c.accent} toneMapped={false} /></mesh>
              </Pulse>
            ) : (
              <mesh ref={(m) => { refs.current[i] = m; }}>
                {(x + y) % 2 ? <sphereGeometry args={[0.2, 32, 32]} /> : <boxGeometry args={[0.32, 0.32, 0.32]} />}
                <Gloss color={(x + y) % 2 ? c.accent : SOFT} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function AbstractScene({ c }: { c: Ctx }) {
  return (
    <group>
      {[0.75, -0.75].map((y, row) => (
        <group key={y} position={[0, y, 0.2]}>
          <RBox size={[3.9, 1.15, 0.06]} radius={0.05} position={[0, 0, -0.35]}><Glass opacity={0.12} /></RBox>
          <Spin c={c} speed={0.5} position={[-1.3, 0, 0]}>
            <mesh rotation={[0.5, 0.5, 0]}>{row ? <coneGeometry args={[0.32, 0.6, 32]} /> : <boxGeometry args={[0.5, 0.5, 0.5]} />}<Gloss color={SOFT} /></mesh>
          </Spin>
          <Label text="→" size={0.45} position={[0, 0, 0]} />
          {row ? (
            <Pulse c={c} position={[1.3, 0, 0]}>
              <RBox size={[0.7, 0.7, 0.1]} radius={0.06}><meshPhysicalMaterial color={c.accent} transparent opacity={0.3} emissive={c.accent} emissiveIntensity={0.4} /></RBox>
              <Label text="?" size={0.42} position={[0, 0, 0.07]} />
            </Pulse>
          ) : (
            <Spin c={c} speed={0.5} position={[1.3, 0, 0]}>
              <mesh><sphereGeometry args={[0.32, 48, 48]} /><Gloss color={c.accent} /></mesh>
            </Spin>
          )}
        </group>
      ))}
    </group>
  );
}

function SymmetryScene({ c }: { c: Ctx }) {
  const half = (
    <Spin c={c} speed={0.35} axis="z">
      <mesh position={[0.9, 0.55, 0]} rotation={[0.3, 0.6, 0]}><tetrahedronGeometry args={[0.38]} /><Gloss color={c.accent} side={THREE.DoubleSide} /></mesh>
      <mesh position={[1.25, -0.35, 0]}><torusGeometry args={[0.26, 0.09, 16, 40]} /><Gloss color={SOFT} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0.55, -0.85, 0.1]}><sphereGeometry args={[0.16, 32, 32]} /><Gloss color={VIOLET} side={THREE.DoubleSide} /></mesh>
    </Spin>
  );
  return (
    <group position={[0, 0, 0.2]}>
      <RBox size={[0.04, 3, 1.2]} radius={0.015}><Glass opacity={0.35} tint={c.accent} /></RBox>
      <group>{half}</group>
      <group scale={[-1, 1, 1]}>{half}</group>
    </group>
  );
}

function SequenceScene({ c }: { c: Ctx }) {
  const kind = useMemo(() => Math.floor(c.r() * 3), [c]);
  return (
    <group position={[0, 0, 0.2]}>
      {Array.from({ length: 5 }, (_, i) => (
        <Bob key={i} c={c} phase={i * 0.6} amp={0.06} position={[(i - 2) * 0.88, (i - 2) * 0.12, 0]}>
          {i === 4 ? (
            <Pulse c={c}>
              <RBox size={[0.72, 0.72, 0.1]} radius={0.06}><meshPhysicalMaterial color={c.accent} transparent opacity={0.3} emissive={c.accent} emissiveIntensity={0.4} /></RBox>
              <Label text="?" size={0.42} position={[0, 0, 0.07]} />
            </Pulse>
          ) : (
            <mesh rotation={[0.35, 0.3, (i * Math.PI) / 4]} scale={0.22 + i * 0.05}>
              {kind === 0 ? <cylinderGeometry args={[1, 1, 0.6, 3]} /> : kind === 1 ? <boxGeometry args={[1.3, 1.3, 1.3]} /> : <octahedronGeometry />}
              <Gloss color={i % 2 ? c.accent : SOFT} />
            </mesh>
          )}
        </Bob>
      ))}
    </group>
  );
}

function Polycube({ color }: { color: string }) {
  const cells: V3[] = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 2, 0], [0, 0, 1]];
  return (
    <group scale={0.34} position={[-0.17, -0.34, -0.17]}>
      {cells.map((p, i) => (
        <RBox key={i} size={[0.94, 0.94, 0.94]} radius={0.1} position={p}><Gloss color={color} /></RBox>
      ))}
    </group>
  );
}
function RotationScene({ c }: { c: Ctx }) {
  return (
    <group position={[0, 0, 0.2]}>
      <group position={[-1.15, 0, 0]} rotation={[0.4, 0.6, 0]}><Polycube color={SOFT} /></group>
      <Label text="=" size={0.5} position={[0, 0, 0]} />
      <Spin c={c} speed={0.7} position={[1.15, 0, 0]}>
        <group rotation={[0.4, 0, 0.3]}><Polycube color={c.accent} /></group>
      </Spin>
      <mesh position={[1.15, 0, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[0.95, 0.012, 8, 96]} />
        <meshBasicMaterial color={ICE} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function MemoryScene({ c }: { c: Ctx }) {
  const lit = useMemo(() => new Set(Array.from({ length: 4 }, () => Math.floor(c.r() * 12))), [c]);
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (!g || !lit.has(i)) return;
      g.rotation.y = c.motion ? clamp01(Math.sin(t * 0.9 + i) * 2 + 0.5) * Math.PI : Math.PI;
    });
  });
  return (
    <group position={[0, 0, 0.1]}>
      {Array.from({ length: 12 }, (_, i) => (
        <group key={i} position={[((i % 4) - 1.5) * 0.92, (1 - Math.floor(i / 4)) * 0.92, 0]} ref={(g) => { refs.current[i] = g; }}>
          <RBox size={[0.78, 0.78, 0.08]} radius={0.06}><Gloss color={DEEP} /></RBox>
          <RBox size={[0.6, 0.6, 0.02]} radius={0.01} position={[0, 0, -0.05]}><Gloss color={c.accent} glow={0.5} /></RBox>
          <RBox size={[0.5, 0.5, 0.02]} radius={0.01} position={[0, 0, 0.05]}><Glass opacity={0.25} /></RBox>
        </group>
      ))}
    </group>
  );
}

function TimerScene({ c }: { c: Ctx }) {
  const hand = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (hand.current && c.motion) hand.current.rotation.z -= dt * 0.8;
  });
  return (
    <group position={[0, -0.05, 0.2]}>
      <mesh><torusGeometry args={[1.2, 0.09, 24, 128]} /><Glass opacity={0.3} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[1.2, 0.11, 24, 128, Math.PI * 1.45]} /><Gloss color={c.accent} glow={0.25} /></mesh>
      <RBox size={[0.38, 0.22, 0.2]} radius={0.05} position={[0, 1.42, 0]}><Metal color={ICE} /></RBox>
      <group ref={hand}>
        <RBox size={[0.07, 0.95, 0.06]} radius={0.03} position={[0, 0.45, 0.08]}><Gloss color={ICE} /></RBox>
      </group>
      <mesh position={[0, 0, 0.1]}><sphereGeometry args={[0.1, 32, 32]} /><Metal color={c.accent} /></mesh>
      <Label text="20 min" size={0.3} position={[0, -0.5, 0.05]} />
    </group>
  );
}

function LogicScene({ c }: { c: Ctx }) {
  return (
    <group position={[0, 0, 0.2]}>
      {[["A", 0.85], ["B", -0.85]].map(([l, y]) => (
        <Bob key={l} c={c} phase={y as number} position={[-1.35, y as number, 0]}>
          <RBox size={[0.9, 0.62, 0.18]} radius={0.08}><Gloss color={SOFT} /></RBox>
          <Label text={l as string} size={0.34} position={[0, 0, 0.1]} color={DEEP} />
        </Bob>
      ))}
      <Flow c={c} points={[[-0.9, 0.85, 0], [0.1, 0.8, 0], [0.6, 0.1, 0], [0.95, 0, 0]]} />
      <Flow c={c} points={[[-0.9, -0.85, 0], [0.1, -0.8, 0], [0.6, -0.1, 0], [0.95, 0, 0]]} />
      <Pulse c={c} position={[1.45, 0, 0]}>
        <RBox size={[1, 0.72, 0.22]} radius={0.1}><Gloss color={c.accent} glow={0.3} /></RBox>
        <Label text="∴ C" size={0.32} position={[0, 0, 0.12]} />
      </Pulse>
    </group>
  );
}

function BellScene({ c }: { c: Ctx }) {
  const n = 15;
  const refs = useRef<(THREE.Group | null)[]>([]);
  const h = (i: number) => 0.12 + 2.1 * Math.exp(-(((i - 7) / 2.9) ** 2));
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const grow = c.motion ? easeOutCubic(clamp01(t * 0.8 - Math.abs(i - 7) * 0.06)) : 1;
      const breathe = c.motion ? 1 + Math.sin(t * 1.4 + i * 0.5) * 0.03 : 1;
      m.scale.y = Math.max(0.01, grow * breathe);
    });
  });
  return (
    <group position={[0, -1.05, 0.1]}>
      <RBox size={[4, 0.08, 1]} radius={0.03} position={[0, -0.04, 0]}><Glass opacity={0.28} /></RBox>
      {Array.from({ length: n }, (_, i) => (
        <group key={i} position={[(i - 7) * 0.25, 0, 0]} ref={(g) => { refs.current[i] = g; }}>
          <mesh position={[0, h(i) / 2, 0]}>
            <boxGeometry args={[0.19, h(i), 0.19]} />
            <Gloss color={Math.abs(i - 7) <= 2 ? c.accent : SOFT} glow={Math.abs(i - 7) <= 2 ? 0.15 : 0} />
          </mesh>
        </group>
      ))}
      <Label text="100" size={0.24} position={[0, -0.25, 0.4]} />
    </group>
  );
}
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

function ReliabilityScene({ c }: { c: Ctx }) {
  const dots = useRef<(THREE.Mesh | null)[]>([]);
  const offs = useMemo(() => Array.from({ length: 6 }, () => [c.r() - 0.5, c.r() - 0.5, c.r() * 6] as V3), [c]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    dots.current.forEach((m, i) => {
      if (!m) return;
      const [x, y, p] = offs[i];
      const j = c.motion ? Math.sin(t * 1.3 + p) * 0.05 : 0;
      m.position.set(x * 0.4 + j, y * 0.4 - j, 0.25);
    });
  });
  return (
    <group rotation={[0, 0, 0]} position={[0, 0, 0.1]}>
      {[1.4, 1.05, 0.7, 0.35].map((r, i) => (
        <mesh key={r}><torusGeometry args={[r, 0.035, 16, 128]} />{i === 3 ? <Gloss color={c.accent} glow={0.3} /> : <Glass opacity={0.25 + i * 0.1} />}</mesh>
      ))}
      <mesh position={[0, 0, -0.05]}><circleGeometry args={[1.45, 96]} /><Glass opacity={0.08} /></mesh>
      {offs.map((_, i) => (
        <mesh key={i} ref={(m) => { dots.current[i] = m; }}><sphereGeometry args={[0.09, 24, 24]} /><Gloss color={i % 2 ? VIOLET : ICE} glow={0.2} /></mesh>
      ))}
    </group>
  );
}

function ValidityScene({ c }: { c: Ctx }) {
  const xs = [-1.5, -0.5, 0.5, 1.5];
  return (
    <group position={[0, 0, 0.2]}>
      <Bob c={c} position={[0, 1, 0]}>
        <mesh><sphereGeometry args={[0.42, 48, 48]} /><Gloss color={c.accent} glow={0.25} /></mesh>
        <Label text="g" size={0.42} position={[0, 0, 0.44]} />
      </Bob>
      {xs.map((x, i) => (
        <group key={x}>
          <Flow c={c} count={1} speed={0.25 + i * 0.05} points={[[0, 0.6, 0], [x * 0.5, 0, 0], [x, -0.65, 0]]} />
          <RBox size={[0.78, 0.5, 0.16]} radius={0.07} position={[x, -0.9, 0]}><Gloss color={SOFT} /></RBox>
        </group>
      ))}
    </group>
  );
}

function TimelineScene({ c }: { c: Ctx }) {
  const years = ["1905", "1916", "1939", "1955", "2025"];
  const glow = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (glow.current) glow.current.position.x = c.motion ? ((clock.elapsedTime * 0.5) % 1) * 3.8 - 1.9 : 1.6;
  });
  return (
    <group position={[0, -0.6, 0.2]}>
      <RBox size={[4, 0.08, 0.5]} radius={0.03}><Glass opacity={0.35} /></RBox>
      <mesh ref={glow} position={[0, 0.07, 0]}><sphereGeometry args={[0.07, 16, 16]} /><meshBasicMaterial color={c.accent} toneMapped={false} /></mesh>
      {years.map((y, i) => {
        const h = 0.4 + i * 0.32;
        return (
          <group key={y} position={[(i - 2) * 0.88, 0, 0]}>
            <RBox size={[0.32, h, 0.32]} radius={0.06} position={[0, h / 2 + 0.04, 0]}><Gloss color={i === 4 ? c.accent : SOFT} glow={i === 4 ? 0.2 : 0} /></RBox>
            <Bob c={c} phase={i} amp={0.05} position={[0, h + 0.25, 0]}>
              <mesh><sphereGeometry args={[0.11, 32, 32]} /><Metal color={ICE} /></mesh>
            </Bob>
            <Label text={y} size={0.17} position={[0, -0.22, 0.3]} />
          </group>
        );
      })}
    </group>
  );
}

function CreditsScene({ c }: { c: Ctx }) {
  return (
    <group position={[0, 0, 0.2]}>
      <Bob c={c} position={[-1.35, 0, 0]}>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[0, -0.5 + i * 0.17, 0]}><cylinderGeometry args={[0.5, 0.5, 0.13, 64]} /><Metal color={i === 5 ? c.accent : SOFT} /></mesh>
        ))}
        <Label text="Pool" size={0.22} position={[0, -0.8, 0.5]} />
      </Bob>
      {[0.95, 0, -0.95].map((y, i) => (
        <group key={y}>
          <Flow c={c} count={1} speed={0.3 + i * 0.07} points={[[-0.8, 0.35, 0], [0.2, y * 0.6, 0], [0.95, y, 0]]} />
          <RBox size={[0.9, 0.58, 0.07]} radius={0.06} position={[1.45, y, 0]}><Glass opacity={0.35} /></RBox>
          <RBox size={[0.5, 0.06, 0.02]} radius={0.01} position={[1.35, y + 0.1, 0.05]}><Gloss color={c.accent} /></RBox>
          <RBox size={[0.3, 0.05, 0.02]} radius={0.01} position={[1.25, y - 0.06, 0.05]}><Gloss color={ICE} /></RBox>
        </group>
      ))}
    </group>
  );
}

function CoinsScene({ c }: { c: Ctx }) {
  const syms = useMemo(() => ["$", "₹", "£", "€"].sort(() => c.r() - 0.5), [c]);
  return (
    <group position={[0, 0, 0.2]}>
      {syms.map((s, i) => (
        <Bob key={s} c={c} phase={i * 0.9} position={[(i - 1.5) * 1.02, Math.sin(i * 1.3) * 0.45, (i % 2) * 0.3]}>
          <Spin c={c} speed={0.8 + i * 0.15}>
            <group rotation={[Math.PI / 2, 0, 0]}>
              <mesh><cylinderGeometry args={[0.42, 0.42, 0.1, 64]} /><Metal color={i % 2 ? c.accent : ICE} /></mesh>
              <mesh position={[0, 0.051, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.32, 0.36, 64]} /><meshBasicMaterial color={DEEP} transparent opacity={0.35} /></mesh>
            </group>
            <Label text={s} size={0.4} position={[0, 0, 0.056]} color={DEEP} />
            <Label text={s} size={0.4} position={[0, 0, -0.056]} rotation={[0, Math.PI, 0]} color={DEEP} />
          </Spin>
        </Bob>
      ))}
    </group>
  );
}

function NetworkScene({ c }: { c: Ctx }) {
  const ends = ["complete", "refund", "transfer"];
  return (
    <group position={[0, 0, 0.2]}>
      <Pulse c={c} position={[-1.3, 0, 0]}>
        <RBox size={[1.05, 0.75, 0.25]} radius={0.1}><Gloss color={c.accent} glow={0.25} /></RBox>
        <Label text="API" size={0.3} position={[0, 0, 0.14]} />
      </Pulse>
      {[0.9, 0, -0.9].map((y, i) => (
        <group key={y}>
          <Flow c={c} count={2} speed={0.35 + i * 0.05} points={[[-0.78, 0, 0], [0.1, y * 0.4, 0], [0.55, y, 0], [0.85, y, 0]]} />
          <RBox size={[1.05, 0.46, 0.14]} radius={0.07} position={[1.4, y, 0]}><Glass opacity={0.4} /></RBox>
          <Label text={ends[i]} size={0.16} position={[1.4, y, 0.09]} />
        </group>
      ))}
    </group>
  );
}

function InvitesScene({ c }: { c: Ctx }) {
  const flap = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.7, 0);
    s.lineTo(0.7, 0);
    s.lineTo(0, -0.5);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false });
  }, []);
  return (
    <group position={[0, 0.1, 0.2]}>
      <Bob c={c} position={[0, 0.6, 0]}>
        <RBox size={[1.4, 0.95, 0.1]} radius={0.05}><Gloss color={ICE} /></RBox>
        <mesh geometry={flap} position={[0, 0.47, 0.05]}><Gloss color={SOFT} /></mesh>
        <mesh position={[0, 0.05, 0.07]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color={c.accent} toneMapped={false} /></mesh>
      </Bob>
      {[-1.4, 0, 1.4].map((x, i) => (
        <group key={x}>
          <Flow c={c} count={1} speed={0.3 + i * 0.05} points={[[0, 0.1, 0], [x * 0.5, -0.4, 0], [x, -0.72, 0]]} />
          <Bob c={c} phase={i * 1.1} amp={0.05} position={[x, -1.15, 0]}><Avatar color={i === 1 ? c.accent : SOFT} scale={0.8} /></Bob>
        </group>
      ))}
    </group>
  );
}

function RolesScene({ c }: { c: Ctx }) {
  return (
    <group position={[0, 0, 0.2]}>
      <Bob c={c} position={[0, 1.05, 0]}><Avatar color={c.accent} scale={0.85} /></Bob>
      {[-1, 1].map((sx, i) => (
        <group key={sx}>
          <Flow c={c} count={1} points={[[0, 0.7, 0], [sx, 0.35, 0]]} />
          <Bob c={c} phase={i + 1} amp={0.05} position={[sx, 0.05, 0]}><Avatar color={SOFT} scale={0.65} /></Bob>
          {[-0.45, 0.45].map((dx, j) => (
            <group key={dx}>
              <Flow c={c} count={1} speed={0.4} points={[[sx, -0.25, 0], [sx + dx, -0.7, 0]]} />
              <Bob c={c} phase={i * 2 + j} amp={0.04} position={[sx + dx, -1.05, 0]}><Avatar color={VIOLET} scale={0.5} /></Bob>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

function ShieldScene({ c }: { c: Ctx }) {
  const shield = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.1);
    s.lineTo(0.85, 0.78);
    s.lineTo(0.85, 0.05);
    s.bezierCurveTo(0.85, -0.55, 0.4, -0.95, 0, -1.15);
    s.bezierCurveTo(-0.4, -0.95, -0.85, -0.55, -0.85, 0.05);
    s.lineTo(-0.85, 0.78);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 5, curveSegments: 24 });
    g.center();
    return g;
  }, []);
  return (
    <group position={[0, 0, 0.2]}>
      <Bob c={c}>
        <mesh geometry={shield}><Gloss color={SOFT} /></mesh>
        <Flow c={c} count={0} radius={0.06} sharp points={[[-0.32, 0, 0.16], [-0.06, -0.27, 0.16], [0.4, 0.3, 0.16]]} />
        <mesh position={[0, 0, 0.13]}><circleGeometry args={[0.6, 64]} /><meshBasicMaterial color={c.accent} transparent opacity={0.25} /></mesh>
      </Bob>
      <Spin c={c} speed={0.5} rotation={[1.2, 0, 0.3]}>
        <mesh><torusGeometry args={[1.55, 0.015, 8, 160]} /><meshBasicMaterial color={ICE} transparent opacity={0.45} /></mesh>
        {[0, 2.1, 4.2].map((a) => (
          <mesh key={a} position={[Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0]}><sphereGeometry args={[0.07, 16, 16]} /><meshBasicMaterial color={c.accent} toneMapped={false} /></mesh>
        ))}
      </Spin>
    </group>
  );
}

function ReportScene({ c }: { c: Ctx }) {
  const pages = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    pages.current.forEach((g, i) => {
      if (g) g.rotation.z = (i - 1) * 0.12 + (c.motion ? Math.sin(t * 0.7 + i) * 0.02 : 0);
    });
  });
  const bars = useMemo(() => Array.from({ length: 5 }, () => 0.15 + c.r() * 0.45), [c]);
  return (
    <group position={[0, -0.05, 0.1]}>
      {[0, 1, 2].map((i) => (
        <group key={i} ref={(g) => { pages.current[i] = g; }} position={[(i - 1) * 0.35, 0, i * 0.12]}>
          <RBox size={[1.8, 2.4, 0.04]} radius={0.02}><Gloss color={i === 2 ? "#eef0ff" : ICE} /></RBox>
          {i === 2 && (
            <group position={[0, 0, 0.03]}>
              <RBox size={[0.9, 0.1, 0.02]} radius={0.01} position={[-0.3, 0.95, 0]}><Gloss color={c.accent} /></RBox>
              {[0.75, 0.63].map((y, k) => <RBox key={y} size={[k ? 1 : 1.4, 0.05, 0.01]} radius={0.005} position={[k ? -0.3 : -0.1, y, 0]}><Gloss color={SOFT} /></RBox>)}
              {bars.map((h, k) => (
                <RBox key={k} size={[0.18, h, 0.06]} radius={0.02} position={[-0.55 + k * 0.27, -0.75 + h / 2, 0.02]}><Gloss color={k === 2 ? c.accent : BRAND} /></RBox>
              ))}
              <Flow c={c} count={1} radius={0.012} points={[[-0.7, 0.05, 0.02], [-0.35, 0.08, 0.02], [0, 0.45, 0.02], [0.35, 0.08, 0.02], [0.7, 0.05, 0.02]]} />
            </group>
          )}
        </group>
      ))}
    </group>
  );
}

function CompareScene({ c }: { c: Ctx }) {
  const vals = useMemo(() => Array.from({ length: 4 }, () => [0.6 + c.r() * 0.9, 0.7 + c.r() * 1.1]), [c]);
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (m) m.scale.y = c.motion ? Math.max(0.01, easeOutCubic(clamp01(t * 0.7 - i * 0.08))) : 1;
    });
  });
  return (
    <group position={[0, -1.05, 0.1]}>
      <RBox size={[3.8, 0.08, 1]} radius={0.03} position={[0, -0.04, 0]}><Glass opacity={0.28} /></RBox>
      {vals.map(([a, b], k) => (
        <group key={k} position={[(k - 1.5) * 0.9, 0, 0]}>
          {[a, b].map((h, j) => (
            <group key={j} position={[(j - 0.5) * 0.3, 0, 0]} ref={(g) => { refs.current[k * 2 + j] = g; }}>
              <mesh position={[0, h / 2, 0]}>
                <boxGeometry args={[0.24, h, 0.24]} />
                <Gloss color={j ? c.accent : SOFT} glow={j ? 0.15 : 0} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      <Flow c={c} count={1} points={vals.map(([, b], k) => [(k - 1.5) * 0.9 + 0.15, b + 0.25, 0.2] as V3)} />
    </group>
  );
}

function PeopleScene({ c }: { c: Ctx }) {
  return (
    <Spin c={c} speed={0.15}>
      <group position={[0, -0.4, 0]}>
        {[-1.2, 0, 1.2].map((x, i) => {
          const h = i === 1 ? 0.5 : 0.28;
          return (
            <group key={x} position={[x, -0.6, Math.abs(x) * -0.2]}>
              <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.5, 0.55, h, 64]} /><Glass opacity={0.35} /></mesh>
              <Bob c={c} phase={i} amp={0.05} position={[0, h + 0.45, 0]}><Avatar color={i === 1 ? c.accent : i ? VIOLET : SOFT} /></Bob>
            </group>
          );
        })}
      </group>
    </Spin>
  );
}

function TopicContent({ topic, c }: { topic: Topic; c: Ctx }) {
  switch (topic) {
    case "pattern": return <PatternScene c={c} />;
    case "abstract": return <AbstractScene c={c} />;
    case "symmetry": return <SymmetryScene c={c} />;
    case "sequence": return <SequenceScene c={c} />;
    case "rotation": return <RotationScene c={c} />;
    case "memory": return <MemoryScene c={c} />;
    case "timer": return <TimerScene c={c} />;
    case "logic": return <LogicScene c={c} />;
    case "bell": return <BellScene c={c} />;
    case "reliability": return <ReliabilityScene c={c} />;
    case "validity": return <ValidityScene c={c} />;
    case "timeline": return <TimelineScene c={c} />;
    case "credits": return <CreditsScene c={c} />;
    case "coins": return <CoinsScene c={c} />;
    case "network": return <NetworkScene c={c} />;
    case "invites": return <InvitesScene c={c} />;
    case "roles": return <RolesScene c={c} />;
    case "shield": return <ShieldScene c={c} />;
    case "report": return <ReportScene c={c} />;
    case "compare": return <CompareScene c={c} />;
    case "people": return <PeopleScene c={c} />;
    default: return <MatrixScene c={c} />;
  }
}

function Stage({ c, children }: { c: Ctx; children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!g.current) return;
    const t = s.clock.elapsedTime;
    const sway = c.motion ? Math.sin(t * 0.3) * 0.1 : 0;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, c.yaw + sway + s.pointer.x * 0.2, 0.05);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, c.pitch - s.pointer.y * 0.12, 0.05);
    g.current.position.y = c.motion ? Math.sin(t * 0.8) * 0.05 : 0;
  });
  return (
    <group ref={g} rotation={[c.pitch, c.yaw, 0]}>
      <RBox size={[4.5, 3.5, 0.05]} radius={0.04} position={[0, 0, -0.55]}><Glass opacity={0.07} /></RBox>
      {children}
    </group>
  );
}

export default function TopicScene({ topic, seed, reducedMotion, active }: { topic: Topic; seed: string; reducedMotion: boolean; active: boolean }) {
  const c = useMemo<Ctx>(() => {
    const r = rng(hash(seed));
    return {
      accent: ACCENTS[Math.floor(r() * ACCENTS.length)],
      yaw: (r() - 0.5) * 0.6,
      pitch: (r() - 0.5) * 0.25,
      motion: !reducedMotion,
      r,
    };
  }, [seed, reducedMotion]);
  return (
    <Canvas
      frameloop={active && !reducedMotion ? "always" : "demand"}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Env />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} color="#e6e9ff" />
      <pointLight position={[-3, -1.5, 2.5]} intensity={14} color={c.accent} />
      <Stage c={c}>
        <TopicContent topic={topic} c={c} />
      </Stage>
    </Canvas>
  );
}
