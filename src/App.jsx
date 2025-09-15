import React from 'react'
import Cards from "./components/Cards"
import Footer from "./components/Footer"
import Navbar from './components/Navbar'
import Home from './components/Home'
import Body from './components/Body'
import Banner from './components/Banner'
import Cards1 from './components/Cards1'
const App = () => {
  return (
    <>
      
       <Navbar/>
        <Home/>
       <Cards/>
       <Body/>
       <Banner/>
       <Cards1/>
       <Footer/>
    </>
  )
}

export default App