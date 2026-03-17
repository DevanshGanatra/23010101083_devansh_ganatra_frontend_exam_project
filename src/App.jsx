import { useState } from 'react'

import './App.css'
import Login from './screens/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './screens/Dashboard'
import NotFound from './screens/NotFound'
import Start from './screens/Start'
import Admin from './screens/admin/Admin'
import Users from './screens/admin/Users'
import Patient from './screens/patient/Patient'
import Receptionist from './screens/receptionist/Receptionist'

function App() {

  return (
      <BrowserRouter className='w-full m-0 p-0'>
        
          <Routes>
            <Route path="/" index element={<Start/>}/>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/patient" element={<Patient />} />
            <Route path="/receptionist" element={<Receptionist />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
      </BrowserRouter>

  )
}

export default App
