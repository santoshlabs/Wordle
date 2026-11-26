export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

/**
 * Evaluate a guess against the solution using the classic two-pass algorithm.
 * Returns an array of 'correct' | 'present' | 'absent' (one per letter).
 * Pass 1 marks exact matches and counts the remaining solution letters.
 * Pass 2 marks 'present' only while unmatched copies of that letter remain,
 * which handles duplicate letters correctly.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill("absent");
  const remaining = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") continue;
    if (remaining[guess[i]] > 0) {
      result[i] = "present";
      remaining[guess[i]]--;
    }
  }
  return result;
}

const PRIORITY = { absent: 1, present: 2, correct: 3 };

/** Build a { LETTER: status } map for the on-screen keyboard. Best status wins. */
export function buildKeyStatuses(pastGuesses, solution) {
  const map = {};
  pastGuesses.forEach((guess) => {
    evaluateGuess(guess, solution).forEach((status, i) => {
      const letter = guess[i];
      if (!map[letter] || PRIORITY[status] > PRIORITY[map[letter]]) {
        map[letter] = status;
      }
    });
  });
  return map;
}
