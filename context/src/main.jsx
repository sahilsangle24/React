import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ThemeProvider from "./context/ThemeProvider";
import MessageProvider from "./context/MessageProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <MessageProvider>
      <App />
    </MessageProvider>
  </ThemeProvider>,
);
