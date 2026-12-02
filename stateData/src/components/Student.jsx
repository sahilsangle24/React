import React from "react";
import { useState } from "react";
import DisplayStudents from "./DisplayStudents";

const Student = () => {
  let [condition, setcondition] = useState(null);
  let studentData = [
    {
      name: "sahil",
      marks: 80,
    },
    {
      name: "darshan",
      marks: 70,
    },
    {
      name: "amit",
      marks: 65,
    },
    {
      name: "shruti",
      marks: 34,
    },
    {
      name: "namisha",
      marks: 92,
    },
    {
        name:"preeti",
        marks:33
    }
  ];
  return (
    <div>
      <h2>Student Results</h2>
      <button onClick={() => setcondition("Pass")}>Pass</button> 
      <button onClick={() => setcondition("Fail")}>Fail</button>
       <button onClick={() => setcondition("AllData")}>AllData</button><br /><br />
      <DisplayStudents studentData={studentData} condition={condition} />
    </div>
  );
};

export default Student;
