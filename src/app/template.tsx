/** Re-mounts on every navigation, giving each route a short, subtle enter transition. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
