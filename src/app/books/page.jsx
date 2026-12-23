/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import AddBookForm from '@/components/books/add-book-form';
import BookList from '@/components/books/book-list';
import { API_URL, Books } from '@/components/books/books';
import SearchForm from '@/components/books/search-form';
import { useEffect, useState } from 'react';

import {
  BookOpen,
  ArrowRight,
  Heart,
  BookSearch,
  LibraryBig,
  Search,
} from 'lucide-react';
import UIState from '@/components/ui/ui-state';

export default function Page() {
  const [books, setBooks] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchBooks = async () => {
    console.log('Fetching Books');
    //Exception Handling
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/books`);
      console.log('🚀 ~ fetchBooks ~ response:', response);
      if (!response.ok) {
        setError('Failed to fetch books');
        throw new Error('Failed to fetch books');
      }

      const data = await response.json();
      console.log('🚀 ~ fetchBooks ~ data:', data);
      setBooks(data);
      setError('');
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log("I'm running");
    fetchBooks();
  }, []);

  const handleSearch = () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    setTimeout(() => {
      const keyword = searchValue.trim();
      setAppliedSearch(keyword);
      setIsLoading(false);
    }, 3000);
  };

  const handleClear = () => {
    setIsLoading(false);
    setSearchValue('');
    setAppliedSearch('');
    setError('');
    setSuccess('');
  };

  const filteredBooks = books.filter((book) => {
    const keyword = appliedSearch.toLowerCase();

    return (
      book.title.toLocaleLowerCase().includes(keyword) ||
      book.author.toLocaleLowerCase().includes(keyword) ||
      book.category.toLocaleLowerCase().includes(keyword)
    );
  });

  return (
    <main className='w-full space-y-8 px-5 py-5'>
      {/* Header  */}
      <header>
        <h3 className='text-cyan-700 text-lg font-medium'>Our Collection</h3>
        <h1 className='text-6xl font-bold text-[#041E42]'>
          Manage Your <span className='text-cyan-500'>Books</span>
        </h1>
        <p className='mt-2 text-sm text-gray-500'>
          Add new books, search from our collection and keep track of available
          books.
        </p>
      </header>

      {/* SEARCH BAR */}
      <section className='mb-4 flex gap-4'>
        <div className='flex flex-1 items-center rounded-full border bg-white px-5'>
          <Search size={20} className='text-gray-500 ' />

          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder='Search by title, author, or category...'
            className='w-full border-none p-2 outline-none'
          />
        </div>

        <button
          onClick={handleSearch}
          className='rounded-full bg-blue-500 px-5 text-white hover:bg-cyan-500 transition'
        >
          Search
        </button>

        <button
          onClick={handleClear}
          className='rounded-full bg-blue-500 px-5 text-white hover:bg-cyan-500 transition'
        >
          Clear
        </button>

        <button className='flex items-center gap-2 rounded-full bg-blue-500 px-5 text-white hover:bg-cyan-500 transition'>
          <Search size={20} />
          Find Books
        </button>
      </section>

      {/* Add Book */}
      <section className='space-y-4'>
        {success && <UIState type='success' message={success} />}
        <AddBookForm />
      </section>

      {/* Book List */}
      <section className='space-y-5'>
        <div className='flex flex-col items-center justify-between'>
          <div className='flex gap-4 items-center w-full justify-between'>
            <div className='flex w-80 gap-2 p-4'>
              {' '}
              <BookOpen className='size-7 ' />
              <h2 className='text-2xl font-semibold'>Available Books</h2>{' '}
            </div>

            {!isLoading && !error && (
              <span className='text-sm text-gray-500'>
                {filteredBooks.length} results
              </span>
            )}
          </div>
          {isLoading ? (
            <UIState type='loading' message='Searching Books' />
          ) : error ? (
            <UIState type='error' message='error' />
          ) : filteredBooks.length === 0 ? (
            <UIState
              type='empty'
              message='No Books found, Try Another keyword'
            />
          ) : (
            <BookList Books={filteredBooks} />
          )}
        </div>
      </section>
    </main>
  );
}
