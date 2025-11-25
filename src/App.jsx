import React from 'react'
import './App.css'
import Header from './Compo/Header'
import Product from './Compo/Product'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cartlist from './Routes/Cartlist'

const App = () => {
  // const dispatch = useDispatch();
  return (
    <div>
     <BrowserRouter>
      <Header/>

      <Routes>
      <Route path='/' element = { <Product/>}/>
       <Route path='/cart' element ={<Cartlist/>}/>
      </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App
