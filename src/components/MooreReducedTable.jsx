function MooreReducedTable({ reducedTable, inputs }) {
  if (!reducedTable || Object.keys(reducedTable).length === 0) {
    return <div>No data available</div>;
  }

  return (
    <div>
      <h3>Reduced Table (Moore)</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th rowSpan="2">State</th>
            <th rowSpan="2">Output</th>
            <th colSpan={inputs.length}>Next States</th>
          </tr>
          <tr>
            {inputs.map(inp => <th key={inp}>{inp}</th>)}
          </tr>
        </thead>
        <tbody>
          {Object.entries(reducedTable).map(([state, transitions]) => (
            <tr key={state}>
              <td><strong>{state}</strong></td>
              <td>{transitions.output || "-"}</td>
              {inputs.map(inp => (
                <td key={`${state}-${inp}`}>
                  {transitions[inp]?.next || "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MooreReducedTable;