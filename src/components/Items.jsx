import React from 'react'
import Item from './Item'

const Items = ({items, cart, setCart}) => {
  return ( 
    <div className='grid grid-cols-4 mx-20 gap-6 my-10'>
        {
            items.map(item => <Item item={item} cart={cart} setCart={setCart}/>)
        }
    </div>
  )
}

export default Items