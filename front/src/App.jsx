import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter } from 'react-router-dom'
import { Route , Routes} from 'react-router-dom'
import { Signup } from '../pages/Signup'

import './App.css'
import { Signin} from "../pages/Signin"
import { Home } from '../pages/Home'
import {Sendmoney } from '../pages/Sendmoney'

function App() {


  return (
  
    <BrowserRouter>
    <Routes>

      <Route path="/" element={<Signup/>} />
      <Route path="/signin" element={<Signin/>} />
      <Route path="/home" element={<Home/>}/>
      <Route path="/send" element={<Sendmoney/>}/>
      
    </Routes>
    </BrowserRouter>
 
  )
}

export default App
