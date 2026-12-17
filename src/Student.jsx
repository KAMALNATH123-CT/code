import React from 'react';
import "./style.css"
function Student(props) {
  return (
    <div>
      <h3>Student Name: {props.name}</h3>

    </div>
  );
}

export default Student;