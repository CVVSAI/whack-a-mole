# React Whack-a-Mole Game

A fun and interactive Whack-a-Mole game built with React, featuring dynamic grid sizing and responsive design.

## 🎮 Game Features

- **Dynamic Grid Sizes**: Choose between 3x3, 4x4, or 5x5 grids
- **Score Tracking**: Real-time score counter for successful hits
- **30-Second Timer**: Countdown timer with visual feedback (turns red in last 10 seconds)
- **Responsive Design**: Works seamlessly on different screen sizes
- **Modern UI**: Beautiful gradient design with smooth animations
- **Game Over Screen**: Displays final score with option to play again

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The game will be available at `http://localhost:5173`

## 📂 Project Structure

```
src/
├── components/
│   ├── GameBoard.jsx    # Grid of holes
│   ├── Hole.jsx         # Individual hole with mole
│   ├── GameInfo.jsx     # Score, timer, and grid selector
│   ├── Controls.jsx     # Start and reset buttons
│   └── GameOver.jsx     # Game over modal
├── App.jsx              # Main game logic
├── App.css              # Game styling
└── index.css            # Global styles
```

## 🎯 Challenge 1: Building the Game with GitHub Copilot

### How the Game Functions

The Whack-a-Mole game successfully implements all required features:
- ✅ **Game Board**: Dynamic grid where moles appear randomly
- ✅ **Random Mole Display**: Moles pop up at 800ms intervals for 1500ms duration
- ✅ **Whack Mechanism**: Players click moles to increase score
- ✅ **Score Counter**: Prominently displayed at the top with real-time updates
- ✅ **Timer**: 30-second countdown that triggers game end

### How GitHub Copilot Assisted Development

#### 1. **Initial Project Setup**
- **Contribution**: Copilot helped generate the complete vanilla JavaScript version first (HTML/CSS/JS)
- **Specific Example**: When asked "I need to build a Whack-a-Mole game", Copilot suggested creating three separate files (index.html, style.css, script.js) with complete game logic including mole spawning, timer countdown, and score tracking.

#### 2. **React Migration**
- **Contribution**: Copilot assisted in converting the vanilla JS game to React components
- **Specific Example**: Copilot broke down the monolithic JavaScript into React components (GameBoard, Hole, GameInfo, Controls, GameOver) and converted imperative DOM manipulation to declarative React state management.

#### 3. **State Management**
- **Contribution**: Helped implement complex state logic with hooks
- **Specific Example**: Copilot suggested using `Set` data structures for tracking `activeMoles` and `whackedMoles` instead of arrays, which provided better performance for add/remove operations.

### Three Different Interaction Styles with GitHub Copilot

#### 1. **Natural Language Requests**
**Example**: "I am in a hackathon, and I need to build a Whack-a-mole game"
- Copilot interpreted this high-level request and generated a complete game implementation
- It understood the context (hackathon = need fast results) and recommended HTML/CSS/JavaScript as the best choice

#### 2. **Iterative Refinement**
**Example**: Started with "Let's implement a feature where we can allow user to increase the grid size"
- Then refined: "Make the grid size a dropdown so we can use that space for something else"
- Further refined: "Let's move the dropdown to top of page beside score and timer"
- Copilot adapted to each modification, maintaining code quality and consistency

#### 3. **Problem-Solving Through Conversation**
**Example**: "How to change the css for the grid because it extended all the components and I want to make it in a single line"
- Copilot analyzed the issue and provided a targeted CSS fix
- Changed `flex-direction: column` to `row` and adjusted spacing accordingly

### Strategies Used to Leverage Copilot

#### 1. **Context Setting**
- Started by mentioning "hackathon" to signal time constraints
- Specified "Success Criteria" to give Copilot clear requirements
- This helped Copilot prioritize essential features and suggest appropriate technologies

#### 2. **Incremental Development**
- Built vanilla version first, then migrated to React
- Added features one at a time (grid size, dropdown, layout adjustments)
- Each step validated before moving forward

#### 3. **Specific Feedback**
- Instead of saying "fix the layout", used precise descriptions: "decrease the size of holes so it can fit in page without scrolling down to start game"
- This specificity led to targeted solutions (reducing gaps from 20px to 12px, adjusting font sizes, compacting padding)

#### 4. **Technology Choices**
- Asked "which language is the best to implement it" before starting
- Copilot's recommendation (HTML/CSS/JS) aligned with hackathon needs
- Later migrated to React for better component organization

---

## 🎨 Challenge 2: Prompt Engineering & Feature Implementation

### New Feature: Dynamic Grid Size Selector

Successfully integrated a grid size selector that allows users to choose between 3x3, 4x4, or 5x5 game boards. The feature is disabled during active gameplay to prevent cheating.

### Prompt Engineering Techniques Demonstrated

#### 1. **Start General, Then Get Specific** ✅

**General Start**: 
> "Lets implement a feature where we can allow user to increase the grid size."

**Result**: Copilot generated three size buttons (3x3, 4x4, 5x5) with active state styling.

**Getting Specific**:
> "Make the grid size a dropdown so we can use that space for something else."

**Result**: Copilot converted buttons to a compact dropdown, saving screen real estate.

**More Specific**:
> "Lets move the dropdown to top of page beside score and timer."

**Result**: Copilot moved the selector to the GameInfo component and styled it to match the gradient design.

