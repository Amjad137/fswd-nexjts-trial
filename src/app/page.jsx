'use client';

import Link from 'next/link';
import AddBookForm from '@/components/books/add-book-form';
import BookList from '@/components/books/book-list';
import { Books } from '@/components/books/books';
import SearchForm from '@/components/books/search-form';
import UIState from '@/components/ui/ui-state';
import { useState } from 'react';

export default function App() {
  const [books, setBooks] = useState(Books);
  const [searchValue, setSearchValue] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

  const handleAddBook = (bookData) => {
    const newBook = {
      id: Date.now(),
      ...bookData,
    };

    setBooks((previousBooks) => [...previousBooks, newBook]);
    setSuccess(`"${bookData.title}" added successfully`);
    setError('');
    setSearchValue('');
    setAppliedSearch('');
  };

  return (
    <main className='mx-auto max-w-5xl space-y-8 px-5 py-10'>
      
      {/* Header */}
<header>
  <div className='flex items-center justify-between'>
    <h1 className='text-3xl font-bold tracking-tight text-gray-900'>
      DevZee Library
    </h1>

    <Link
      href='/books/create'
      className='rounded-lg bg-blue-600 px-4 py-2 text-white'
    >
      Create New Book
    </Link>
  </div>

  <p className='mt-2 text-sm text-gray-500'>
    Your ultimate destination to discover new books, manage your collection, organize reading lists, and explore the world of literature.
  </p>
</header>

      {/* Search */}
      <section className='space-y-4 rounded-xl border border-gray-200 bg-white p-5'>
        <h2 className='text-lg font-semibold'>Find Books</h2>
      </section>

      <SearchForm
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* Add Book */}
      <section className='space-y-4'>
        {success && <UIState type='success' message={success} />}
        <AddBookForm onAddBook={handleAddBook} />
      </section>

      {/* Book List */}
      <section className='space-y-5'>
        <div className='flex flex-col items-center justify-between'>
          <div className='flex gap-4 items-center w-full justify-between'>
            <h2 className='text-xl font-semibold'>Available Books</h2>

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
