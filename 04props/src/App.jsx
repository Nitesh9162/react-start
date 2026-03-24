import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/cards'

function App() {
  const[count, setCount] = useState(0)
let myOAbj = {
  name:"nitesh",
  age:23,
  city:"delhi"
}
  
  return (
    <>
      <h1 className='bg-green-500 text-white p-4 mb-4'>hello nitesh</h1>
  
     <Card username="nitesh" btnText="click me"/>
     <Card username="golu" btnText="subscribe"/>


    </>
  )
}

export default App;
