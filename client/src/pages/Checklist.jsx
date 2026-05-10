import React, { useState } from "react";

const Checklist = () => {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Clothing");

  // Add Item
  const addItem = () => {
    if (!text.trim()) return;

    const newItem = {
      id: Date.now(),
      text,
      category,
      checked: false,
    };

    setItems([...items, newItem]);
    setText("");
  };

  // Toggle Packed Status
  const toggleCheck = (id) => {
    const updatedItems = items.map((item) =>
      item.id === id
        ? { ...item, checked: !item.checked }
        : item
    );

    // unchecked first, checked last
    updatedItems.sort((a, b) => a.checked - b.checked);

    setItems(updatedItems);
  };

  // Remove Item
  const removeItem = (id) => {
    const filteredItems = items.filter(
      (item) => item.id !== id
    );

    setItems(filteredItems);
  };

  // Reset Checklist
  const resetChecklist = () => {
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-editorial-cream px-6 py-10">
      <div className="max-w-3xl mx-auto">
        
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-5xl font-black tracking-tight text-editorial-ink">
            Packing Checklist
          </h1>

          <p className="text-editorial-gray mt-2">
            Organize your essentials before your journey.
          </p>
        </div>

        {/* Add Item Section */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            
            {/* Input */}
            <input
              type="text"
              placeholder="Add checklist item..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-300 rounded-xl px-4 py-3"
            >
              <option>Clothing</option>
              <option>Documents</option>
              <option>Electronics</option>
              <option>Toiletries</option>
              <option>Accessories</option>
            </select>

            {/* Add Button */}
            <button
              onClick={addItem}
              className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              Add
            </button>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleCheck(item.id)}
                  className="w-5 h-5"
                />

                {/* Text + Category */}
                <div>
                  <p
                    className={`text-lg font-medium ${
                      item.checked
                        ? "line-through text-gray-400"
                        : "text-black"
                    }`}
                  >
                    {item.text}
                  </p>

                  <span className="text-sm text-gray-500">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 font-medium hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Reset Button */}
        {items.length > 0 && (
          <div className="mt-10 flex justify-end">
            <button
              onClick={resetChecklist}
              className="border border-black px-6 py-3 rounded-xl hover:bg-black hover:text-white transition"
            >
              Reset Checklist
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checklist;