import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import GameInfo from './components/GameInfo';
import Controls from './components/Controls';
import GameOver from './components/GameOver';
import './App.css';

const GAME_DURATION = 30;
const MOLE_APPEAR_INTERVAL = 800;
const MOLE_VISIBLE_TIME = 1500;

function App() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isGameActive, setIsGameActive] = useState(false);
  const [activeMoles, setActiveMoles] = useState(new Set());
  const [whackedMoles, setWhackedMoles] = useState(new Set());
  const [showGameOver, setShowGameOver] = useState(false);
  const [gridSize, setGridSize] = useState(3);
  
  const numHoles = gridSize * gridSize;

  // Spawn mole
  const spawnMole = useCallback(() => {
    if (!isGameActive) return;

    const availableHoles = Array.from({ length: numHoles }, (_, i) => i)
      .filter(i => !activeMoles.has(i) && !whackedMoles.has(i));

    if (availableHoles.length === 0) return;

    const randomHole = availableHoles[Math.floor(Math.random() * availableHoles.length)];
    
    setActiveMoles(prev => new Set([...prev, randomHole]));

    setTimeout(() => {
      setActiveMoles(prev => {
        const newSet = new Set(prev);
        newSet.delete(randomHole);
        return newSet;
      });
    }, MOLE_VISIBLE_TIME);
  }, [isGameActive, activeMoles, whackedMoles, numHoles]);

  // Game timer
  useEffect(() => {
    if (!isGameActive) return;

    const countdown = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(countdown);
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [isGameActive]);

  // Mole spawner
  useEffect(() => {
    if (!isGameActive) return;

    const spawner = setInterval(spawnMole, MOLE_APPEAR_INTERVAL);
    return () => clearInterval(spawner);
  }, [isGameActive, spawnMole]);

  const startGame = () => {
    setIsGameActive(true);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setActiveMoles(new Set());
    setWhackedMoles(new Set());
    setShowGameOver(false);
  };

  const endGame = () => {
    setIsGameActive(false);
    setActiveMoles(new Set());
    setWhackedMoles(new Set());
    setShowGameOver(true);
  };

  const resetGame = () => {
    setIsGameActive(false);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setActiveMoles(new Set());
    setWhackedMoles(new Set());
    setShowGameOver(false);
  };

  const whackMole = (holeIndex) => {
    if (!isGameActive || !activeMoles.has(holeIndex) || whackedMoles.has(holeIndex)) {
      return;
    }

    setWhackedMoles(prev => new Set([...prev, holeIndex]));
    setActiveMoles(prev => {
      const newSet = new Set(prev);
      newSet.delete(holeIndex);
      return newSet;
    });
    setScore(prev => prev + 1);

    setTimeout(() => {
      setWhackedMoles(prev => {
        const newSet = new Set(prev);
        newSet.delete(holeIndex);
        return newSet;
      });
    }, 300);
  };

  const playAgain = () => {
    resetGame();
    setTimeout(startGame, 100);
  };
  
  const handleGridSizeChange = (newSize) => {
    if (!isGameActive) {
      setGridSize(newSize);
    }
  };

  return (
    <div className="container">
      <h1>🔨 Whack-a-Mole 🔨</h1>
      
      <GameInfo 
        score={score} 
        timeLeft={timeLeft}
        gridSize={gridSize}
        onGridSizeChange={handleGridSizeChange}
        isGameActive={isGameActive}
      />
      
      <GameBoard 
        numHoles={numHoles}
        gridSize={gridSize}
        activeMoles={activeMoles}
        whackedMoles={whackedMoles}
        onWhack={whackMole}
      />
      
      <Controls 
        onStart={startGame}
        onReset={resetGame}
        isGameActive={isGameActive}
      />
      
      {showGameOver && (
        <GameOver 
          finalScore={score}
          onPlayAgain={playAgain}
        />
      )}
    </div>
  );
}

export default App;
