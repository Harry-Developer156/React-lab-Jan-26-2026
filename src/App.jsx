import { useState, useCallback } from 'react';
import Counter from './components/Counter';
import ExpensiveList from './components/ExpensiveList';
import Button from './components/Button';
import './App.css';

function App() {
  // State for Step 1: React.memo
  const [count, setCount] = useState(0);
  const [parentCount, setParentCount] = useState(0);

  // State for Step 2: useMemo
  const [filter, setFilter] = useState('');
  const [listTrigger, setListTrigger] = useState(0);

  // Generate a large list of items for demonstration
  const items = Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`);

  // Step 3: useCallback
  // Problem: Without useCallback, this function creates a new reference on every render
  // Solution: useCallback memoizes the function reference
  const handleButtonClick = useCallback(() => {
    console.log('Button clicked!');
    setParentCount(prev => prev + 1);
  }, []);

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-center mb-8">
        React Performance Optimization Demo
      </h1>

      {/* Step 1: React.memo */}
      <div className="mb-8">
        <Counter count={count} onIncrement={() => setCount(c => c + 1)} />
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Parent State Trigger</h3>
          <p className="mb-2">Parent count: {parentCount}</p>
          <button
            onClick={() => setParentCount(c => c + 1)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Update Parent (triggers re-render)
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Click this to see if Counter re-renders (it shouldn't with React.memo).
          </p>
        </div>
      </div>

      {/* Step 2: useMemo */}
      <div className="mb-8">
        <ExpensiveList items={items} filter={filter} />
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Filter Control</h3>
          <input
            type="text"
            placeholder="Type to filter..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full p-2 border rounded mb-2"
          />
          <button
            onClick={() => setListTrigger(t => t + 1)}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            Trigger Parent Re-render ({listTrigger})
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Change filter to see expensive calculation run. Parent re-renders won't trigger it.
          </p>
        </div>
      </div>

      {/* Step 3: useCallback */}
      <div className="mb-8">
        <div className="p-4 border rounded-lg mb-4">
          <h2 className="text-xl font-bold mb-2">Step 3: useCallback</h2>
          <Button onClick={handleButtonClick} label="Click me!" />
          <p className="text-sm text-gray-600 mt-2">
            Check console: Button component should only re-render when its props change.
          </p>
        </div>
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Parent State Trigger</h3>
          <p className="mb-2">Parent count: {parentCount}</p>
          <button
            onClick={() => setParentCount(c => c + 1)}
            className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
          >
            Update Parent (triggers re-render)
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Click this to see if Button re-renders (it shouldn't with useCallback + React.memo).
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="p-4 bg-gray-100 rounded-lg">
        <h2 className="text-xl font-bold mb-2">How to Test Performance:</h2>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Open browser DevTools → Console to see re-render logs</li>
          <li>Click "Update Parent" buttons to trigger unnecessary re-renders</li>
          <li>Notice how optimized components avoid re-rendering</li>
          <li>Change the filter to see useMemo in action</li>
          <li>Check that expensive calculations only run when needed</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
