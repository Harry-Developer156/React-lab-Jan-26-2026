import React from 'react';

// Step 3: useCallback
// Problem: Functions passed as props create new references on every render, causing child re-renders.
// Solution: Use useCallback to memoize the function reference.
// Analogy: Like giving someone a stable phone number instead of a new one every time you call.

const Button = React.memo(({ onClick, label }) => {
  console.log('Button component re-rendered'); // Log to show re-render behavior

  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
    >
      {label}
    </button>
  );
});

export default Button;
