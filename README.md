# 🔨 Whack-a-Mole Game

A fully functional Whack-a-Mole game built with React and GitHub Copilot for the WhatTheHack hackathon.

## 🎮 Features

- **Dynamic Grid Sizes**: Choose between 3x3, 4x4, or 5x5 grids
- **Real-time Score Tracking**: Track your hits with live score updates
- **30-Second Timer**: Race against the clock
- **Random Mole Spawning**: Moles appear randomly at intervals
- **Responsive Design**: Works on different screen sizes
- **Visual Feedback**: Animated mole whacking with visual effects
- **Game Over Screen**: Shows final score with replay option

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Access the game at: `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🎯 How to Play

1. Select your preferred grid size (3x3, 4x4, or 5x5)
2. Click **Start Game**
3. Click on the moles (🐹) as they pop up from the holes
4. Try to get the highest score in 30 seconds!

## 🏗️ Project Structure

```
whack-a-mole-react/
├── src/
│   ├── components/
│   │   ├── GameBoard.jsx    # Game grid container
│   │   ├── Hole.jsx          # Individual hole with mole
│   │   ├── GameInfo.jsx      # Score, timer, and grid selector
│   │   ├── Controls.jsx      # Start and reset buttons
│   │   └── GameOver.jsx      # Game over modal
│   ├── App.jsx               # Main game logic
│   ├── App.css               # Game styling
│   ├── index.css             # Global styles
│   └── main.jsx              # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🛠️ Built With

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS Grid & Flexbox** - Layout
- **React Hooks** - State management (useState, useEffect, useCallback)

## 💡 Key Implementation Details

### State Management
- `score` - Current game score
- `timeLeft` - Countdown timer
- `isGameActive` - Game running status
- `gridSize` - Selected grid size (3, 4, or 5)
- `activeMoles` - Set of currently visible moles
- `whackedMoles` - Set of recently hit moles (for animation)

### Game Logic
- Moles spawn every 800ms at random positions
- Each mole stays visible for 1500ms
- Grid size is dynamic and can be changed before game starts
- Score increases by 1 for each successful hit

## 📝 GitHub Copilot Challenges

This project was built as part of a hackathon demonstrating GitHub Copilot capabilities:

### Challenge 1: Building with Copilot
- ✅ Created complete game with Copilot assistance
- ✅ Demonstrated 3+ interaction styles
- ✅ Used strategic prompting techniques

### Challenge 2: Prompt Engineering
- ✅ Applied "Start General, Then Get Specific"
- ✅ Broke complex tasks into simple steps
- ✅ Provided examples for better results
- ✅ Used constraint-based prompting
- ✅ Implemented dynamic grid sizing feature

### Challenge 3: MCP Integration
- ✅ Connected GitHub repository
- ✅ Created issues for planned features
- ✅ Configured GitHub MCP server

## 🎯 Planned Features (See Issues)

- 🎵 Sound effects for whacking moles
- 🏆 High score tracking and leaderboard
- 🎯 Difficulty levels (Easy, Medium, Hard)
- 📱 Improved mobile responsiveness
- ✨ Enhanced animations
- 🔥 Combo/streak system
- ⚡ Performance optimizations
- ⌨️ Keyboard navigation support

## 🤝 Contributing

Feel free to open issues for bugs or feature requests!

## 📄 License

MIT

---

**Built with ❤️ and GitHub Copilot**
