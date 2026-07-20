import { useState } from "react";

function UseState() {

    const [count, setCount] = useState(0);
    const [byTen, setByTen] = useState(10);


    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count+1)}>+</button>
            <button onClick={() => setCount(count-1)}>-</button>

            <p>Count by ten: {byTen}</p>
            <button onClick={() => setByTen(byTen+10)}>+</button>
            <button onClick={() => setByTen(byTen-10)}>-</button>
        </div>
    )

}

export default UseState;