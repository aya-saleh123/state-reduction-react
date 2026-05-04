import { useRef, useState } from "react";
import InputTable from "./components/InputTable";
import ImplicationTable from "./components/ImplicationTable";
import EquivalentCircle from "./components/EquivalentCircle";
import MealyReducedTable from "./components/MealyReducedTable";
import MooreReducedTable from "./components/MooreReducedTable";
import "./styles/layout.css";
import { runStateReduction } from "./algorithm";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function App() {
  const [machineType, setMachineType] = useState("mealy");
  const [numStates, setNumStates] = useState(2);
  const [numInputs, setNumInputs] = useState(2);
  const [table, setTable] = useState({});
  const [result, setResult] = useState(null);

  const states = Array.from({ length: numStates }, (_, i) => alphabet[i]);
  const inputs = Array.from({ length: numInputs }, (_, i) => `I${i}`);

  const inputRefs = useRef({});

  const focusNext = (key) => {
    const next = inputRefs.current[key];
    if (next) next.focus();
  };

  const handleChange = (s, i, field, value) => {
    setTable((prev) => ({
      ...prev,
      [s]: {
        ...prev[s],
        [i]: {
          ...prev[s]?.[i],
          [field]: value,
        },
      },
    }));
  };

  const handleMooreOutputChange = (s, value) => {
    setTable((prev) => ({
      ...prev,
      [s]: {
        ...prev[s],
        output: value,
      },
    }));
  };

  const handleKeyDown = (e, s, i, field, idxType) => {
    const flatInputs = states.flatMap((st) =>
      inputs.map((inp) => ({ st, inp }))
    );

    const currentIndex = flatInputs.findIndex(
      (x) => x.st === s && x.inp === i
    );

    if (e.key === "Enter" || e.key === "ArrowRight") {
      const next = flatInputs[currentIndex + 1];
      if (next) {
        focusNext(`${next.st}-${next.inp}-${idxType}`);
      }
    }

    if (e.key === "ArrowLeft") {
      const prev = flatInputs[currentIndex - 1];
      if (prev) {
        focusNext(`${prev.st}-${prev.inp}-${idxType}`);
      }
    }
  };

  const handleCompute = () => {
    const data = runStateReduction(
      machineType,
      numStates,
      numInputs,
      table
    );
    setResult(data);
  };

  return (
    <div className="page">
      <div className="header">
        <h1>State Reduction Tool</h1>
        <p>State Table Minimization using Implication Table Method</p>
      </div>

      <div className="card">
        <div className="row">
          <div>
            <label>Machine Type</label>
            <select
              value={machineType}
              onChange={(e) => {
                setMachineType(e.target.value);
                setTable({});
                setResult(null);
              }}
            >
              <option value="mealy">Mealy</option>
              <option value="moore">Moore</option>
            </select>
          </div>

          <div>
            <label>States</label>
            <input
              type="number"
              max={16}
              value={numStates}
              onChange={(e) => {
                setNumStates(Number(e.target.value));
                setTable({});
                setResult(null);
              }}
            />
          </div>

          <div>
            <label>Inputs</label>
            <input
              type="number"
              max={4}
              value={numInputs}
              onChange={(e) => {
                setNumInputs(Number(e.target.value));
                setTable({});
                setResult(null);
              }}
            />
          </div>
        </div>
      </div>

      <InputTable
        machineType={machineType}
        states={states}
        inputs={inputs}
        table={table}  // ← ADD THIS LINE
        inputRefs={inputRefs}
        handleChange={handleChange}
        handleMooreOutputChange={handleMooreOutputChange}
        handleKeyDown={handleKeyDown}
        handleCompute={handleCompute}
      />

      {result && (
        <div className="card">
          <h2>Results</h2>
          
          <ImplicationTable states={states} result={result} />
          
          <h3>Equivalent Circle</h3>
          <EquivalentCircle groups={result.groups} />
          
          {machineType === "mealy" ? (
            <MealyReducedTable 
              reducedTable={result.reduced_table} 
              inputs={inputs} 
            />
          ) : (
            <MooreReducedTable 
              reducedTable={result.reduced_table} 
              inputs={inputs} 
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;