const VALID_ICONS = new Set(["star", "coin", "block", "mushroom", "shell", "pipe"]);

export default function MarioIcon({ name, className = "" }) {
  const safeName = VALID_ICONS.has(name) ? name : "star";
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${safeName}`} />
    </svg>
  );
}
