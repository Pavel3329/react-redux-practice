import { useState } from "react";
import ValueDisplay from "./ValueDisplay";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  return (
    <main className="container">
      <h1>Current and Previous Value</h1>

      <input
        type="text"
        placeholder="Enter text..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />

      <ValueDisplay value={value} />
    </main>
  );
}

export default App;
