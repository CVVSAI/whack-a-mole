import React from 'react';

function Hole({ index, isActive, isWhacked, onWhack }) {
  const handleClick = () => {
    onWhack(index);
  };

  return (
    <div 
      className={`hole ${isActive ? 'mole-up' : ''} ${isWhacked ? 'whacked' : ''}`}
      onClick={handleClick}
    >
      <div className="mole">
        {isWhacked ? '💫' : '🐹'}
      </div>
    </div>
  );
}

export default Hole;
