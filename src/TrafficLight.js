import React, { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [activeLight, setActiveLight] = useState(null);
  const [running, setRunning] = useState(false);

  const startTrafficLight = async () => {
    if (running) return;
    setRunning(true);

    // Feu vert : 30 secondes
    setActiveLight("green");
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Feu orange : 3 secondes
    setActiveLight("orange");
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Feu rouge : 20 secondes
    setActiveLight("red");
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setActiveLight(null);
    setRunning(false);
  };

  return (
    <div className="traffic-container">
      <div className="traffic-box">
        <div className={`light red ${activeLight === "red" ? "active" : ""}`}></div>
        <div className={`light orange ${activeLight === "orange" ? "active" : ""}`}></div>
        <div className={`light green ${activeLight === "green" ? "active" : ""}`}></div>
      </div>

      <button onClick={startTrafficLight}>
        Démarrer
      </button>
    </div>
  );
}

export default TrafficLight;
