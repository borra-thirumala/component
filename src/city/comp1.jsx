import React from 'react'
import Comp2 from './comp2'
const Comp1 = () => {
    let person={
        name:"Thirumala",
        city:"hyd"
    }
  return (
    <div>If city is hyderabad all person details will be displayed
        <Comp2 details={person}/>
    </div>


  )
}

export default Comp1