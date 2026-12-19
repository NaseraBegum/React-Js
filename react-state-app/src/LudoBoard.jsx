
import { useState } from "react";

export default function LudoBoard() {
    let [moves, setMoves] = useState({
        blue: 0,
        yellow: 0,
        green: 0,
        red: 0
    });

    let [arr, setArr] = useState(["no moves"]);

    let updateBlue = () => {
        // setMoves((prevMoves) => {
        //     return { ...prevMoves, blue: prevMoves.blue + 1 };
        // });

      setArr((prevArr) => {
        return [...prevArr, "blue moves"];
    });
    }
    let updateYellow = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, yellow: prevMoves.yellow + 1 };
        });

        setArr((prevArr) => [...prevArr, "yellow moves"]);
    };

    let updateGreen = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, green: prevMoves.green + 1 };
        });

        setArr((prevArr) => [...prevArr, "green moves"]);
    };

    let updateRed = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, red: prevMoves.red + 1 };
        });

        setArr((prevArr) => [...prevArr, "red moves"]);
    };

    return (
        <div>
            <p>Game Begins</p>

            <div className="board">
                <p>Blue moves = {moves.blue}</p>
                <button style={{ backgroundColor: "blue" }} onClick={updateBlue}>+1</button>

                <p>Yellow moves = {moves.yellow}</p>
                <button style={{ backgroundColor: "yellow" }} onClick={updateYellow}>+1</button>

                <p>Green moves = {moves.green}</p>
                <button style={{ backgroundColor: "green" }} onClick={updateGreen}>+1</button>

                <p>Red moves = {moves.red}</p>
                <button style={{ backgroundColor: "red" }} onClick={updateRed}>+1</button>
            </div>

            <p>Move History:</p>
            {arr.map((move, index) => (
                <p key={index}>{move}</p>
            ))}
        </div>
    );
}
