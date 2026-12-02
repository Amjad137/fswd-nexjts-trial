'use client';

import { Search, X } from 'lucide-react';
import { useState } from 'react';

export default function SearchBar() {
  const [searchKey, setSearchKey] = useState('');

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex gap-4 items-center border border-gray-400 rounded-3xl p-1'>
        <Search size={18} className=' text-gray-300' />
        <input
          type='text'
          placeholder='Search books'
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          className='focus-visible:border-none border-none'
        />
        {searchKey ? (
          <button
            className='hover:cursor-pointer'
            onClick={() => setSearchKey('')}
          >
            <X size={18} />
          </button>
        ) : null}
      </div>
      <span>You searched for: {searchKey}</span>
    </div>
  );
}
