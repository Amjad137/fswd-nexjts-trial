'use client';

import { Books } from '@/components/books/books';
import BookList from '@/components/books/list';
import { ArrowRight, Search, X } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [searchKey, setSearchKey] = useState('');
  const [books, setBooks] = useState(Books);

  const searchBooks = () => {
    const searchValue = searchKey.toLowerCase();
    const filteredBooks = Books.filter((book) =>
      book.title.toLowerCase().includes(searchValue),
    );
    setBooks(filteredBooks);
  };

  return (
    <div className='flex flex-col justify-between items-center gap-4'>
      {/* <Header /> */}

      <header className='flex w-2xl justify-between items-center gap-6 mt-2 p-4 pt-2 pb-2 border border-blue-500 rounded-3xl shadow-lg'>
        <h1 className='font-light'>DevZee Library</h1>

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
            <button onClick={searchBooks} className='hover:cursor-pointer'>
              <ArrowRight size={18} className='text-gray-400' />
            </button>
            {searchKey ? (
              <button
                className='hover:cursor-pointer'
                onClick={() => setSearchKey('')}
              >
                <X size={18} />
              </button>
            ) : null}
          </div>
        </div>
        <nav className='space-x-4'>
          <a href='#'>Home</a>
          <a href='#'>Books</a>
          <a href='#'>About</a>
        </nav>
      </header>

      <BookList Books={books} />
    </div>
  );
}
