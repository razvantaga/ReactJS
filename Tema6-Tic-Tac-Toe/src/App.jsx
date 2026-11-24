import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const winnerPossitions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isNext, setIsNext] = useState(true);
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(square => square !== null);

  function handleOnPlay(index) {
    if (squares[index] || winner || isDraw) {
      return;
    }

    const nextSquare = squares.slice();
    nextSquare[index] = isNext ? 'X' : 'O';

    setSquares(nextSquare);
    setIsNext(!isNext);
  }

  useEffect(() => {
    if (winner) {
      toast.success(`Felicitări! Jucătorul ${winner} a câștigat!`);
    } else if (isDraw) {
      toast.warning("Egalitate!");
    }
  }, [winner, isDraw]);

  function calculateWinner(squares) {
    for (let position of winnerPossitions) {
      const [a, b, c] = position;

      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }

    return null;
  }

  function handleRestartGame() {
    setSquares(Array(9).fill(null));
    setIsNext(true);
  }

  return (
    <div className="bg-gray-400 h-screen flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg  shadow-md max-w-md w-full">
        <h1 className="text-3xl font-bold mb-5 text-center">
          Tic Tac Toe
        </h1>

        <div className="grid grid-cols-3 gap-4 text-center">
          {squares.map((square, index) => <button className="square bg-gray-200" key={index} onClick={() => handleOnPlay(index)}>{square || ""}</button>)}
        </div>


        <div className="flex justify-center mt-4">
          {(winner || isDraw) && <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none" onClick={handleRestartGame}>
            Restart
          </button>}
        </div>
      </div>

      <ToastContainer />
    </div>
  )
}

export default App
