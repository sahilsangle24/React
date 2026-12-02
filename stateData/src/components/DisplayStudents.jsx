import React from "react";

const DisplayStudents = ({ studentData, condition }) => {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Marks</th>
          <th>Results</th>
        </tr>
      </thead>

      <tbody>
        {studentData
          .filter((value) =>
            condition === "Pass"
              ? value.marks >= 35
              : condition === "Fail"
                ? value.marks < 35
                : condition =="AllData",
          )
          .map((value, index) => {
            return (
              <tr key={index}>
                <td>{value.name}</td>
                <td>{value.marks}</td>
                <td>{value.marks >= 35 ? "P" : "F"}</td>
              </tr>
            );
          })}
      </tbody>
    </table>
  );
};

export default DisplayStudents;
