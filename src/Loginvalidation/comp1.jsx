import React from 'react';
import Comp2 from './comp2'

const Comp1 = () => {
    return(
        <div>
            <Comp2 logged_in={true}/>
        </div>
    )
}
export default Comp1