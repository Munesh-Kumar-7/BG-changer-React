import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Products from './product'

export default function App() {
  const [a,b] = useState(0)
  const[ color, setColor] = useState('bg-gray-800')
  return (
    <div className={`min-h-screen ${color} flex items-center justify-center gap-4`} >

      <div   onClick={() => {
          setColor("bg-red-500");
          b(a => a + 1);
        }}  className="w-24 h-24 bg-red-500 rounded" ></div>
      <div  className="w-12 h-12 text-white bg-black rounded" > {a} </div>
      <div onClick={()=>setColor(' bg-green-500' )} className="w-24 h-24 bg-green-500 rounded"></div>
      <div onClick={()=>setColor(' bg-blue-500')} className="w-24 h-24 bg-blue-500 rounded"></div>
      <div onClick={()=>setColor(' bg-white-500')} className="w-24 h-24 bg-white rounded" ></div>
      <div onClick={()=>setColor('bg-gray-800') } className=" text-white w-24 h-24 bg-black rounded flex items-center justify-center" >  default </div> 


    <Products age="25" data= {{age:25,name:"harsh"}}/>
      
    </div>
  )
}

