import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router'

import PublicRoutes from './components/PublicRoutes.jsx'
import ProtectedRoutes from './components/ProtectedRoutes.jsx'

import Home from './Home.jsx'
import Form from './Form.jsx'
import Dashboard from './Dashboard.jsx'
import Navbar from './components/Navbar.jsx'

function App() {

  return (
    <div>
      <Navbar></Navbar>

      <Routes>

        <Route element={<PublicRoutes></PublicRoutes>}>
          <Route index path='/' element={<Home></Home>}></Route>
        </Route>

        <Route element={<ProtectedRoutes></ProtectedRoutes>}>
          <Route index path='/' element={<Home></Home>}></Route>
          <Route path='/form' element={<Form></Form>}></Route>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
