import React from 'react';
import Hole from './Hole';

function GameBoard({ numHoles, gridSize, activeMoles, whackedMoles, onWhack }) {
  return (
    <div className="game-board" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
      {Array.from({ length: numHoles }, (_, i) => (
        <Hole
          key={i}
          index={i}
          isActive={activeMoles.has(i)}
          isWhacked={whackedMoles.has(i)}
          onWhack={onWhack}
        />
      ))}
    </div>
  );
}

export default GameBoard;
