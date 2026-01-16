import React from 'react'

const Item = ({item, cart, setCart}) => {

    const cartCount = cart.find(c => c.name === item.name)?.count ?? 0;

    function incHandler(){
        setCart(prev => (prev.find(i => i.name===item.name)) ?  prev.map(c => {
            if(c.name === item.name){
                return {
                    ...c,
                    count : c.count+1
                }
            }
            return c;
            }
        ) : [...prev, { name : item.name, price : item.price, count : 1}]);
    }

    function decHandler(){
        if(cartCount===0) return;
        setCart(prev => prev.map(c => {
            if(c.name === item.name){
                return {
                    ...c,
                    count : c.count-1
                }
            }
            return c;
            }
        ));
    }

  return (
    <div className='flex flex-col gap-2'>
        <div className='flex flex-col items-center rounded-2xl gap-4 py-6 border'>
            <p className='text-lg font-semibold'>{item.name}</p>
            <p className='text-md opacity-50'>{item.description}</p>
            <p className='font-semibold text-lg'>${item.price}</p>
        </div>
        <div className='flex justify-center'>
            {
            cartCount > 0 ? 
            <div className='flex gap-3 items-center'>
                <button onClick={() => decHandler()} className='rounded-full text-white text-xl bg-violet-500 w-7'>-</button>
                    <p className='text-2xl font-semibold'>{cartCount} in cart</p>
                <button onClick={incHandler} className='rounded-full text-white text-xl bg-violet-500 w-7'>+</button>
            </div>
            :
            <button onClick={incHandler} className='px-4 py-2 bg-yellow-300 rounded-2xl font-semibold'>Add to Cart</button>
            }
        </div>
    </div>
  )
}

export default Item