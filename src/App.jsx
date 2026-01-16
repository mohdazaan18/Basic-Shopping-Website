import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Items from './components/Items'
import { Route, Routes } from 'react-router-dom'
import data from './shopping_cart'
import Cart from './components/Cart'

const App = () => {

  const items = data.cart;

  const [cart, setCart] = useState([])

  // console.log(cart);
  return (
    <div>
      <Navbar cart={cart}/>
      <Routes>
        <Route path='/' element={<Items items={items} cart={cart} setCart={setCart}/>} />
        <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>} />
      </Routes>
    </div>
  )
}

export default App