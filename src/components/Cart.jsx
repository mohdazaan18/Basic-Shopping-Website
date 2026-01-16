import React from 'react'
import { Link } from 'react-router-dom'
import CartItem from './CartItem'

const Cart = ({cart, setCart}) => {

  return ( 
    <div className='mt-10 flex flex-col gap-3'>
        {
            cart.map(cartItem => 
            <CartItem cartItem={cartItem} setCart={setCart}/>)
        }
        <div className='flex mx-20 justify-end pt-4 pr-1 font-semibold text-2xl'>
            Total : ${cart.reduce((a,c) => a+c.count*c.price, 0)}
        </div>
        <div className='absolute right-20 top-150'>
            <button className='rounded-full text-white text-xl bg-violet-500 px-4 py-2'>
            Proceed
            </button>
        </div>
        <Link to='/' className='absolute right-50 top-150 mt-0.5'>
            <button className='rounded-full text-black font-semibold text-xl bg-yellow-100 px-4 py-2'>
                Shop More
            </button>
        </Link>
    </div>
  )
}

export default Cart