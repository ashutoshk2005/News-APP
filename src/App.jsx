import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbhar from './Components/Navbhar'
import Footer from './Components/Footer'
import HomePage from './Pages/HomePage'


export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbhar></Navbhar>
        <Routes>
          <Route path='' element={<HomePage></HomePage>}></Route>
        </Routes>
        <Footer></Footer>
      </BrowserRouter>

    </>
  )
}
