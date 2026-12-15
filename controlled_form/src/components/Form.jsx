import React, { useState } from "react";

const Form = () => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  let [details, setDetails] = useState({
    email: "",
    password: "",
    mobile: "",
  });

  //   let handleEmail = (e) => {
  //     setEmail(e.target.value);
  //   };

  //   let handlePassword = (e) => {
  //     setPassword(e.target.value);
  //   };
  let handleSubmit = (e) => {
    e.preventDefault();

    console.log("Email : " + details.email);
    console.log("Password : " + details.password);
    console.log("Mobile : " + details.mobile);
  };

  let handleChange = (e) => {
    setDetails({
      ...details,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>FORM HANDLING</h1>

        <aside>
          <label>Email : </label>
          <input
            type="email"
            placeholder="Enter Email"
            value={details.email}
            onChange={handleChange}
          />
        </aside>

        <aside>
          <br />
          <label>Password : </label>
          <input
            type="password"
            placeholder="Enter Password"
            value={details.password}
            onChange={handleChange}
          />
        </aside>
        <br />

        <aside>
          <aside>
            <br />
            <label>mobile : </label>
            <input
              type="mobile"
              placeholder="Enter number"
              value={details.mobile}
              onChange={handleChange}
              name="mobile"
            />
          </aside>
          <br />

          <aside></aside>
          <button type="submit">Submit</button>
        </aside>
      </form>
    </div>
  );
};

export default Form;
