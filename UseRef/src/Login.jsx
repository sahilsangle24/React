
import React, { useRef } from 'react';

const Login = () => {
    let emailRef = useRef();
    let passwordRef =useRef();
    let handleSubmit =(e) =>{
          e.preventDefault(); // not refreshing every time when we click on submit
        console.log(emailRef.current.value);
        console.log(passwordRef.current.value);
    };
  return (
    <div>
      <form onClick={handleSubmit}>

        <label htmlFor="">Email</label>
        <input type="text" ref={emailRef}/><br /><br />

        <label htmlFor="">Password</label>
        <input type="text" ref={passwordRef}/><br /><br />

        <button>Submit</button>

      </form>
    </div>
  );
}

export default Login
