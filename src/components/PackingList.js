function Items({ item, onDeleteItem, onUpdateItem}) {
  return (
    <div>
      <button onClick={() => onUpdateItem(item.id)}>{item.packed ? "✅" : "⬜"}</button>
      <span style={item.packed ? {textDecoration: "line-through"}: {}}>
        {item.description} ({item.quantity})
      </span>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </div>
  );
}

export default function PackingList({ itemsProp, onDeleteItem, onUpdateItem }) {
  return (
    <div className="list">
      <ul>
        {itemsProp.map((item) => (
          <li key={item.id}>
            <Items item={item} onDeleteItem={onDeleteItem} onUpdateItem={onUpdateItem} />
          </li>
        ))}
      </ul>
    </div>
  );
}