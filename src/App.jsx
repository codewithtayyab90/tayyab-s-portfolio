import React from 'react'
import Home from './Pages/Home'
import Navbar from './Components/Shared/Navbar'
import Footer from './Components/Shared/Footer'
import About from './Pages/About'
import Project from './Pages/Project'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import {BrowserRouter, Routes, Route} from "react-router-dom"

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element ={<Home/>}/>
        <Route path='/About' element ={<About/>}/>
        <Route path='/Project' element ={<Project/>}/>
        <Route path='/Contact' element ={<Contact/>}/>
        <Route path='/Login' element ={<Login/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
