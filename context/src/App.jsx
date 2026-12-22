import React, { useContext } from "react";
import Parent1 from "./Parent1";
import Parent2 from "./Parent2";
import { themeContext } from "./context/ThemeProvider";

const App = () => {
  let { theme, handletheme, dark, light } = useContext(themeContext);

  return (
    <div style={theme ? dark : light}>
      <button onClick={handletheme}>Change Theme</button>
      <Parent1 />
      <Parent2 />
    </div>
  );
};

export default App;
