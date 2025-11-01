import React from 'react'

const Card = ({item}) => {
  return (
    <div className=' h-[350px] shadow-lg shadow-gray-300 flex justify-start flex-col gap-[10px] px-[10px]  pb-[10px]'>
        <div className='w-[240px] mx-auto h-[200px]'>
            <img className='w-[90%] h-[100%] object-fill transform transition-all duration-200 hover:scale-105' src={item.thumbnail} alt={item.title} />
        </div>
        <div className=''>
            <p className='text-[18px] font-semibold text-black'>{item.title}</p>
        </div>
        <div>
            <p>{item.description.slice(0,80)}</p>
        </div>
        <div>
            <p className='font-bold text-[17px] '>&#8377;
{item.price}</p>
        </div>
    </div>
  )
}

export default Card