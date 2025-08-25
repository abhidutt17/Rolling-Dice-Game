# 🎲 Rolling Dice Game

A fun and interactive two-player dice game built with HTML, CSS, and JavaScript. Players take turns rolling the dice across three rounds to determine the ultimate winner!

## 🎯 How to Play

1. **Game Setup**: The game starts with Player 1 as the active player
2. **Rolling**: Click the "Roll Dice" button to roll the dice
3. **Turns**: Players alternate turns each roll
4. **Scoring**: 
   - Each player rolls once per round
   - The player with the higher roll wins the round
   - Ties result in no points for that round
5. **Winning**: After 3 rounds, the player with the highest total score wins!

## ✨ Features

- **Visual Dice Animation**: Realistic dice rolling animation
- **Round Tracking**: Clear display of current round and player turn
- **Score Visualization**: Color-coded results (green for win, red for loss, gray for tie)
- **Responsive Design**: Clean UI with attractive purple theme
- **Game Reset**: Play again button to restart the game

## 🖼️ Screenshots

### Game in Progress
![Game in Progress](images/Screenshot%202025-08-25%20at%208.35.13%E2%80%AFpm.png)

### Game Results
![Game Results](images/Screenshot%202025-08-25%20at%208.37.29%E2%80%AFpm.png)

## 🛠️ Technical Details

### Files Structure
```
rolling-dice-game/
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # Game logic and functionality
├── README.md       # This documentation
├── dice-1.png      # Dice face 1
├── dice-2.png      # Dice face 2
├── dice-3.png      # Dice face 3
├── dice-4.png      # Dice face 4
├── dice-5.png      # Dice face 5
├── dice-6.png      # Dice face 6
├── dice-roll.gif   # Dice rolling animation
└── images/         # Screenshots
    ├── Screenshot 2025-08-25 at 8.35.13 pm.png
    └── Screenshot 2025-08-25 at 8.37.29 pm.png
```

### Technologies Used
- **HTML5**: Semantic structure and game layout
- **CSS3**: Styling, animations, and responsive design
- **JavaScript**: Game logic, DOM manipulation, and event handling
- **Google Fonts**: Oswald and Fira Sans fonts for typography

### Key JavaScript Functions
- `rollBtn.addEventListener()`: Handles dice rolling and game progression
- `setActivePlayer()`: Manages player turn highlighting
- `renderResultPanel()`: Displays final game results
- `resetGame()`: Resets the game to initial state

## 🚀 Getting Started

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Click the "Roll Dice" button to start playing!
4. Enjoy the game with a friend

## 🎨 Customization

You can easily customize the game by:
- Changing colors in `style.css`
- Modifying the number of rounds in `script.js` (ROUNDS_MAX variable)
- Adding more players by extending the JavaScript logic
- Customizing the dice images

## 📝 License

This project is open source and available under the MIT License.

---

**Happy Rolling!** 🎲
