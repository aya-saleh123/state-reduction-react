# State Reduction Tool

<p align="center">
  **A web-based Finite State Machine (FSM) minimization tool**
  <br/>
  Simplify Mealy and Moore machines using the Implication Table Method.
  <br/><br/>
  <a href="https://state-reduction-react.vercel.app/">Live Demo</a> · <a href="https://github.com/aya-saleh123/state-reduction-react">Source Code</a>
</p>

---

## Overview

**State Reduction Tool** is an interactive web application that automates the minimization of Finite State Machines (FSMs) using the **Implication Table Method**.

The application allows users to define a Mealy or Moore machine, enter its transition and output information, and calculate its equivalent reduced machine.

Instead of manually constructing implication tables and identifying equivalent states, users can visualize the entire reduction process and obtain the minimized state table automatically.

## Features

- **Mealy & Moore Support:** Switch between the two FSM models.
- **Dynamic State Configuration:** Define the number of states and input symbols.
- **Interactive State Tables:** Enter next-state transitions and output values through a structured table.
- **Automated Implication Table:** Generate state pairs, identify distinguishable states, and track dependencies.
- **Equivalent State Detection:** Identify and group equivalent states.
- **Visual Representation:** Display equivalent states through a graphical representation.
- **Reduced State Table:** Automatically generate the minimized Mealy or Moore transition table.
- **Keyboard Navigation:** Navigate between input fields using the Enter and arrow keys.

## How It Works

The application implements the Implication Table Method through the following steps:

1. **Generate State Pairs**

   Create all possible pairs of distinct states in the machine.

2. **Initial Distinguishability Check**

   - For Mealy machines, compare the outputs of each pair for every input.
   - For Moore machines, compare the outputs associated with each state.
   - Mark pairs with different outputs as distinguishable.

3. **Build Dependencies**

   Examine the next-state transitions of each unmarked pair. If the transitions lead to another pair of states, record that dependency.

4. **Propagate Distinguishability**

   Iteratively propagate marks through the dependency relationships until no additional pairs can be marked.

5. **Identify Equivalent States**

   Group states whose pairs remain unmarked, identifying states that are equivalent.

6. **Generate the Reduced Machine**

   Map the original states to their corresponding reduced states and construct the minimized transition table.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| JavaScript (ES Modules) | Application logic and FSM minimization algorithm |
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| Vite | Development server and build tool |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/aya-saleh123/state-reduction-react.git
   ```

2. Navigate to the project directory:

   ```bash
   cd state-reduction-react
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Usage

1. Open the application.
2. Select the machine type: **Mealy** or **Moore**.
3. Specify the number of states and input symbols.
4. Fill in the transition table with the corresponding next states and outputs.
5. Click **Compute**.
6. Explore the generated implication table and equivalent-state visualization.
7. View the resulting minimized state table.

## Project Structure

```text
state-reduction-react/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── InputTable.jsx
│   │   ├── ImplicationTable.jsx
│   │   ├── EquivalentCircle.jsx
│   │   ├── MealyReducedTable.jsx
│   │   └── MooreReducedTable.jsx
│   │
│   ├── styles/
│   │
│   ├── algorithm.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technical Notes

- State labels are generated alphabetically, starting from `A`.
- Input symbols are generated as `I0`, `I1`, and so on.
- The current interface provides a maximum of 16 states and 4 input symbols.
- The minimization algorithm is implemented in JavaScript and runs within the frontend application.

---

## Author

**Aya Saleh**

Computer & Communications Engineering Student  
Alexandria University

[GitHub](https://github.com/aya-saleh123)

---

*Developed as an application of Digital Logic Design and Finite State Machine minimization concepts.*
