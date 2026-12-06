import React, { useContext } from 'react'

import AuthContext from '../contexts/AuthContext.js'

function Navbar() {
    const {user} = useContext(AuthContext);
  if(user){
    return (
        <h1>User Navbar</h1>
    )
  }

  return (
      <h2>Guest Navbar</h2>
    )
}

export default Navbar