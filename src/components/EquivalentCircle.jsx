import "../styles/equivalentCircle.css";

function EquivalentCircle({ groups }) {
  if (!groups || groups.length === 0) return null;

  const flatStates = Array.from(new Set(groups.flat())).sort();

  const nodes = flatStates.map((s) => {
    const groupIndex = groups.findIndex((g) => g.includes(s));
    return { id: s, group: groupIndex };
  });

  const radius = 140;
  const centerX = 200;
  const centerY = 200;

  const positioned = nodes.map((n, i) => {
    const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
    return {
      ...n,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  const getNode = (id) => positioned.find((n) => n.id === id);

  return (
    <svg className="equiv-svg" viewBox="0 0 400 400">
      {/* outer circle */}
      <circle className="equiv-boundary" cx="200" cy="200" r="140" />

      {/* links */}
      {groups.map((group) =>
        group.map((a, i) =>
          group.slice(i + 1).map((b) => {
            const A = getNode(a);
            const B = getNode(b);
            if (!A || !B) return null;

            return (
              <line
                key={a + b}
                x1={A.x}
                y1={A.y}
                x2={B.x}
                y2={B.y}
                className="equiv-link"
              />
            );
          })
        )
      )}

      {/* nodes */}
      {positioned.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="18"
            className={
              n.group % 2 === 0
                ? "equiv-node even"
                : "equiv-node odd"
            }
          />
          <text
            x={n.x}
            y={n.y}
            className="equiv-label"
            dy="4"
          >
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default EquivalentCircle;