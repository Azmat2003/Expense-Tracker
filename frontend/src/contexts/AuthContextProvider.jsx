import React , {useState} from 'react'

import AuthContext from './AuthContext.js'

function AuthContextProvider({children}) {
    const [user, setUser] = useState(null);
  return (
    <AuthContext.Provider value={{user}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthContextProvider