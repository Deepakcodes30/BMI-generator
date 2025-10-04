import { useState } from "react";
import "./App.css";

function App() {
  const [height, setheight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  function calculateBMI() {
    const heightVal = parseFloat(height);
    const weightVal = parseFloat(weight);
    if (heightVal && weightVal) {
      const bmi = (weightVal / (heightVal * heightVal)).toFixed(2);
      setResult(bmi);

      if (bmi <= 18.6) {
        setMessage("You are Under Weight");
      } else if (bmi >= 24.9) {
        setMessage("You are Over Weight");
      } else {
        setMessage("you are fit");
      }
    }
  }

  return (
    <div className="container">
      <h1>BMI Generator</h1>

      <div className="inputContainer">
        <p className="label">
          Height :
          <input
            type="text"
            className="height"
            placeholder="Height in meters"
            value={height}
            onChange={(e) => setheight(e.target.value)}
          />
        </p>
        <p className="label">
          Weight :
          <input
            type="text"
            className="weight"
            placeholder="Weight in Kilograms"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </p>
      </div>

      <div className="buttonDiv">
        <button onClick={calculateBMI}>Calculate</button>
      </div>

      <div className="result">
        {result && <p>Your BMI is: {result}</p>}
        {message && <p>{message}</p>}
      </div>

      <div className="guide">
        <h2>BMI Weight Guide</h2>
        <p>Under Weight = Less than 18.6</p>
        <p>Normal Range = 18.6 to 24.9</p>
        <p>Overweight = Greater than 24.9</p>
      </div>
    </div>
  );
}

export default App;
