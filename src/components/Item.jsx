import React, { useState } from 'react'

const Item = ({item, setCart}) => {

    const [count, setCount] = useState(0);

    function incHandler(){
        setCount(prev => prev+1);
        setCart(prev => (prev.find(i => i.name===item.name)) ?  prev.map(c => {
            if(c.name === item.name){
                return {
                    ...c,
                    price : c.price + item.price,
                    count : c.count+1
                }
            }
            return c;
            }
        ) : [...prev, { name : item.name, description : item.description, price : item.price, count : 1}]);
    }

    function decHandler(){
        if(count<=0) return;
        setCount(prev => prev-1);
        
        setCart(prev => prev.map(c => {
            if(c.name === item.name){
                return {
                    ...c,
                    price : c.price - item.price,
                    count : c.count-1
                }
            }
            return c;
            }
        ));
    }

  return (
    <div className='flex flex-col items-center rounded-2xl bg-violet-50 shadow-2xl gap-4 py-6 border'>
        <p className='text-lg font-semibold'>{item.name}</p>
        <p className='text-md opacity-50'>{item.description}</p>
        <p className='font-semibold text-lg'>${item.price}</p>
        <div className='flex gap-3 items-center'>
            <button onClick={() => decHandler()} className='rounded-full text-white text-xl bg-violet-500 w-7'>-</button>
                <p className='text-2xl font-semibold'>{count}</p>
            <button onClick={incHandler} className='rounded-full text-white text-xl bg-violet-500 w-7'>+</button>
        </div>
    </div>
  )
}

export default Item