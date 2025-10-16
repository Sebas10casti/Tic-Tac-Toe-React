import Board from "./Board";
import { useState } from "react";

function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const currentSquares = history[currentMove];
  const player = currentMove % 2 === 0 ? "player1" : "player2";

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  const moves = history.map((squares, move) => {
    let description;
    let location = '';
    
    if (move > 0) {
      const prevSquares = history[move - 1];
      let changedIndex = -1;
      for (let i = 0; i < squares.length; i++) {
        if (squares[i] !== prevSquares[i]) {
          changedIndex = i;
          break;
        }
      }
      
      // Convertir índice a (columna, fila) - 1-indexed
      const col = (changedIndex % 3) + 1;
      const row = Math.floor(changedIndex / 3) + 1;
      location = ` (${col}, ${row})`;
      
      description = `Ir al movimiento #${move}${location}`;
    } else {
      description = "Ir al inicio del juego";
    }

    // Si es el movimiento actual, mostrar texto en lugar de botón
    if (move === currentMove) {
      return (
        <li key={move} className="mb-2">
          <div className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-md font-semibold text-sm">
            Estás en el movimiento #{move}{location}
          </div>
        </li>
      );
    }

    return (
      <li key={move} className="mb-2">
        <button 
          onClick={() => jumpTo(move)}
          className="w-full text-left px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-all duration-200 font-medium text-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
        >
          {description}
        </button>
      </li>
    );
  });

  const sortedMoves = isAscending ? moves : [...moves].reverse();

  return (
    <div className="game">
      <div className="game-board">
        <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Tic-Tac-Toe
        </h1>
        <Board player={player} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Historial de Movimientos</h2>
        <button 
          onClick={() => setIsAscending(!isAscending)}
          className="w-full mb-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95"
        >
          Ordenar: {isAscending ? "Ascendente ↓" : "Descendente ↑"}
        </button>
        <ol className="space-y-1 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {sortedMoves}
        </ol>
      </div>
    </div>
  );
}

export default Game;
