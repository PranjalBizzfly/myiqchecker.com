"use client";
/* eslint-disable react-hooks/immutability -- react-three-fiber mutates three.js objects inside useFrame by design */

/* One lazily loaded WebGL chunk for /myiqchecker: a floating 3x3 "matrix" of tiles with one tile missing (the
   shape of the test's picture puzzles) inside slowly orbiting particles. Purely decorative: it shows no data. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Matrix({ still, mobile }: { still: boolean; mobile: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const missing = useRef<THREE.Mesh>(null!);
  const pointer = useThree((s) => s.pointer);

  const o = useMemo(() => {
    const geo = new THREE.BoxGeometry(0.62, 0.62, 0.14);
    const mats = [0x5e6ad2, 0x8e96d8, 0x7a5ae0].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.25 }));
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xcfd4ff, transparent: true, opacity: 0.55 }));
    let seed = 27;
    const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const N = mobile ? 160 : 420;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = rand() * Math.PI * 2;
      const r = 2.2 + rand() * 1.8;
      pos.set([Math.cos(a) * r, (rand() - 0.5) * 3.2, Math.sin(a) * r - 1], i * 3);
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pm = new THREE.PointsMaterial({ color: 0xb8bde9, size: 0.035, transparent: true, opacity: 0.8, depthWrite: false });
    return { geo, mats, edge, points: new THREE.Points(pg, pm), pg, pm };
  }, [mobile]);

  useFrame((s, dt) => {
    const t = still ? 0 : s.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.35 + pointer.x * 0.4 + Math.sin(t * 0.3) * 0.08, 3, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.18 - pointer.y * 0.25, 3, dt);
    group.current.children.forEach((c, i) => { if (c !== missing.current && c.userData.tile) c.position.z = Math.sin(t * 0.9 + i) * 0.08; });
    if (missing.current) (missing.current.material as THREE.MeshBasicMaterial).opacity = 0.35 + (still ? 0.2 : Math.sin(t * 2) * 0.2 + 0.2);
    o.points.rotation.y = t * 0.04;
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <group ref={group}>
        {Array.from({ length: 9 }, (_, i) => {
          const x = (i % 3) - 1, y = 1 - Math.floor(i / 3);
          if (i === 8) {
            return (
              <mesh key={i} ref={missing} position={[x * 0.78, y * 0.78, 0]}>
                <ringGeometry args={[0.18, 0.3, 4, 1, Math.PI / 4]} />
                <meshBasicMaterial color={0xffffff} transparent opacity={0.5} side={THREE.DoubleSide} />
              </mesh>
            );
          }
          return (
            <mesh key={i} geometry={o.geo} material={o.mats[(x + y + 3) % 3]} position={[x * 0.78, y * 0.78, 0]} userData={{ tile: true }}>
              <primitive object={o.edge.clone()} />
            </mesh>
          );
        })}
      </group>
      <primitive object={o.points} />
    </>
  );
}

export default function MqScene3D({ active, still, mobile }: { active: boolean; still: boolean; mobile: boolean }) {
  return (
    <Canvas
      style={{ position: "absolute", inset: 0, touchAction: "pan-y" }}
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      frameloop={active && !still ? "always" : still ? "demand" : "never"}
      gl={{ antialias: !mobile, alpha: true }}
    >
      <Matrix still={still} mobile={mobile} />
    </Canvas>
  );
}
