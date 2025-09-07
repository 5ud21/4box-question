import './App.css';
import { useState } from 'react';

function App() {

  const [num,setNum] = useState("");
  const [violetBalls,setVioletBalls] = useState(0);
  const [orangeBalls,setOrangeBalls] = useState(0);
  const [greenBalls,setGreenBalls] = useState(0);
  const [whiteBalls,setWhiteBalls] = useState(0);

  function updateNum(e)
  {
    setNum(e.target.value);
  }

  function initializeBoxes(e)
  {
    e.preventDefault();
    setVioletBalls(num);
    setOrangeBalls(2*num);
    setGreenBalls(4*num);
    setWhiteBalls(8*num);

  }

  function doubleBalls(e)
  {
    setVioletBalls(2*violetBalls);
    setOrangeBalls(2*orangeBalls);
    setGreenBalls(2*greenBalls);
    setWhiteBalls(2*whiteBalls);
  }

  function pushToLast(e)
  {
    setWhiteBalls(Number(whiteBalls)+Number(violetBalls)+Number(orangeBalls)+Number(greenBalls));
    setGreenBalls(0);
    setOrangeBalls(0);
    setVioletBalls(0);
  }

  function oddToEven(e)
  {
    setOrangeBalls(Number(orangeBalls)+Number(violetBalls));
    setVioletBalls(0);
    setWhiteBalls(Number(greenBalls)+Number(whiteBalls));
    setGreenBalls(0);
  }

  return (
    <div className="App">
      <h2>Ball Transfer</h2>
      <form onSubmit={initializeBoxes}>
        <p><strong>Please enter initial value:</strong></p>
        <input type="number" min="0" value={num} onChange={updateNum} required/>
        <button type="submit">Initialize Boxes</button>
      </form>
      <div>
        <p><strong>Box A - Violet Balls</strong>:{violetBalls}</p>
        <p><strong>Box B - Orange Balls</strong>:{orangeBalls}</p>
        <p><strong>Box C - Green Balls</strong>:{greenBalls}</p>
        <p><strong>Box D - White Balls</strong>:{whiteBalls}</p>
      </div>
      <button onClick={doubleBalls}>Double Balls</button>
      <br />
      <button onClick={pushToLast}>Push to Last</button>
      <br />
      <button onClick={oddToEven}>Odd to Even</button>
    </div>
  );
}

export default App;