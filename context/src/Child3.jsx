import React, { useContext } from "react";
import { MessageContext } from "./context/MessageProvider";

const Child3 = () => {
  let { message } = useContext(MessageContext);
  return (
    <div>
      <h2>{message}</h2>
    </div>
  );
};

export default Child3;
