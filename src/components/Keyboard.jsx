const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

export default function Keyboard({ keyStatuses, onKey, disabled }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, r) => (
        <div className="keyboard-row" key={r}>
          {row.map((k) => {
            const wide = k === "ENTER" || k === "BACKSPACE";
            const status = keyStatuses[k] || "";
            return (
              <button
                key={k}
                type="button"
                disabled={disabled}
                className={`key ${status}${wide ? " wide" : ""}`}
                onClick={(e) => {
                  onKey(k);
                  e.currentTarget.blur(); // keep Enter from re-triggering the button
                }}
                aria-label={k === "BACKSPACE" ? "Backspace" : k === "ENTER" ? "Enter" : k}
              >
                {k === "BACKSPACE" ? "⌫" : k}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
