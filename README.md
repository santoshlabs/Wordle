# Wordle Clone (React + Vite)

## Run
```
npm install
npm run dev
```
Open the URL printed in the terminal (usually http://localhost:5173).

## Structure
- `src/hooks/useWordle.js` – all game state (solutionWord, currentGuess, pastGuesses, gameStatus) and input handling
- `src/utils/evaluate.js` – green/yellow/gray evaluation (handles duplicate letters) and keyboard color map
- `src/components/` – GameBoard, Row, Tile, Keyboard, Modal
- `src/styles.css` – conditional `.correct` / `.present` / `.absent` classes
