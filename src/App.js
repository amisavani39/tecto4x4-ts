import React, { useState } from "react";
import "./App.css";
import Block from "./components/block";

function App() {

  const [state, setState] = useState(Array(16).fill(null));
  const [currentTurn, setCurrentTurn] = useState("X");
  const [winner, setWinner] = useState(null); 

  const checkWinner = (newState) => {
    const win = [
      [0,1,2,3],
      [4,5,6,7],
      [8,9,10,11],
      [12,13,14,15],

      [0,4,8,12],
      [1,5,9,13],
      [2,6,10,14],
      [3,7,11,15],

      [0,5,10,15],
      [3,6,9,12],
    ];

    for (let i = 0; i < win.length; i++) {
      const [a,b,c,d] = win[i];
      if (
        newState[a] !== null &&
        newState[a] === newState[b] &&
        newState[a] === newState[c] &&
        newState[a] === newState[d]
      ) {
        return newState[a]; 
      }
    }
    return null;
  };

  const handleBlockClick = (index) => {

    if (state[index] !== null || winner) return; 

    const stateCopy = [...state];
    stateCopy[index] = currentTurn;

    const win = checkWinner(stateCopy);

    setState(stateCopy);

    if (win) {
      setWinner(win);
      alert(`${win} is winner`);
      return; 
    }

    setCurrentTurn(currentTurn === "X" ? "O" : "X");
  };

  return (
    <div className="board">
      <h2>
        {winner ? `${winner} Wins 🎉` : `Current Turn: ${currentTurn}`}
      </h2>

      <div className="row">
        <Block onClick={() => handleBlockClick(0)} value={state[0]} />
        <Block onClick={() => handleBlockClick(1)} value={state[1]} />
        <Block onClick={() => handleBlockClick(2)} value={state[2]} />
        <Block onClick={() => handleBlockClick(3)} value={state[3]} />
      </div>

      <div className="row">
        <Block onClick={() => handleBlockClick(4)} value={state[4]} />
        <Block onClick={() => handleBlockClick(5)} value={state[5]} />
        <Block onClick={() => handleBlockClick(6)} value={state[6]} />
        <Block onClick={() => handleBlockClick(7)} value={state[7]} />
      </div>

      <div className="row">
        <Block onClick={() => handleBlockClick(8)} value={state[8]} />
        <Block onClick={() => handleBlockClick(9)} value={state[9]} />
        <Block onClick={() => handleBlockClick(10)} value={state[10]} />
        <Block onClick={() => handleBlockClick(11)} value={state[11]} />
      </div>

      <div className="row">
        <Block onClick={() => handleBlockClick(12)} value={state[12]} />
        <Block onClick={() => handleBlockClick(13)} value={state[13]} />
        <Block onClick={() => handleBlockClick(14)} value={state[14]} />
        <Block onClick={() => handleBlockClick(15)} value={state[15]} />
      </div>

    </div>
  );
}

export default App;