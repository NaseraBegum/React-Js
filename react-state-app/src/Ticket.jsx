import TicektNum from "./TicketNum";

export default function Ticket({ ticket }) {
    return (
        <div className="Ticket">
            {ticket.map((num, idx) => (
                <TicektNum num={num} key={idx} />
            ))}
        </div>
    );
}