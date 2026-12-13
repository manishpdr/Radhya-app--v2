import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main className="page">
      <section className="welcome-card">
        <div className="icon" aria-hidden="true">✿</div>
        <p className="eyebrow">A LITTLE SPACE FOR YOU</p>
        <h1>Hi, Radhya!</h1>
        <p className="message">
          Take a breath, make yourself at home, and enjoy the little things.
        </p>
        <button onClick={() => alert("Have a lovely day, Radhya! ✨")}>
          Start your day
        </button>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