**Even More Specific**:
> "How to change the css for the grid... I want to make it in a single line than going 2 lines"

**Result**: Copilot changed flex-direction from column to row, making it inline.

**Impact**: Starting broad allowed exploration of options, then specificity refined the solution to exact requirements.

---

#### 2. **Break Complex Tasks Into Simpler Tasks** ✅

**Complex Task**: "Create a React Whack-a-Mole game with adjustable grid sizes"

**Broken Down Into**:
1. ✅ "Create the game in vanilla JS first" → Generated working prototype
2. ✅ "Implement it in React" → Migrated to component architecture
3. ✅ "Add grid size feature" → Created size selector UI
4. ✅ "Make it a dropdown" → Refactored UI component
5. ✅ "Move it to the top" → Restructured layout
6. ✅ "Fit on one screen" → Optimized spacing and sizing

**Impact**: Each subtask was manageable and testable. Breaking down the work prevented overwhelming Copilot and allowed for course corrections at each step.

---

#### 3. **Give Examples** ✅

**Example 1 - File Structure**:
> "Let's move all these folders into another file"

Copilot understood this meant organizing the vanilla version separately and created:
```
vanilla-version/
  ├── index.html
  ├── style.css
  └── script.js
```

**Example 2 - Grid Options**:
When asking for grid sizes, Copilot inferred from context (3x3 is standard Tic-Tac-Toe) and suggested:
- 3×3 (9 holes)
- 4×4 (16 holes)  
- 5×5 (25 holes)

**Example 3 - Visual Reference**:
> "beside score and timer" 

Copilot understood the existing layout pattern and matched the styling:
- Same gradient background
- Same border radius
- Same padding pattern
- Consistent font sizing

**Impact**: Examples helped Copilot understand desired patterns without explicit specifications.

---

#### 4. **Additional Technique: Progressive Refinement** ✅

**Technique**: Making small adjustments rather than requesting complete rewrites.

**Example Progression**:
1. "Decrease the size of holes" → Reduced gap from 20px to 12px
2. Visual check → Still too large
3. Copilot proactively reduced:
   - Container padding: 30px → 20px
   - Max width: 800px → 700px
   - Heading: 2.5em → 2em
   - Mole size: 3em → 2.5em
   - Margins throughout

**Impact**: Progressive refinement maintained working code at each step while incrementally improving the design. This approach is safer than requesting major overhauls.

---

### Before and After Comparison

#### Before Prompt Engineering:
- Single 3x3 grid only
- Fixed layout
- Buttons taking excessive space
- Required scrolling on smaller screens
- Components not optimized

#### After Prompt Engineering:
- ✅ Three grid size options (3x3, 4x4, 5x5)
- ✅ Compact dropdown selector
- ✅ Integrated into top info bar
- ✅ Fits on one screen without scrolling
- ✅ Responsive and optimized layout
- ✅ Disabled during gameplay (prevents exploits)
- ✅ Dynamic grid rendering based on size

---

## 🏆 Key Takeaways

### What Worked Well:
1. **Clear Requirements**: Providing success criteria upfront guided development
2. **Iterative Approach**: Small, testable changes led to robust solutions
3. **Specific Language**: Precise descriptions yielded precise solutions
4. **Conversational Flow**: Treating Copilot as a pair programmer created natural workflows

### Copilot Strengths Observed:
- **Pattern Recognition**: Understood React patterns (hooks, state management, props)
- **Consistency**: Maintained coding style across all components
- **Context Awareness**: Remembered previous decisions throughout the session
- **Multiple Solutions**: Offered different approaches when asked

### Best Practices Learned:
1. Start with working code, then enhance
2. Test each change before proceeding
3. Use specific measurements (20px vs "smaller")
4. Reference existing patterns ("like score and timer")
5. Break complex features into steps
6. Validate Copilot suggestions before applying

---

## 🎓 Skills Demonstrated

- ✅ React component architecture
- ✅ React hooks (useState, useEffect, useCallback)
- ✅ State management with complex data types (Set)
- ✅ CSS Grid and Flexbox layouts
- ✅ Responsive design principles
- ✅ User experience optimization
- ✅ Performance considerations
- ✅ Prompt engineering techniques
- ✅ Iterative development methodology
- ✅ Effective collaboration with AI tools

---

## 📝 Development Timeline

1. **Initial Requirements**: Received Whack-a-Mole game specifications
2. **Technology Selection**: Consulted Copilot for best language choice
3. **Vanilla Prototype**: Built HTML/CSS/JavaScript version
4. **React Migration**: Converted to component-based architecture
5. **Feature Addition**: Implemented dynamic grid sizing
6. **UI Refinement**: Optimized layout and spacing
7. **Documentation**: Created comprehensive README

**Total Development Time**: ~45 minutes with GitHub Copilot assistance

---

## 🔮 Future Enhancements

Potential features to explore with Copilot:
- Difficulty levels (faster mole spawning)
- High score persistence (localStorage)
- Sound effects and animations
- Multiplayer mode
- Power-ups and special moles
- Progressive difficulty (increases over time)
- Accessibility features (keyboard controls)

---

## 📄 License

MIT License - Feel free to use this project for learning and hackathons!

---

**Built with ❤️ and GitHub Copilot for WhatTheHack**
