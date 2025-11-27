import React from 'react'
import img from '../assets/5312255.jpg';
function car() {
    const Car = {
        name: "Toyota",
        model: "Corolla",
        year: 2020,
        pic:img
    }
  return (
    <div>
      <h2>Car Info</h2>
        <p> Name: {Car.name} </p>
        <p> Model: {Car.model} </p>
        <p> Year: {Car.year} </p>
        <img src={Car.pic} height={720} width={1080} alt="Car Image" />
    </div>
  )
}

export default car
