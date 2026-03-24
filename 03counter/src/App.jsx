import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
//import './App.css'

function App() {
   const [counter,setCounter] = useState(5)
//let counter=5
  const   addValue = ()=>{
    console.log("clicked",counter)
    setCounter(counter + 1) 
  }
  const removeValue = ()=>{
    //console.log("clicked",counter)
    setCounter(counter - 1) 
  } 
  return (
    <>
     <h1>Hello Nitesh</h1>
     <h2>Counter value {counter}</h2>
     <br/>
     <button onClick={addValue}>Increment{counter}</button>
     <button onClick={removeValue}>Decrement{counter}</button>

    </>
  )
}

export default App
