export default function Modal({ status, solution, guesses, onRestart }) {
  const won = status === "WON";
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{won ? "You got it!" : "Game over"}</h2>
        {won ? (
          <p>
            You solved it in {guesses} {guesses === 1 ? "guess" : "guesses"}.
          </p>
        ) : (
          <p>The word was:</p>
        )}
        <div className="solution">{solution}</div>
        <button className="primary" onClick={onRestart} autoFocus>
          Play again
        </button>
      </div>
    </div>
  );
}
