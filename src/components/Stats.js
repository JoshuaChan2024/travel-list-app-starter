export default function Stats({ itemsProp }) {
  const numItems = itemsProp.length;
  const numPacked = itemsProp.filter((item) => item.packed).length;
  const percentage = numItems === 0 ? 0 : Math.round((numPacked / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        You have {numItems} items in the list. You already packed {numPacked} ({percentage}%).
      </em>
    </footer>
  );
}