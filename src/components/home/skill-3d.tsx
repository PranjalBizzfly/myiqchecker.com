/**
 * Four distinct CSS-3D illustrations, one per reasoning skill MyIQChecker tests.
 * Pure CSS transforms (no WebGL). Hovering the parent card (.skill-card) speeds up each animation.
 */

/** Pattern recognition: a rotating 3×3×3 lattice of points with one missing point pulsing. */
function PatternLattice() {
  const pts: [number, number, number][] = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) pts.push([x, y, z]);
  return (
    <div className="s3d-stage">
      <div className="s3d-lattice">
        {pts.map(([x, y, z], i) => (
          <span
            key={i}
            className={`s3d-dot ${x === 1 && y === -1 && z === 1 ? "s3d-dot-missing" : ""}`}
            style={{ transform: `translate3d(${x * 26}px, ${y * 26}px, ${z * 26}px)` }}
          />
        ))}
      </div>
    </div>
  );
}

/** Abstract reasoning: a wireframe cube with a counter-rotating cube nested inside it. */
function NestedCubes() {
  const faces = ["front", "back", "left", "right", "top", "bottom"];
  return (
    <div className="s3d-stage">
      <div className="s3d-cube s3d-cube-outer">
        {faces.map((f) => <span key={f} className={`s3d-face s3d-${f}`} />)}
        <div className="s3d-cube s3d-cube-inner">
          {faces.map((f) => <span key={f} className={`s3d-face s3d-${f}`} />)}
        </div>
      </div>
    </div>
  );
}

/** Symmetry: one half of a figure folds across a mirror plane onto the other. */
function MirrorFold() {
  return (
    <div className="s3d-stage">
      <div className="s3d-mirror">
        <span className="s3d-axis" />
        <svg viewBox="0 0 60 80" className="s3d-half s3d-half-left" aria-hidden>
          <path d="M60 6 L14 22 L24 70 L60 58 Z" fill="var(--brand-fg)" fillOpacity="0.85" />
          <circle cx="36" cy="36" r="6" fill="var(--bg)" />
        </svg>
        <svg viewBox="0 0 60 80" className="s3d-half s3d-half-right" aria-hidden>
          <path d="M0 6 L46 22 L36 70 L0 58 Z" fill="none" stroke="var(--brand-fg)" strokeWidth="2.5" />
          <circle cx="24" cy="36" r="6" fill="none" stroke="var(--brand-fg)" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

/** Visual sequencing: tiles receding in perspective; each turns 90°, the last flips in. */
function SequenceRail() {
  return (
    <div className="s3d-stage">
      <div className="s3d-rail">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`s3d-tile ${i === 3 ? "s3d-tile-next" : ""}`} style={{ ["--i" as string]: i }}>
            <svg viewBox="-12 -12 24 24" aria-hidden>
              <path d="M0,-8 L8,7 L-8,7 Z" fill={i === 3 ? "none" : "var(--brand-fg)"} stroke="var(--brand-fg)" strokeWidth="1.6" transform={`rotate(${i * 90})`} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skill3D({ skill }: { skill: "pattern" | "abstract" | "symmetry" | "sequence" }) {
  if (skill === "pattern") return <PatternLattice />;
  if (skill === "abstract") return <NestedCubes />;
  if (skill === "symmetry") return <MirrorFold />;
  return <SequenceRail />;
}
