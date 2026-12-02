
import { useState } from "react";

// Initial packing items
//const initialItems = [
  //{ id: 1, description: "Shirt", quantity: 5, packed: false },
  //{ id: 2, description: "Pants", quantity: 2, packed: true },
//];

function Logo() {
  return <h1>My Travel List</h1>;
}

function Form({ setItemsProp }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false
    };

    handleAddItem(newItem);

    setDescription("");
    setQuantity(1);
  }

  function handleAddItem(item) {  
    setItemsProp((prevItems) => [...prevItems, item]);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>

       <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>
      <input type="text" placeholder="Item name..." value={description} onChange={(e) => setDescription(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}

function Items({ item, onDeleteItem, onUpdateItem}) {
  return (
    <div>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
      <span style={item.packed ? {textDecoration: "line-through"}: {}}>
        {item.description} ({item.quantity})
      </span>
      <button onClick={() => onUpdateItem(item.id)}>{item.packed ? "✅" : "⬜"}</button>
    </div>
  );
}

function PackingList({ itemsProp, onDeleteItem, onUpdateItem }) {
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

function Stats({ itemsProp }) {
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

function App() {
  const [items, setItems] = useState([]);

  function handleDeleteItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  function handleUpdateItem(id) {
    setItems((prevItems) => prevItems.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item)));
  }

  return (
    <div className="app">
      <Logo />
      <Form setItemsProp={setItems} />
      <PackingList 
        itemsProp={items} 
        onDeleteItem={handleDeleteItem}
        onUpdateItem={handleUpdateItem}
      />
      <Stats itemsProp={items} />
    </div>
  );
}

export default App;
