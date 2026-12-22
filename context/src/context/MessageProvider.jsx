import { createContext, useState } from "react";

export let MessageContext = createContext();

const MessageProvider = ({ children }) => {
  let [message, setMessage] = useState("Hello React");

  return (
    <MessageContext.Provider value={{ message, setMessage }}>
      {children}
    </MessageContext.Provider>
  );
};

export default MessageProvider;
