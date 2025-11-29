import React from 'react'

function Profile() {
  return (
    <div>
      <h2>Profile Info</h2>
      <p>Name:(props.name)</p>
      <p>Age:(props.age)</p>
        <p>College:(props.College)</p>
    </div>
  )     
}

export default Profile
