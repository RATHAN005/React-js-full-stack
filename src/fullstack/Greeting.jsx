import React from 'react';

function Greeting() {
    const hour=new Date().getHours();
    const Greeting=hour<12 ? 'Good Morning' : hour<16 ? 'Good Afternoon' : 'Good Evening';
  return (
    <div>
      <h3>HI {Greeting}</h3>
    </div>
  );
}

export default Greeting;
 