import React, { useMemo } from 'react';

// Step 2: useMemo
// Problem: Expensive calculations run on every render, even if dependencies haven't changed.
// Solution: Use useMemo to memoize the result of the calculation.
// Analogy: Like caching a complex recipe - you don't re-cook it every time you serve it, only when ingredients change.

const ExpensiveList = ({ items, filter }) => {
  // Simulate an expensive operation: filtering and sorting a large array
  const filteredItems = useMemo(() => {
    console.log('Expensive calculation running...'); // Log to show when calculation happens

    // Simulate expensive operation with pure computation
    for (let i = 0; i < 100000; i++) {
      Math.sin(i) * Math.cos(i); // Pure computation to simulate expense
    }

    return items
      .filter(item => item.toLowerCase().includes(filter.toLowerCase()))
      .sort();
  }, [items, filter]); // Only re-run when items or filter change

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Step 2: useMemo</h2>
      <input
        type="text"
        placeholder="Filter items..."
        value={filter}
        onChange={() => {/* This will be handled in parent */}}
        className="w-full p-2 border rounded mb-2"
        readOnly // Make it read-only for demo
      />
      <p className="mb-2">Filtered items ({filteredItems.length}):</p>
      <ul className="list-disc list-inside max-h-40 overflow-y-auto">
        {filteredItems.slice(0, 10).map((item, index) => (
          <li key={index} className="text-sm">{item}</li>
        ))}
        {filteredItems.length > 10 && <li className="text-sm text-gray-500">...and {filteredItems.length - 10} more</li>}
      </ul>
      <p className="text-sm text-gray-600 mt-2">
        Check console: Without useMemo, filtering would run on every render.
      </p>
    </div>
  );
};

export default ExpensiveList;
