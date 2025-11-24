import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { AppHeader } from "./AppHeader";
import { Picture } from "./Picture";
import { Menu } from "./Menu";

export function App() {
  const [cupOrCone, setCupOrCone] = useState("cone");
  const [flavour, setFlavour] = useState("choclate");
  const [count, setCount] = useState(0);
  // let cupOrCone = "cone";
  return (
    <>
      <Menu></Menu>
      <AppHeader></AppHeader>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      <h1>Vite + React</h1>
      <Picture></Picture>
      <div className="card">
        <button onClick={() => setCupOrCone("cup")}>cup</button>
        <button onClick={() => setCupOrCone("cone")}>cone</button>
        {/* <p>the icecream will be served in {cupOrCone}</p> */}
      </div>
      <div className="card">
        <button onClick={() => setFlavour("choclate")}>Choclate</button>
        <button onClick={() => setFlavour("vanilla")}>Vanilla</button>
        <button onClick={() => setFlavour("strawberry")}>Strawberry</button>
        <p>
          the {flavour} icecream will be served in {cupOrCone}
        </p>
      </div>
      {/* <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  );
}

export default App;
