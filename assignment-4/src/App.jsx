import { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-section">
      <h2>Counter App</h2>

      <div className="count">{count}</div>

      <div className="button-group">
        <button onClick={decrease}>−</button>
        <button onClick={increase}>+</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <div className="card">

        <Counter />

        <hr />

        <div className="theme-section">
          <h3>Color Theme Switcher</h3>

          <button className="theme-button" onClick={toggleTheme}>
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;