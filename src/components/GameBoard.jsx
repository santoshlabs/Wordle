import Row from "./Row";
import { MAX_GUESSES } from "../utils/evaluate";

export default function GameBoard({ pastGuesses, currentGuess, solutionWord, shake }) {
  return (
    <div className="board" role="grid" aria-label="Wordle game board">
      {Array.from({ length: MAX_GUESSES }, (_, i) => {
        if (i < pastGuesses.length) {
          return <Row key={i} guess={pastGuesses[i]} solution={solutionWord} submitted />;
        }
        if (i === pastGuesses.length) {
          return <Row key={i} guess={currentGuess} shake={shake} />;
        }
        return <Row key={i} />;
      })}
    </div>
  );
}
