import React from 'react';

function GameInfo({ score, timeLeft, gridSize, onGridSizeChange, isGameActive }) {
  return (
    <div className="game-info">
      <div className="score-container">
        <h2>Score: <span id="score">{score}</span></h2>
      </div>
      <div className="grid-size-selector">
        <label htmlFor="gridSize">Grid:</label>
        <select 
          id="gridSize"
          value={gridSize} 
          onChange={(e) => onGridSizeChange(Number(e.target.value))}
          disabled={isGameActive}
          className="grid-dropdown"
        >
          <option value={3}>3×3</option>
          <option value={4}>4×4</option>
          <option value={5}>5×5</option>
        </select>
      </div>
      <div className="timer-container">
        <h2>Time: <span id="timer" style={{ color: timeLeft <= 10 ? '#ff4444' : 'white' }}>{timeLeft}</span>s</h2>
      </div>
    </div>
  );
}

export default GameInfo;
