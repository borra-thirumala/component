import React from 'react'

const Prop2 = (props) => {
    const [des,name,age,city,mob] = props.details
    console.log(des,name,age,city,mob)
  
    let result = city === "hyd"?(<>{`${des},${name},${age},${city},${mob}`}</>):(<>invalid user</>)
    return (
        result
    )
}

export default Prop2