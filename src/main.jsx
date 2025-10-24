import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import GlobalGame from "./context/GameContext.jsx";

createRoot(document.getElementById("root")).render(
  <GlobalGame>
    <App />
  </GlobalGame>
);
