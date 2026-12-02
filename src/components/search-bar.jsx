import { Search } from 'lucide-react';

export default function SearchBar({ searchKey, onSearchChange }) {
  return (
    <div className='flex flex-col gap-2'>
      <div className='flex gap-4 items-center border border-gray-400 rounded-3xl p-1'>
        <Search size={18} className=' text-gray-300' />
        <input
          type='text'
          placeholder='Search books'
          value={searchKey}
          onChange={(event) => onSearchChange(event.target.value)}
          className='focus-visible:border-none border-none'
        />
      </div>
    </div>
  );
}
