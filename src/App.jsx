import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => count > 0 && setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{
      textAlign: "center",
      marginTop: "60px",
      fontFamily: "Arial"
    }}>
      <h1 style={{ color: "#333" }}textAlign="center">React Counter App</h1>
      <h2 style={{ fontSize: "50px", margin: "20px 0" }}>{count}</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button style={btnStyle} onClick={decrease}>-</button>
        <button style={btnStyle} onClick={reset}>Reset</button>
        <button style={btnStyle} onClick={increase}>+</button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 20px",
  fontSize: "18px",
  cursor: "pointer",
  borderRadius: "8px",
  border: "1px solid #ad1717ff",
};

export default App;
