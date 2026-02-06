import { useState } from 'react'


import './App.css'


import Navbar from './Components/Navbar.jsx'
import { counterContext } from './Context/Context.js'
import Button from './Components/Button.jsx'
import Component1 from './Components/Component1.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <counterContext.Provider  value={count} >


    <Navbar  />
    <Button />
    <Component1 />
  
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          click me  to see value in component 1
        </button>
   
      </div>
   
      </counterContext.Provider>
    </>
  )
}

export default App
