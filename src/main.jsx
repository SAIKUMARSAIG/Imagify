// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import AppContextProvider  from './context/AppContext.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//     <AppContextProvider />
//   </StrictMode>,
// )

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AppContextProvider from "./context/AppContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrap App with AppContextProvider */}
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </StrictMode>
);
