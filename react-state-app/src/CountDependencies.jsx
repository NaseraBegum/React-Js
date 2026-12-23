
import { useState, useEffect } from "react";

export default function Counter() {
    let [countX, setCountX] = useState(0);
    let [countY, setCountY] = useState(0);

    useEffect(() => {
        console.log("Count X:", countX);
        console.log("Count Y:", countY);
    }, [countX]);//[]// for only single time 
    

    return (
        <div>
            <h2>Count X: {countX}</h2>
            <button onClick={() => setCountX(countX + 1)}>
                Increase X
            </button>

            <h2>Count Y: {countY}</h2>
            <button onClick={() => setCountY(countY + 1)}>
                Increase Y
            </button>
        </div>
    );
}
