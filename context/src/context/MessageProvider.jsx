import { createContext } from "react";

export let MessageContext = createContext();

const MessageProvider =({children}) =>{
    let message ="hello i am a context";
    return <MessageContext.Provider value={{message}}>{children}</MessageContext.Provider>;
};

export default MessageProvider;