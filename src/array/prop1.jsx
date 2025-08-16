import React from 'react'
import Prop2 from './prop2'

const Prop1 = () => {
    let arr=["Array Destructing","Thirumala",22,"hyd",1234567890]
  return (
    <Prop2 details={arr}/>
  )
}

export default Prop1