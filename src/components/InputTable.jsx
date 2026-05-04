import "../styles/inputTable.css";

function InputTable({
  machineType,
  states,
  inputs,
  table,
  inputRefs,
  handleChange,
  handleMooreOutputChange,
  handleKeyDown,
  handleCompute
}) {
  return (
    <div className="card">
      <h2>State Table ({machineType === "mealy" ? "Mealy" : "Moore"})</h2>

      <div className="tableWrap">
        <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th rowSpan={2}>State</th>
              <th colSpan={inputs.length}>Next States</th>
              {machineType === "moore" && <th rowSpan={2}>Output</th>}
              {machineType === "mealy" && <th colSpan={inputs.length}>Outputs</th>}
            </tr>
            <tr>
              {inputs.map((inp) => <th key={"n" + inp}>{inp}</th>)}
              {machineType === "mealy" && inputs.map((inp) => <th key={"o" + inp}>{inp}</th>)}
            </tr>
          </thead>

          <tbody>
            {states.map((s) => (
              <tr key={s}>
                <td className="state"><strong>{s}</strong></td>
                
                {/* Next state inputs */}
                {inputs.map((i) => (
                  <td key={`n-${s}-${i}`}>
                    <input
                      className="next-state-input"
                      ref={(el) => (inputRefs.current[`${s}-${i}-next`] = el)}
                      onChange={(e) => handleChange(s, i, "next", e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, s, i, "next", "next")}
                      value={table[s]?.[i]?.next || ""}
                      placeholder="next"
                    />
                  </td>
                ))}

                {/* Moore: State output column (now on the right) */}
                {machineType === "moore" && (
                  <td>
                    <input
                      className="moore-state-output"
                      ref={(el) => (inputRefs.current[`${s}-output`] = el)}
                      onChange={(e) => handleMooreOutputChange(s, e.target.value)}
                      value={table[s]?.output || ""}
                      placeholder="output"
                    />
                  </td>
                )}

                {/* Output inputs - ONLY for Mealy mode */}
                {machineType === "mealy" && inputs.map((i) => (
                  <td key={`o-${s}-${i}`}>
                    <input
                      className="output-input"
                      ref={(el) => (inputRefs.current[`${s}-${i}-output`] = el)}
                      onChange={(e) => handleChange(s, i, "output", e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, s, i, "output", "output")}
                      placeholder="output"
                      value={table[s]?.[i]?.output || ""}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button onClick={handleCompute} style={{ marginTop: "15px", padding: "8px 16px" }}>
        Compute
      </button>
    </div>
  );
}

export default InputTable;