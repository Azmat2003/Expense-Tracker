import React, { useContext } from 'react'

import AuthContext from '../contexts/AuthContext.js'
import { Outlet } from 'react-router';


function ProtectedRoutes() {
    const {user} = useContext(AuthContext);
    if(user){
        return (<Outlet></Outlet>)
    }

    <Navigate to='/' replace></Navigate>
}

export default ProtectedRoutes