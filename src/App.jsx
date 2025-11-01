import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card';

function App() {
  const [currentpage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);

  const handleCurrent=(pageNumber)=>{
  let page=parseInt(pageNumber);
 if(page>10){
  setCurrentPage(1)
 }
 else if(page<=10)
  setCurrentPage(page)
  }
  const fetchData = async () => {
    let res = await fetch('https://dummyjson.com/products?limit=100');
    let data = await res.json();
    setProducts(data.products);

  }
  useEffect(() => {
    fetchData()
  }, [])
  console.log(products)
  return (
    <>
      <div className='py-[50px] text-center'>
        <h1 className='text-center text-[30px] font-bold text-gray-400 inline-block border-b-4 border-b-gray-300'>pagination</h1>
      </div>
      <div className='w-[90%] md:w-[70%] mx-auto py-[100px] grid grid-cols-  sm:grid-cols-2 md:grid-cols-3 gap-x-[20px] gap-y-[25px]'>
        {
          products.slice(currentpage * 10 - 10, currentpage * 10).map((item) => <Card item={item} />)
        }
      </div>
      <div className='w-[90%] md:w-[60%] mx-auto flex justify-center items-center gap-[15px] pb-[50px]'>
        <button onClick={(e)=>handleCurrent(e.target.innerHTML)}  className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>1</button>
        <button   onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>2</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)}  className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>3</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>4</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>5</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>6</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>7</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>8</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>9</button>
        <button  onClick={(e)=>handleCurrent(e.target.innerHTML)} className='w-[35px] h-[35px] border-[2px] border-blue-500 rounded-md duration-200 hover:bg-blue-500 hover:text-white'>10</button>
      </div>
    </>
  )
}

export default App
