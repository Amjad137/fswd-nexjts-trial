import {Search,RotateCcw} from 'lucide-react';

export default function SearchForm({
  searchValue,
  onSearchChange,
  onSearch,
  onClear,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form onSubmit={handleSubmit} className='flex gap-3'>
      <input
        type='text'
        placeholder='Search by title, author, or category...'
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        className='rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
      />

      <button type='submit'className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-medium">
        <Search size={15} />
        Search</button>
      
      <button type='button' onClick={onClear} 
      className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-medium"
      >
        <RotateCcw size={16} />
        Clear
      </button>
    </form>
  );
}
