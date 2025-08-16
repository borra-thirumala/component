import React from 'react';
import Success from './success';
import Error from './error';

const Comp2 = (props) => {
    if(props.logged_in === true){
        return <Success/>
    }
    else{
        return <Error/>
    }
};
export default Comp2;