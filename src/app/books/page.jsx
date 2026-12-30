/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import BookList from '@/components/books/book-list';
import { API_URL } from '@/components/books/books';
import { useEffect, useState } from 'react';
import { BookOpen, Search, Plus, X, LibraryBig } from 'lucide-react';
import UIState from '@/components/ui/ui-state';
import Navbar from '@/components/books/nav-bar';
import Link from 'next/link';

export default function Page() {
  const [books, setBooks] = useState([]);
  const [totalBooks, setTotalBooks] = useState(0);
  const [searchValue, setSearchValue] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchBooks = async (searchQuery = '') => {
    try {
      setIsLoading(true);
      setError('');

      const params = new URLSearchParams();

      if (searchQuery) {
        params.set('searchKey', searchQuery);
      }

      const queryString = params.toString();

      const url = queryString
        ? `${API_URL}/books?${queryString}`
        : `${API_URL}/books`;

      const response = await fetch(url);

      if (!response.ok) throw new Error('Failed to fetch books');

      const data = await response.json();
      setBooks(data.books);
      setTotalBooks(data.totalBooks);
      setError('');
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSearch = () => {
    setIsLoading(true);
    setError('');
    setTimeout(() => {
      setAppliedSearch(searchValue.trim());
      setIsLoading(false);
    }, 1000);
  };

  const handleClear = () => {
    setIsLoading(false);
    setSearchValue('');
    setAppliedSearch('');
    setError('');
  };

  const filteredBooks = books.filter((book) => {
    const keyword = appliedSearch.toLowerCase();
    return (
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.category.toLowerCase().includes(keyword)
    );
  });

  return (
    <main className='min-h-screen w-full space-y-8 bg-slate-50 px-5 py-5'>
      <Navbar />

      {/* Header */}
      <header className='rounded-3xl bg-[#29204A] px-6 py-10 text-white shadow-md md:px-10'>
        <h3 className='font-medium text-cyan-300'>Our Collection</h3>
        <h1 className='mt-1 text-5xl font-bold md:text-6xl'>
          Manage Your <span className='text-cyan-400'>Books</span>
        </h1>
        <p className='mt-3 max-w-xl text-sm text-slate-300'>
          Add new books, search from our collection and keep track of available
          books.
        </p>

        <div className='mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm'>
          <LibraryBig size={18} className='text-cyan-300' />
          {books.length} books in collection
        </div>
      </header>

      {/* Search Bar */}
      <section className='flex flex-col gap-3 rounded-3xl border bg-white p-4 shadow-sm md:flex-row'>
        <div className='flex flex-1 items-center gap-2 rounded-full border bg-slate-50 px-5 focus-within:border-cyan-500 focus-within:bg-white'>
          <Search size={20} className='shrink-0 text-gray-400' />
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder='Search by title, author, or category...'
            className='w-full bg-transparent p-3 outline-none'
          />
          {searchValue && (
            <button
              onClick={handleClear}
              className='text-gray-400 hover:text-gray-700'
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button
          onClick={handleSearch}
          className='rounded-full bg-[#041E42] px-6 py-3 font-medium text-white transition hover:bg-cyan-600'
        >
          Search
        </button>

        <button
          onClick={handleClear}
          className='rounded-full border px-6 py-3 font-medium text-gray-600 transition hover:bg-slate-100'
        >
          Clear
        </button>

        <Link
          href='/books/create'
          className='flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-medium text-white shadow-md transition hover:bg-cyan-600'
        >
          <Plus size={20} />
          Add New Book
        </Link>
      </section>

      {/* Book List */}
      <section className='space-y-5 pb-10'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='rounded-full bg-cyan-100 p-2 text-cyan-700'>
              <BookOpen className='size-6' />
            </div>
            <h2 className='text-2xl font-semibold text-[#041E42]'>
              Available Books
            </h2>
          </div>

          {!isLoading && !error && (
            <span className='rounded-full bg-white px-4 py-1 text-sm text-gray-500 shadow-sm'>
              {filteredBooks.length} results
            </span>
          )}
        </div>

        {appliedSearch && !isLoading && (
          <p className='text-sm text-gray-500'>
            Results for{' '}
            <span className='font-semibold text-cyan-700'>
              &quot;{appliedSearch}&quot;
            </span>
          </p>
        )}

        {isLoading ? (
          <UIState type='loading' message='Searching Books' />
        ) : error ? (
          <UIState type='error' message={error} />
        ) : filteredBooks.length === 0 ? (
          <UIState type='empty' message='No Books found, Try Another keyword' />
        ) : (
          <BookList Books={filteredBooks} isLoading={isLoading} />
        )}
      </section>
    </main>
  );
}
