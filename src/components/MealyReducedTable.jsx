function MealyReducedTable({ reducedTable, inputs }) {
  if (!reducedTable || Object.keys(reducedTable).length === 0) {
    return <div>No data available</div>;
  }

  return (
    <div>
      <h3>Reduced Table (Mealy)</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th rowSpan="2">State</th>
            <th colSpan={inputs.length}>Next States</th>
            <th colSpan={inputs.length}>Outputs</th>
          </tr>
          <tr>
            {inputs.map(inp => <th key={`n-${inp}`}>{inp}</th>)}
            {inputs.map(inp => <th key={`o-${inp}`}>{inp}</th>)}
          </tr>
        </thead>
        <tbody>
          {Object.entries(reducedTable).map(([state, transitions]) => (
            <tr key={state}>
              <td><strong>{state}</strong></td>
              {inputs.map(inp => (
                <td key={`${state}-${inp}-next`}>
                  {transitions[inp]?.next || "-"}
                </td>
              ))}
              {inputs.map(inp => (
                <td key={`${state}-${inp}-out`}>
                  {transitions[inp]?.output || "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MealyReducedTable;