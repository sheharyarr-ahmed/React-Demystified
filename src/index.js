import React from "react";

import ReactDOM from "react-dom/client";
// import ReactDOM from 'react-dom';

// import App from "./App";
import App2 from "./App2";
import "./index.css";

// REACT 18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <App2 />
    {/* in app 2 we get an chance to understand the react state update batching */}
  </React.StrictMode>
);

// REACT 17
// ReactDOM.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
//   document.getElementById('root')
// );
