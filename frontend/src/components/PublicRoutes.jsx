import React, { useContext } from 'react'

import AuthContext from '../contexts/AuthContext.js'
import { Outlet } from 'react-router';

function PublicRoutes() {
    const {user} = useContext(AuthContext);
    if(!user){

        return (
            <Outlet>
            </Outlet>
        )
    }

    return <Navigate to = '/dashboard'></Navigate>
}

export default PublicRoutes