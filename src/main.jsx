import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from './App.jsx'
import './index.css'


const Root = document.getElementById("root");
createRoot(Root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)