import React, { useRef } from "react";
import "./form.css";

const form = () => {
  let nameRef = useRef(null);
  let mailRef = useRef(null);
  let numberRef = useRef(null);
  let locationRef = useRef(null);

  let resultRef = useRef(null);

  function handleform() {
    let name = nameRef.current.value;
    let mail = mailRef.current.value;
    let number = numberRef.current.value;
    let location = locationRef.current.value;

    if (name === "" || mail === "" || number === "" || location === "") {
      alert("Please fill all fields");
      return;
    }

    if (!mail.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    if (!/^\d{10}$/.test(number)) {
      alert("Mobile number must contain exactly 10 digits");
      return;
    }

    alert("Registration successful!");

    resultRef.current.innerHTML = `
      <h2>Registration Details</h2>
      <p>Name: ${name}</p>
      <p>Email: ${mail}</p>
      <p>Number: ${number}</p>
      <p>Location: ${location}</p>
    `;
  }

  return (
    <div className="form-container">
      <section className="form-section">
        <h1 className="form-title">FORM HANDLING</h1>

        <input
          className="form-input"
          type="text"
          placeholder="enter your name "
          ref={nameRef}
        />
        <br />

        <input
          className="form-input"
          type="mail"
          placeholder="enter your mail id"
          ref={mailRef}
        />
        <br />

        <input
          className="form-input"
          type="number"
          placeholder="enter your mobile number"
          ref={numberRef}
        />
        <br />

        <input
          className="form-input"
          type="location"
          placeholder="enter your current location"
          ref={locationRef}
        />
        <br />
        <br />

        <button className="submit-btn" onClick={handleform}>
          click here
        </button>
      </section>

      <div ref={resultRef} className="result-container"></div>
    </div>
  );
};

export default form;
