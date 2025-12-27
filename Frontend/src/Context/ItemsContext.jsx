import { createContext, useContext, useEffect, useState } from "react";

export const ItemsContext = createContext();
export const useItems = () => useContext(ItemsContext);

function ItemsProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("access"));

  // 🔹 Fetch todos
  const fetchItems = async () => {
    if (!token) {
      setItems([]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/todos/", {
        headers: { Authorization: `Bearer ${token}` },
      });

      let data;
      try {
        data = await res.json();
      } catch (err) {
        const text = await res.text();
        console.error("Failed to parse todos JSON:", text);
        setItems([]);
        return;
      }

      if (!res.ok || !Array.isArray(data)) {
        console.error("Failed to fetch todos:", data);
        setItems([]);
        return;
      }

      setItems(data);
    } catch (err) {
      console.error("Network error while fetching todos:", err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Add todo
  const addItem = async ({ title, description }) => {
    try {
        const res = await fetch("http://127.0.0.1:8000/api/todos/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ title, description }), // ✅ match backend field
        });

        const newItem = await res.json();

        if (!res.ok) {
            console.error("Backend returned error:", newItem);
            return;
        }

        setItems((prev) => [...prev, newItem]); // ✅ Add new item from backend
    } catch (err) {
        console.error("Network error:", err);
    }
};

  // 🔹 Delete todo
  const removeItem = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/todos/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("Failed to delete todo");
        return;
      }

      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Network error while deleting todo:", err);
    }
  };


const modifyItem = async (id, updatedFields) => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/todos/${id}/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedFields),
    });

    // Only try to parse JSON if content exists
    const text = await res.text();
    if (!text) {
      console.error("Backend returned empty response");
      return;
    }

    const updatedItem = JSON.parse(text);

    if (!res.ok) {
      console.error("Backend returned error while modifying todo:", updatedItem);
      return;
    }

    setItems((prev) => prev.map((item) => (item.id === id ? updatedItem : item)));
  } catch (err) {
    console.error("Network error while modifying todo:", err);
  }
};




  useEffect(() => {
    fetchItems();
  }, [token]);

  return (
    <ItemsContext.Provider
      value={{
        items,
        loading,
        addItem,
        removeItem,
        modifyItem,
        setToken,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
}

export default ItemsProvider;
