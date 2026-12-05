import React, { useState } from "react";

const Auth = () => {
  const [Login, setLogin] = useState(false);

  return (
    <div>
      <button onClick={() => setLogin(!Login)}>
        {Login ? "Logout" : "Login"}
      </button>

      <p>{Login ? "Welcome to Dashboard" : "Login to see your dashboard"}</p>

      <aside>{Login && "Hello, come again!"}</aside>
    </div>
  );
};

export default Auth;
