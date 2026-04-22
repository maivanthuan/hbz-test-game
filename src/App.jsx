import React from "react";
import { useState } from "react";
import "./App.css";
function App() {
  const [points, setPoints] = useState([]);
  const [inputValue, setInputValue] = useState(5);
  const [status, setStatus] = useState("initial");
  const [nextNumber, setNextNumber] = useState(1);

  const handleStart = () => {
    // Tạo mảng tạm để test
    const newPoints = Array.from({ length: inputValue }, (_, i) => ({
      id: i + 1,
      top: Math.random() * 80 + 10,
      left: Math.random() * 80 + 10,
      isFading: false,
    }));
    setPoints(newPoints);
    setNextNumber(1);
    setStatus("playing");
  };
  const handlePointClick = (id) => {
    if (status != "playing") return;
    if (id == nextNumber) {
      setPoints((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isFading: true } : p)),
      );
      if (id == inputValue) {
        setTimeout(() => setStatus("cleared"), 1000);
      } else {
        setNextNumber((prev) => prev + 1);
      }
    } else {
      setStatus("gameover");
    }
  };
  return (
    <div style={{ padding: "20px" }}>
      <h1>Let's Play</h1>
      <div>
        Points:
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(Number(e.target.value))}
        />
      </div>
      <button onClick={handleStart}>Play</button>

      <p>Status: {status}</p>
      <div className="play-field">
        {points.map((p) => (
          <div
            key={p.id}
            className={`point ${p.isFading ? "fading" : ""}`}
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              zIndex: 100 - p.id,
            }}
            onClick={() => handlePointClick(p.id)}
          >
            {p.id}
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;
