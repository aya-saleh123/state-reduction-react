import "../styles/implicationTable.css";

function ImplicationTable({ states, result }) {
  const pairMap = Object.fromEntries(
    result.implication_table.map(p => [p.pair, p])
  );

  return (
    <>
      <h3>Implication Table</h3>

      <table className="impTable">
        <thead>
          <tr>
            <th></th>
            {states.slice(0, states.length - 1).map((s) => (
              <th key={s}>{s}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {states.map((rowState, i) => {
            if (i === 0) return null;

            return (
              <tr key={rowState}>
                <th>{rowState}</th>

                {states.slice(0, i).map((colState) => {
                  const key1 = `${colState},${rowState}`;
                  const key2 = `${rowState},${colState}`;

                  const cell = pairMap[key1] || pairMap[key2];

                  return (
                    <td
                      key={colState}
                      className={
                        cell?.mark === "X"
                          ? "marked"
                          : cell?.mark === "✓"
                          ? "equivalent"
                          : cell?.deps?.length
                          ? "dependency"
                          : ""
                      }
                    >
                      {cell?.mark === "X"
                        ? "X"
                        : cell?.mark === "✓"
                        ? "✓"
                        : cell?.deps?.length
                        ? `(${cell.deps.join(", ")})`
                        : ""}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default ImplicationTable;