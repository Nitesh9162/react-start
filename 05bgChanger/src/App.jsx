import { useState } from 'react'

//import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    
       
    <div
      className="w-full h-screen transition-colors duration-300"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button className="px-4 py-2 bg-red-500 text-white rounded-full shadow-lg" 
          onClick={() => setColor("red")}>
            Button 1
          </button>
          <button className="px-4 py-2 bg-green-500 text-white rounded-full"
           onClick={()=> setColor("green")}>
            Button 2
          </button>
          <button className="px-4 py-2 bg-pink-500 text-white rounded-full"
           onClick={()=> setColor("pink")}>
            Button 3
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-full"
           onClick={()=> setColor("blue")}>
            Button 4
          </button>
          <button className="px-4 py-2 bg-violet-500 text-white rounded-full"
           onClick={()=> setColor("violet")}>
            Button 5
          </button>
          <button className="px-4 py-2 bg-yellow-500 text-white rounded-full"
           onClick={()=> setColor("yellow")}>
            Button 6  
          </button>
        </div>
      </div>
    </div>

  )
}

export default App
