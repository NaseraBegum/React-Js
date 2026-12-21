# 🎟️ Lottery Game – React

A simple Lottery Game built using React, where users can generate random tickets and check whether they have won based on the sum of their ticket numbers.

## 1. Project Overview

The Lottery Game generates a ticket containing 3 random numbers. It calculates the sum of those numbers and checks whether the sum matches the winning condition (15).

Users can click the **Buy New Ticket** button to generate a new ticket.

### Features

- Generate random lottery numbers.
- Display ticket numbers dynamically.
- Calculate the sum of ticket numbers.
- Check the winning condition.
- Generate a new ticket on button click.
- Display a congratulatory message when the ticket wins.

## 2. Project Structure

```text
src/
│
├── App.jsx
├── Lottery.jsx
├── Lottery.css
├── Ticket.jsx
├── Ticket.css
├── TicketNum.jsx
├── TicketNum.css
└── helper.js
```

## 3. Concepts Used

### 1. React Components
Divided the application into reusable components:

- **App:** Parent component that defines the winning condition.
- **Lottery:** Manages ticket state and game functionality.
- **Ticket:** Displays all ticket numbers.
- **TicketNum:** Displays an individual ticket number.

### 2. Props
Used props to pass data between parent and child components.

Example:

```jsx
<Ticket ticket={ticket} />
```

### 3. useState Hook
Used `useState` to store and update the ticket numbers.

```jsx
let [ticket, setTicket] = useState(genTicket(n));
```

### 4. Array.map()
Used `.map()` to iterate over the ticket array and render individual ticket number components.

### 5. Event Handling
Used `onClick` to generate a new ticket when the user clicks the button.

### 6. Conditional Rendering
Used the `&&` operator to display the winning message only when the winning condition is true.

### 7. Functions as Props
Created a winning-condition function in the parent component (`App.jsx`) and passed it to the child component (`Lottery.jsx`) through props.

The child component calls the received function to check whether the ticket is winning.

## 4. Code Implementation

### File 1: helper.js

Contains reusable functions for generating random ticket numbers and calculating their sum.

```jsx
export function genTicket(n) {
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr.push(Math.floor(Math.random() * 10));
    }

    return arr;
}

export function sum(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
```

**Explanation:**

- `genTicket(n)` generates an array containing n random digits.
- `sum(arr)` calculates the total of all numbers using `reduce()`.

### File 2: App.jsx

Parent component responsible for defining the winning condition and passing the function to Lottery.

```jsx
import './App.css';
import Lottery from './Lottery';
import { sum } from './helper';

function App() {

    function checkWinning(ticket) {
        return sum(ticket) === 15;
    }

    return (
        <>
            <Lottery n={3} isWinningTicket={checkWinning} />
        </>
    );
}

export default App;
```

**Explanation:**

- `checkWinning()` receives the ticket array.
- `sum(ticket)` calculates its total.
- Checks whether the sum equals 15.
- Returns `true` or `false`.
- Passes the function to Lottery using `isWinningTicket` prop.

### File 3: Lottery.jsx

Main logical component responsible for managing the game state and generating tickets.

```jsx
import { useState } from "react";
import "./Lottery.css";
import { genTicket } from "./helper";
import Ticket from "./Ticket";

export default function Lottery({ n, isWinningTicket }) {

    let [ticket, setTicket] = useState(genTicket(n));

    let isWinning = isWinningTicket(ticket);

    let buyTicket = () => {
        setTicket(genTicket(n));
    };

    return (
        <div>
            <h4>Lottery Game!</h4>

            <Ticket ticket={ticket} />

            <button onClick={buyTicket}>
                Buy New Ticket
            </button>

            <h3>
                {isWinning && "Congratulations, you won!"}
            </h3>
        </div>
    );
}
```

**Explanation:**

- `useState` stores the current ticket.
- `genTicket(n)` generates the initial ticket.
- `isWinningTicket(ticket)` calls the function received through props.
- `buyTicket()` generates a new ticket and updates the state.
- React re-renders the component when the state changes.
- Conditional rendering displays the winning message.

### File 4: Ticket.jsx

Presentational component responsible for displaying all ticket numbers.

```jsx
import TicektNum from "./TicketNum";
import "./Ticket.css";

export default function Ticket({ ticket }) {
    return (
        <div className="Ticket">
            {ticket.map((num, idx) => (
                <TicektNum num={num} key={idx} />
            ))}
        </div>
    );
}
```

**Explanation:**

- Receives the ticket array through props.
- Uses `.map()` to iterate over the array.
- Passes each number to the TicketNum component.
- Uses `key` to uniquely identify list elements.

### File 5: TicketNum.jsx

Presentational component responsible for displaying one ticket number.

```jsx
import "./TicketNum.css";

export default function TicektNum({ num }) {
    return (
        <span className="TicketNum">{num}</span>
    );
}
```

**Explanation:**

- Receives an individual number through props.
- Displays the number inside a span element.
- CSS controls its appearance.

## 5. Application Data Flow

```text
App.jsx (Parent)
      |
      | Passes winning function
      ↓
Lottery.jsx
      |
      | Manages ticket state
      | Generates random numbers
      | Calls winning function
      |
      | Passes ticket array
      ↓
Ticket.jsx
      |
      | Uses map()
      | Passes individual numbers
      ↓
TicketNum.jsx
      |
      | Displays each number
```

## 6. What Happens When Buy New Ticket Is Clicked?

1. User clicks the Buy New Ticket button.
2. `buyTicket()` function executes.
3. `genTicket(n)` generates a new random array.
4. `setTicket()` updates the ticket state.
5. React re-renders the Lottery component.
6. The updated ticket is passed to Ticket through props.
7. The winning function checks the new ticket.
8. The UI displays the updated numbers and winning message if applicable.

## 7. Key Learning Outcomes

- Component-based architecture.
- Parent-to-child communication using props.
- State management using useState.
- Dynamic rendering using map().
- Event handling using onClick.
- Conditional rendering.
- Functions as Props.
- State updates and React re-rendering.
- Separating application logic from presentation.

## 8. Important Concepts to Remember

| Concept | Purpose |
|---|---|
| Components | Divide UI into reusable parts |
| Props | Pass data between components |
| useState | Store and update state |
| map() | Render arrays dynamically |
| onClick | Handle user clicks |
| && | Conditional rendering |
| Functions as Props | Pass functionality between components |
| setTicket() | Update ticket state and trigger re-render |

---

**Project:** Lottery Game

**Technology:** React, JavaScript, CSS, Vite

**Status:** Completed – Practiced React components, props, hooks, event handling, conditional rendering and functions as props.