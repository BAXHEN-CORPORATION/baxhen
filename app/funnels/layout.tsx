// This site section has no language switch. Retain its static output even
// though the shared document reads the showcase language on other routes.
export const dynamic = "force-static";

export default function StaticSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
