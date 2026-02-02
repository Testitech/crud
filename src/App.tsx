import React, { useState } from "react";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";

interface Item {
  id: number;
  name: string;
}

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [newItemName, setNewItemName] = useState("");
  const [editingItemId, setEditingItemId] = useState<Item | null>(null);

  const createItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: Item = {
      id: Date.now(),
      name: newItemName.trim(),
    };

    setItems([...items, newItem]);
    setNewItemName("");
  };

  const editItem = (id: number, newName: string) => {
    setItems(
      items.map((item) => (item.id === id ? { ...item, name: newName } : item)),
    );
  };

  const deleteItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-svh space-y-10 bg-teal-50">
      <h1 className="font-bold md:text-4xl text-3xl text-stone-900 text-center">
        CRUD Operations with React.tsx
      </h1>

      <form onSubmit={createItem}>
        <Input
          type="text"
          placeholder="Add Items"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
        />
        <Button type="submit" className="mt-6 cursor-pointer">
          Add Items
        </Button>
      </form>

      <ul className="space-y-2">
        {items.map((index) => (
          <li
            key={index.id}
            className="flex justify-between items-center space-x-28 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="font-medium">{index.name}</span>
            <div className="flex gap-3">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setEditingItemId(index);
                  setNewItemName(index.name);
                }}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => deleteItem(index.id)}
              >
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>

      {editingItemId && (
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-3 mt-6 space-y-4">
          <h1 className="font-semibold text-sm">Edit User</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              editItem(editingItemId.id, newItemName);
              setEditingItemId(null);
              setNewItemName("");
            }}
            className="space-y-3"
          >
            <Input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              autoFocus
              required
            />
            <div className="flex gap-3">
              <Button type="submit">Update Item</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditingItemId(null);
                  setNewItemName("");
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
