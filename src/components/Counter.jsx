import { useState } from "react";
import "./Counter.css";

const Counter = () => {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);

    const decrement = () => setCount(count - 1);

    return (
        <div className="counter">
        <h1>Counter</h1>
        <p className="number">{count}</p>
        <div className="buttons">
           <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button> 
        </div>
        
    </div>
    );
};

export default Counter;