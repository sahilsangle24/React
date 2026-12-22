import { createContext, useState } from "react";

export let themeContext = createContext();

const ThemeProvider = ({ children }) => {
  let [theme, setTheme] = useState(false);

  let dark = {
    color: "white",
    backgroundColor: "black",
  };

  let light = {
    color: "black",
    backgroundColor: "white",
  };

  let handletheme = () => {
    setTheme(!theme);
  };

  return (
    <themeContext.Provider value={{ theme, handletheme, dark, light }}>
      {children}
    </themeContext.Provider>
  );
};

export default ThemeProvider;
