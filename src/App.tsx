import { useState } from "react";

import "./App.css";
import Header from "./components/Header";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="m-auto">
      <section className="relative p-6">
        <Header />

        <img src="/public/illustration-intro.png" alt="Introduction" />
        <img
          src="/public/bg-curvy-desktop.svg"
          className="absolute bottom-0"
        ></img>
      </section>
    </main>
  );
}

export default App;
