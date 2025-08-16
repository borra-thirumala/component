import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Parent from './component/parent';
import reportWebVitals from './reportWebVitals';

import Comp1 from './city/comp1';
import Prop1 from './array/prop1';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <Parent/>
  
   <Comp1/>
   <Prop1/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
