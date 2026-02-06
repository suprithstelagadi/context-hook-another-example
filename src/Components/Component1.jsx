import React from 'react'
import { useContext } from 'react'
import { counterContext } from '../Context/Context.js'

const Component1 =()=>{
    const counter = useContext(counterContext)
    return(
        <div>
           <p>i am Component 1</p> 
           {counter  }
        </div>
    )
}

export default Component1