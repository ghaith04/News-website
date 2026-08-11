import React from 'react'
import "./App.css"
import  Header  from './components/common/header/Header'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Homepages from './components/home/Homepages'
import Footer from './components/common/footer/Footer'
import Culture from './components/culture/Culture'
import SinglePage from './components/singlepage/SinglePage'

const App = () => {
  return (
    <>
    <Router>
      <Header/>
      <Routes>
        <Route exact path='/' Component={Homepages}/>
        <Route path='/singlepage/:id' exact Component={SinglePage}/>
        <Route exact path='/culture' Component={Culture}/>
      </Routes>
      <Footer />
    </Router>
    </>
  )
}

export default App