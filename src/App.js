import { useState } from 'react';
import './App.css';

function App() {
  let counter = 10;
  const [dynamicCounter,setDynamicCounter]= useState(20);

  const increaseHandler = () =>{
    setDynamicCounter(dynamicCounter + 1);
  }
    const decreaseHandler = () =>{
   setDynamicCounter(dynamicCounter - 1);
  }
  return (
    <div className=''>

        <p>The value of the counter is {dynamicCounter}</p>
        <button onClick={increaseHandler}>Increase by 1</button>
        <button onClick={decreaseHandler}>Decrease by 1</button>
    </div>
    
  );
}

export default App;
