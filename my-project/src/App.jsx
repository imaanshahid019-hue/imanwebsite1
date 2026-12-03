import React from 'react'
import './App.css'
import Navbar from './website1/Navbar'
import About from './website1/About'
import Slider from './website1/Slider'
import Services from './website1/Services'
import Gallery from './website1/Gallery'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Team from './website1/Team'
import Contact from './website1/Contact'
import Footer from './website1/Footer'
function App() {
  

  return (
    // fragments
    <>    
    {/* <Navbar/>
    <Slider/>
    <About/>
    <Gallery/>
  <Services/> */}
    
    <BrowserRouter>
    <Navbar/>
    <Routes>
          
      <Route path='/' element = {<Slider/>}/>
      <Route path='/about' element = {<About/>}/>
      <Route path='/gallery' element = {<Gallery/>}/>
      <Route path='/services' element = {<Services/>}/>
      <Route path='/team' element = {<Team/>}/>
      <Route path='/contact' element = {<Contact/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
    
  )
}

export default App
