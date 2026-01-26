import React from 'react';

// Step 1: React.memo
// Problem: Child components re-render on every parent render, even if props haven't changed.
// Solution: Wrap component with React.memo to prevent unnecessary re-renders.
// Analogy: Like a memoized function that remembers previous results and skips computation if inputs are the same.

const Counter = React.memo(({ count, onIncrement }) => {
  console.log('Counter component re-rendered'); // Log to show re-render behavior

  return (
    <div className="p-4 border rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">Step 1: React.memo</h2>
      <p className="mb-2">Count: {count}</p>
      <button
        onClick={onIncrement}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Increment
      </button>
      <p className="text-sm text-gray-600 mt-2">
        Check console: Without React.memo, this would re-render on every parent update.
      </p>
    </div>
  );
});

export default Counter;
