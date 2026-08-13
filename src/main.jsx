import "./index.css"
import ReactDOM from "react-dom/client"
import App from "./App"
import { BrowserRouter } from "react-router-dom" // gives our app access to routing

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  // BrowserRouter wraps the whole app so any component inside
  // can use routing features (Routes, Route, Link, useNavigate, etc.)
  <BrowserRouter>
    <App />
  </BrowserRouter>
)