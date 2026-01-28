import React from 'react';

function Controls({ onStart, onReset, isGameActive }) {
  return (
    <div className="controls">
      <button 
        className="btn" 
        onClick={onStart}
        disabled={isGameActive}
      >
        Start Game
      </button>
      <button 
        className="btn" 
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
}

export default Controls;
