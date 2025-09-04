import { GoDot } from "react-icons/go";

export default function Dots({ current, total, onDotClick }) {
  const maxVisible = 7;
  let start = 1;

  if (total > maxVisible) {
    if (current <= 4) {
      start = 1;
    } else if (current >= total - 3) {
      start = total - maxVisible + 1;
    } else {
      start = current - 3;
    }
  }

  const visibleDots = Array.from({ length: Math.min(maxVisible, total) }, (_, i) => start + i);

  return (
    <div className="dots-panel">
      {visibleDots.map(id => (
        <GoDot
          key={id}
          size={24}
          style={{
            margin: "0 4px",
            cursor: "pointer",
            color: id === current ? "black" : "gray",
          }}
          onClick={() => onDotClick(id)}
        />
      ))}
    </div>
  );
}