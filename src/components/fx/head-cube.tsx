import { Cube3D } from "../home/premium-3d";

/** Small slowly turning 3D cube used as the section marker on inner pages. */
export function HeadCube({ label }: { label: string }) {
  const face = <span className="font-display text-[13px] font-bold text-ink">{label}</span>;
  const dot = <span className="p3-face-dot" />;
  return (
    <span className="head-cube" aria-hidden>
      <Cube3D size={34} spin="slow" faces={[face, face, dot, dot, dot, dot]} />
    </span>
  );
}
