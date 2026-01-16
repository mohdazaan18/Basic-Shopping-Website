import React from 'react'

const CartItem = ({cartItem, setCart}) => {
    function incHandler(){
        setCart(prev =>
            prev.map(c =>
                c.name === cartItem.name
                ? { ...c, count: c.count + 1 }
                : c
            )
        );
    }

    function decHandler() {
        setCart(prev =>
        prev
            .map(c =>
            c.name === cartItem.name
                ? { ...c, count: c.count - 1 }
                : c
            )
            .filter(c => c.count > 0)
    );
  }

  return (
    <div>
        {
            cartItem.count > 0 &&
        
        <div className='flex gap-4 justify-between mx-20 px-4 py-2 rounded-2xl bg-yellow-200 items-center'>
                <p className='text-xl font-semibold'>{cartItem.name}</p>
                <div className='flex flex-col items-center'>
                <p className='text-xl font-semibold'>${cartItem.price*cartItem.count}</p>
                <div className='flex gap-3 flex-cols items-center'>
                    <button className='rounded-full text-white text-xl bg-violet-500 w-7' onClick={decHandler}>-</button>
                    <p className='text-xl font-semibold'>{cartItem.count}</p>
                    <button className='rounded-full text-white text-xl bg-violet-500 w-7' onClick={incHandler}>+</button>
                </div>
                </div>
        </div>
        }
    </div>
  )
}

export default CartItem