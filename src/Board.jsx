import Square from './Square';
import { useMemo } from 'react';

function Board({player, squares, onPlay}) {
  const handleClick = (i) => {
    if(squares[i] || calculateWinner(squares)) return;

    const nextSquares = [...squares];
    nextSquares[i] = player === 'player1' ? 'X' : 'O';
    onPlay(nextSquares);
  };

  const clickHandlers = useMemo(
    () => Array.from({ length: 9 }, (_, i) => () => handleClick(i)),
    [squares, player, onPlay]
  );

  const result = calculateWinner(squares);
  const winningLine = result ? result.line : [];
  
  let status;
  if(result) {
    status = `Ganador: ${result.winner}`;
  } else if(squares.every(square => square !== null)) {
    status = `Empate - No hay ganador`;
  } else {
    status = `Siguiente jugador: ${player}`;
  }

  return (
    <>
      <div className="status">{status}</div>
      {[0, 1, 2].map(row => (
        <div className="board-row" key={row}>
          {[0, 1, 2].map(col => {
            const index = row * 3 + col;
            return (
              <Square
                key={index}
                value={squares[index]}
                onSquareClick={clickHandlers[index]}
                isWinning={winningLine.includes(index)}
              />
            );
          })}
        </div>
      ))}
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export default Board;
