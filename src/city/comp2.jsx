import React from 'react'

const Comp2 = (props) => {
    if(props.details.city==="hyd"){
       return(
        <>
        <h1>{props.details.name}</h1>
        <h1>{props.details.city}</h1>
        </>
       )
    }
    else{
        return(
            <>
            invalid
            </>
        )
    }
 
}

export default Comp2