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