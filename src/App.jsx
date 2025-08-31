import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route index element={<Home/>}/>
      <Route path='*' element={<div>404 error</div>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
