//States
// import {useState} from "react"
// export default function Counter(){
// //    let [stateVariable,setStateVariable] = useState(0)
//     let [count,setCount] = useState(0)

//     let inCount =()=>{
//         setCount(count+1)
//         // console.log(count)
//     }
   
//     return(
//         <div>
//         <h3>Count = {count}</h3>
//         <button onClick={inCount}>Increase Count</button>
//         </div>
//     )
// }

// import { useState } from "react"; // "Importing useState Hook from React"

//acitvity:counter

// export default function Counter() { // "Creating and exporting Counter component"

//     let [count, setCount] = useState(0);
//     // "count = current state variable"
//     // "setCount = function used to update count"
//     // "0 = initial value of count"

//     console.log("component is re-executed");
//     // "This message prints whenever the component renders or re-renders"

//     console.log(`count = ${count}`);
//     // "Printing the current value of count"

//     let incCount = () => { // "Creating an event handler function"

//         setCount(count + 2);
//         // "Increasing count by 1 and updating state"

//         console.log(`new value of count = ${count}`);
//         // "This prints the old count value because the current render's count
//         // remains unchanged inside this function"
//     };

//     return (
//         <div>
//             <p>Count = {count}</p>
//             {/* "Displaying the current count on the webpage" */}

//             <button onClick={incCount}>
//                 Increase Count
//             </button>
//             {/* "onClick handles the click event and calls incCount" */}
//         </div>
//     );
// }


//callbacks
import { useState } from "react";

export default function Counter() {

    let [count, setCount] = useState(0);
    // "useState(0) initializes count with 0"
    // "count = current state"
    // "setCount = function to update state"

    let inCount = () => {

        // CONCEPT 1: CALLBACK UPDATER FUNCTION

        setCount((currCount) => {
            return currCount + 1;
        });
         setCount((currCount) => {
            return currCount + 1;
        });
        // "currCount represents the previous/pending state value"
        // "Returns the updated value by adding 1"
        // "React processes each updater using the result of the previous one"

        // Calling it 2 times increases count by 2.
        // If count is 0, the final count becomes 2.

        // CONCEPT 2: DIRECT STATE UPDATE

        setCount(25);
        // "Directly setting the count value to 25"
        // "It does not add 25 to the previous count"
        // "Whatever the previous value is, the new value becomes 25"
    };

    return (
        <div>
            <h3>Count = {count}</h3>
            {/* "Displays the current count value" */}

            <button onClick={inCount}>
                Increase Count
            </button>
            {/* "Calls inCount when the button is clicked" */}
        </div>
    );
}