import React from 'react'
function StudentProfile(props) {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Course: {props.course}</p>
      <p>Batch: {props.batch}</p>   
    </div>
  )
}

export default StudentProfile
