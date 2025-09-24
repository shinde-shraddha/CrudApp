import "./App.css";
import React,{useState,useEffect} from "react";


function App() {

  const [items,setItems] = useState([]);
  const [newItem,setNewItem] = useState("");
  const API_URL = "http://localhost:5000/api/items";

  useEffect(() =>{
    fetchItems();
  },[]);

  const fetchItems = async() =>{
    const res = await fetch(API_URL);
    const data = await res.json();
    setItems(data);
  }

  const addItem = async()=>{
    if(!newItem) return;
    await fetch(API_URL,{
      method:"POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newItem }),
    });
    setNewItem("");
    fetchItems();
  };

  const editItem = async (id, oldName) => {
    const newName = prompt("Edit item:", oldName);
    if (!newName) return;
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName }),
    });
    fetchItems();  // refresh list
  };

  const deleteItem = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchItems(); // refresh list
  };
  return (
    
    <div className="container">
      <h2>React CRUD Application</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button className="add" onClick={addItem}>Add</button>
      </div>

      {items.length === 0 ? (
  <p className="no-items">No items found. Please add some items.</p>
) : (
  <table>
    <thead>
      <tr>
        <th>Sr No</th>
        <th>Item Name</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {items.map((item, index) => (
        <tr key={item._id}>
          <td>{index + 1}</td>
          <td>{item.name}</td>
          <td>
            <button className="edit" onClick={() => editItem(item._id, item.name)}>Edit</button>
            <button className="delete" onClick={() => deleteItem(item._id)}>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)}


    </div>
  );
}

export default App;
