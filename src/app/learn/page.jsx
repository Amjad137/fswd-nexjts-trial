'use client';

import { useEffect, useState } from 'react';

export default function Page() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Type 1 - without a dependency array
  useEffect(() => {
    console.log('Component rendered');
  });

  // Type 2 - Empty Dependency array -> 1 time only
  useEffect(() => {
    console.log('Component mounted');
  }, []);

  // Type 3 - Dependency array has a value
  useEffect(() => {
    console.log('Count is changed', count);
  }, [count]);

  useEffect(() => {
    console.log('Count or name changed', count, name);
  }, [count, name]);

  useEffect(() => {
    console.log('Effect started');

    return () => {
      console.log('Clean executed');
    };
    // runs when the component unmounts
  }, [count]);

  return (
    <div className='flex flex-col gap-4'>
      <div>
        <h2>Counter</h2>

        <button
          className='bg-red-400 p-4 rounded-lg'
          onClick={() => setCount(count + 1)}
        >
          Increment: {count}
        </button>
      </div>
      <div>
        <h2>Student Name</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='border border-gray-100 '
        />
      </div>
    </div>
  );
}
