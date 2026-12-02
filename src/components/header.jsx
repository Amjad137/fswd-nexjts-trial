import SearchBar from './search-bar';

export default function Header({ searchKey, onSearchChange }) {
  return (
    <header className='flex w-2xl justify-between items-center gap-6 mt-2 p-4 pt-2 pb-2 border border-blue-500 rounded-3xl shadow-lg'>
      <h1 className='font-light'>DevZee Library</h1>

      <SearchBar searchKey={searchKey} onSearchChange={onSearchChange} />
      <nav className='space-x-4'>
        <a href='#'>Home</a>
        <a href='#'>Books</a>
        <a href='#'>About</a>
      </nav>
    </header>
  );
}
