function normalizePair(a, b) {
  return [a, b].sort().join(",");
}

function getStates(numStates) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return Array.from({ length: numStates }, (_, i) => alphabet[i]);
}

export function runStateReduction(machineType, numStates, numInputs, table) {
  const states = getStates(numStates);
  const inputs = Array.from({ length: numInputs }, (_, i) => `I${i}`);

  // Build pairs
  const pairs = [];
  for (let i = 0; i < states.length; i++) {
    for (let j = i + 1; j < states.length; j++) {
      pairs.push([states[i], states[j]]);
    }
  }

  const marks = {};
  const dependencies = {};

  pairs.forEach(([a, b]) => {
    marks[`${a},${b}`] = false;
    dependencies[`${a},${b}`] = [];
  });

  // Helper functions
  const getOutput = (state, input) => {
    if (machineType === "moore") {
      return table[state]?.output || "";
    } else {
      return table[state]?.[input]?.output || "";
    }
  };

  const getNextState = (state, input) => {
    return table[state]?.[input]?.next || "";
  };

  // Step 1: Check outputs
  for (const [a, b] of pairs) {
    if (machineType === "moore") {
      if (getOutput(a, null) !== getOutput(b, null)) {
        marks[`${a},${b}`] = true;
      }
    } else {
      for (const inp of inputs) {
        if (getOutput(a, inp) !== getOutput(b, inp)) {
          marks[`${a},${b}`] = true;
          break;
        }
      }
    }
  }

  // Step 2: Build dependencies
  for (const [a, b] of pairs) {
    if (marks[`${a},${b}`]) continue;

    for (const inp of inputs) {
      const nextA = getNextState(a, inp);
      const nextB = getNextState(b, inp);

      if (nextA && nextB && nextA !== nextB) {
        const key = [nextA, nextB].sort().join(",");
        if (marks[key] !== undefined) {
          dependencies[`${a},${b}`].push(key);
        }
      }
    }
  }

  // Step 3: Propagate marks
  let changed = true;
  while (changed) {
    changed = false;
    for (const [a, b] of pairs) {
      const key = `${a},${b}`;
      if (marks[key]) continue;
      for (const dep of dependencies[key]) {
        if (marks[dep]) {
          marks[key] = true;
          changed = true;
          break;
        }
      }
    }
  }

  // Step 4: Find equivalent groups
  const parent = {};
  states.forEach(s => parent[s] = s);
  
  const find = (x) => {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  };
  
  const union = (a, b) => {
    parent[find(a)] = find(b);
  };

  pairs.forEach(([a, b]) => {
    if (!marks[`${a},${b}`]) {
      union(a, b);
    }
  });

  const groups = {};
  states.forEach(s => {
    const root = find(s);
    if (!groups[root]) groups[root] = [];
    groups[root].push(s);
  });

  const groupList = Object.values(groups);
  
  // Create mapping from original state to new state name
  const stateToNewState = {};
  const newStateNames = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  groupList.forEach((group, idx) => {
    const newName = newStateNames[idx];
    group.forEach(state => {
      stateToNewState[state] = newName;
    });
  });

  // Step 5: Build reduced table with CONSISTENT structure
  const reducedTable = {};
  
  groupList.forEach((group, idx) => {
    const newStateName = newStateNames[idx];
    const representative = group[0];
    
    reducedTable[newStateName] = {};
    
    if (machineType === "moore") {
      // Add output at state level for Moore
      reducedTable[newStateName].output = getOutput(representative, null);
    }
    
    // Add transitions for each input - ALWAYS as objects with 'next' property
    inputs.forEach(input => {
      const nextState = getNextState(representative, input);
      const mappedNextState = stateToNewState[nextState] || nextState;
      
      // CRITICAL FIX: Always store as object with 'next' property
      reducedTable[newStateName][input] = {
        next: mappedNextState
      };
      
      if (machineType === "mealy") {
        reducedTable[newStateName][input].output = getOutput(representative, input);
      }
    });
  });

  // Build implication table for display
  const implication_table = pairs.map(([a, b]) => {
    const key = `${a},${b}`;
    return {
      pair: key,
      mark: marks[key] ? "X" : (!marks[key] && dependencies[key].length === 0) ? "✓" : "",
      deps: dependencies[key],
    };
  });

  return {
    implication_table,
    groups: groupList,
    reduced_table: reducedTable,
  };
}