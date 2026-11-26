import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { pickRandomWord } from "../utils/words";
import { WORD_LENGTH, MAX_GUESSES, buildKeyStatuses } from "../utils/evaluate";

export default function useWordle() {
  const [solutionWord, setSolutionWord] = useState(() => pickRandomWord());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS"); // IN_PROGRESS | WON | LOST
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);
  const toastTimer = useRef(null);

  const showMessage = useCallback((text) => {
    setMessage(text);
    setShake(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setMessage("");
      setShake(false);
    }, 1400);
  }, []);

  const handleKey = useCallback(
    (rawKey) => {
      if (gameStatus !== "IN_PROGRESS") return; // halt input after game over

      const key = rawKey.length === 1 ? rawKey.toUpperCase() : rawKey;

      if (key === "ENTER") {
        if (currentGuess.length < WORD_LENGTH) {
          showMessage("Not enough letters");
          return;
        }
        const updated = [...pastGuesses, currentGuess];
        setPastGuesses(updated);
        setCurrentGuess("");
        if (currentGuess === solutionWord) {
          setGameStatus("WON");
        } else if (updated.length >= MAX_GUESSES) {
          setGameStatus("LOST");
        }
        return;
      }

      if (key === "BACKSPACE") {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord, showMessage]
  );

  // Physical keyboard. Listener is re-attached only when handleKey changes
  // and always cleaned up, so there are no duplicate listeners or render loops.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") e.preventDefault();
      if (e.key === "Enter" || e.key === "Backspace" || /^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key === "Enter" ? "ENTER" : e.key === "Backspace" ? "BACKSPACE" : e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const keyStatuses = useMemo(
    () => buildKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const restart = useCallback(() => {
    setSolutionWord(pickRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
    setShake(false);
  }, []);

  return {
    solutionWord, currentGuess, pastGuesses, gameStatus,
    keyStatuses, message, shake, handleKey, restart,
  };
}
