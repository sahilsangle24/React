import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import RouterData from "./router/RouterData";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <RouterData />
  </BrowserRouter>,
);
