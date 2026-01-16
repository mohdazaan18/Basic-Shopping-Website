import React from 'react'
import { Link } from 'react-router-dom'

const Cart = ({cart}) => {

  return ( 
    <div className='mt-10 flex flex-col gap-3'>
        {
            cart.map(cartItem => 
            <div className='flex gap-4 justify-between mx-20 px-4 py-2 rounded-2xl bg-emerald-200 items-center'>
                <p className='text-xl font-semibold'>{cartItem.name}</p>
                <div className='flex flex-col items-center'>
                <p className='text-xl font-semibold'>${cartItem.price}</p>
                <div className='flex gap-3 flex-cols items-center'>
                    <button className='rounded-full text-white text-xl bg-violet-500 w-7'>-</button>
                    <p className='text-xl font-semibold'>{cartItem.count}</p>
                    <button className='rounded-full text-white text-xl bg-violet-500 w-7'>+</button>
                </div>
                </div>
            </div>)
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
            <button className='rounded-full text-white text-xl bg-emerald-500 px-4 py-2'>
                Shop More
            </button>
        </Link>
    </div>
  )
}

export default Cart