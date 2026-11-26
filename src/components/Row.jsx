import Tile from "./Tile";
import { evaluateGuess, WORD_LENGTH } from "../utils/evaluate";

/**
 * guess: string to display (may be partial when it is the active row)
 * solution: provided only for submitted rows so tiles get colored
 */
export default function Row({ guess = "", solution, submitted = false, shake = false }) {
  const statuses = submitted ? evaluateGuess(guess, solution) : [];
  return (
    <div className={`row${shake ? " shake" : ""}`}>
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <Tile
          key={i}
          index={i}
          letter={guess[i] || ""}
          status={statuses[i] || ""}
          filled={!!guess[i]}
        />
      ))}
    </div>
  );
}
