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