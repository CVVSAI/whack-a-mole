import React from 'react';

function GameOver({ finalScore, onPlayAgain }) {
  return (
    <div className="game-over">
      <h2>Game Over!</h2>
      <p>Final Score: <span id="finalScore">{finalScore}</span></p>
      <button className="btn" onClick={onPlayAgain}>
        Play Again
      </button>
    </div>
  );
}

export default GameOver;
