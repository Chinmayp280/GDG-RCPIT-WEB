export default function CoinPopLayer({ pops }) {
  return (
    <>
      {pops.map((pop) => (
        <span
          key={pop.id}
          className="ta-coin-pop"
          style={{ left: `${pop.x}px`, top: `${pop.y}px` }}
          aria-hidden="true"
        >
          {pop.label}
        </span>
      ))}
    </>
  );
}
