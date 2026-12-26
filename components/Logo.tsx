// The Offline logo built in type, so it stays sharp at any size and the letters can be selected.
// Sizes match the logo file: plate 4:1, cap height 9.25% of its width, letters 4.17% apart.
export default function Logo({ as: Tag = "div" }: { as?: "h1" | "div" }) {
  return (
    <Tag className="logo">
      <span className="plate">
        <span className="word">OFFLINE</span>
      </span>
    </Tag>
  );
}
